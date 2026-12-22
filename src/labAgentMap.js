const trackedNodes = ["classifier", "switch", "data_query", "meeting_evidence", "main_agent", "lite_agent"];
const trackedTools = { data_query: "data_query", meeting_evidence_search: "meeting_evidence" };
const outcomes = new Set(["done", "skipped", "error", "warning", "retried", "fallback", "truncated"]);
const edgeIds = ["classify", "exact", "semantic", "same_meeting", "contracts", "answer", "join_contracts", "main", "lite"];

export function projectLabAgentMap(runs) {
  const items = runs.filter((run) => run?.id != null && !/^bidoc:/i.test(String(run.session_id || "")))
    .map(projectRun);
  const observations = Object.fromEntries(edgeIds.map((id) => [id, items.filter((item) => item.connections.includes(id)).length]));
  return { runs: items, observations };
}

function projectRun(run) {
  const nodes = Array.isArray(run.workflow_log?.nodes) ? run.workflow_log.nodes : [];
  const events = Array.isArray(run.run_events) ? run.run_events : [];
  const time = (event) => typeof event?.time === "string" && Number.isFinite(Date.parse(event.time)) ? event.time : null;
  const comparison = projectComparison(events, time);
  const dataEvent = events.findLast((event) => event.step === "data_query" && event.message === "Data Query Agent completed");
  const meetingEvent = events.findLast((event) => event.step === "meeting_evidence" && (
    event.message === "Meeting Evidence Agent completed" || String(event.message ?? "").startsWith("Same-meeting evidence handoff")
  ));
  const mixed = typeof meetingEvent?.message === "string" && meetingEvent.message.startsWith("Same-meeting evidence handoff");
  const missingIdentity = mixed && meetingEvent.data?.reason === "exact_meeting_identity_unavailable";
  const olderEvidence = nodes.find((node) => node.id === "n8n_tools")?.output?.results?.find?.((result) => result.toolName === "meeting_evidence_search");
  const selectedTools = events.findLast((event) => event.step === "tool_selection" && Array.isArray(event.data?.tools))?.data.tools || [];
  const parallelGroups = events.filter((event) => event.step === "n8n_tools" &&
    event.message === "Calling hinted/fallback tools in parallel" && Array.isArray(event.data?.tools))
    .map((event) => [...new Set(event.data.tools.map((tool) => Object.hasOwn(trackedTools, tool) && trackedTools[tool]).filter(Boolean))])
    .filter((group) => group.length > 1);
  const status = Object.fromEntries(trackedNodes.map((id) => {
    const node = nodes.find((entry) => entry.id === id);
    return [id, outcomes.has(node?.status) ? node.status : "not_recorded"];
  }));
  if (dataEvent) status.data_query = toolStatus(dataEvent.data);
  if (meetingEvent || olderEvidence) {
    const data = meetingEvent?.data ?? olderEvidence;
    status.meeting_evidence = missingIdentity ? "waiting_skipped" : toolStatus(data);
  }
  const dataCalled = Boolean(dataEvent || selectedTools.includes("data_query") || (status.data_query !== "not_recorded" && status.data_query !== "skipped"));
  const evidenceCalled = !missingIdentity && Boolean(meetingEvent || olderEvidence || selectedTools.includes("meeting_evidence_search"));
  const connections = [];
  if (status.classifier === "done" && status.switch === "done") connections.push("classify");
  if (dataCalled) connections.push("exact");
  if (evidenceCalled) connections.push(mixed ? "same_meeting" : "semantic");
  if (status.main_agent !== "skipped" && status.main_agent !== "not_recorded") {
    connections.push(evidenceCalled && ["done", "warning"].includes(status.meeting_evidence) ? "answer" : "main");
  }
  if (status.lite_agent === "done") connections.push("lite");
  if (comparison) {
    const outcome = (stage) => ({ found: "done", not_found: "no_evidence", error: "error" })[stage.status] || "not_recorded";
    status.meeting_evidence = outcome(comparison.meeting);
    status.contracts = outcome(comparison.contracts);
    if (comparison.main.status && outcomes.has(comparison.main.status)) status.main_agent = comparison.main.status;
    if (comparison.meeting.started) connections.push("semantic");
    if (comparison.contracts.started) connections.push("contracts");
    if (comparison.main.started) connections.push("answer", "join_contracts");
    if (comparison.overlapMs > 0) parallelGroups.push(["meeting_evidence", "contracts"]);
  }

  return {
    id: String(run.id), date: run.created_at || null, statuses: status, connections: [...new Set(connections)], parallelGroups, comparison,
    sameMeeting: mixed ? missingIdentity ? "missing_identity" : "handoff" : null,
    completedAt: { data_query: time(dataEvent), meeting_evidence: time(meetingEvent) }
  };
}

function projectComparison(events, time) {
  const comparisonEvents = events.filter((event) => event.step === "lab_comparison");
  const find = (stage, phase) => comparisonEvents.find((event) => event.data?.stage === stage && event.message === phase);
  const stage = (id, startPhase = "started") => {
    const finished = find(id, "finished");
    return { started: time(find(id, startPhase)), finished: time(finished), status: finished?.data?.status || null };
  };
  const meeting = stage("meeting_evidence");
  const contracts = stage("contracts");
  if (!meeting.started || !contracts.started) return null;
  const waitingAt = time(find("main_agent", "waiting"));
  const main = stage("main_agent", "ready");
  const intervals = [meeting, contracts];
  const overlapMs = intervals.every((entry) => entry.finished)
    ? Math.max(0, Math.min(...intervals.map((entry) => Date.parse(entry.finished))) - Math.max(...intervals.map((entry) => Date.parse(entry.started)))) : null;
  const lastBranch = intervals.every((entry) => entry.finished)
    ? meeting.finished === contracts.finished ? "both" : meeting.finished > contracts.finished ? "meeting_evidence" : "contracts" : null;
  return { meeting, contracts, main, meetingDate: stage("meeting_date"), overlapMs, lastBranch,
    waitMs: waitingAt && main.started ? Date.parse(main.started) - Date.parse(waitingAt) : null };
}

function toolStatus(result) {
  if (result?.ok === false && !result.skipped) return "error";
  if (result?.skipped || result?.status === "not_found") return "skipped";
  if (result?.insufficientEvidence || result?.status === "partial") return "warning";
  if (result?.ok === true) return "done";
  return "not_recorded";
}
