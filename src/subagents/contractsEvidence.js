import { contentSupabaseRequest } from "../supabase.js";
import { LAB_PROJECT_ID } from "../labDataset.js";
import { REQUEST_MODE_LAB } from "../requestMode.js";

export const CONTRACT_QUESTION = /חוז(?:ה|ים|י\s)|חוזית|הסכ(?:ם|מים)|\bcontract(?:s|ual)?\b|\bagreement\b/iu;
const extension = /הארכ[הת]|ארכ[הת]|האריכ|דחיי[הת]|extension|extend(?:ed|ing)?/iu;
const contractOrigins = new Set(["contracts_documents", "contract_decisions"]);

export function isLabEvidenceRequest(config) {
  return config?.requestMode === REQUEST_MODE_LAB && config.projectId === LAB_PROJECT_ID &&
    config.contentSource?.labDataset === true && Boolean(config.supabaseUrl) &&
    config.contentSource.supabaseUrl === config.supabaseUrl &&
    config.contentSource.supabaseServiceRoleKey === config.supabaseServiceRoleKey;
}

export async function readLabEvidenceRows(config, table, filters, request = contentSupabaseRequest) {
  if (!isLabEvidenceRequest(config)) throw new Error("lab_evidence_scope_required");
  const query = new URLSearchParams({ ...filters, project_id: `eq.${LAB_PROJECT_ID}` });
  const rows = await request({ config, path: `/rest/v1/${table}?${query}`, options: { method: "GET", timeoutMs: 8_000 } });
  if (!Array.isArray(rows)) throw new Error("lab_evidence_invalid_response");
  return rows.filter((row) => row.project_id === LAB_PROJECT_ID);
}

export async function runLabContractsEvidence({ config, question, request }) {
  const rows = await readLabEvidenceRows(config, "data_index", {
    select: "id,project_id,source_table,source_id,title,summary,index_text,source_url",
    source_table: `in.(${[...contractOrigins].join(",")})`, order: "id.desc", limit: "300"
  }, request);
  const terms = [...new Set(String(question).toLowerCase().match(/[\p{L}\p{N}]{4,}/gu) || [])]
    .filter((term) => !CONTRACT_QUESTION.test(term) && !/^(?:לסעיף|סעיף|ציין|נפרד|מקור|מאומת|עבור|about|from|with|clause|compare)$/iu.test(term));
  const asksForExtension = extension.test(question);
  const evidence = rows.filter((row) => contractOrigins.has(row.source_table)).map((row) => {
    const text = String(row.index_text || row.summary || "").trim();
    const search = `${row.title || ""}\n${text}`.toLowerCase();
    const match = asksForExtension ? search.match(extension) : null;
    const score = asksForExtension && !match ? 0 : terms.filter((term) => search.includes(term)).length + (match ? 3 : 0);
    const start = match ? Math.max(0, match.index - String(row.title || "").length - 201) : 0;
    return { score, kind: row.source_table === "contracts_documents" ? "clause" : "indexed_contract_decision",
      title: String(row.title || "").slice(0, 230), reference: row.source_id ?? row.id,
      excerpt: text.slice(start, start + 1150), url: /^https?:\/\//i.test(row.source_url || "") ? row.source_url : null };
  }).filter((item) => item.score > 0 && item.excerpt && item.reference != null)
    .sort((left, right) => right.score - left.score)
    .slice(0, 6).map(({ score, ...item }) => item);
  return { status: evidence.length ? "found" : "not_found", evidence };
}
