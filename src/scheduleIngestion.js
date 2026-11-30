// Loading layer of the Schedule Intelligence Service.
// Spec: docs/BIDoc_Schedule_Intelligence_Engine_Spec.md, sections 5.5 and 14.1.
//
// This is the ONLY module that knows which tables the contractor schedule
// lives in. The engine (scheduleEngine.js) receives normalized arrays and
// never sees a table name; switching source profiles is a settings change,
// not a code change (acceptance criterion 25).
//
//   contractor upload source → active project's database + projects.settings table names
//   engine-owned tables      → APP DATA/KAPAIM, schedule_*
//   "content" / "kapaim" are legacy aliases for the APP DATA production tables.
//
// All schedule reads and writes use the request's own Company DB connection
// (x-content-supabase-*, see companyDb.js). There is no global or App DB
// schedule source and no Schedule-specific URL or key. (The superadmin
// Contracts tooling passes its server-owned config here explicitly.)

import { isDeepStrictEqual } from "node:util";
import { getConfig, readLocalSettings, supabaseHeaders } from "./config.js";
import { contentSupabaseConfig } from "./supabase.js";
import { companyDbRequiredError } from "./companyDb.js";
import { requestProjectId, sameProjectId } from "./projectScope.js";

export const SCHEDULE_SOURCE_PROFILES = {
  app_data: { filesTable: "gantt_files", tasksTable: "gantt_tasks" },
  kapaim: { filesTable: "gantt_files", tasksTable: "gantt_tasks" },
  dev: { filesTable: "gantt_files_test", tasksTable: "gantt_tasks_test" },
  content: { filesTable: "gantt_files", tasksTable: "gantt_tasks" }
};

export const MAIN_GANTT_SOURCE = {
  filesTable: "gantt_files_test",
  tasksTable: "gantt_tasks_test"
};

const TABLE_IDENTIFIER_PATTERN = /^[a-z_][a-z0-9_]{0,62}$/u;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/u;
const PROJECT_COLUMNS = "id,name,settings,is_active";
const PROJECT_END_DATE_SETTING = "schedule_project_end_date";

export const DEFAULT_SCHEDULE_SETTINGS = {
  sourceProfile: "app_data",
  ...SCHEDULE_SOURCE_PROFILES.app_data,
  calendarsTable: "schedule_calendars",
  milestonesTable: "schedule_contract_milestones",
  extensionsTable: "schedule_contract_extensions",
  snapshotsTable: "schedule_indicator_snapshots",
  alertsTable: "schedule_alerts",
  conditionsTable: "schedule_contract_conditions",
  thresholds: null,
  alertPolicy: null
};

// Merge order: defaults ← profile preset ← explicit overrides. An explicit
// filesTable/tasksTable in settings always win over the profile,
// so a one-off table rename never requires a new profile.
export function scheduleSettings(saved = undefined) {
  const raw = saved !== undefined ? (saved || {}) : (readLocalSettings().schedule || {});
  const profileName = SCHEDULE_SOURCE_PROFILES[raw.sourceProfile] ? raw.sourceProfile : DEFAULT_SCHEDULE_SETTINGS.sourceProfile;
  const profile = SCHEDULE_SOURCE_PROFILES[profileName];
  const explicit = {};
  for (const key of ["filesTable", "tasksTable", "calendarsTable", "milestonesTable", "extensionsTable", "snapshotsTable", "alertsTable", "conditionsTable", "thresholds", "alertPolicy"]) {
    if (raw[key] !== undefined && raw[key] !== null) explicit[key] = raw[key];
  }
  return { ...DEFAULT_SCHEDULE_SETTINGS, ...profile, sourceProfile: profileName, ...explicit };
}

function safeProjectTable(value, fallback) {
  const candidate = String(value || "").trim();
  return TABLE_IDENTIFIER_PATTERN.test(candidate) ? candidate : fallback;
}

