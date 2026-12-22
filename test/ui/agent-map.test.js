import { test, expect } from "@playwright/test";
import { buildSessionSetCookieHeader } from "../../src/auth.js";

test("Lab agent map separates recorded runs from the proposed parallel route", async ({ page, context, baseURL }) => {
  process.env.MAIN_AGENT_SESSION_SECRET = "playwright-test-session-secret";
  const cookie = buildSessionSetCookieHeader({ id: "a0000000-0000-4000-8000-000000000006", email: "qa@example.test" }).split(";")[0];
  const separator = cookie.indexOf("=");
  await context.addCookies([{ name: cookie.slice(0, separator), value: cookie.slice(separator + 1), url: baseURL }]);
  await page.route(/^https?:\/\/(?!localhost)/, (route) => route.abort("blockedbyclient"));
  const timestamp = "2026-12-03T18:00:00Z";
  const payload = {
    observations: { exact: 1, same_meeting: 1, contracts: 0 },
    runs: [{ id: "example", date: timestamp, sameMeeting: "handoff", parallelGroups: [],
      statuses: { data_query: "done", meeting_evidence: "done", main_agent: "skipped" },
      completedAt: { meeting_evidence: timestamp }, connections: ["exact", "same_meeting"] }]
  };
  await page.route("**/api/**", (route) => {
    const { pathname } = new URL(route.request().url());
    if (pathname === "/api/lab/agent-map") return route.fulfill({ json: payload });
    if (pathname === "/api/settings") return route.fulfill({ json: { retrieval: {}, secrets: {}, tools: {} } });
    return route.fulfill({ json: {} });
  });

  await page.goto("/#agentMap");
  const panel = page.locator("#agentMap");
  await panel.getByRole("button", { name: "קריאות שנצפו", exact: true }).click();
  await expect(panel.getByRole("status")).toContainText("1 ריצות");
  await expect(panel.getByRole("button", { name: /המתנה לאימות ישיבה/ })).toContainText("1 ריצות");
  await panel.getByRole("button", { name: "ריצה אחת", exact: true }).click();
  await expect(panel.getByRole("status")).toContainText("אימת את הישיבה לפני");
  await expect(panel.getByRole("button", { name: /Main.*דולג/ })).toBeVisible();

  await panel.getByRole("button", { name: "קשרים מוגדרים", exact: true }).click();
  await panel.getByRole("button", { name: "הדגם תזמור מוצע" }).click();
  await panel.getByRole("button", { name: "השלב הבא" }).click();
  await expect(panel.getByRole("status")).toContainText("במקביל");
  await expect(panel.locator("[data-map-node][data-state=active]")).toHaveCount(2);
  await expect(panel.locator("[data-map-node=meeting_evidence]")).toHaveAttribute("data-state", "waiting");

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(panel.getByRole("heading", { name: /מפת סוכנים/ })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});
