import { test, expect } from "@playwright/test";
import { buildSessionSetCookieHeader } from "../../src/auth.js";

test("Lab agent center filters agents, checks readiness, and opens the matching run and QA card", async ({ page, context, baseURL }) => {
  process.env.MAIN_AGENT_SESSION_SECRET = "playwright-test-session-secret";
  const cookie = buildSessionSetCookieHeader({ id: "a0000000-0000-4000-8000-000000000006", email: "qa@example.test" }).split(";")[0];
  const separator = cookie.indexOf("=");
  await context.addCookies([{ name: cookie.slice(0, separator), value: cookie.slice(separator + 1), url: baseURL }]);
  await page.route(/^https?:\/\/(?!localhost)/, (route) => route.abort("blockedbyclient"));
  const date = "2026-12-02T19:00:00Z";
  const run = {
    id: "42", created_at: date, user_message: "מה החשבונית האחרונה?",
    workflow_log: {
      nodes: [
        { id: "classifier", label: "Smart Classifier", status: "done", kind: "ai" },
        { id: "data_query", label: "Data Query Agent", status: "done", kind: "database" }
      ],
      edges: [{ from: "classifier", to: "data_query" }]
    }, run_events: []
  };
  const agents = [
    { id: "classifier", nodeId: "classifier", name: "Classifier", role: "סיווג שאלה", probe: "זמינות המודל", model: "example/model", enabled: true, runs: [] },
    { id: "data_query", nodeId: "data_query", name: "Data Query", role: "שליפת נתונים", probe: "גישה לאינדקס", model: null, enabled: true,
      runs: [{ id: "42", date, status: "done", providerMs: null, tokens: null }] }
  ];
  const requests = [];
  await page.route("**/api/**", (route) => {
    const url = new URL(route.request().url());
    const method = route.request().method();
    requests.push({ path: url.pathname, method, body: route.request().postDataJSON() });
    if (url.pathname === "/api/lab/agent-center") {
      if (method === "POST") return route.fulfill({ json: { status: "ok", checkedAt: date } });
      if (url.searchParams.get("runId") === "42") return route.fulfill({ json: { run } });
      return route.fulfill({ json: { agents, sampledRuns: 1 } });
    }
    if (url.pathname === "/api/run-history") return route.fulfill({ json: { runs: [run] } });
    if (url.pathname === "/api/lab/meeting-operator") {
      const variant = {
        status: "complete", durationMs: 500, modelCalls: 0, tokens: 0, sourceCount: 1,
        answer: "תשובת ההשוואה", sources: [{ title: "מסמך בדיקה", url: "https://example.test/meeting" }],
        steps: [{ id: "data_query", status: "done", durationMs: 270 }]
      };
      return route.fulfill({ json: {
        plan: { route: "exact", steps: [{ id: "data_query", after: [] }] },
        baseline: { ...variant, modelCalls: 1 }, pilot: variant
      } });
    }
    if (url.pathname === "/api/settings") return route.fulfill({ json: { retrieval: {}, secrets: {}, tools: {} } });
    if (url.pathname === "/api/qa/messages" && url.searchParams.get("messageId") === "42") {
      return route.fulfill({ json: { messages: [{ ...run, ai_response: "תשובת בדיקה" }] } });
    }
    return route.fulfill({ json: {} });
  });

  await page.goto("/#agentCenter");
  const panel = page.locator("#agentCenter");
  await expect(panel.getByRole("heading", { name: /מרכז סוכנים/ })).toBeVisible();
  await expect(panel.getByRole("button", { name: "Classifier" })).toBeVisible();
  await panel.getByRole("button", { name: "פתח הגדרות" }).click();
  await expect(page.locator("#agent-settings-classifier")).toBeFocused();
  await page.locator('.tab[data-tab="agentCenter"]').click();

  await panel.getByRole("searchbox").fill("Data Query");
  await expect(panel.getByRole("button", { name: "Classifier" })).toHaveCount(0);
  await panel.getByRole("button", { name: "בדוק כשירות" }).click();
  await expect(panel.locator("#agentCenterStatus")).toContainText("עבר בדיקה");
  await expect(panel.getByRole("cell", { name: /עבר בדיקה/ })).toBeVisible();
  expect(requests).toContainEqual({ path: "/api/lab/agent-center", method: "POST", body: { agentId: "data_query" } });

  await panel.getByRole("button", { name: "פתח ב־Workflow" }).click();
  await expect(page.locator("#workflow.active #workflowInspector")).toContainText("Data Query Agent");
  await page.locator('.tab[data-tab="agentCenter"]').click();
  await panel.getByRole("button", { name: "פתח ב־QA" }).click();
  await expect(page.locator("#qa.active .qaCard")).toContainText(run.user_message);

  await page.locator('.tab[data-tab="agentCenter"]').click();
  await panel.getByLabel("שאלה על ישיבות").fill("כמה ישיבות היו?");
  await panel.getByRole("button", { name: "הרץ השוואה עם האופרייטור" }).click();
  await expect(panel.getByRole("heading", { name: "התוכנית · נתון מדויק" })).toBeVisible();
  await expect(panel.getByRole("link", { name: "מסמך בדיקה" }).first()).toHaveAttribute("href", "https://example.test/meeting");
  expect(requests).toContainEqual({ path: "/api/lab/meeting-operator", method: "POST", body: { question: "כמה ישיבות היו?" } });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#agentCenter");
  await expect(panel.getByRole("button", { name: "Data Query" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});