export function scheduleSourceFromProject({ database = "app_data", project = null, settings: settingsInput = null } = {}) {
  const settings = settingsInput || scheduleSettings();
  const projectSettings = project?.settings && typeof project.settings === "object" ? project.settings : {};
  const fallback = database === "main"
    ? MAIN_GANTT_SOURCE
    : { filesTable: settings.filesTable, tasksTable: settings.tasksTable };
  return {
    ...settings,
    filesTable: safeProjectTable(projectSettings.gantt_files_table_name, fallback.filesTable),
    tasksTable: safeProjectTable(projectSettings.gantt_tasks_table_name, fallback.tasksTable),
    sourceProfile: `project_${database}`,
    database,
    projectId: project?.id || null,
    projectName: project?.name || null
  };
}

export function normalizeProjectEndDate(value) {
  const candidate = String(value || "").trim();
  if (!candidate) return null;
  if (!ISO_DATE_PATTERN.test(candidate)) throw new Error("projectEndDate must be a valid ISO date (YYYY-MM-DD)");
  const [year, month, day] = candidate.split("-").map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  if (parsed.getUTCFullYear() !== year || parsed.getUTCMonth() !== month - 1 || parsed.getUTCDate() !== day) {
    throw new Error("projectEndDate must be a valid ISO date (YYYY-MM-DD)");
  }
  return candidate;
}

// ─── Normalization (spec 5.2) ────────────────────────────────────────────────

export function buildActivityKey(fileId, taskUid) {
  return `gantt:${fileId}:${taskUid}`;
}

export function normalizeGanttTask(row, { fileId = null } = {}) {
  if (!row || typeof row !== "object") return null;
  const versionId = row.file_id ?? fileId;
  if (versionId == null || row.task_uid == null) return null;
  const percent = Number(row.percent_complete);
  const outline = Number(row.outline_level);
  return {
    activityKey: buildActivityKey(versionId, row.task_uid),
    stableKey: row.task_uid, // identity across schedule versions (file_id changes per upload)
    name: String(row.task_name ?? ""),
    plannedStart: row.start_date ?? null,
    plannedFinish: row.finish_date ?? null,
    percentComplete: Number.isFinite(percent) ? percent : null,
    isSummary: row.is_summary === true,
    isMilestone: row.is_milestone === true,
    outlineLevel: Number.isFinite(outline) ? outline : null,
    sourceVersionId: versionId,
    // Future parser extensions (spec 6.1 request list) — passed through when
    // the client starts persisting them, null/absent until then.
    totalFloatDays: Number.isFinite(Number(row.total_slack)) ? Number(row.total_slack) : null,
    predecessors: Array.isArray(row.predecessors) ? row.predecessors : undefined
  };
}

// Current = latest relevancy_date (the Data Date — NOT uploaded_at; a schedule
// uploaded later does not necessarily describe a later state, spec 6.1).
const scheduleVersionDate = (file) => String(file.relevancy_date ?? file.uploaded_at ?? "");

function orderedScheduleVersions(files) {
  return files.filter((file) => file?.file_id != null).sort((a, b) =>
    scheduleVersionDate(b).localeCompare(scheduleVersionDate(a))
    || String(b.uploaded_at ?? "").localeCompare(String(a.uploaded_at ?? ""))
    || String(b.file_id).localeCompare(String(a.file_id))
  );
}

function scheduleVersionConflict(current, previous) {
  return Boolean(previous && current.relevancy_date != null
    && String(current.relevancy_date) === String(previous.relevancy_date));
}

export function pickCurrentVersion(files = []) {
  const [current = null, previous = null] = orderedScheduleVersions(files);
  return { current, previous, versionConflict: scheduleVersionConflict(current, previous) };
}

function comparableScheduleTasks(tasks) {
  // Upload IDs change on every upload, even when all parsed activities match.
  return tasks.map(({ activityKey, sourceVersionId, ...task }) => task);
}

// ─── Data access — the only place that picks a database ──────────────────────

function trimSlash(value) {
  return String(value || "").replace(/\/+$/, "");
}

// Schedule data lives only in the request's Company DB. The former "main"
// (App DB) schedule source is gone: the App DB is never read as Project data.
export function scheduleSupabaseConfig(config = getConfig(), database = "app_data") {
  if (database !== "app_data") {
    throw companyDbRequiredError(`Schedule database "${database}" is not a Company DB; schedule data is read only from the request's Company DB`);
  }
  const appData = contentSupabaseConfig(config);
  return {
    supabaseUrl: appData.supabaseUrl,
    supabaseServiceRoleKey: appData.supabaseServiceRoleKey,
    label: "APP DATA"
  };
}

