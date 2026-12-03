import { requestProjectId, sameProjectId } from "./projectScope.js";
import { REQUEST_MODE_PROJECT } from "./requestMode.js";
import { contentSupabaseRequest } from "./supabase.js";

// The publication RPC indexes 1,600-character passages. Search ranks up to
// three distinct passages per File and limits the number of Files separately.
export const KNOWLEDGE_PASSAGE_LENGTH = 1600;
const MAX_FILE_PASSAGES = 3;

// PostgreSQL counts Unicode code points when publishing passages.
export function clipKnowledgePassage(text, limit = KNOWLEDGE_PASSAGE_LENGTH) {
  return Array.from(text).slice(0, limit).join("");
}

// BiDoc supplies this origin on authorized Chat requests whose Files use the
// canonical Project File table. The citation rechecks access and the revision
// when opened, without putting a signed storage URL in chat history.
export async function searchProjectKnowledgeFiles({ config, query, topK = 8 }) {
  const origin = config.projectKnowledgeBaseOrigin;
  const projectId = requestProjectId(config);
  if (config.requestMode !== REQUEST_MODE_PROJECT || !projectId || !origin) return [];
  const app = new URL(origin);
  if (app.origin !== origin || !["https:", "http:"].includes(app.protocol)) {
    throw new Error("Invalid BiDoc Knowledge Base origin");
  }

  const limit = Math.min(8, Math.max(1, Math.trunc(Number(topK)) || 8));
  let rows;
  try {
    rows = await contentSupabaseRequest({
      config,
      path: "/rest/v1/rpc/search_project_knowledge_files",
      options: { method: "POST", body: JSON.stringify({ p_project_id: projectId, p_query: query, p_limit: limit }) }
    });
  } catch (error) {
    // Company DBs can receive the Knowledge Base migration independently.
    if (error.upstreamCode === "PGRST202") return [];
    throw error;
  }
  const files = new Map();
  for (const row of rows) {
    if (!sameProjectId(row?.project_id, projectId) || !/^\d+$/.test(String(row.file_id)) ||
        !row.revision || typeof row.content !== "string" || !row.content.trim() || !(row.score > 0)) continue;
    const source = new URL("/api/file-center/knowledge-base/original", app);
    source.search = new URLSearchParams({ project_id: projectId, file_id: String(row.file_id), revision: row.revision });
    let file = files.get(source.href);
    if (!file) {
      if (files.size >= limit) continue;
      file = {
        id: source.href,
        project_id: projectId,
        source_table: "project_knowledge_files",
        source_id: String(row.file_id),
        title: row.title,
        score: row.score,
        source_url: source.href,
        passages: new Set()
      };
      files.set(source.href, file);
    }
    if (file.passages.size < MAX_FILE_PASSAGES) {
      file.passages.add(clipKnowledgePassage(row.content.trim()));
    }
  }
  return Array.from(files.values(), ({ passages, ...file }) => {
    const [content, ...supporting_passages] = passages;
    return { ...file, content, ...(supporting_passages.length ? { supporting_passages } : {}) };
  });
}
