import { CONTRACT_QUESTION, isLabEvidenceRequest, readLabEvidenceRows, runLabContractsEvidence } from "./subagents/contractsEvidence.js";
import { extractExplicitMeetingDate, formatMeetingCitation, runMeetingEvidenceAgent } from "./subagents/meeting.js";
import { emitRunEvent } from "./runLog.js";
import { isHebrew } from "./heuristics.js";
import { labContractSources, labMeetingSources, labSourceUrl } from "./labChatSources.js";

const meetingQuestion = /ישיב[התוא]|פרוטוקול|פגיש[התוא]|\bmeetings?\b|\bminutes\b/iu;
const latestMeeting = /(?:ישיבה|פגישה)\s+האחרונה|(?:latest|last|most recent)\s+meeting/iu;
const compare = /השוו?(?:ה|אה)|להשוות|בהתאם|תואמ|מול|לפי\s+(?:החוזה|ההסכם)|\bcompar\w*\b|\bagainst\b|\bmatch\w*\b/iu;

export function isLabChatComparison(message, config) {
  return config?.labChatComparison === true && isLabEvidenceRequest(config) &&
    meetingQuestion.test(message) && CONTRACT_QUESTION.test(message) && compare.test(message);
}

export async function collectLabComparison({ message, config, runId, telemetryFor, request, meetingAgent = runMeetingEvidenceAgent }) {
  const hebrew = isHebrew(message);
  const event = (stage, phase, data = {}) => emitRunEvent(runId, "lab_comparison", phase, { stage, ...data });
  async function runBranch(stage, read) {
    event(stage, "started");
    let result;
    try {
      result = await read();
    } catch {
      result = { status: "error", evidence: [] };
    }
    event(stage, "finished", { status: result.status, count: result.evidence.length });
    return result;
  }

  const meeting = runBranch("meeting_evidence", async () => {
    const explicitDate = extractExplicitMeetingDate(message);
    if (explicitDate === undefined) return { status: "error", evidence: [] };
    let meetingDate = explicitDate || null;
    if (explicitDate === null && latestMeeting.test(message)) {
      event("meeting_date", "started");
      try {
        const [latest] = await readLabEvidenceRows(config, "meetings", {
          select: "project_id,meeting_date", meeting_date: "not.is.null", order: "meeting_date.desc", limit: "1"
        }, request);
        meetingDate = extractExplicitMeetingDate(latest?.meeting_date) || null;
      } catch {
        event("meeting_date", "finished", { status: "error" });
        return { status: "error", evidence: [] };
      }
      event("meeting_date", "finished", { status: meetingDate ? "found" : "not_found" });
      if (!meetingDate) return { status: "not_found", evidence: [] };
    }
    const result = await meetingAgent({
      query: meetingDate ? (/[\u0590-\u05ff]/.test(message) ? `מה הוחלט בישיבה בתאריך ${meetingDate}?` : `What was decided in the meeting on ${meetingDate}?`) : message,
      dateFrom: meetingDate, dateTo: meetingDate, requireQuote: true,
      telemetry: telemetryFor("meeting_evidence"), configOverride: config
    });
    const evidence = (result.evidence || []).filter((item) => item.quote).sort((a, b) =>
      Number(Boolean(b.decision_explicit)) - Number(Boolean(a.decision_explicit))).slice(0, 12);
    const sources = result.status === "found" ? await labMeetingSources(config, evidence, { hebrew, request }) : [];
    return { status: result.status, meetingDate, sources, evidence: evidence.map((item) => ({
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
