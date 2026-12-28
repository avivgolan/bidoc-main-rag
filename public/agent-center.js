import { cleanChatUrl, renderChatMarkdown } from "./chatMarkdown.js?v=20260725-invoice-link1";

const runLabels = {
  done: "הושלם", error: "נכשל", warning: "אזהרה", skipped: "דולג", retried: "הושלם לאחר ניסיון חוזר",
  fallback: "הופעל גיבוי", truncated: "תשובה קטועה", unknown: "סטטוס לא ידוע"
};
const healthLabels = { ok: "עבר בדיקה", inactive: "כבוי", unchecked: "טרם נבדק", failed: "בדיקה נכשלה", checking: "בבדיקה" };
const dateFormat = new Intl.DateTimeFormat("he-IL", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Jerusalem" });
const numbers = new Intl.NumberFormat("he-IL", { maximumFractionDigits: 2 });
const endpoint = "/api/lab/agent-center";

export function createAgentCenter(panel, { api, escapeHtml, openWorkflow, openSettings, openQa }) {
  wireMeetingOperator(panel, api, escapeHtml);
  const search = panel.querySelector("#agentCenterSearch");
  const healthFilter = panel.querySelector("#agentCenterHealthFilter");
  const runFilter = panel.querySelector("#agentCenterRunFilter");
  const rows = panel.querySelector("#agentCenterRows");
  const details = panel.querySelector("#agentCenterDetails");
  const status = panel.querySelector("#agentCenterStatus");
  const checks = new Map();
  let agents = [];
  let selectedId = null;
  let loading = false;
  let opening = false;

  const health = (agent) => agent.enabled ? checks.get(agent.id)?.status || "unchecked" : "inactive";
  const latest = (agent) => agent.runs[0]?.status || "none";
  const date = (value) => value && Number.isFinite(Date.parse(value)) ? dateFormat.format(new Date(value)) : "—";
  const badge = (value, labels) => `<span class="agentCenterBadge" data-status="${value}">${labels[value]}</span>`;

  function render() {
    const query = search.value.trim().toLocaleLowerCase("he");
    const visible = agents.filter((agent) => {
      const outcome = latest(agent);
      const issue = ["error", "warning", "fallback", "retried", "truncated"].includes(outcome);
      return `${agent.name} ${agent.role} ${agent.model || ""}`.toLocaleLowerCase("he").includes(query)
        && (!healthFilter.value || healthFilter.value === health(agent))
        && (!runFilter.value || (runFilter.value === "issues" ? issue : runFilter.value === outcome));
    });
    const selected = visible.find((agent) => agent.id === selectedId) || visible[0];
    selectedId = selected?.id || null;
    rows.innerHTML = visible.map((agent) => {
      const last = agent.runs[0];
      const checked = checks.get(agent.id)?.checkedAt;
      return `<tr class="${agent.id === selectedId ? "isSelected" : ""}">
        <th scope="row"><button type="button" class="agentCenterName" data-agent-action="select" data-id="${escapeHtml(agent.id)}" aria-pressed="${agent.id === selectedId}"><bdi>${escapeHtml(agent.name)}</bdi></button><small>${escapeHtml(agent.role)}</small></th>
        <td><bdi class="agentCenterModel">${escapeHtml(agent.model || "—")}</bdi></td>
        <td>${badge(health(agent), healthLabels)}${checked ? `<small>${date(checked)}</small>` : ""}</td>
        <td>${last ? `${badge(last.status, runLabels)}<small>${date(last.date)}</small>` : "אין ריצה במדגם"}</td>
      </tr>`;
    }).join("") || '<tr><td colspan="4">אין רכיבים להצגה.</td></tr>';
    details.hidden = !selected;
    if (!selected) return;
    details.innerHTML = `
      <h3><bdi>${escapeHtml(selected.name)}</bdi></h3>
      <p>${escapeHtml(selected.role)}</p>
      <p class="agentCenterProbe">בדיקת כשירות · ${escapeHtml(selected.probe)}</p>
      <div class="agentCenterActions">
        <button type="button" data-agent-action="check" ${!selected.enabled || health(selected) === "checking" ? "disabled" : ""}>בדוק כשירות</button>
        <button type="button" data-agent-action="settings">פתח הגדרות</button>
      </div>
      <h4>ריצות אחרונות</h4>
      ${selected.runs.length ? `<ol class="agentCenterRuns">${selected.runs.map((run, index) => `
        <li>
          <div>${badge(run.status, runLabels)} <time datetime="${escapeHtml(run.date || "")}">${date(run.date)}</time></div>
          <small>${metrics(run)}</small>
          <div class="agentCenterRunActions">
            <button type="button" data-agent-action="workflow" data-index="${index}" ${opening ? "disabled" : ""}>פתח ב־Workflow</button>
            <button type="button" data-agent-action="qa" data-index="${index}" ${opening ? "disabled" : ""}>פתח ב־QA</button>
          </div>
        </li>`).join("")}</ol>` : "<p>כאן יופיעו ריצות צ׳אט שמורות שבהן תועד הרכיב.</p>"}
    `;
  }

  function metrics(run) {
    const values = [];
    if (run.providerMs !== null) values.push(`זמן קריאות מודל ${numbers.format(run.providerMs / 1000)} שנ׳`);
    if (run.tokens !== null) values.push(`${numbers.format(run.tokens)} טוקנים`);
    return values.join(" · ") || "אין מדידת מודל זמינה";
  }

  async function load() {
    if (loading) return;
    loading = true;
    const refresh = panel.querySelector('[data-agent-action="refresh"]');
    refresh.disabled = true;
    status.textContent = "טוען ריצות צ׳אט מה־Lab…";
    try {
      const result = await api(endpoint, { timeoutMs: 20_000 });
      agents = result.agents;
      status.textContent = result.sampledRuns ? `מדגם של ${result.sampledRuns} ריצות צ׳אט שמורות` : "אין עדיין ריצות צ׳אט שמורות ב־Lab.";
      render();
    } catch {
      status.textContent = "טעינת ריצות ה־Lab נכשלה. אפשר לנסות שוב.";
    } finally {
      loading = false;
      refresh.disabled = false;
    }
  }

  search.addEventListener("input", render);
  healthFilter.addEventListener("change", render);
  runFilter.addEventListener("change", render);
  panel.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-agent-action]");
    if (!button) return;
    const { agentAction, id, index } = button.dataset;
    if (agentAction === "refresh") return load();
    if (agentAction === "select") {
      selectedId = id;
      render();
      rows.querySelector('[aria-pressed="true"]')?.focus();
      return;
    }
    const agent = agents.find((entry) => entry.id === selectedId);
    if (!agent) return;
    if (agentAction === "settings") return openSettings(agent.id);
    if (agentAction === "check") {
      checks.set(agent.id, { status: "checking" });
      render();
      try {
        const result = await api(endpoint, { method: "POST", body: { agentId: agent.id }, timeoutMs: 40_000 });
        const outcome = ["ok", "inactive"].includes(result.status) ? result.status : "failed";
        checks.set(agent.id, { status: outcome, checkedAt: result.checkedAt });
        status.textContent = `${agent.name} · ${healthLabels[outcome]}`;
      } catch {
        checks.set(agent.id, { status: "failed" });
        status.textContent = `בדיקת הכשירות של ${agent.name} לא הושלמה.`;
      }
      render();
      if (selectedId === agent.id && document.activeElement === document.body) {
        details.querySelector('[data-agent-action="check"]')?.focus();
      }
      return;
    }
    const run = agent.runs[Number(index)];
    if (!run || opening) return;
    if (agentAction === "qa") return openQa(run.id);
    opening = true;
    render();
    try {
      const result = await api(`${endpoint}?runId=${encodeURIComponent(run.id)}`, { timeoutMs: 20_000 });
      openWorkflow(result.run, agent.nodeId);
    } catch {
      status.textContent = "פתיחת הריצה נכשלה. אפשר לרענן את הרשימה ולנסות שוב.";
    } finally {
      opening = false;
      render();
    }
  });
  return { load };
}

