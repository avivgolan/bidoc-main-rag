const components = {
  classifier: { name: "Classifier", role: "מסווג את השאלה", detail: "מזהה אם זו שיחת צ׳אט או שאלה שדורשת מידע מהפרויקט." },
  switch: { name: "תזמור הצ׳אט", role: "בחירת מסלול וכלים", detail: "מפעיל רק את הרכיבים שנדרשים לשאלה, לפי המסלול והכללים של BiDoc." },
  lite_agent: { name: "Lite", role: "שיחה קצרה", detail: "משיב לבקשות שיחה פשוטות במסלול נפרד ממסלולי שליפת הפרויקט." },
  data_query: { name: "Data Query", role: "נתון מדויק", detail: "יכול לספור ישיבות או לאמת את זהותה של ישיבה מסוימת." },
  meeting_evidence: { name: "Meeting Evidence", role: "ראיות מישיבות", detail: "בבקשה מעורבת, שליפת הראיות תחומה לישיבה ש־Data Query זיהה." },
  contracts: { name: "סוכן חוזים", role: "ראיות חוזיות מה־Lab", detail: "בשאלת השוואה בין ישיבה לחוזה, הסוכן מחפש סעיפים והחלטות חוזיות באינדקס של מערך הבדיקה." },
  main_agent: { name: "Main", role: "ניסוח תשובה", detail: "מקבל ממצאים כשהשאלה דורשת סינתזה. תשובה מדויקת יכולה להינתן ישירות, ואז Main מדולג." }
};
const edges = [
  ["classify", "classifier", "switch", "סיווג ובחירת מסלול", "הסיווג נכנס להחלטת הניתוב."],
  ["lite", "switch", "lite_agent", "שיחה קצרה", "מסלול שיחה קצרה כשאין צורך בשליפת נתוני פרויקט."],
  ["exact", "switch", "data_query", "חיפוש נתון מדויק", "בקשה לנתון מדויק עוברת ל־Data Query."],
  ["semantic", "switch", "meeting_evidence", "חיפוש ישירות בישיבות", "בשאלה סמנטית אפשר להתחיל ב־Meeting Evidence בלי שאילתה מדויקת."],
  ["same_meeting", "data_query", "meeting_evidence", "המתנה לאימות ישיבה", "החיפוש ממתין לזיהוי ישיבה אחת. אם האימות נכשל, הראיות מדולגות."],
  ["contracts", "switch", "contracts", "חיפוש ראיות חוזיות", "בשאלת השוואה, החיפוש החוזי מתחיל במקביל לבדיקת הישיבות."],
  ["answer", "meeting_evidence", "main_agent", "ראיות ישיבה ל־Main", "ראיות ישיבה שנמצאו יכולות לשמש את Main לניסוח."],
  ["main", "switch", "main_agent", "מסלול ניסוח כללי", "Main יכול לנסח תשובה גם במסלולים שבהם לא נמצאה ראיית ישיבה."],
  ["join_contracts", "contracts", "main_agent", "תוצאת חיפוש החוזה ל־Main", "Main ממתין לסיום שני הענפים. גם חיפוש ללא ממצא או שנכשל משחרר את ההמתנה עם סטטוס מפורש."]
];
const demo = [
  { nodes: ["classifier", "switch"], links: ["classify"], text: "הדמיה · התזמור מזהה שאלה שדורשת גם החלטת ישיבה וגם סעיף חוזה." },
  { nodes: ["data_query", "contracts"], links: ["exact", "contracts"], text: "הדמיה · שני הענפים מתחילים במקביל. Meeting Evidence ממתין לאימות הישיבה." },
  { nodes: ["meeting_evidence", "contracts"], links: ["same_meeting", "contracts"], text: "הדמיה · הישיבה אומתה והחיפוש בה מתחיל. בדיקת החוזה ממשיכה במקביל." },
  { nodes: ["main_agent"], links: ["answer", "join_contracts"], text: "הדמיה · Main מקבל את תוצאות שני הענפים ומנסח תשובה." }
];
const statuses = {
  done: "הושלם", skipped: "דולג", no_evidence: "הושלם ללא ראיה", waiting_skipped: "דולג · זהות לא אומתה", error: "נכשל", warning: "אזהרה",
  retried: "הושלם לאחר ניסיון חוזר", fallback: "גיבוי", truncated: "נקטע", not_recorded: "לא תועד",
  active: "בביצוע בהדמיה", past: "הושלם בהדמיה", waiting: "ממתין לאימות", proposed: "חיבור מוצע"
};
const date = new Intl.DateTimeFormat("he-IL", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Jerusalem" });
const dateText = (value) => value && Number.isFinite(Date.parse(value)) ? date.format(new Date(value)) : "מועד לא זמין";
const elapsed = (ms) => ms < 1000 ? `${ms} מ״ש` : `${(ms / 1000).toFixed(2)} שנ׳`;

const routeName = {
  comparison: "השוואת ישיבה וחוזה", exact: "שליפה מדויקת", mixed: "זיהוי ישיבה ושליפת ראיות", semantic: "ראיות מישיבות",
  lite: "שיחה קצרה", general: "חיפוש כללי בפרויקט", recency: "פריטים אחרונים לפי תאריך", memory: "פעולת זיכרון"
};
const stepNames = { meeting_date: "זיהוי תאריך הישיבה", hybrid_search: "חיפוש במסמכי הפרויקט", recent_items: "שליפת פריטים אחרונים",
  memory_write: "זיכרון", alert: "סוכן התראות", meetings: "חיפוש ישיבות", emails: "מיילים", whatsapp_messages: "WhatsApp",
  financial_transactions: "תנועות כספיות", consultants_reports: "דוחות יועצים", exceptions_report: "דוח חריגים",
  quality_control: "בקרת איכות", safety_report: "דוחות בטיחות", submittals: "הגשות" };
const conditions = {
  verified_meeting_identity: "רק אם זוהתה ישיבה אחת",
  verified_meeting_date: "רק אם נמצא תאריך מאומת",
  needs_synthesis: "רק אם נדרש ניסוח נוסף"
};
const stepName = (id) => components[id]?.name || stepNames[id] || id;
const reasons = {
  meeting_identity: "השאלה דורשת לזהות ישיבה אחת לפני שליפת תוכנה.", structured_fact: "השאלה מבקשת נתון מדויק מרשומות הישיבות.",
  same_meeting: "הראיות צריכות להגיע מאותה ישיבה שאומתה.", dated_protocol: "השאלה דורשת פרוטוקול מתאריך מסוים.",
  meeting_evidence: "השאלה מבקשת תוכן או החלטה מישיבה.", synthesis: "ניסוח נדרש אם הממצאים אינם מספיקים לתשובה ישירה.",
  latest_meeting_date: "צריך לזהות את הישיבה האחרונה לפי תאריך הרשומה.",
  contract_comparison: "השאלה דורשת סעיף חוזה להשוואה מול הפרוטוקול.", join_comparison: "התשובה משווה בין תוצאת החוזה לתוצאת הישיבה.",
  sources_off: "מקורות הפרויקט כובו בפנייה הזאת.", conversation: "המסווג זיהה שיחה קצרה.",
  general_search: "השאלה דורשת חיפוש רחב במקורות הפרויקט.", dated_items: "הבקשה מחפשת פריטים אחרונים במיון לפי תאריך.",
  memory_command: "הבקשה היא פעולת זיכרון מפורשת.", classifier_hint: "סיווג השאלה הצביע על מקור הנתונים הזה.",
  knowledge_plan: "תכנית החיפוש זיהתה את המקור הזה כרלוונטי.", tool_policy: "כללי הניתוב של החיפוש הכללי בחרו בכלי הזה."
};

export function createAgentMap(panel, { api, escapeHtml }) {
  const board = panel.querySelector("[data-map-board]");
  const svg = panel.querySelector("[data-map-edges]");
  const nodeList = panel.querySelector("[data-map-nodes]");
  const linkList = panel.querySelector("[data-map-links]");
  const inspector = panel.querySelector("[data-map-inspector]");
  const status = panel.querySelector("#agentMapStatus");
  const plan = panel.querySelector("[data-map-plan]");
  const modeButtons = [...panel.querySelectorAll("[data-map-mode]")];
  const picker = panel.querySelector("#agentMapRun");
  const refresh = panel.querySelector('[data-map-action="refresh"]');
  const demoButton = panel.querySelector('[data-map-action="demo"]');
  const stepButton = panel.querySelector('[data-map-action="step"]');
  let mode = "defined";
  let selection = "switch";
  let runId = null;
  let demoIndex = null;
  let result = null;
  let loading = false;
  let fetchFailed = false;
  const activeRun = () => result?.runs.find((run) => run.id === runId);

  nodeList.innerHTML = Object.entries(components).map(([id, info]) => `
    <button type="button" class="agentMapNode" data-map-node="${id}" aria-pressed="false">
      <strong><bdi>${escapeHtml(info.name)}</bdi></strong>
      <small>${escapeHtml(info.role)}</small>
      <span data-map-node-status></span>
    </button>`).join("");
  const nodeButtons = new Map([...nodeList.children].map((button) => [button.dataset.mapNode, button]));

  function network() {
    return edges.map(([id, from, to, title, detail]) => {
        const run = activeRun();
        const active = demoIndex !== null && demo[demoIndex].links.includes(id);
        const count = result?.observations[id];
        const observed = mode === "observed" && count > 0 || mode === "run" && run?.connections.includes(id);
        const proposed = demoIndex !== null && (id === "contracts" || id === "join_contracts");
        const waiting = mode === "run" && id === "same_meeting" && run?.sameMeeting === "missing_identity";
        return { id, from, to, title, detail, proposed, observed, active, waiting, count };
      });
  }

  function drawEdges() {
    const rect = board.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    svg.setAttribute("viewBox", `0 0 ${rect.width} ${rect.height}`);
    svg.innerHTML = `<defs><marker id="agentMapArrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1 L7 4 L1 7" fill="none" stroke="context-stroke"/></marker></defs>` +
      network().map((edge) => {
        const from = nodeButtons.get(edge.from).getBoundingClientRect();
        const to = nodeButtons.get(edge.to).getBoundingClientRect();
        const a = { x: from.left + from.width / 2 - rect.left, y: from.bottom - rect.top };
        const b = { x: to.left + to.width / 2 - rect.left, y: to.top - rect.top - 2 };
        let d = `M${a.x},${a.y} C${a.x},${(a.y + b.y) / 2} ${b.x},${(a.y + b.y) / 2} ${b.x},${b.y}`;
        if (edge.id === "semantic" || edge.id === "main") {
          const x = to.left - rect.left - (edge.id === "semantic" ? 8 : 17);
          d = `M${from.left - rect.left},${from.top + from.height / 2 - rect.top} H${x} V${to.top + to.height / 2 - rect.top} H${to.left - rect.left - 2}`;
        }
        const classes = [edge.proposed ? "proposed" : "", edge.observed || edge.active ? "lit" : "", edge.waiting ? "waiting" : "", selection === edge.id ? "selected" : ""].join(" ");
        return `<path class="${classes}" d="${d}" marker-end="url(#agentMapArrow)" />`;
      }).join("");
  }

  function nodeState(id) {
    if (demoIndex !== null) {
      if (demo[demoIndex].nodes.includes(id)) return "active";
      if (demo.slice(0, demoIndex).some((step) => step.nodes.includes(id))) return "past";
      return demoIndex === 1 && id === "meeting_evidence" ? "waiting" : id === "contracts" ? "proposed" : null;
    }
    return mode === "run" ? activeRun()?.statuses[id] || "not_recorded" : null;
  }

  function edgeStatus(edge) {
    if (edge.active) return "בביצוע בהדמיה";
    if (edge.proposed) return "מוצע";
    if (mode === "observed") return result ? `${edge.count || 0} ריצות` : "אין מדגם";
    if (mode === "run") return edge.waiting ? "דולג אחרי המתנה" : edge.observed ? "תועד בריצה" : "לא תועד";
    return "קיים";
  }

  function renderPlan(operator) {
    if (!plan) return;
    plan.hidden = !operator;
    if (!operator) { plan.replaceChildren(); return; }
    const last = Math.max(1, ...operator.steps.map((step) => (step.startMs || 0) + (step.durationMs || 0)));
    const overlap = operator.overlaps.length
      ? operator.overlaps.slice(0, 6).map((entry) => entry.steps.map(stepName).join(" + ") + " · " + elapsed(entry.durationMs)).join(" | ")
      : "לא נמדדה חפיפה בין השלבים";
    const rows = operator.steps.map((step) => {
      const dependencies = step.after.length ? "ממתין ל־" + step.after.map(stepName).join(" ול־") : "ללא תלות";
      const wait = [dependencies, conditions[step.condition]].filter(Boolean).join(" · ");
      const start = Number.isFinite(step.startMs) ? Math.max(0, Math.min(100, step.startMs / last * 100)) : 0;
      const span = Number.isFinite(step.durationMs) ? Math.max(0, Math.min(100 - start, step.durationMs / last * 100)) : 0;
      const timing = step.durationMs === null ? statuses[step.status] || "לא נמדד" : elapsed(step.durationMs) + " · " + (statuses[step.status] || "הסתיים");
      return '<li><div><strong><bdi>' + escapeHtml(stepName(step.id)) + '</bdi></strong><p>' + escapeHtml(reasons[step.reason] || "") +
        '</p><small>' + escapeHtml(wait) + '</small></div><div class="agentMapPlanTiming"><small>' + escapeHtml(timing) +
        '</small><div class="agentMapPlanTrack" aria-hidden="true"><i style="--start:' + start + '%;--span:' + span + '%"></i></div></div></li>';
    }).join("");
    plan.innerHTML = '<header><h3>' + escapeHtml(routeName[operator.route] || "תכנית האופרייטור") + '</h3><p>' + escapeHtml(overlap) + '</p></header><ol>' + rows + '</ol>';
  }

  function render() {
    const run = activeRun();
    renderPlan(mode === "run" && run?.operator);
    for (const button of modeButtons) button.setAttribute("aria-pressed", String(button.dataset.mapMode === mode));
    picker.closest("label").hidden = mode !== "run";
    picker.disabled = !result?.runs.length;
    demoButton.hidden = mode !== "defined";
    demoButton.setAttribute("aria-pressed", String(demoIndex !== null));
    stepButton.hidden = demoIndex === null;
    stepButton.textContent = demoIndex === demo.length - 1 ? "מההתחלה" : "השלב הבא";
    status.textContent = demoIndex !== null ? demo[demoIndex].text : statusText(run);
    for (const [id, button] of nodeButtons) {
      const state = nodeState(id);
      button.dataset.state = state || "";
      button.setAttribute("aria-pressed", String(selection === id));
      button.querySelector("[data-map-node-status]").textContent = statuses[state] || "";
    }
    const connections = network();
    linkList.innerHTML = connections.map((edge) => `
      <li><button type="button" data-map-edge="${edge.id}" aria-pressed="${selection === edge.id}">
        <span>${escapeHtml(edge.title)}</span><small>${escapeHtml(edgeStatus(edge))}</small>
      </button></li>`).join("");

    const node = components[selection];
    const link = connections.find((edge) => edge.id === selection);
    if (node) {
      const completed = mode === "run" && run?.completedAt?.[selection];
      const span = mode === "run" && run?.comparison?.[{ meeting_evidence: "meeting", contracts: "contracts", main_agent: "main" }[selection]];
      const timing = span?.started && span.finished ? `משך מתועד · ${elapsed(Date.parse(span.finished) - Date.parse(span.started))}` : "";
      const dateDependency = selection === "meeting_evidence" && mode === "run" && run?.comparison?.meetingDate?.started
        ? "שליפת הפרוטוקול חיכתה לבדיקת תאריך הישיבה האחרונה." : "";
      inspector.innerHTML = `<h3><bdi>${escapeHtml(node.name)}</bdi></h3><p>${escapeHtml(node.detail)}</p>
        ${dateDependency ? `<p>${escapeHtml(dateDependency)}</p>` : ""}
        ${timing ? `<small>${escapeHtml(timing)}</small>` : ""}
        ${completed ? `<small>סיום מתועד · ${escapeHtml(dateText(completed))}</small>` : ""}`;
    } else if (link) {
      inspector.innerHTML = `<h3>${escapeHtml(link.title)}</h3><p>${escapeHtml(link.detail)}</p>
        <small>${escapeHtml(components[link.from].name)} ← ${escapeHtml(components[link.to].name)} · ${escapeHtml(edgeStatus(link))}</small>`;
    }
    drawEdges();
  }

  function statusText(run) {
    if (mode === "defined") return "חיבור החוזים פועל בצ׳אט ה־Lab בשאלות שמשוות בין ישיבה לחוזה.";
    if (loading) return "טוען ריצות צ׳אט מה־Lab…";
    if (fetchFailed) return "טעינת ריצות ה־Lab נכשלה. אפשר לנסות שוב.";
    if (!result?.runs.length) return "אין עדיין ריצות צ׳אט שמורות במדגם.";
    if (mode === "observed") return `עדויות מתוך ${result.runs.length} ריצות צ׳אט שמורות ב־Lab. המספר מציין כמה ריצות תיעדו כל חיבור.`;
    if (!run) return "בחר ריצה כדי לראות את החיבורים שתועדו בה.";
    if (run.comparison) {
      const { overlapMs, waitMs, lastBranch, meetingDate } = run.comparison;
      const overlap = overlapMs > 0 ? `הישיבות והחוזים רצו במקביל במשך ${elapsed(overlapMs)}.` : "אין חפיפה מתועדת בין הענפים.";
      const dateWait = meetingDate.started ? " בענף הישיבות, שליפת הפרוטוקול חיכתה לבדיקת תאריך הישיבה." : "";
      const last = components[lastBranch]?.name;
      const mainWait = waitMs !== null ? ` Main חיכה לשני הענפים ${elapsed(waitMs)}.${last ? ` ${last} הסתיים אחרון.` : ""}` : "";
      return overlap + dateWait + mainWait;
    }
    if (run.parallelGroups.length) return "תועדה הפעלה מקבילית · " + run.parallelGroups.map((group) => group.map((id) => components[id]?.name).filter(Boolean).join(" + ")).join(" · ");
    if (run.sameMeeting === "missing_identity") return "Meeting Evidence דולג כי לא זוהתה ישיבה אחת בוודאות.";
    if (run.sameMeeting === "handoff") return "תועדה תלות · Data Query אימת את הישיבה לפני הקריאה ל־Meeting Evidence.";
    return "בריצה הזאת לא תועדה הפעלה מקבילית בין הרכיבים המוצגים.";
  }

  async function load() {
    if (loading) return;
    loading = true;
    fetchFailed = false;
    refresh.disabled = true;
    render();
    try {
      result = await api("/api/lab/agent-map", { timeoutMs: 20_000 });
      const runs = result.runs;
      if (!runs.some((run) => run.id === runId)) runId = (runs.find((run) => run.operator) || runs.find((run) => run.sameMeeting) || runs[0])?.id ?? null;
      picker.replaceChildren(...runs.map((run) => new Option(dateText(run.date) + (run.operator ? " · " + routeName[run.operator.route] : run.comparison ? " · ישיבות וחוזים" : run.sameMeeting ? " · ישיבה וראיות" : ""), run.id)));
      if (runId !== null) picker.value = runId;
    } catch {
      fetchFailed = true;
    } finally {
      loading = false;
      refresh.disabled = false;
      render();
    }
  }

  picker.addEventListener("change", () => { runId = picker.value; render(); });
  panel.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const { mapMode, mapNode, mapEdge, mapAction } = button.dataset;
    if (mapAction === "refresh") return void load();
    if (mapMode) { mode = mapMode; demoIndex = null; }
    if (mapNode || mapEdge) selection = mapNode || mapEdge;
    if (mapAction === "demo") { demoIndex = demoIndex === null ? 0 : null; selection = "switch"; }
    if (mapAction === "step" && demoIndex !== null) demoIndex = (demoIndex + 1) % demo.length;
    render();
    if (mapEdge) linkList.querySelector('[aria-pressed="true"]')?.focus();
  });
  new ResizeObserver(drawEdges).observe(board);
  return { load };
}
