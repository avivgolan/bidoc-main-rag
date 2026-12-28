import { isLabEvidenceRequest } from "./subagents/contractsEvidence.js";
import { emitRunEvent } from "./runLog.js";

export function labOperatorEnabled(config) {
  return config?.labChatOperator === true && isLabEvidenceRequest(config);
}

export function labOperatorStep(id, reason, after = [], condition = null) {
  return { id, reason, after, condition };
}

export function recordLabPlan(config, runId, route, steps) {
  if (labOperatorEnabled(config)) emitRunEvent(runId, "lab_operator", "plan", { route, steps });
}

export function markLabStep(config, runId, id, phase, outcome = null) {
  if (labOperatorEnabled(config)) emitRunEvent(runId, "lab_operator", phase, { id, outcome });
}

export function meetingPlanSteps(plan, hasDate) {
  return plan.steps.map(({ id, after, condition }) => {
    const reason = id === "data_query" ? (plan.route === "mixed" ? "meeting_identity" : "structured_fact")
      : id === "meeting_evidence" ? (after.length ? "same_meeting" : hasDate ? "dated_protocol" : "meeting_evidence")
      : "synthesis";
    return labOperatorStep(id, reason, after, condition);
  });
}

export const LAB_OPERATOR_ROUTES = new Set(["comparison", "exact", "mixed", "semantic", "lite", "general", "recency", "memory"]);
export const LAB_OPERATOR_REASONS = new Set(["meeting_identity", "structured_fact", "same_meeting", "dated_protocol", "meeting_evidence",
  "synthesis", "latest_meeting_date", "contract_comparison", "join_comparison", "sources_off", "conversation", "general_search", "dated_items", "memory_command",
  "classifier_hint", "knowledge_plan", "tool_policy"]);
export const LAB_OPERATOR_CONDITIONS = new Set(["verified_meeting_identity", "verified_meeting_date", "needs_synthesis"]);
export const LAB_OPERATOR_NODES = new Set(["data_query", "meeting_date", "meeting_evidence", "contracts", "main_agent", "lite_agent",
  "hybrid_search", "recent_items", "memory_write", "alert", "meetings", "emails", "whatsapp_messages", "financial_transactions", "consultants_reports",
  "exceptions_report", "quality_control", "safety_report", "submittals"]);