const operatorStageLabels = {
  classifier: "Classifier", hybrid_search: "חיפוש כללי", reranker: "דירוג תוצאות",
  data_query: "Data Query", meeting_evidence: "Meeting Evidence", main_agent: "Main"
};
const operatorRoutes = { exact: "נתון מדויק", semantic: "חיפוש ראיות בישיבות", mixed: "נתון וראיות מאותה ישיבה" };
const operatorConditions = {
  operator_selected_route: "האופרייטור בחר מסלול לפי כללי הישיבות",
  verified_meeting_identity: "רק אחרי אימות ישיבה אחת",
  needs_synthesis: "רק אם דרוש ניסוח על סמך ראיות מאומתות",
  exact_meeting_identity_unavailable: "לא זוהתה ישיבה אחת בוודאות",
  verified_meeting_evidence_unavailable: "אין ראיות מאומתות",
  meeting_evidence_not_found: "לא נמצאו ראיות",
  exact_meeting_result_unavailable: "אין תוצאה מדויקת מאומתת"
};

function wireMeetingOperator(panel, api, escapeHtml) {
  const form = panel.querySelector("#agentOperatorForm");
  const input = form.querySelector("input");
  const submit = form.querySelector("button");
  const notice = panel.querySelector("#agentOperatorStatus");
  const results = panel.querySelector("#agentOperatorResults");
  const seconds = (ms) => ms == null ? "—" : `${numbers.format(ms / 1000)} שנ׳`;
  const stageName = (id) => escapeHtml(operatorStageLabels[id] || id);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submit.disabled) return;
    const question = input.value.trim();
    if (!question) return;
    submit.disabled = true;
    notice.textContent = "מריץ את המסלול הקיים ואת האופרייטור ב־Lab…";
    results.replaceChildren();
    try {
      const output = await api("/api/lab/meeting-operator", { method: "POST", body: { question }, timeoutMs: 285_000 });
      notice.textContent = output.baseline.status === "complete" && output.pilot.status === "complete"
        ? "שתי הריצות הסתיימו. אפשר להשוות את המסלול, התשובה והמקורות."
        : "אחד המסלולים לא השלים את הריצה.";
      const stages = output.plan.steps.map(({ id, condition }) =>
        `<li><bdi>${stageName(id)}</bdi>${condition ? ` <small>${escapeHtml(operatorConditions[condition] || condition)}</small>` : ""}</li>`
      ).join("");
      results.innerHTML = `<div class="agentOperatorPlan"><h4>התוכנית · ${escapeHtml(operatorRoutes[output.plan.route])}</h4><ol>${stages}</ol></div>
        <div class="agentOperatorVariants">${variant("המסלול הקיים", output.baseline)}${variant("האופרייטור", output.pilot)}</div>`;
    } catch (error) {
      notice.textContent = ({
        unsupported_meeting_question: "השאלה אינה מתאימה למסלולי הישיבות שמופעלים בפיילוט.",
        lab_dataset_empty: "אין נתוני Lab. טען מערך בדיקה ונסה שוב.",
        comparison_in_progress: "כבר מתבצעת השוואה ב־Lab. אפשר לנסות שוב כשהיא תסתיים."
      })[error.message] || "ההשוואה לא הושלמה. אפשר לנסות שוב.";
    } finally {
      submit.disabled = false;
    }
  });
  submit.disabled = false;

  function variant(title, run) {
    if (run.status !== "complete") return `<article><h4>${title}</h4><p>הריצה נכשלה.</p></article>`;
    const steps = run.steps.map(({ id, status, durationMs, reason }) =>
      `<li><bdi>${stageName(id)}</bdi> · ${escapeHtml(runLabels[status] || (status === "not_run" ? "לא הופעל" : status))}
        <small>${[durationMs == null ? null : seconds(durationMs), reason ? operatorConditions[reason] || reason : null].filter(Boolean).map(escapeHtml).join(" · ")}</small></li>`
    ).join("");
    const sources = run.sources.flatMap((source) => {
      const { url } = cleanChatUrl(source.url || "");
      return url ? [`<li><a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.title || "פתח מקור")}</a></li>`] : [];
    }).join("");
    return `<article><h4>${title}</h4><p class="agentOperatorMetrics">${seconds(run.durationMs)} · ${numbers.format(run.modelCalls)} קריאות מודל ·
      ${run.tokens == null ? "טוקנים לא נמדדו במלואם" : `${numbers.format(run.tokens)} טוקנים`} · ${numbers.format(run.sourceCount)} מקורות</p>
      <ul class="agentOperatorSteps">${steps}</ul>
      <div class="agentOperatorAnswer">${renderChatMarkdown(run.answer || "")}</div>
      ${sources ? `<ul>${sources}</ul>` : ""}</article>`;
  }
}
