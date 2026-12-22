import assert from "node:assert/strict";
import { bodyOf, fakeReq, fakeRes, installFakeFetch, jsonResponse } from "./support/handler-harness.js";
import {
  clearCompanyDbMetaCache,
  companyDbConnection,
  normalizeCompanyDbUrl,
  readCompanyDbHeaders,
  verifyCompanyDbAgainstMeta
} from "../src/companyDb.js";
import { getConfig } from "../src/config.js";
import { contentSupabaseConfig } from "../src/supabase.js";

// The rule: everything main-agent does for a Project reads and writes ONLY
// that Project's own Company DB, named by the authenticated caller's
// x-content-supabase-* headers. Never another Company's DB, never a global
// content DB (CONTENT_SUPABASE_*), never the App DB as content, and never the
// global Data Query service account. No Company DB → refused, no DB call.

const PROJECT_A = "11111111-1111-4111-8111-111111111111";
const PROJECT_B = "22222222-2222-4222-8222-222222222222";
const KAPAIM_PROJECT = "33333333-3333-4333-8333-333333333333";
const COMPANY_A = "https://company-a.supabase.test";
const COMPANY_B = "https://company-b.supabase.test";
const KAPAIM = "https://kapaim.supabase.test";
const GLOBAL_CONTENT = "https://global-content.supabase.test";
const APP_DB = "https://app-db.supabase.test";
const META_DB = "https://meta.supabase.test";
const BIDOC_SECRET = "test-bidoc-secret";
const INGEST_SECRET = "test-ingest-secret";
const GLOBAL_DQ_TOKEN = "global-data-query-token";

const TEST_ENV = {
  VERCEL: "1",
  BIDOC_API_SECRET: BIDOC_SECRET,
  INGEST_API_SECRET: INGEST_SECRET,
  SUPABASE_URL: APP_DB,
  SUPABASE_SERVICE_ROLE_KEY: "app-db-key",
  OPENROUTER_API_KEY: "sk-or-test-key",
  // Leftover global content / Data Query configuration must be ignored.
  CONTENT_SUPABASE_URL: GLOBAL_CONTENT,
  CONTENT_SUPABASE_SERVICE_ROLE_KEY: "global-content-key",
  DATA_QUERY_SUPABASE_READ_ACCESS_TOKEN: GLOBAL_DQ_TOKEN,
  DATA_QUERY_SUPABASE_SERVICE_EMAIL: "global-dq@example.invalid",
  DATA_QUERY_SUPABASE_SERVICE_PASSWORD: "global-dq-password",
  META_SUPABASE_URL: undefined,
  META_SUPABASE_SERVICE_ROLE_KEY: undefined
};

function companyHeaders({ url = COMPANY_A, key = "company-a-key", projectId = PROJECT_A, secret = BIDOC_SECRET, extra = {} } = {}) {
  return {
    host: "main-agent.test",
    "content-type": "application/json",
    ...(secret ? { "x-bidoc-api-secret": secret } : {}),
    ...(url !== null ? { "x-content-supabase-url": url } : {}),
    ...(key !== null ? { "x-content-supabase-key": key } : {}),
    ...(projectId ? { "x-project-id": projectId } : {}),
    ...extra
  };
}

const dbOrigins = (calls) => [...new Set(calls.map((call) => call.origin).filter((origin) => origin.includes("supabase.test")))];

let serverModule = null;
let savedEnv = null;

