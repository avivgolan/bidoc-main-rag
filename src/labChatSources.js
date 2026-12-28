import { isLabEvidenceRequest, readLabEvidenceRows } from "./subagents/contractsEvidence.js";

export function labSourceUrl(value) {
  if (typeof value !== "string" || /[\u0000-\u001f\u007f]/.test(value)) return null;
  try {
    const url = new URL(value);
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) return null;
    return url.href;
  } catch {
    return null;
  }
}

export async function labMeetingSources(config, evidence, { hebrew, request } = {}) {
  if (!isLabEvidenceRequest(config)) return [];
  const ids = [...new Set(evidence.map((item) => item.attachment_id)
    .filter((id) => typeof id === "string" && id.length > 0 && id.length <= 2048 && !/[\u0000-\u001f\u007f]/.test(id)))].slice(0, 12);
  if (!ids.length) return [];
  let rows;
  try {
    rows = await readLabEvidenceRows(config, "email_attachments", {
      select: "project_id,attachment_id,original_file_name,attachment_link",
      attachment_id: `in.(${ids.map((id) => JSON.stringify(id)).join(",")})`, limit: "100"
    }, request);
  } catch {
    return [];
  }
  // If the batch was truncated, it is not possible to detect conflicting links.
  if (rows.length >= 100) return [];
  return ids.flatMap((id) => {
    const matches = rows.filter((row) => row.attachment_id === id && labSourceUrl(row.attachment_link));
    const urls = [...new Set(matches.map((row) => labSourceUrl(row.attachment_link)))];
    if (urls.length !== 1) return [];
    const date = evidence.find((item) => item.attachment_id === id)?.meeting_date?.slice(0, 10) || null;
    const filename = typeof matches[0].original_file_name === "string" ? matches[0].original_file_name.trim().slice(0, 160) : "";
    const title = [hebrew ? "פרוטוקול ישיבה" : "Meeting minutes", filename || date].filter(Boolean).join(" · ");
    return [{ title, url: urls[0], date, type: "document", source_table: "email_attachments", source_id: id }];
  });
}

export function labContractSources(evidence, hebrew) {
  return evidence.flatMap((item) => {
    const url = labSourceUrl(item.url);
    if (!url) return [];
    const isClause = item.kind === "clause";
    const label = hebrew ? (isClause ? "סעיף חוזה" : "החלטה חוזית") : (isClause ? "Contract clause" : "Contract decision");
    const title = [label, item.title].filter(Boolean).join(" · ");
    return [{ title, url, type: "document", source_table: isClause ? "contracts_documents" : "contract_decisions", source_id: item.reference }];
  });
}

export function appendLabSourceLinks(answer, sources, hebrew) {
  if (!sources.length) return answer;
  const visibleAnswer = answer.replace(/```[\s\S]*?```/gu, "");
  const existingLinks = new Set([...visibleAnswer.matchAll(/\[[^\]\n]+\]\((?:<([^>]+)>|([^\s)]+))\)/gu)]
    .map((match) => labSourceUrl(match[1] || match[2])));
  const links = new Map();
  for (const source of sources) {
    const url = labSourceUrl(source.url);
    if (!url || existingLinks.has(url) || links.has(url)) continue;
    const title = source.title.replace(/[\r\n\[\]<>`*]/g, " ").trim();
    links.set(url, `- [${title}](<${url}>)`);
  }
  if (!links.size) return answer;
  const heading = hebrew ? "מקורות לפתיחה" : "Open sources";
  return `${answer}\n\n**${heading}**\n\n${[...links.values()].join("\n")}`;
}
