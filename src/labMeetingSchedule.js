import { readLabEvidenceRows } from "./subagents/contractsEvidence.js";
import { extractExplicitMeetingDate } from "./subagents/meeting.js";

const meeting = /פגיש[התוא]|ישיב[התוא]|\bmeetings?\b/iu;
const scheduling = /הקדמ|להקדי[םמ]|תיאו[םמ]|תואמ|לתא[םמ]|לקבוע|קביע[הת]|נקבע|נדח[הת]|דחיית|הוזז|\bschedul\w*\b|\breschedul\w*\b|\bpostpon\w*\b/iu;
const concluded = /התקיימ[הו]|נערכ[הו]|בוטל[הו]?|מבוטל|\b(?:was held|took place|cancelled|canceled)\b/iu;
const today = /להיום|\b(?:for )?today\b/iu;
const timeZoneDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Jerusalem", year: "numeric", month: "2-digit", day: "2-digit" });
const allowedSources = new Set(["whatsapp_analysis", "emails"]);

function unambiguousDate(text) {
  const tokens = text.match(/(?<!\d)(?:20\d{2}[-/.]\d{1,2}[-/.]\d{1,2}|\d{1,2}[-/.]\d{1,2}[-/.](?:20\d{2}|\d{2}))(?!\d)/gu) || [];
  if (!tokens.length) return null;
  const dates = new Set(tokens.map(extractExplicitMeetingDate));
  if (dates.size !== 1) return undefined;
  return dates.values().next().value;
}

function scheduledDate(row) {
  const title = String(row.title || "");
  const summary = String(row.summary || "");
  const description = `${title}\n${summary}`;
  if (!meeting.test(title) || !scheduling.test(description) || concluded.test(description)) return null;

  const titleDate = unambiguousDate(title);
  if (titleDate !== null) return titleDate || null;
  // Relative dates refer to the timestamp of the coordination message, never to the request date.
  if (today.test(title) || (today.test(summary) && scheduling.test(summary))) {
    const timestamp = Date.parse(row.primary_date);
    return Number.isFinite(timestamp) ? timeZoneDate.format(timestamp) : null;
  }
  return scheduling.test(summary) ? unambiguousDate(summary) || null : null;
}

export async function findLaterScheduledMeeting({ config, protocolDate, request }) {
  if (!protocolDate) return null;
  let rows;
  try {
    rows = await readLabEvidenceRows(config, "data_index", {
      select: "project_id,source_table,title,summary,primary_date",
      source_table: `in.(${[...allowedSources].join(",")})`,
      or: "(title.ilike.*פגיש*,title.ilike.*ישיב*,title.ilike.*meeting*)",
      order: "primary_date.desc.nullslast,id.desc", limit: "80"
    }, request);
  } catch {
    return null;
  }
  let latest = null;
  for (const row of rows) {
    if (!allowedSources.has(row.source_table)) continue;
    const date = scheduledDate(row);
    if (date && date > protocolDate && (!latest || date > latest.date)) {
      latest = { date, status: "scheduled_only", source: row.source_table === "emails" ? "email_coordination" : "whatsapp_coordination" };
    }
  }
  return latest;
}
