import { CONTRACT_QUESTION, isLabEvidenceRequest, readLabEvidenceRows, runLabContractsEvidence } from "./subagents/contractsEvidence.js";
import { extractExplicitMeetingDate, formatMeetingCitation, runMeetingEvidenceAgent } from "./subagents/meeting.js";
import { emitRunEvent } from "./runLog.js";
import { isHebrew } from "./heuristics.js";
import { labContractSources, labMeetingSources, labSourceUrl } from "./labChatSources.js";
import { labOperatorStep, markLabStep, recordLabPlan } from "./labChatOperator.js";
import { findLaterScheduledMeeting } from "./labMeetingSchedule.js";

const meetingQuestion = /ישיב[התוא]|פרוטוקול|פגיש[התוא]|\bmeetings?\b|\bminutes\b/iu;
const latestMeeting = /(?:ישיבה|פגישה)\s+האחרונה|(?:latest|last|most recent)\s+meeting/iu;
const compare = /השוו?(?:ה|אה)|להשוות|בהתאם|תואמ|מול|לפי\s+(?:החוזה|ההסכם)|\bcompar\w*\b|\bagainst\b|\bmatch\w*\b/iu;

export function isLabChatComparison(message, config) {
  return config?.labChatComparison === true && isLabEvidenceRequest(config) &&
    meetingQuestion.test(message) && CONTRACT_QUESTION.test(message) && compare.test(message);
}

export async function collectLabComparison({ message, config, runId, telemetryFor, request, meetingAgent = runMeetingEvidenceAgent }) {
  const hebrew = isHebrew(message);
  const explicitDate = extractExplicitMeetingDate(message);
  const needsDate = explicitDate === null && latestMeeting.test(message);
  recordLabPlan(config, runId, "comparison", [
    ...(needsDate ? [labOperatorStep("meeting_date", "latest_meeting_date")] : []),
    labOperatorStep("meeting_evidence", needsDate || explicitDate ? "dated_protocol" : "meeting_evidence", needsDate ? ["meeting_date"] : [], needsDate ? "verified_meeting_date" : null),
    labOperatorStep("contracts", "contract_comparison"),
    labOperatorStep("main_agent", "join_comparison", ["meeting_evidence", "contracts"])
  ]);
  const event = (stage, phase, data = {}) => emitRunEvent(runId, "lab_comparison", phase, { stage, ...data });
  async function runBranch(stage, read) {
    event(stage, "started");
    if (stage === "contracts") markLabStep(config, runId, stage, "started");
    let result;
    try {
      result = await read();
    } catch {
      result = { status: "error", evidence: [] };
    }
    event(stage, "finished", { status: result.status, count: result.evidence.length });
    markLabStep(config, runId, stage, "finished", result.status);
    return result;
  }

  const meeting = runBranch("meeting_evidence", async () => {
    if (explicitDate === undefined) return { status: "error", evidence: [] };
    let meetingDate = explicitDate || null;
    if (needsDate) {
      event("meeting_date", "started");
      markLabStep(config, runId, "meeting_date", "started");
      try {
        const [latest] = await readLabEvidenceRows(config, "meetings", {
          select: "project_id,meeting_date", meeting_date: "not.is.null", attachment_id: "not.is.null", order: "meeting_date.desc", limit: "1"
        }, request);
        meetingDate = extractExplicitMeetingDate(latest?.meeting_date) || null;
      } catch {
        event("meeting_date", "finished", { status: "error" });
        markLabStep(config, runId, "meeting_date", "finished", "error");
        return { status: "error", evidence: [] };
      }
      event("meeting_date", "finished", { status: meetingDate ? "found" : "not_found" });
      markLabStep(config, runId, "meeting_date", "finished", meetingDate ? "found" : "not_found");
      if (!meetingDate) return { status: "not_found", evidence: [] };
    }
    markLabStep(config, runId, "meeting_evidence", "started");
    const laterScheduledMeeting = needsDate ? findLaterScheduledMeeting({ config, protocolDate: meetingDate, request }) : null;
    const result = await meetingAgent({
      query: meetingDate ? (/[\u0590-\u05ff]/.test(message) ? `מה הוחלט בישיבה בתאריך ${meetingDate}?` : `What was decided in the meeting on ${meetingDate}?`) : message,
      dateFrom: meetingDate, dateTo: meetingDate, requireQuote: true,
      telemetry: telemetryFor("meeting_evidence"), configOverride: config
    });
    const evidence = (result.evidence || []).filter((item) => item.quote).sort((a, b) =>
      Number(Boolean(b.decision_explicit)) - Number(Boolean(a.decision_explicit))).slice(0, 12);
    const sources = result.status === "found" ? await labMeetingSources(config, evidence, { hebrew, request }) : [];
    return { status: result.status, meetingDate, dateBasis: needsDate ? "latest_available_protocol" : null,
      laterScheduledMeeting: await laterScheduledMeeting, sources, evidence: evidence.map((item) => ({
      citation: sources.find((source) => source.source_id === item.attachment_id)?.title || formatMeetingCitation(item), quote: String(item.quote || "").slice(0, 850),
      decisionExplicit: item.decision_explicit ?? null
    })) };
  });
  const contracts = runBranch("contracts", () => runLabContractsEvidence({ config, question: message, request }));
  event("main_agent", "waiting", { dependencies: ["meeting_evidence", "contracts"] });
  const [meetingResult, contractResult] = await Promise.all([meeting, contracts]);
  event("main_agent", "ready");
  const { sources: meetingSources = [], ...meetingData } = meetingResult;
  return [
    { toolName: "lab_meeting_comparison", ok: meetingResult.status !== "error", data: meetingData, sources: meetingSources },
    { toolName: "lab_contract_evidence", ok: contractResult.status !== "error",
      data: { ...contractResult, evidence: contractResult.evidence.map((item) => ({ ...item, url: labSourceUrl(item.url) })) },
      sources: labContractSources(contractResult.evidence, hebrew) }
  ];
}
