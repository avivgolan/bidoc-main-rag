const agents = [
  { id: "classifier", nodeId: "classifier", name: "Classifier", role: "מזהה את סוג הבקשה ובוחר מסלול", probe: "זמינות המודל ב־OpenRouter", modelKey: "classifier", diagnosticId: "agent_classifier" },
  { id: "lite", nodeId: "lite_agent", name: "Lite", role: "עונה על בקשות שיחה קצרות", probe: "זמינות המודל ב־OpenRouter", modelKey: "lite", diagnosticId: "agent_lite" },
  { id: "main", nodeId: "main_agent", name: "Main", role: "מחבר תשובה על סמך ראיות מהפרויקט", probe: "זמינות המודל ב־OpenRouter", modelKey: "main", diagnosticId: "agent_main" },
  { id: "data_query", nodeId: "data_query", name: "Data Query", role: "מחזיר נתונים מדויקים ממערך הבדיקה", probe: "גישה לאינדקס של מערך הבדיקה", diagnosticId: "subagent_data_query" }
];

const statuses = new Set(["done", "error", "warning", "skipped", "retried", "fallback", "truncated"]);

export function agentCenterDiagnosticId(id) {
  return agents.find((agent) => agent.id === id)?.diagnosticId;
}

export function buildLabAgentCenter(config, runs) {
  const dataQuery = config.dataQuery || {};
  return {
    sampledRuns: runs.length,
    agents: agents.map(({ id, nodeId, name, role, modelKey, probe }) => {
      const enabled = id !== "data_query" || dataQuery.enabled !== false;
      const model = modelKey
        ? config.models?.[modelKey]
        : enabled && dataQuery.plannerEnabled !== false
          ? dataQuery.plannerModel || config.models?.knowledgePlanner || config.models?.main
          : null;
      return { id, nodeId, name, role, probe, model: model || null, enabled, runs: agentRuns(runs, nodeId) };
    })
  };
}

function agentRuns(runs, nodeId) {
  return runs.flatMap((run) => {
    const node = run.workflow_log?.nodes?.find((entry) => entry.id === nodeId);
    if (!node || run.id == null) return [];
    const calls = Array.isArray(node.openrouter) ? node.openrouter : [];
    const status = statuses.has(node.status) ? node.status : "unknown";
    return [{
      id: String(run.id),
      date: run.created_at || null,
      status,
      providerMs: sumMeasured(calls, "duration_ms"),
      tokens: sumMeasured(calls, "total_tokens")
    }];
  }).slice(0, 8);
}

function sumMeasured(calls, field) {
  if (!calls.length || !calls.every((call) => Number.isFinite(call[field]))) return null;
  return calls.reduce((sum, call) => sum + call[field], 0);
}