function isMissingTableError(status, message) {
  return status === 404 || /could not find the table|does not exist|schema cache/i.test(String(message || ""));
}

async function scheduleFetch({
  config,
  settings,
  path,
  options = {},
  database = "app_data",
  fetchImpl = fetch
}) {
  const target = scheduleSupabaseConfig(config, database);
  if (!target.supabaseUrl || !target.supabaseServiceRoleKey) {
    throw new Error(`${target.label} is not configured for the schedule source profile "${settings.sourceProfile}"`);
  }
  const response = await fetchImpl(`${trimSlash(target.supabaseUrl)}${path}`, {
    method: options.method || "GET",
    headers: supabaseHeaders(target.supabaseServiceRoleKey, options.headers || {}),
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined
  });
  const text = await response.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }
  if (!response.ok) {
    const message = data?.message || `Supabase request failed: ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    error.missingTable = isMissingTableError(response.status, message);
    throw error;
  }
  if (options.rawJson === true) return data;
  const rows = Array.isArray(data) ? data : [];
  if (options.includeExactCount === true) {
    const contentRange = String(response.headers?.get?.("content-range") || "");
    const match = contentRange.match(/\/(\d+)$/u);
    return { rows, exactCount: match ? Number(match[1]) : null };
  }
  return rows;
}

// The Project row is looked up only in the request's Company DB (never the
// App DB as a second candidate).
async function findScheduleProject({ config, projectId, settings, fetchImpl = fetch }) {
  const rows = await scheduleFetch({
    config,
    settings,
    database: "app_data",
    path: `/rest/v1/projects?select=${PROJECT_COLUMNS}&id=eq.${encodeURIComponent(projectId)}&limit=1`,
    fetchImpl
  });
  return rows[0] ? { database: "app_data", project: rows[0] } : null;
}

async function resolveScheduleSource({ config, projectId, settings, fetchImpl = fetch }) {
  const found = await findScheduleProject({ config, projectId, settings, fetchImpl });
  return scheduleSourceFromProject({ database: "app_data", project: found?.project || { id: projectId }, settings });
}

export async function saveScheduleProjectEndDate({
  config = null,
  projectId,
  projectEndDate = null,
  settings: settingsInput = null,
  fetchImpl = fetch
} = {}) {
  if (!projectId) throw new Error("saveScheduleProjectEndDate: projectId is required");
  const cfg = config || getConfig();
  const settings = settingsInput || scheduleSettings();
  const normalizedDate = normalizeProjectEndDate(projectEndDate);
  const found = await findScheduleProject({ config: cfg, projectId, settings, fetchImpl });
  if (!found?.project) throw new Error("Schedule project was not found");
  const currentSettings = found.project.settings && typeof found.project.settings === "object"
    ? found.project.settings
    : {};
  const nextSettings = { ...currentSettings };
  if (normalizedDate) nextSettings[PROJECT_END_DATE_SETTING] = normalizedDate;
  else delete nextSettings[PROJECT_END_DATE_SETTING];
  const rows = await scheduleFetch({
    config: cfg,
    settings,
    database: found.database,
    path: `/rest/v1/projects?id=eq.${encodeURIComponent(projectId)}&select=${PROJECT_COLUMNS}`,
    options: {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: { settings: nextSettings }
    },
    fetchImpl
  });
  if (!rows[0]) throw new Error("Schedule project end date was not saved");
  return {
    projectId,
    projectEndDate: normalizedDate,
    database: found.database
  };
}

// Public data-access door for the orchestration layer (subagents/schedule.js).
// The orchestrator decides WHAT to read or write (snapshots, engine alerts);
// this module alone decides WHERE — keeping the profile switch a settings-only
// change and the engine-table writes inside the isolation policy (spec 5.4:
// schedule_* tables only, never application tables).
export async function scheduleDataRequest({ config = null, settings = null, path, options = {}, fetchImpl = fetch }) {
  return scheduleFetch({ config: config || getConfig(), settings: settings || scheduleSettings(), path, options, fetchImpl });
}

export async function scheduleRpcRequest({
  config = null,
  settings = null,
  rpc,
  payload = {},
  fetchImpl = fetch
} = {}) {
  if (!/^[a-z][a-z0-9_]{2,100}$/u.test(String(rpc || ""))) {
    throw new Error("scheduleRpcRequest: rpc is invalid");
  }
  return scheduleFetch({
    config: config || getConfig(),
    settings: settings || scheduleSettings(),
    path: `/rest/v1/rpc/${rpc}`,
    options: { method: "POST", body: payload, rawJson: true },
    fetchImpl
  });
}

const TASK_COLUMNS = "file_id,task_uid,task_name,start_date,finish_date,percent_complete,is_summary,is_milestone,outline_level";
const FILE_COLUMNS = "file_id,project_id,display_name,task_count,start_date,end_date,last_saved,uploaded_at,relevancy_date";

// ─── Loaders ─────────────────────────────────────────────────────────────────

// Loads the contractor schedule: current version's tasks, previous version's
// tasks (slippage), and scheduleMeta for the engine. Every query is scoped by
// project_id — there is no default project (criterion 24).
export async function loadScheduleSource({
  config = null,
  projectId,
  settings: settingsInput = null,
  includeExactCounts = false,
  findDistinctComparison = false,
  fetchImpl = fetch
}) {
  if (!projectId) throw new Error("loadScheduleSource: projectId is required");
  const cfg = config || getConfig();
  const settings = settingsInput || scheduleSettings();
  const sourceSettings = await resolveScheduleSource({ config: cfg, projectId, settings, fetchImpl });
  const sourceDatabase = sourceSettings.database;

  const fileResponse = await scheduleFetch({
    config: cfg, settings: sourceSettings, database: sourceDatabase,
    path: `/rest/v1/${sourceSettings.filesTable}?select=${FILE_COLUMNS}&project_id=eq.${encodeURIComponent(projectId)}&order=relevancy_date.desc,uploaded_at.desc`,
    options: includeExactCounts
      ? { headers: { Prefer: "count=exact" }, includeExactCount: true }
      : {},
    fetchImpl
  });
  const files = includeExactCounts ? fileResponse.rows : fileResponse;
  const { current, previous, versionConflict } = pickCurrentVersion(files);
  if (!current) {
    return {
      tasks: [], previousTasks: [], files: [],
      scheduleMeta: { relevancyDate: null, versionCount: 0, displayName: null, sourceVersionId: null, versionConflict: false },
      ...(includeExactCounts
        ? { exactCounts: { files: fileResponse.exactCount, currentTasks: 0, previousTasks: 0 } }
        : {}),
      settings: sourceSettings
    };
  }

  const tasksPath = (fileId) =>
    `/rest/v1/${sourceSettings.tasksTable}?select=${TASK_COLUMNS}&project_id=eq.${encodeURIComponent(projectId)}&file_id=eq.${encodeURIComponent(fileId)}&order=task_uid.asc`;
  const loadTasks = (fileId) => scheduleFetch({
    config: cfg, settings: sourceSettings, database: sourceDatabase,
    path: tasksPath(fileId),
    options: includeExactCounts
      ? { headers: { Prefer: "count=exact" }, includeExactCount: true }
      : {},
    fetchImpl
  });

  if (findDistinctComparison) {
    const loadVersionTasks = async (file) => {
      const rows = [];
      // Compare the entire schedule, including activities beyond the API's first page.
      while (true) {
        const page = await scheduleFetch({
          config: cfg, settings: sourceSettings, database: sourceDatabase,
          path: `${tasksPath(file.file_id)}&limit=1000&offset=${rows.length}`,
          options: { headers: { Prefer: "count=exact" }, includeExactCount: true },
          fetchImpl
        });
        rows.push(...page.rows);
        if (!page.rows.length || (page.exactCount != null && rows.length >= page.exactCount)) break;
      }
      return rows.map((row) => normalizeGanttTask(row, { fileId: file.file_id })).filter(Boolean);
    };
    const tasks = await loadVersionTasks(current);
    const comparable = comparableScheduleTasks(tasks);
    let comparisonFile = null;
    let previousTasks = [];
    for (const candidate of orderedScheduleVersions(files).slice(1)) {
      if (!tasks.length) break;
      if (candidate.file_id === current.file_id) continue;
      const candidateTasks = await loadVersionTasks(candidate);
      if (!candidateTasks.length || isDeepStrictEqual(comparable, comparableScheduleTasks(candidateTasks))) continue;
      comparisonFile = candidate;
      previousTasks = candidateTasks;
      break;
    }
    return {
      tasks,
      previousTasks,
      files,
      scheduleMeta: {
        relevancyDate: current.relevancy_date ?? null,
        versionCount: files.length,
        displayName: current.display_name ?? null,
        sourceVersionId: current.file_id,
        versionConflict: scheduleVersionConflict(current, comparisonFile),
        hasComparisonVersion: comparisonFile !== null
      },
      settings: sourceSettings
    };
  }

  const currentResponse = await loadTasks(current.file_id);
  const previousResponse = previous ? await loadTasks(previous.file_id) : null;
  const currentRows = includeExactCounts ? currentResponse.rows : currentResponse;
  const previousRows = previous
    ? (includeExactCounts ? previousResponse.rows : previousResponse)
    : [];
  return {
    tasks: currentRows.map((row) => normalizeGanttTask(row, { fileId: current.file_id })).filter(Boolean),
    previousTasks: previousRows.map((row) => normalizeGanttTask(row, { fileId: previous?.file_id })).filter(Boolean),
    files,
    ...(includeExactCounts
      ? {
          exactCounts: {
            files: fileResponse.exactCount,
            currentTasks: currentResponse.exactCount,
            previousTasks: previous ? previousResponse.exactCount : 0
          }
        }
      : {}),
    scheduleMeta: {
      relevancyDate: current.relevancy_date ?? null,
      versionCount: files.length,
      displayName: current.display_name ?? null,
      sourceVersionId: current.file_id,
      versionConflict
    },
    settings: sourceSettings
  };
}

// Engine tables may not exist yet (runbook not run on this DB). That is a
// degraded state, not a crash: the engine reports it through gates
// (calendar: "missing", contractAxis: "missing") and lowered confidence.
async function loadOptional({ config, settings, path, warningLabel, warnings }) {
  try {
    return await scheduleFetch({ config, settings, path });
  } catch (error) {
    if (error.missingTable) {
      warnings.push(`${warningLabel}: table is missing — run the migration runbook (spec 5.5)`);
      return [];
    }
    throw error;
  }
}

export async function loadScheduleCalendar({ config = null, projectId, settings: settingsInput = null, warnings = [] }) {
  if (!projectId) throw new Error("loadScheduleCalendar: projectId is required");
  const cfg = config || getConfig();
  const settings = settingsInput || scheduleSettings();
  const rows = await loadOptional({
    config: cfg, settings, warnings, warningLabel: settings.calendarsTable,
    path: `/rest/v1/${settings.calendarsTable}?select=working_weekdays,holidays,holidays_through,is_default,name&project_id=eq.${encodeURIComponent(projectId)}&order=is_default.desc,name.asc&limit=1`
  });
  return rows[0] ?? null;
}

export async function loadContractMilestones({ config = null, projectId, settings: settingsInput = null, warnings = [] }) {
  if (!projectId) throw new Error("loadContractMilestones: projectId is required");
  const cfg = config || getConfig();
  const settings = settingsInput || scheduleSettings();
  const milestones = await loadOptional({
    config: cfg, settings, warnings, warningLabel: settings.milestonesTable,
    path: `/rest/v1/${settings.milestonesTable}?select=milestone_key,name,contract_date,is_project_completion,activity_key,source_document_id,confidence&project_id=eq.${encodeURIComponent(projectId)}&status=eq.active&order=contract_date.asc`
  });
  if (!milestones.length) return [];
  const extensions = await loadOptional({
    config: cfg, settings, warnings, warningLabel: settings.extensionsTable,
    path: `/rest/v1/${settings.extensionsTable}?select=milestone_key,extension_days,status,approved_date,source_document_id&project_id=eq.${encodeURIComponent(projectId)}&order=created_at.asc`
  });
  const extensionsByKey = new Map();
  for (const ext of extensions) {
    if (!extensionsByKey.has(ext.milestone_key)) extensionsByKey.set(ext.milestone_key, []);
    extensionsByKey.get(ext.milestone_key).push({ extensionDays: ext.extension_days, status: ext.status ?? "approved" });
  }
  return milestones.map((row) => ({
    milestoneKey: row.milestone_key,
    name: row.name ?? "",
    contractDate: row.contract_date,
    isProjectCompletion: row.is_project_completion === true,
    activityKey: row.activity_key ?? null,
    sourceDocumentId: row.source_document_id ?? null,
    confidence: Number.isFinite(Number(row.confidence)) ? Number(row.confidence) : 1,
    extensions: extensionsByKey.get(row.milestone_key) ?? []
  }));
}

// Discovery for the UI project selector (spec 15.2): which projects have a
// contractor schedule in the active source profile.
export async function listScheduleProjects({ config = null, settings: settingsInput = null } = {}) {
  const settings = settingsInput || scheduleSettings();
  const cfg = config || getConfig();
  // The request lists only its own Project, from its own Company DB.
  const scopedProjectId = requestProjectId(cfg);
  if (!scopedProjectId) throw companyDbRequiredError("Schedule project discovery must name its Project (x-project-id)");
  contentSupabaseConfig(cfg);
  const projectFilter = `&id=eq.${encodeURIComponent(scopedProjectId)}`;
  const discovered = [];
  for (const database of ["app_data"]) {
    let projects = [];
    try {
      projects = await scheduleFetch({
        config: cfg,
        settings,
        database,
        path: `/rest/v1/projects?select=${PROJECT_COLUMNS}&is_active=eq.true${projectFilter}&order=created_at.asc`
      });
    } catch {
      continue;
    }
    for (const project of projects) {
      if (scopedProjectId && !sameProjectId(project?.id, scopedProjectId)) continue;
      const visiblePages = project?.settings?.visible_pages;
      if (Array.isArray(visiblePages) && !visiblePages.includes("schedule")) continue;
      const sourceSettings = scheduleSourceFromProject({ database, project, settings });
      let files = [];
      try {
        files = await scheduleFetch({
          config: cfg,
          settings: sourceSettings,
          database,
          path: `/rest/v1/${sourceSettings.filesTable}?select=project_id,relevancy_date,uploaded_at&project_id=eq.${encodeURIComponent(project.id)}&order=relevancy_date.desc,uploaded_at.desc`
        });
      } catch (error) {
        if (!error.missingTable) throw error;
      }
      const latest = pickCurrentVersion(files).current;
      discovered.push({
        projectId: project.id,
        name: project.name || project.id,
        files: files.length,
        latestRelevancyDate: latest?.relevancy_date ?? latest?.uploaded_at?.slice?.(0, 10) ?? null,
        projectEndDate: normalizeProjectEndDate(project?.settings?.[PROJECT_END_DATE_SETTING]),
        database,
        filesTable: sourceSettings.filesTable,
        tasksTable: sourceSettings.tasksTable
      });
    }
  }
  return discovered;
}

// One-call convenience for the orchestrator: everything sweep()/computeIndicator()
// need, plus warnings about degraded inputs (missing engine tables).
export async function loadScheduleInputs({ config = null, projectId, engineProjectId = null, settings: settingsInput = null, findDistinctComparison = false }) {
  if (!projectId) throw new Error("loadScheduleInputs: projectId is required");
  const cfg = config || getConfig();
  const settings = settingsInput || scheduleSettings();
  const warnings = [];
  const source = await loadScheduleSource({ config: cfg, projectId, settings, findDistinctComparison });
  const scheduleProjectId = engineProjectId || projectId;
  const calendar = await loadScheduleCalendar({ config: cfg, projectId: scheduleProjectId, settings, warnings });
  const contractMilestones = await loadContractMilestones({ config: cfg, projectId: scheduleProjectId, settings, warnings });
  return {
    projectId: scheduleProjectId,
    sourceProjectId: projectId,
    tasks: source.tasks,
    previousTasks: source.previousTasks,
    scheduleMeta: source.scheduleMeta,
    calendar,
    contractMilestones,
    thresholds: settings.thresholds ?? null,
    settings,
    warnings
  };
}