async function withServer(fn, { route } = {}) {
  if (!savedEnv) {
    savedEnv = {};
    for (const [key, value] of Object.entries(TEST_ENV)) {
      savedEnv[key] = process.env[key];
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
  const fake = installFakeFetch(route);
  try {
    // Imported lazily, under the fake network, with VERCEL set so it does not listen.
    serverModule ||= await import("../src/server.js");
    return await fn({ handler: serverModule.default, calls: fake.calls, server: serverModule });
  } finally {
    fake.restore();
  }
}

function restoreEnv() {
  if (!savedEnv) return;
  for (const [key, value] of Object.entries(savedEnv)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  savedEnv = null;
}

async function request(handler, options) {
  const res = fakeRes();
  await handler(fakeReq(options), res);
  return { status: res.statusCode, body: bodyOf(res) };
}

function assertOnlyCompanyDb(calls, origin, label) {
  const origins = dbOrigins(calls);
  assert.ok(origins.length > 0, `${label}: expected at least one Company DB call`);
  for (const other of origins) {
    assert.equal(other, origin, `${label}: contacted ${other}; only ${origin} is allowed (a Project request has no MAIN connection)`);
  }
  assert.ok(!origins.includes(GLOBAL_CONTENT), `${label}: never the global content DB`);
  assert.ok(!origins.includes(COMPANY_B), `${label}: never another Company DB`);
  assert.ok(!origins.includes(APP_DB), `${label}: never MAIN`);
}

export function registerCompanyDbIsolationTests(test) {
  test("company db: the connection comes only from the request; no global or App DB fallback", () => {
    const global = getConfig();
    assert.equal(global.contentSource.supabaseUrl, "");
    assert.equal(global.contentSource.supabaseServiceRoleKey, "");
    assert.throws(() => contentSupabaseConfig(global), (error) => error.code === "company_db_required" && error.status === 400);
    assert.throws(() => companyDbConnection({ supabaseUrl: APP_DB, supabaseServiceRoleKey: "app-key", contentSource: {} }), (error) => error.code === "company_db_required");
    assert.equal(companyDbConnection({ contentSource: { supabaseUrl: `${COMPANY_A}/`, supabaseServiceRoleKey: "k" } }).supabaseUrl, COMPANY_A);
    assert.equal(normalizeCompanyDbUrl("ftp://company"), "");
    assert.equal(normalizeCompanyDbUrl("not a url"), "");
    assert.deepEqual(readCompanyDbHeaders({ headers: { "x-content-supabase-url": COMPANY_A, "x-content-supabase-key": "k" } }), { supabaseUrl: COMPANY_A, supabaseServiceRoleKey: "k" });
    assert.equal(readCompanyDbHeaders({ headers: { "x-content-supabase-url": COMPANY_A, "x-content-supabase-key": "" } }), null);
    assert.equal(readCompanyDbHeaders({ headers: { "x-content-supabase-url": "", "x-content-supabase-key": "k" } }), null);
    assert.equal("dataQueryReadAccessToken" in global, false);
  });

  test("company db: a request without its Company DB or Project is refused before any database call", async () => {
    await withServer(async ({ handler, calls }) => {
      const before = calls.length;
      const missingKey = await request(handler, { url: "/api/timeline/events", method: "GET", headers: companyHeaders({ key: null }) });
      assert.equal(missingKey.status, 400);
      assert.equal(missingKey.body.error, "company_db_required");
      const missingProject = await request(handler, { url: "/api/subagents/alert", headers: companyHeaders({ projectId: null }), body: { query: "x" } });
      assert.equal(missingProject.status, 400);
      assert.equal(missingProject.body.error, "company_db_required");
      const badUrl = await request(handler, { url: "/api/index/run", headers: companyHeaders({ url: "not-a-url" }), body: { dryRun: true } });
      assert.equal(badUrl.status, 400);
      const noHeaders = await request(handler, { url: "/api/chat", headers: { host: "main-agent.test" }, body: { message: "hi" } });
      assert.ok([400, 401].includes(noHeaders.status), `no-header chat is refused (${noHeaders.status})`);
      assert.equal(dbOrigins(calls.slice(before)).filter((origin) => origin !== APP_DB).length, 0, "no Company/global DB call");
      assert.equal(calls.slice(before).filter((call) => call.origin !== APP_DB).length, 0, "no call at all besides settings");
    });
  });

  test("company db: the Lab comparison question still uses only Company DB in Project chat", async () => {
    await withServer(async ({ handler, calls }) => {
      const message = "מה התאריך של הישיבה האחרונה בפרויקט ומה הוחלט בה לגבי עיכוב בלוח הזמנים? השווה את ההחלטה לסעיף הארכת משך הביצוע בחוזה, וציין מקור נפרד לפרוטוקול ולסעיף החוזה. אם אין מקור מאומת לאחד מהם, ציין זאת.";
      const response = await request(handler, {
        url: "/api/chat", headers: companyHeaders(), body: { message, labChatComparison: true }
      });
      assert.equal(response.status, 200);
      assertOnlyCompanyDb(calls, COMPANY_A, "mixed question in Project chat");
      assert.doesNotMatch(JSON.stringify(response.body), /lab_comparison|lab_contract_evidence/);
      assert.ok(!calls.some((call) => new URL(call.url).searchParams.get("source_table")?.includes("contracts_documents")));
      assert.ok(!calls.some((call) => JSON.stringify(call.body).includes("the two Lab tool results")));
    });
  });

  test("company db: explicit Knowledge Base chat reads only the requested Project's eligible Files", async () => {
    const member = {
      project_id: PROJECT_A,
      file_id: 99,
      revision: "a".repeat(64),
      title: "מפרט הריסה",
      content: "מפרט לעבודות הריסה באנגל 6. בפרק זה מבוא כללי לפרויקט.",
      score: 0.9
    };
    const fence = "בתחילת עבודות ההריסה יש להציב גדר איסכורית בגובה 2.2 מטר.";
    // PostgreSQL measures these indexed passages in Unicode characters.
    const boundary = "🧱".repeat(1600 - Array.from(fence).length);
    const citation = "/api/file-center/knowledge-base/original";
    let matching = true;
    let rpcAvailable = true;
    await withServer(async ({ handler, calls }) => {
      const scopedPath = "/api/chat/project-knowledge-base";
      const ask = (message, headers = companyHeaders({ extra: { "x-bidoc-knowledge-base-origin": "https://app.bidoc.ai" } })) => request(handler, {
        url: scopedPath,
        headers,
        body: {
          projectId: PROJECT_A,
          sessionId: `bidoc:${PROJECT_A}:scoped`,
          message,
          deepResearch: true,
          attachments: [{ name: "private mail", content: "ATTACHMENT SECRET" }],
          prebuiltDashboardContext: { mode: "dashboard-answer", brief: "DASHBOARD SECRET" }
        }
      });

      const found = await ask("איזה סוג גידור ובאיזה גובה נדרש בתחילת עבודות ההריסה באנגל 6?");
      assert.equal(found.status, 200, JSON.stringify(found.body));
      assert.match(found.body.answer, /גדר איסכורית בגובה 2\.2 מטר/);
      assert.equal(found.body.runTrace.totals.calls, 1);
      assert.equal(found.body.sources.length, 1);
      const source = new URL(found.body.sources[0].url);
      assert.equal(source.pathname, citation);
      assert.equal(source.searchParams.get("project_id"), PROJECT_A);
      assert.equal(source.searchParams.get("file_id"), "99");
      assert.equal(source.searchParams.get("revision"), member.revision);
      assertOnlyCompanyDb(calls, COMPANY_A, "explicit Knowledge Base chat");
      const dbCalls = calls.filter((call) => call.origin === COMPANY_A);
      assert.deepEqual(dbCalls.map((call) => new URL(call.url).pathname), ["/rest/v1/rpc/search_project_knowledge_files"]);
      assert.equal(dbCalls[0].body.p_project_id, PROJECT_A);
      const completion = calls.find((call) => call.url.endsWith("/chat/completions"));
      assert.ok(completion, "the existing Main Agent synthesizes the answer");
      const synthesis = JSON.stringify(completion.body);
      const evidence = JSON.parse(completion.body.messages.at(-1).content).retrieval_context.records;
      assert.equal(evidence.length, 1);
      assert.match(evidence[0].evidence_excerpt, /מבוא כללי לפרויקט/);
      assert.ok(evidence[0].evidence_excerpt.includes(fence), "retain the clause near the end of the second ranked passage");
      assert.match(evidence[0].evidence_excerpt, /The fence stays in place throughout demolition/);
      assert.doesNotMatch(synthesis, /FOURTH PASSAGE/);
      assert.doesNotMatch(synthesis, /ATTACHMENT SECRET|DASHBOARD SECRET|ORDINARY PROJECT SECRET/);

      matching = false;
      const afterMatch = calls.length;
      const empty = await ask("חפש במאגר הידע את גובה הדלת");
      assert.equal(empty.status, 200);
      assert.match(empty.body.answer, /לא נמצאו/);
      assert.deepEqual(empty.body.sources, []);
      assert.ok(!calls.slice(afterMatch).some((call) => call.url.endsWith("/chat/completions")));

      rpcAvailable = false;
      const beforeUnavailable = calls.length;
      const unavailable = await ask("Search the Knowledge Base for doors");
      assert.equal(unavailable.status, 200);
      assert.match(unavailable.body.answer, /No matching Files/);
      assert.deepEqual(unavailable.body.sources, []);
      assert.deepEqual(calls.slice(beforeUnavailable).map(call => new URL(call.url).pathname), [
        "/rest/v1/rpc/search_project_knowledge_files"
      ]);

      const afterEmpty = calls.length;
      const invalid = await ask("Search the Knowledge Base for doors", companyHeaders({ projectId: PROJECT_B }));
      assert.equal(invalid.status, 400);
      assert.equal(invalid.body.error, "project_mismatch");
      assert.deepEqual(calls.slice(afterEmpty), []);
    }, {
      route: (call) => {
        if (call.url.endsWith("/rest/v1/rpc/search_project_knowledge_files")) {
          return rpcAvailable
            ? jsonResponse(matching ? [
                member,
                member,
                { ...member, content: boundary + fence },
                { ...member, content: "The fence stays in place throughout demolition." },
                { ...member, content: "FOURTH PASSAGE" }
              ] : [])
            : jsonResponse({ code: "PGRST202", message: "Function missing from schema cache" }, 404);
        }
        if (call.origin === COMPANY_A) return jsonResponse([{ content: "ORDINARY PROJECT SECRET" }]);
        if (call.url.endsWith("/chat/completions")) {
          return jsonResponse({
            choices: [{ finish_reason: "stop", message: { content: `${fence} [Source: S1]` } }],
            usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 }
          });
        }
        return null;
      }
    });
  });

  test("company db: Project A's retrieval, alerts, indexing and schedule alert-scan touch only Company A", async () => {
    await withServer(async ({ handler, calls }) => {
      let start = calls.length;
      const timeline = await request(handler, { url: "/api/timeline/events?limit=5", method: "GET", headers: companyHeaders() });
      assert.equal(timeline.status, 200, JSON.stringify(timeline.body));
      assertOnlyCompanyDb(calls.slice(start), COMPANY_A, "timeline");
      assert.ok(calls.slice(start).filter((call) => call.origin === COMPANY_A).every((call) => call.url.includes(`project_id=eq.${PROJECT_A}`)));

      start = calls.length;
      await request(handler, { url: "/api/subagents/alert", headers: companyHeaders(), body: { query: "open alerts" } });
      assertOnlyCompanyDb(calls.slice(start), COMPANY_A, "alerts");
      const alertRpc = calls.slice(start).find((call) => call.url.includes("/rest/v1/rpc/"));
      assert.equal(alertRpc.body.project_id_filter, PROJECT_A);

      start = calls.length;
      const index = await request(handler, { url: "/api/index/run", headers: companyHeaders({ secret: INGEST_SECRET }), body: { dryRun: true, tables: ["emails"], limit: 5 } });
      assert.equal(index.status, 200, JSON.stringify(index.body));
      assertOnlyCompanyDb(calls.slice(start), COMPANY_A, "indexing");

      start = calls.length;
      await request(handler, { url: "/api/schedule/alert-scan", headers: companyHeaders({ secret: INGEST_SECRET }), body: { projectId: PROJECT_A } });
      assertOnlyCompanyDb(calls.slice(start), COMPANY_A, "schedule alert-scan");
    });
  });

  test("company db: schedule alert-scan waits for a distinct schedule and retires baseline alerts", async () => {
    const baseline = { file_id: "baseline", uploaded_at: "2026-11-25", relevancy_date: "2026-11-24" };
    const copy = { ...baseline, file_id: "reupload", uploaded_at: "2026-11-26" };
    const revision = { file_id: "revision", uploaded_at: "2026-11-27", relevancy_date: "2026-11-27" };
    const task = { task_uid: 1, task_name: "Finish work", start_date: "2026-11-01", finish_date: "2026-11-20", percent_complete: 20 };
    let files = [baseline];
    let activeAlerts = [];
    await withServer(async ({ handler, calls }) => {
      const scan = async (asOf) => {
        const start = calls.length;
        const answer = await request(handler, {
          url: "/api/schedule/alert-scan", headers: companyHeaders({ secret: INGEST_SECRET }),
          body: { projectId: PROJECT_A, asOf }
        });
        assert.equal(answer.status, 200, JSON.stringify(answer.body));
        assertOnlyCompanyDb(calls.slice(start), COMPANY_A, "schedule alert-scan");
        return answer.body;
      };

      const first = await scan("2026-11-25");
      assert.equal(first.created, 0);
      assert.ok(first.snapshot.inserted > 0);
      activeAlerts = [
        { id: "historical-summary", activity_key: "__bootstrap_summary__", baselined: false },
        { id: "baseline-reminder", activity_key: "gantt:baseline:1", baselined: false },
        { id: "existing-hidden", activity_key: "gantt:baseline:2", baselined: true }
      ];
      const repeated = await scan("2026-11-26");
      assert.equal(repeated.created, 0);
      assert.equal(repeated.resolved, 2);
      assert.deepEqual(activeAlerts.map(({ id }) => id), ["existing-hidden"]);

      files = [copy, baseline];
      const duplicate = await scan("2026-11-27");
      assert.equal(duplicate.created, 0);
      assert.equal(duplicate.resolved, 0);
      assert.equal(duplicate.updated, 0);

      // The revision changes only the second page. A copy of the revision
      // should still compare with the distinct baseline farther back.
      const revisionCopy = { ...revision, file_id: "revision-copy", uploaded_at: "2026-11-28" };
      files = [revisionCopy, revision, copy, baseline];
      activeAlerts = [];
      const compared = await scan("2026-11-28");
      assert.equal(compared.isBootstrap, false);
      assert.ok(compared.created > 0);
      assert.ok(activeAlerts.every((alert) => alert.baselined === false));
    }, { route: ({ url, method, body }) => {
      const target = new URL(url);
      switch (target.pathname) {
        case "/rest/v1/projects":
          return jsonResponse([{ id: PROJECT_A, is_active: true }]);
        case "/rest/v1/gantt_files":
          return jsonResponse(files);
        case "/rest/v1/gantt_tasks": {
          const file_id = target.searchParams.get("file_id").slice(3);
          const offset = Number(target.searchParams.get("offset"));
          const revised = file_id.startsWith("revision");
          const rows = [
            { ...task, file_id },
            { ...task, file_id, task_uid: 2, percent_complete: revised ? 30 : 20 }
          ];
          return jsonResponse(rows.slice(offset, offset + 1), 200, { "Content-Range": `${offset}-${offset}/2` });
        }
        case "/rest/v1/schedule_indicator_snapshots":
          return method === "POST" ? jsonResponse(body.map((row, index) => ({ ...row, id: `snapshot-${index}` }))) : jsonResponse([]);
        case "/rest/v1/schedule_alerts":
          if (method === "POST") activeAlerts.push(...body);
          if (method === "PATCH") {
            assert.equal(body.lifecycle_status, "resolved");
            assert.equal(body.baselined, true);
            const alertId = target.searchParams.get("id").slice(3);
            activeAlerts = activeAlerts.filter(({ id }) => id !== alertId);
          }
          return jsonResponse(activeAlerts);
        default:
          return null;
      }
    } });
  });

  test("company db: chat for Project A reads only Company A and never MAIN", async () => {
    await withServer(async ({ handler, calls }) => {
      const start = calls.length;
      const chat = await request(handler, {
        url: "/api/chat",
        headers: companyHeaders(),
        body: { message: "What happened with the concrete pour last week?", sessionId: `bidoc:${PROJECT_A}:s1`, projectId: PROJECT_A }
      });
      assert.equal(chat.status, 200, JSON.stringify(chat.body).slice(0, 400));
      assertOnlyCompanyDb(calls.slice(start), COMPANY_A, "chat");
    });
  });

  test("company db: Data Query runs on the request Company DB only and never sends the global service-account token", async () => {
    await withServer(async ({ handler, calls }) => {
      const start = calls.length;
      const result = await request(handler, {
        url: "/api/subagents/data-query",
        headers: companyHeaders(),
        body: { question: "How many alerts are there?", projectId: PROJECT_A }
      });
      assert.ok([200, 400].includes(result.status), JSON.stringify(result.body).slice(0, 400));
      const dbCalls = calls.slice(start).filter((call) => call.origin.includes("supabase.test"));
      assert.ok(dbCalls.length > 0, "Data Query read the Company DB");
      assertOnlyCompanyDb(calls.slice(start), COMPANY_A, "data query");
      for (const call of dbCalls) {
        assert.notEqual(call.headers.Authorization, `Bearer ${GLOBAL_DQ_TOKEN}`);
        assert.equal(call.headers.apikey, "company-a-key");
        assert.ok(!call.url.includes("/auth/v1/token"), "no service-account login");
      }
    });
  });

  test("company db: two Projects in two Companies never share a connection", async () => {
    await withServer(async ({ handler, calls }) => {
      let start = calls.length;
      await request(handler, { url: "/api/timeline/events?limit=5", method: "GET", headers: companyHeaders({ url: COMPANY_B, key: "company-b-key", projectId: PROJECT_B }) });
      const bOrigins = dbOrigins(calls.slice(start)).filter((origin) => origin !== APP_DB);
      assert.deepEqual(bOrigins, [COMPANY_B]);
      start = calls.length;
      await request(handler, { url: "/api/timeline/events?limit=5", method: "GET", headers: companyHeaders() });
      assert.deepEqual(dbOrigins(calls.slice(start)).filter((origin) => origin !== APP_DB), [COMPANY_A]);
    });
  });

  test("company db: an RPC without the Project filter fails closed and is never retried unfiltered", async () => {
    const route = (call) => call.url.includes("/rest/v1/rpc/") && call.origin === COMPANY_A
      ? jsonResponse({ code: "PGRST202", message: "Could not find the function public.match_alerts(project_id_filter) in the schema cache" }, 404)
      : null;
    await withServer(async ({ handler, calls }) => {
      const start = calls.length;
      const result = await request(handler, { url: "/api/subagents/alert", headers: companyHeaders(), body: { query: "open alerts" } });
      assert.equal(result.body.ok, false);
      assert.match(result.body.error, /Search function out of date for this Company DB/);
      const rpcCalls = calls.slice(start).filter((call) => call.url.includes("/rest/v1/rpc/"));
      assert.equal(rpcCalls.length, 1);
      assert.equal(rpcCalls[0].body.project_id_filter, PROJECT_A);
    }, { route });
  });

  test("company db: a Kapaim-shaped request with its own Company DB headers still works", async () => {
    const indexRow = {
      id: "k1", created_at: "2026-06-01T08:00:00Z", primary_date: "2026-06-01T10:00:00Z", title: "Kapaim pour",
      source_table: "emails", source_id: "m1", project_id: KAPAIM_PROJECT
    };
    const route = (call) => call.origin === KAPAIM && call.url.includes("/rest/v1/data_index?") ? jsonResponse([indexRow]) : null;
    await withServer(async ({ handler, calls }) => {
      const start = calls.length;
      const headers = companyHeaders({
        url: KAPAIM,
        key: "kapaim-key",
        projectId: KAPAIM_PROJECT,
        extra: { "x-index-table": "data_index", "x-alerts-table": "alerts", "x-hybrid-rpc-name": "hybrid_match_data_index" }
      });
      const timeline = await request(handler, { url: "/api/timeline/events?limit=5", method: "GET", headers });
      assert.equal(timeline.status, 200, JSON.stringify(timeline.body));
      assert.deepEqual(timeline.body.events.map((event) => event.id), ["k1"]);
      const alerts = await request(handler, { url: "/api/subagents/alert", headers, body: { query: "open alerts" } });
      assert.notEqual(alerts.status, 400);
      assertOnlyCompanyDb(calls.slice(start), KAPAIM, "kapaim");
      const index = calls.slice(start).find((call) => call.url.includes("/rest/v1/data_index?"));
      assert.match(index.url, new RegExp(`project_id=eq.${KAPAIM_PROJECT}`));
    }, { route });
  });

  test("company db: routes that touch Project data need a Company DB; MAIN-only and settings routes do not", async () => {
    await withServer(async ({ server }) => {
      for (const path of ["/api/chat", "/api/timeline/events", "/api/graph", "/api/insights/analyze", "/api/subagents/data-query",
        "/api/subagents/alert", "/api/index/run", "/api/schedule/alert-scan", "/api/graph/enrich",
        "/api/tools/meetings/test", "/api/messages/abc/annotate", "/api/some-new-route"]) {
        assert.equal(server.routeNeedsCompanyDb(path), true, path);
      }
      for (const path of ["/api/auth/login", "/api/sessions", "/api/run-history", "/api/delay-claims", "/api/settings/schedule-assignment-agent/dry-run", "/api/settings",
        "/api/knowledge/documents", "/api/contracts/extract", "/api/qa/runs", "/api/runs/r1/events"]) {
        assert.equal(server.routeNeedsCompanyDb(path), false, path);
      }
    });
  });

  test("company db: optional Meta DB cross-check refuses a Company DB that is not the Project's own", async () => {
    const env = { META_SUPABASE_URL: META_DB, META_SUPABASE_SERVICE_ROLE_KEY: "meta-key" };
    const metaFetch = (overrides = {}) => async (url) => {
      const parsed = new URL(String(url));
      if (overrides.down) return jsonResponse({ message: "down" }, 503);
      if (parsed.pathname.endsWith("/projects")) return jsonResponse(parsed.searchParams.get("id") === `eq.${PROJECT_A}` ? [{ company_id: "company-a" }] : []);
      if (parsed.pathname.endsWith("/companies")) return jsonResponse([{ supabase_url: COMPANY_A }]);
      if (parsed.pathname.endsWith("/company_credentials")) return jsonResponse([{ supabase_service_role_key: "company-a-key" }]);
      return jsonResponse([], 404);
    };
    clearCompanyDbMetaCache();
    assert.deepEqual(await verifyCompanyDbAgainstMeta({ projectId: PROJECT_A, connection: { supabaseUrl: COMPANY_A, supabaseServiceRoleKey: "x" }, env: {} }), { checked: false });
    const ok = await verifyCompanyDbAgainstMeta({ projectId: PROJECT_A, connection: { supabaseUrl: COMPANY_A, supabaseServiceRoleKey: "company-a-key" }, env, fetchImpl: metaFetch() });
    assert.equal(ok.checked, true);
    await assert.rejects(
      verifyCompanyDbAgainstMeta({ projectId: PROJECT_A, connection: { supabaseUrl: COMPANY_B, supabaseServiceRoleKey: "company-a-key" }, env, fetchImpl: metaFetch() }),
      (error) => error.code === "company_db_mismatch" && error.status === 403
    );
    await assert.rejects(
      verifyCompanyDbAgainstMeta({ projectId: PROJECT_A, connection: { supabaseUrl: COMPANY_A, supabaseServiceRoleKey: "company-b-key" }, env, fetchImpl: metaFetch() }),
      (error) => error.code === "company_db_mismatch"
    );
    await assert.rejects(
      verifyCompanyDbAgainstMeta({ projectId: PROJECT_B, connection: { supabaseUrl: COMPANY_A, supabaseServiceRoleKey: "company-a-key" }, env, fetchImpl: metaFetch() }),
      (error) => error.code === "company_db_mismatch"
    );
    clearCompanyDbMetaCache();
    await assert.rejects(
      verifyCompanyDbAgainstMeta({ projectId: PROJECT_A, connection: { supabaseUrl: COMPANY_A, supabaseServiceRoleKey: "company-a-key" }, env, fetchImpl: metaFetch({ down: true }) }),
      (error) => error.code === "company_db_unverified" && error.status === 503
    );
  });

  test("company db: with the Meta DB configured, the HTTP gate refuses a mismatched Company DB before reading it", async () => {
    const route = (call) => {
      if (call.origin !== META_DB) return null;
      const parsed = new URL(call.url);
      if (parsed.pathname.endsWith("/projects")) return jsonResponse([{ company_id: "company-a" }]);
      if (parsed.pathname.endsWith("/companies")) return jsonResponse([{ supabase_url: COMPANY_A }]);
      if (parsed.pathname.endsWith("/company_credentials")) return jsonResponse([{ supabase_service_role_key: "company-a-key" }]);
      return jsonResponse([], 404);
    };
    await withServer(async ({ handler, calls }) => {
      process.env.META_SUPABASE_URL = META_DB;
      process.env.META_SUPABASE_SERVICE_ROLE_KEY = "meta-key";
      clearCompanyDbMetaCache();
      try {
        let start = calls.length;
        const refused = await request(handler, { url: "/api/timeline/events?limit=5", method: "GET", headers: companyHeaders({ url: COMPANY_B, key: "company-b-key" }) });
        assert.equal(refused.status, 403);
        assert.equal(refused.body.error, "company_db_mismatch");
        assert.equal(calls.slice(start).some((call) => call.origin === COMPANY_B), false, "the mismatched Company DB is never read");
        start = calls.length;
        const allowed = await request(handler, { url: "/api/timeline/events?limit=5", method: "GET", headers: companyHeaders() });
        assert.equal(allowed.status, 200);
        assert.ok(calls.slice(start).some((call) => call.origin === COMPANY_A));
      } finally {
        delete process.env.META_SUPABASE_URL;
        delete process.env.META_SUPABASE_SERVICE_ROLE_KEY;
        clearCompanyDbMetaCache();
        restoreEnv();
      }
    }, { route });
  });
}
