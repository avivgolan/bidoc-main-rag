import { randomUUID } from "node:crypto";
import { planLabMeetingQuestion, runChatPipeline } from "./agent.js";
import { qaExecutionConfig } from "./qa/qaHarnessService.js";
import { createRun, discardRun, getRunEvents } from "./runLog.js";

const stageIds = ["classifier", "hybrid_search", "reranker", "data_query", "meeting_evidence", "main_agent"];
let active = false;

export function meetingComparisonConfig(labConfig) {
  const qa = qaExecutionConfig(labConfig);
  return {
    ...qa,
    qa: { ...qa.qa, logChatContent: false },
    cache: { ...labConfig.cache, enabled: false },
    dataQuery: { ...labConfig.dataQuery, runCacheEnabled: false }
  };
}

export async function compareMeetingRoutes(question, config, { checkDataset } = {}) {
  const plan = planLabMeetingQuestion(question, config);
  if (!plan) return { error: "unsupported_meeting_question", status: 422 };
  if (active) return { error: "comparison_in_progress", status: 409 };
  active = true;
  try {
    if (checkDataset && !(await checkDataset()).hasData) return { error: "lab_dataset_empty", status: 409 };
    const baseline = await runVariant(plan.message, config, false);
    const pilot = await runVariant(plan.message, config, true);
    return { plan: { route: plan.route, steps: plan.steps }, baseline, pilot };
  } finally {
    active = false;
  }
}

export async function runVariant(message, config, labMeetingOperator) {
  const runId = randomUUID();
  createRun(runId);
  try {
    const result = await runChatPipeline({
      message, config, runId, sessionId: runId, executionMode: "qa",
      persistChatHistory: false, labMeetingOperator
    });
    return summarizeVariant(result, getRunEvents(runId), labMeetingOperator);
  } catch {
    return { status: "error" };
  } finally {
    discardRun(runId);
  }
}

function summarizeVariant(result, events, labMeetingOperator) {
  const trace = result.runTrace;
  const calls = result.openRouterUsage?.calls || [];
  const steps = stageIds.map((id) => {
    const node = result.workflowLog?.nodes?.find((entry) => entry.id === id);
    const timing = trace?.steps?.find((entry) => entry.id === id);
    const meeting = id === "meeting_evidence" ? meetingOutcome(events, result.toolCalls) : null;
    if (labMeetingOperator && id === "classifier") {
      return { id, status: "skipped", durationMs: null, reason: "operator_selected_route" };
    }
    return {
      id,
      status: meeting?.status || node?.status || "not_run",
      durationMs: timing?.duration_ms ?? null,
      reason: meeting?.reason || safeReason(node?.output?.completion?.reason || node?.output?.reason)
    };
  });
  return {
    status: "complete",
    route: result.type,
    durationMs: trace?.duration_ms ?? null,
    modelCalls: calls.length,
    tokens: calls.every((call) => Number.isFinite(call.total_tokens)) ? calls.reduce((sum, call) => sum + call.total_tokens, 0) : null,
    answer: result.answer,
    sources: result.sources.slice(0, 8),
    sourceCount: result.sources.length,
    steps
  };
}

function meetingOutcome(events, calls) {
  const event = events.findLast((entry) => entry.step === "meeting_evidence" && (entry.data?.status || entry.data?.reason));
  if (event?.data?.reason === "exact_meeting_identity_unavailable") return { status: "skipped", reason: event.data.reason };
  const call = calls?.find((entry) => entry.toolName === "meeting_evidence_search");
  if (!event && !call) return null;
  const status = event?.data?.status;
  if (status === "found") {
    return event.data.insufficientEvidence === true ? { status: "warning", reason: "verified_meeting_evidence_unavailable" } : { status: "done" };
  }
  if (status === "not_found" || call?.skipped) return { status: "skipped", reason: "meeting_evidence_not_found" };
  return { status: call?.ok === false || event?.data?.ok === false ? "error" : "warning" };
}

function safeReason(value) {
  return typeof value === "string" && /^[a-z][a-z0-9_]{0,89}$/.test(value) ? value : null;
}
