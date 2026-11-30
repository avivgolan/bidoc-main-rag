// Deterministic test vectors for the Schedule Intelligence Engine (spec 4.1).
// Every vector uses a fixed asOf — nothing here depends on the wall clock.
// Run: node test/schedule-engine.test.js   (or npm run test:schedule)

import assert from "node:assert/strict";
import fs from "node:fs";
import {
  computeIndicator, deriveAlert, deriveSeverity, sweep,
  contractEffectiveDate, CONTRACT_VERSION, ENGINE_VERSION
} from "../src/scheduleEngine.js";
import {
  addCalendarDays, calendarCoverageState, countWorkingDays,
  diffCalendarDays, normalizeCalendar, toIsoDate
} from "../src/scheduleCalendar.js";
import {
  buildActivityKey, MAIN_GANTT_SOURCE, normalizeGanttTask, pickCurrentVersion,
  normalizeProjectEndDate, saveScheduleProjectEndDate, scheduleSettings,
  scheduleSourceFromProject, scheduleSupabaseConfig, SCHEDULE_SOURCE_PROFILES
} from "../src/scheduleIngestion.js";
import {
  buildScheduleHealth, scheduleDataVersion, snapshotRowFromIndicator,
  buildScheduleWorkflowLog, planScheduleAlerts, subjectKeyOf,
  BOOTSTRAP_SUMMARY_KEY, enrichConditionProvisionalDueDates, loadScheduleAssignmentEvaluationSources,
  mergeLinkedLegacyAlertEvents, scheduleActivityUpdateItem, scheduleAssignmentEvaluationSource,
  SCHEDULE_HEALTH_VERSION
} from "../src/subagents/schedule.js";
import {
  addWorkingDays, milestoneKeyForCondition, normalizeEvidenceResult,
  promotionRows, resolveConditionDueDate, runScheduleConditionResolver,
  scheduleResolverError, settingsOwnedAiConfig
} from "../src/subagents/scheduleConditionResolver.js";
import { DEFAULT_SCHEDULE_VIEW, formatIsraeliDate, makeScheduleScale, parseIsraeliDate, scheduleSubjectKey } from "../src/react/scheduleTimeline.js";
import { mergeScheduleActivityUpdatesWithSharedReviews } from "../src/react/scheduleActivityAssignmentReviewState.js";
import { buildScheduleAssignmentDecisionPresentation, formatScheduleAssignmentNumber } from "../src/react/scheduleActivityAssignmentPresentation.js";
import {
  ACTIVITY_ASSIGNMENT_BATCH_STATUSES,
  activityAssignmentBatchConfirmationText,
  activityAssignmentReviewCandidates,
  activityAssignmentReviewHeader,
  activityAssignmentBatchStatusText,
  activityAssignmentMethodPresentation,
  applyActivityAssignmentBatchOutcome,
  buildActivityAssignmentBatchQueue,
  createActivityAssignmentBatch,
  filterActivityUpdates,
  hasActiveActivityUpdateFilters,
  normalizeActivityAssignmentBatchLimit
} from "../src/react/activityAssignmentBatch.js";
import {
  listSharedScheduleAssignmentEvaluationLabels,
  listSharedScheduleAssignmentShadowValidation,
  resolveSharedScheduleAssignmentReviews,
  scheduleAssignmentNeedsSharedReview,
  scheduleAssignmentReviewSnapshot,
  sharedReviewRowToAgentResult
} from "../src/subagents/scheduleActivityAssignmentReviewQueue.js";
import {
  mergeScheduleAssignmentEvaluationLabelResults,
  normalizeScheduleAssignmentReviewLabel,
  reconcileScheduleAssignmentReviewLabels,
  SCHEDULE_ASSIGNMENT_LABEL_TYPES,
  SCHEDULE_ASSIGNMENT_REVIEW_LABEL_OPTIONS,
  scheduleAssignmentReviewProjectIds,
  scheduleAssignmentReviewRowToEvaluationCase,
  summarizeScheduleAssignmentLabelCoverage
} from "../src/scheduleActivityAssignmentLabels.js";
import {
  buildAssignmentCandidates,
  DEFAULT_SCHEDULE_ASSIGNMENT_AGENT_SETTINGS,
  evaluateTimeRelevance,
  evaluateAssignmentDecision,
  normalizeScheduleAssignmentAgentSettings,
  SCHEDULE_ASSIGNMENT_ENGINE_VERSION,
  scheduleAssignmentConfigurationSnapshot,
  sanitizeRoleResult,
  temporalAssignmentScore,
  timeRelevanceSignals,
  validateScheduleAssignmentAgentSettings
} from "../src/scheduleActivityAssignmentEngine.js";
import {
  SCHEDULE_ASSIGNMENT_OPENAI_MODEL_PROFILE,
  SCHEDULE_ASSIGNMENT_PROMPT_PACK_VERSION,
  SCHEDULE_ASSIGNMENT_ROLE_PROMPTS,
  SCHEDULE_ASSIGNMENT_ROLE_SCHEMAS
} from "../src/scheduleActivityAssignmentPromptPack.js";
import {
  buildScheduleAssignmentPolicySweep,
  buildScheduleAssignmentEvaluationManifest,
  evaluateScheduleAssignmentCase,
  relabelScheduleAssignmentEvaluationRow,
  summarizeScheduleAssignmentEvaluation
} from "../src/scheduleActivityAssignmentEvaluation.js";
import {
  applyScheduleAssignmentCalibration,
  buildScheduleAssignmentCalibrationArtifact,
  SCHEDULE_ASSIGNMENT_CALIBRATION_ARTIFACT_VERSION,
  SCHEDULE_ASSIGNMENT_CALIBRATION_FEATURE_VERSION,
  validateScheduleAssignmentCalibratorCompatibility
} from "../src/scheduleActivityAssignmentCalibration.js";
import {
  buildScheduleAssignmentCalibratedPolicySweep,
  buildScheduleAssignmentPolicyArtifact,
  SCHEDULE_ASSIGNMENT_POLICY_ARTIFACT_VERSION
} from "../src/scheduleActivityAssignmentPolicy.js";
import {
  buildScheduleAssignmentShadowObservation,
  scheduleAssignmentShadowRuntimeStatus,
  SCHEDULE_ASSIGNMENT_SHADOW_CALIBRATOR,
  SCHEDULE_ASSIGNMENT_SHADOW_MODE,
  SCHEDULE_ASSIGNMENT_SHADOW_POLICY,
  SCHEDULE_ASSIGNMENT_SHADOW_RETRIEVAL,
  SCHEDULE_ASSIGNMENT_SHADOW_SCHEMA_VERSION,
  summarizeScheduleAssignmentShadowRows
} from "../src/scheduleActivityAssignmentShadow.js";
import { buildScheduleActivityAssignmentWorkflowLog } from "../src/scheduleActivityAssignmentWorkflow.js";
import {
  normalizeScheduleAssignmentRetrievalOptions,
  runScheduleActivityAssignmentAgent,
  scheduleAssignmentActivityEmbeddingText,
  selectScheduleAssignmentRetrievalKeys,
  SCHEDULE_ASSIGNMENT_RETRIEVAL_STRATEGIES
} from "../src/subagents/scheduleActivityAssignmentAgent.js";

const tests = [];
const test = (name, fn) => tests.push({ name, fn });

const AS_OF = "2026-08-04";
const PROJECT = "81b1cbac-8fcf-43c1-acdc-6b5c809de0e5";
const CAL = { workingWeekdays: [0, 1, 2, 3, 4], holidays: [] };

test("schedule timeline: filtered future contract milestone remains positioned on the chart", () => {
  const lateActivity = {
    subject: { activityKey: "gantt:file-a:9", milestoneKey: null },
    timing: { plannedStart: "2025-12-02", plannedFinish: "2025-12-21", contractFinish: null }
  };
  const futureMilestone = {
    subject: { activityKey: null, milestoneKey: "condition:handover", kind: "milestone" },
    timing: { contractFinish: "2027-03-31" }
  };
  const scale = makeScheduleScale([lateActivity], AS_OF, [lateActivity, futureMilestone]);
  const markerPosition = scale.pos(futureMilestone.timing.contractFinish);

  assert.ok(markerPosition > 90 && markerPosition < 100, `expected an in-range milestone flag, got ${markerPosition}`);
  assert.equal(scheduleSubjectKey(futureMilestone), "milestone:condition:handover");
});

test("schedule timeline: removing the as-of marker compacts the scale to actual schedule dates", () => {
  const activities = [
    { timing: { plannedStart: "2024-11-17", plannedFinish: "2025-01-10" } },
    { timing: { plannedStart: "2025-02-01", plannedFinish: "2025-04-23" } }
  ];
  const withAsOf = makeScheduleScale(activities, "2026-08-20", activities);
  const compact = makeScheduleScale(activities, null, activities);
  assert.ok(withAsOf.pos("2025-04-23") < 40, "today should extend the visible range when its marker is enabled");
  assert.ok(compact.pos("2025-04-23") > 90, "the last schedule point should reach the end of the compact range");
});

test("schedule timeline: Israeli event-date input converts day/month without reversing it", () => {
  assert.equal(parseIsraeliDate("11/12/2024"), "2024-12-11");
  assert.equal(parseIsraeliDate("1/2/2025"), "2025-02-01");
  assert.equal(formatIsraeliDate("2024-12-11"), "11/12/2024");
  assert.equal(parseIsraeliDate("31/02/2025"), null);
  assert.equal(parseIsraeliDate("2025-12-11"), null);
});

test("schedule timeline: default controls open the compact full schedule view", () => {
  assert.deepEqual(DEFAULT_SCHEDULE_VIEW, {
    view: "axes",
    onlyLate: false,
    showLateLines: false,
    showAsOfMarker: false,
    alertsOpen: false,
    conditionsOpen: false
  });
});

test("schedule activity updates: canonical business date and source assignment are preserved", () => {
  const item = scheduleActivityUpdateItem({
    id: 17,
    source_table: "alerts",
    data_date: "2026-08-19T20:45:00+03:00",
    alert_type: "עדכון ביצוע",
    severity_level: 2,
    item_status: "open",
    summary: "הושלמה יציקת הקומה",
    created_at: "2099-01-01T00:00:00Z"
  }, "gantt:file-a:9", "manual");
  assert.deepEqual(item, {
    id: "17",
    sourceEventId: "alert_17",
    sourceTable: "alerts",
    sourceKind: "timeline_alert",
    kind: "update",
    alertType: "עדכון ביצוע",
    title: "הושלמה יציקת הקומה",
    date: "2026-08-19",
    severity: 2,
    status: "open",
    href: null,
    activityKey: "gantt:file-a:9",
    assignmentMethod: "manual"
  });
});

test("schedule assignment batch: queues every dated unassigned alert once in source order", () => {
  const dated = { id: "a", date: "2026-08-20", activityKey: null };
  const queue = buildActivityAssignmentBatchQueue([
    dated,
    { ...dated },
    { id: "b", date: null, activityKey: null },
    { id: "c", date: "2026-08-21", activityKey: "gantt:file:1" },
    { id: "d", date: "2026-08-22", activityKey: null }
  ]);
  assert.deepEqual(queue.map((item) => item.id), ["a", "d"]);
  assert.deepEqual(buildActivityAssignmentBatchQueue([dated, { id: "d", date: "2026-08-22", activityKey: null }], { limit: 1 }).map((item) => item.id), ["a"]);
  assert.deepEqual(buildActivityAssignmentBatchQueue([dated, { id: "d", date: "2026-08-22", activityKey: null }], {
    excludedSourceIds: ["a"]
  }).map((item) => item.id), ["d"]);
  assert.deepEqual(buildActivityAssignmentBatchQueue([dated], { limit: 0 }), []);
  assert.equal(normalizeActivityAssignmentBatchLimit("25"), 25);
  assert.equal(normalizeActivityAssignmentBatchLimit("508"), 10);
});

test("schedule assignment batch: confirmation and provenance wording distinguish review from assignment", () => {
  const confirmation = activityAssignmentBatchConfirmationText({ batchSize: 10, eligibleCount: 508 });
  assert.match(confirmation, /10 מתוך 508/u);
  assert.match(confirmation, /בדיקה בלבד/u);
  assert.match(confirmation, /אינה כותבת שיוכים אוטומטיים/u);
  assert.equal(activityAssignmentMethodPresentation({ activityKey: "gantt:file:1", assignmentMethod: "manual" }).label, "שויך ידנית");
  assert.equal(activityAssignmentMethodPresentation({ activityKey: "gantt:file:1", assignmentMethod: "agent_approved" }).label, "הוצע על ידי הסוכן ואושר");
  assert.equal(activityAssignmentMethodPresentation({ activityKey: "gantt:file:1", assignmentMethod: "agent_auto" }).label, "שויך אוטומטית");
  assert.equal(activityAssignmentMethodPresentation({ activityKey: "gantt:file:1" }).label, "שיוך קיים");
  assert.equal(activityAssignmentMethodPresentation({ activityKey: null }), null);
});

test("schedule activity updates: column filters compose and resolve assigned activity names", () => {
  const items = [
    { id: "a", kind: "alert", date: "2025-01-15", title: "עיכוב בריצוף", alertType: "חריג", severity: 3, status: "open", activityKey: "gantt:file:1" },
    { id: "b", kind: "update", date: "2025-02-10", title: "התקדמות צבע", alertType: "עדכון", severity: 1, status: "closed", activityKey: null },
    { id: "c", kind: "alert", date: null, title: "ללא תאריך", alertType: "חריג", severity: 3, status: "open", activityKey: null }
  ];
  const activities = [{ key: "gantt:file:1", name: "ריצוף חללים ציבוריים" }];
  const result = filterActivityUpdates(items, activities, {
    kind: "alert",
    dateFrom: "2025-01-01",
    dateTo: "2025-01-31",
    text: "ריצוף",
    severity: "3",
    status: "open",
    assignmentState: "assigned",
    activity: "חללים"
  });
  assert.deepEqual(result.map((item) => item.id), ["a"]);
  assert.deepEqual(filterActivityUpdates(items, activities, { assignmentState: "unassigned" }).map((item) => item.id), ["b", "c"]);
  assert.equal(hasActiveActivityUpdateFilters({ status: "open" }), true);
  assert.equal(hasActiveActivityUpdateFilters({}), false);
});

test("schedule assignment review: exposes at most two valid choices without requiring audit persistence", () => {
  const candidates = activityAssignmentReviewCandidates({
    auditPersisted: false,
    decision: { autoAssigned: false },
    candidates: [
      { activityKey: "gantt:file:1", name: "פעילות ראשונה" },
      { activityKey: "gantt:file:2", name: "פעילות שנייה" },
      { activityKey: "gantt:file:3", name: "פעילות שלישית" }
    ]
  });
  assert.deepEqual(candidates.map((candidate) => candidate.activityKey), ["gantt:file:1", "gantt:file:2"]);
  assert.deepEqual(activityAssignmentReviewCandidates({ decision: { autoAssigned: true }, candidates }), []);
});

test("schedule assignment shared review: persists only actionable decisions and reconstructs the team card", () => {
  const result = {
    runId: "11111111-1111-4111-8111-111111111111",
    projectId: PROJECT,
    scheduleProjectId: PROJECT,
    sourceId: "alert-9",
    status: "review_required",
    auditPersisted: true,
    engineVersion: "schedule-assignment.test",
    scheduleVersionId: "file",
    settingsVersion: "settings-test",
    configurationSnapshotId: "schedule-assignment-config:test",
    event: { id: "alert-9", title: "עיכוב בריצוף", alertType: "עיכוב", date: "2025-01-15", severity: 4, status: "בטיפול" },
    decision: {
      type: "ambiguous",
      rankingScore: 52.62,
      runnerUpRankingScore: 52.37,
      rankingGap: 0.25,
      calibratedProbability: 0.42,
      calibration: { status: "calibrated", artifactId: "calibrator-test", reason: null },
      confidence: 52.62,
      runnerUpConfidence: 52.37,
      margin: 0.25,
      reason: "נדרשת החלטת צוות",
      autoAssigned: false,
      gates: { decisionMatch: false, calibratedThreshold: false, margin: false },
      policy: { suggestionScoreThreshold: 45, calibratedProbabilityThreshold: 50, minimumRankingGap: 12, automaticAssignmentEnabled: false }
    },
    candidates: [
      { activityKey: "gantt:file:1", name: "ריצוף", finalScore: 52.62, plannedStart: "2025-01-10", plannedFinish: "2025-01-20" },
      { activityKey: "gantt:file:2", name: "אספקה", finalScore: 52.37 },
      { activityKey: "gantt:file:3", name: "מועמד שלישי", finalScore: 50 }
    ]
  };
  assert.equal(scheduleAssignmentNeedsSharedReview(result), true);
  assert.equal(scheduleAssignmentNeedsSharedReview({ ...result, assignment: { activityKey: "gantt:file:1" } }), false);
  assert.equal(scheduleAssignmentNeedsSharedReview({ ...result, status: "filtered_out" }), false);
  const snapshot = scheduleAssignmentReviewSnapshot(result);
  assert.equal(snapshot.candidates.length, 2);
  assert.equal(snapshot.candidates[0].name, "ריצוף");
  assert.equal(snapshot.decision.rankingScore, 52.62);
  assert.equal(snapshot.decision.calibratedProbability, 0.42);
  assert.deepEqual(snapshot.decision.policy, {
    suggestionScoreThreshold: 45,
    calibratedProbabilityThreshold: 50,
    minimumRankingGap: 12,
    automaticAssignmentEnabled: false
  });
  const hydrated = sharedReviewRowToAgentResult({
    id: "review-1",
    run_id: result.runId,
    source_project_id: PROJECT,
    schedule_project_id: PROJECT,
    source_id: result.sourceId,
    event_snapshot: snapshot.event,
    decision_snapshot: snapshot.decision,
    candidates_snapshot: snapshot.candidates,
    audit_persisted: true,
    created_at: "2026-08-30T08:00:00Z"
  });
  assert.equal(hydrated.persistedReview, true);
  assert.equal(hydrated.auditPersisted, true);
  assert.deepEqual(hydrated.candidates.map((candidate) => candidate.activityKey), ["gantt:file:1", "gantt:file:2"]);
  assert.equal(hydrated.decision.engineVersion, "schedule-assignment.test");
  assert.equal(hydrated.decision.calibration.artifactId, "calibrator-test");
  assert.deepEqual(hydrated.warnings, ["כרטיס הבדיקה נשמר וממתין להחלטת הצוות."]);
});

test("schedule assignment shared review: card header separates the source alert from the model recommendation", () => {
  assert.deepEqual(activityAssignmentReviewHeader(
    { title: "האם יש דרישות לביטוח הפרויקט?" },
    { decision: { selectedActivityName: "סגירת ביטוח וחוזה מול היזם", autoAssigned: false } }
  ), {
    alertTitle: "האם יש דרישות לביטוח הפרויקט?",
    recommendation: "סגירת ביטוח וחוזה מול היזם"
  });
  const page = fs.readFileSync(new URL("../src/react/SchedulePage.jsx", import.meta.url), "utf8");
  assert.match(page, /ההתראה שנבדקת/u);
  assert.match(page, /הצעת הסוכן המובילה/u);
  assert.match(page, /אפשרות \{index \+ 1\}/u);
  assert.match(page, /ציון התאמה מוביל/u);
  assert.match(page, /ציון האפשרות השנייה/u);
  assert.match(page, /פער בדירוג/u);
  assert.match(page, /הסתברות מכוילת/u);
  assert.match(page, /למה נדרשת בדיקה אנושית/u);
  assert.match(page, /פרטי החלטה לביקורת/u);
});

test("schedule assignment shadow: compatible policy decisions are recorded without write authority", () => {
  const manifest = JSON.parse(fs.readFileSync(new URL("./fixtures/schedule-assignment-phase4-shadow-manifest.v1.json", import.meta.url), "utf8"));
  assert.equal(SCHEDULE_ASSIGNMENT_SHADOW_CALIBRATOR.artifactVersion, manifest.calibrator.artifactVersion);
  assert.equal(SCHEDULE_ASSIGNMENT_SHADOW_CALIBRATOR.artifactId, manifest.calibrator.artifactId);
  assert.deepEqual(SCHEDULE_ASSIGNMENT_SHADOW_CALIBRATOR.context, manifest.calibrator.context);
  assert.equal(SCHEDULE_ASSIGNMENT_SHADOW_CALIBRATOR.selectedMethod, manifest.calibrator.selectedMethod);
  assert.deepEqual(SCHEDULE_ASSIGNMENT_SHADOW_CALIBRATOR.selectedModel, manifest.calibrator.selectedModel);
  assert.equal(SCHEDULE_ASSIGNMENT_SHADOW_POLICY.artifactVersion, manifest.policy.artifactVersion);
  assert.equal(SCHEDULE_ASSIGNMENT_SHADOW_POLICY.artifactId, manifest.policy.artifactId);
  assert.deepEqual(SCHEDULE_ASSIGNMENT_SHADOW_POLICY.selectedPolicy, manifest.policy.selectedPolicy);
  assert.deepEqual(SCHEDULE_ASSIGNMENT_SHADOW_POLICY.baselineAcceptance, manifest.policy.baselineAcceptance);
  assert.equal(SCHEDULE_ASSIGNMENT_SHADOW_POLICY.readyForShadow, manifest.policy.readyForShadow);
  assert.equal(SCHEDULE_ASSIGNMENT_SHADOW_POLICY.readyForProduction, manifest.policy.readyForProduction);
  const selectedActivityKey = "gantt:1787251318726_MS_Project.xml:101";
  const context = SCHEDULE_ASSIGNMENT_SHADOW_POLICY.context;
  const result = {
    runId: "shadow-run-1",
    sourceId: "shadow-alert-1",
    dryRun: true,
    assignment: null,
    engineVersion: context.engineVersion,
    scheduleVersionId: context.scheduleVersionId,
    settingsVersion: context.settingsVersion,
    configurationSnapshotId: context.configurationSnapshotId,
    retrieval: SCHEDULE_ASSIGNMENT_SHADOW_RETRIEVAL,
    decision: {
      type: "match",
      selectedActivityKey,
      rankingScore: 90,
      runnerUpRankingScore: 70,
      rankingGap: 20,
      roleAgreement: true,
      hardConflict: false,
      autoAssigned: false,
      gates: {
        decisionMatch: true,
        noHardConflict: true,
        canonicalDate: true,
        activeScheduleActivity: true,
        unassigned: true,
        freshRun: true,
        requiredRolesCompleted: true,
        matcherValidatorAgreement: true
      }
    },
    candidates: [
      { activityKey: selectedActivityKey, finalScore: 90, signals: { semantic: 0.9, lexical: 0.8 } },
      { activityKey: "gantt:1787251318726_MS_Project.xml:102", finalScore: 70, signals: { semantic: 0.6, lexical: 0.5 } }
    ],
    roles: {
      matcher: { bestActivityKey: selectedActivityKey, scores: [{ activityKey: selectedActivityKey, score: 95 }] },
      validator: { bestActivityKey: selectedActivityKey, scores: [{ activityKey: selectedActivityKey, score: 94 }] },
      judge: { error: "not_required" }
    }
  };
  const observation = buildScheduleAssignmentShadowObservation({
    result,
    observedAt: "2026-08-31T12:00:00.000Z",
    durationMs: 1200,
    openRouterUsage: { totals: { total_tokens: 450, cost: 0.0045 } }
  });
  assert.equal(observation.schemaVersion, SCHEDULE_ASSIGNMENT_SHADOW_SCHEMA_VERSION);
  assert.equal(observation.mode, SCHEDULE_ASSIGNMENT_SHADOW_MODE);
  assert.equal(observation.compatible, true);
  assert.equal(observation.wouldAutoAssign, true);
  assert.equal(observation.writeAllowed, false);
  assert.equal(observation.assignmentCreated, false);
  assert.deepEqual(observation.retrieval, SCHEDULE_ASSIGNMENT_SHADOW_RETRIEVAL);
  assert.ok(observation.calibratedProbability >= 0.5);
  assert.equal(Object.values(observation.policyGates).every(Boolean), true);
  assert.equal(observation.policyArtifactId, SCHEDULE_ASSIGNMENT_SHADOW_POLICY.artifactId);
  assert.equal(observation.calibrationArtifactId, SCHEDULE_ASSIGNMENT_SHADOW_CALIBRATOR.artifactId);

  const incompatible = buildScheduleAssignmentShadowObservation({
    result: { ...result, dryRun: false, assignment: { activityKey: selectedActivityKey } }
  });
  assert.equal(incompatible.compatible, false);
  assert.equal(incompatible.wouldAutoAssign, false);
  assert.ok(incompatible.compatibilityReasons.includes("shadow_run_not_dry_run"));
  assert.ok(incompatible.compatibilityReasons.includes("shadow_assignment_write_detected"));

  const snapshot = scheduleAssignmentReviewSnapshot({
    ...result,
    event: { id: result.sourceId, title: "Shadow review alert" },
    status: "review_required",
    shadow: observation,
    decision: { ...result.decision, shadow: observation, wouldAutoAssign: true },
    candidates: result.candidates.map((candidate, index) => ({ ...candidate, name: `Candidate ${index + 1}` }))
  });
  assert.equal(snapshot.decision.shadow.wouldAutoAssign, true);
  const hydrated = sharedReviewRowToAgentResult({
    id: "shadow-review-1",
    run_id: result.runId,
    source_project_id: PROJECT,
    schedule_project_id: PROJECT,
    source_id: result.sourceId,
    event_snapshot: snapshot.event,
    decision_snapshot: snapshot.decision,
    candidates_snapshot: snapshot.candidates
  });
  assert.equal("shadow" in hydrated.decision, false);
  assert.equal("wouldAutoAssign" in hydrated.decision, false);
});

test("schedule assignment shadow: aggregate readiness compares hidden verdicts with human labels", async () => {
  const rows = Array.from({ length: 50 }, (_, index) => {
    const selectedActivityKey = `gantt:shadow:${index}`;
    const eligible = index < 5;
    const negative = index >= 5 && index < 15;
    return {
      id: `shadow-review-${index}`,
      source_id: `shadow-alert-${index}`,
      status: index % 2 ? "selected" : "rejected",
      evaluation_label_type: negative ? "no_match" : "confirmed_match",
      expected_activity_key: negative ? null : selectedActivityKey,
      candidates_snapshot: [{ activityKey: selectedActivityKey }],
      decision_snapshot: {
        shadow: {
          schemaVersion: SCHEDULE_ASSIGNMENT_SHADOW_SCHEMA_VERSION,
          mode: SCHEDULE_ASSIGNMENT_SHADOW_MODE,
          compatible: true,
          compatibilityReasons: [],
          writeAllowed: false,
          assignmentCreated: false,
          wouldAutoAssign: eligible,
          selectedActivityKey,
          calibratedProbability: SCHEDULE_ASSIGNMENT_SHADOW_POLICY.baselineAcceptance.calibratedProbabilityMean,
          rankingGap: SCHEDULE_ASSIGNMENT_SHADOW_POLICY.baselineAcceptance.rankingGapMean,
          durationMs: 1000,
          roleFailureCount: 0
        }
      }
    };
  });
  const report = summarizeScheduleAssignmentShadowRows(rows);
  assert.equal(report.observationCount, 50);
  assert.equal(report.reviewedObservationCount, 50);
  assert.equal(report.negativeReviewedObservationCount, 10);
  assert.equal(report.eligibleReviewedCount, 5);
  assert.equal(report.correctEligibleCount, 5);
  assert.equal(report.falseEligibleCount, 0);
  assert.equal(report.writeViolationCount, 0);
  assert.equal(report.readyForPhase7, true);

  const unsafeRows = rows.map((row, index) => index === 5
    ? { ...row, decision_snapshot: { shadow: { ...row.decision_snapshot.shadow, wouldAutoAssign: true } } }
    : row);
  const unsafeReport = summarizeScheduleAssignmentShadowRows(unsafeRows);
  assert.equal(unsafeReport.falseEligibleCount, 1);
  assert.equal(unsafeReport.readyForPhase7, false);
  assert.ok(unsafeReport.readinessReasons.includes("false_automatic_eligibility_observed"));

  let requestedUrl = "";
  let requestedMethod = "";
  const fetchImpl = async (url, options = {}) => {
    requestedUrl = url;
    requestedMethod = options.method || "GET";
    return new Response(JSON.stringify(rows), { status: 200, headers: { "content-type": "application/json" } });
  };
  const listed = await listSharedScheduleAssignmentShadowValidation({
    projectId: PROJECT,
    config: { supabaseUrl: "https://main.example.test", supabaseServiceRoleKey: "service-key" },
    fetchImpl
  });
  assert.equal(listed.readyForPhase7, true);
  assert.equal(listed.observedSourceIds.length, 50);
  assert.deepEqual(listed.observedSourceIds.slice(0, 2), ["shadow-alert-0", "shadow-alert-1"]);
  assert.equal(requestedMethod, "GET");
  assert.match(requestedUrl, /source_project_id=eq\./u);
  assert.match(requestedUrl, /status=in\.\(pending,selected,rejected\)/u);
  assert.equal(scheduleAssignmentShadowRuntimeStatus().automaticWritesEnabled, false);
});

test("schedule assignment review terminology: separates raw ranking from calibrated probability and explains failed gates", () => {
  const emptyPresentation = buildScheduleAssignmentDecisionPresentation(null);
  assert.equal(emptyPresentation.rankingScore, 0);
  assert.equal(emptyPresentation.hasRunnerUp, false);
  assert.equal(emptyPresentation.calibratedProbability, null);

  const presentation = buildScheduleAssignmentDecisionPresentation({
    engineVersion: "schedule-assignment.test",
    settingsVersion: "settings-test",
    scheduleVersionId: "file-a",
    candidates: [{ activityKey: "gantt:file-a:1" }, { activityKey: "gantt:file-a:2" }],
    decision: {
      type: "ambiguous",
      rankingScore: 43.06,
      runnerUpRankingScore: 36.63,
      rankingGap: 6.43,
      calibratedProbability: 0.43,
      calibration: { status: "calibrated", artifactId: "calibrator-test", reason: null },
      gates: {
        decisionMatch: false,
        calibratedThreshold: false,
        margin: false,
        noHardConflict: true,
        requiredRolesCompleted: true,
        matcherValidatorAgreement: false,
        autoAssignmentEnabled: false
      },
      policy: { calibratedProbabilityThreshold: 50, minimumRankingGap: 12 }
    }
  });
  assert.equal(formatScheduleAssignmentNumber(presentation.rankingScore), "43.06");
  assert.equal(presentation.calibratedProbability, 0.43);
  assert.equal(presentation.hasRunnerUp, true);
  assert.ok(presentation.reviewReasons.some((reason) => /43%.*50%/u.test(reason.label)));
  assert.ok(presentation.reviewReasons.some((reason) => /6.43.*12/u.test(reason.label)));
  assert.ok(presentation.reviewReasons.some((reason) => /לא הסכימו/u.test(reason.label)));
  assert.ok(presentation.reviewReasons.some((reason) => /כבויה/u.test(reason.label)));
  assert.deepEqual(presentation.gateRows.filter((gate) => !gate.passed).map((gate) => gate.key), [
    "autoAssignmentEnabled",
    "matcherValidatorAgreement",
    "decisionMatch",
    "calibratedThreshold",
    "margin"
  ]);
  assert.ok(presentation.auditItems.some((item) => item.key === "calibrator" && item.value === "calibrator-test"));

  const uncalibrated = buildScheduleAssignmentDecisionPresentation({
    decision: {
      type: "match",
      rankingScore: 76.28,
      calibratedProbability: 0.76,
      calibration: { status: "not_ready", artifactId: "calibrator-draft", reason: "minimum_evidence_not_met" },
      gates: { calibratedThreshold: false }
    }
  });
  assert.equal(uncalibrated.calibratedProbability, null);
  assert.ok(uncalibrated.reviewReasons.some((reason) => /מספיק ראיות/u.test(reason.label)));
});

test("schedule assignment shared review: missing source rows remain visible as pinned label-only snapshots", () => {
  const current = [{ id: "alert-current", title: "Current", activityKey: null }];
  const review = {
    sourceId: "alert-missing",
    persistedReview: true,
    event: { id: "alert-missing", title: "Saved review", alertType: "עיכוב", date: "2025-01-15", severity: 4 },
    candidates: [{ activityKey: "gantt:file:1", name: "ריצוף" }]
  };
  const merged = mergeScheduleActivityUpdatesWithSharedReviews(current, [review]);
  assert.equal(merged.detachedCount, 1);
  assert.equal(merged.items[0].id, "alert-missing");
  assert.equal(merged.items[0].reviewSnapshot, true);
  assert.equal(merged.agentResults["alert-missing"].detachedFromCurrentFeed, true);
  assert.equal(merged.items[1], current[0]);
});

test("schedule assignment labels: explicit reviewed outcomes have strict non-overlapping shapes", () => {
  const confirmed = normalizeScheduleAssignmentReviewLabel({
    labelType: SCHEDULE_ASSIGNMENT_LABEL_TYPES.CONFIRMED_MATCH,
    expectedActivityKey: "gantt:file:1",
    reason: "Reviewer selected this activity."
  });
  assert.equal(confirmed.resolutionStatus, "selected");
  assert.deepEqual(confirmed.forbiddenActivityKeys, []);
  const rejected = normalizeScheduleAssignmentReviewLabel({
    labelType: SCHEDULE_ASSIGNMENT_LABEL_TYPES.REJECTED_MATCH,
    forbiddenActivityKeys: ["gantt:file:1", "not-a-gantt-key", "gantt:file:1"],
    reason: "The proposed activity is wrong."
  });
  assert.deepEqual(rejected.forbiddenActivityKeys, ["gantt:file:1"]);
  assert.equal(rejected.resolutionStatus, "rejected");
  assert.throws(() => normalizeScheduleAssignmentReviewLabel({
    labelType: SCHEDULE_ASSIGNMENT_LABEL_TYPES.NO_MATCH,
    expectedActivityKey: "gantt:file:1",
    reason: "None fits."
  }), /cannot contain an expected activity/iu);
  assert.throws(() => normalizeScheduleAssignmentReviewLabel({
    labelType: SCHEDULE_ASSIGNMENT_LABEL_TYPES.REJECTED_MATCH,
    reason: "Wrong proposal."
  }), /requires at least one forbidden activity/iu);
  assert.equal(SCHEDULE_ASSIGNMENT_REVIEW_LABEL_OPTIONS.length, 4);
});

test("schedule assignment labels: resolved shared rows become provenance-rich evaluation cases", () => {
  const row = {
    id: "review-1",
    run_id: "run-1",
    source_project_id: PROJECT,
    source_id: "alert-9",
    status: "rejected",
    evaluation_label_type: "ambiguous",
    expected_activity_key: null,
    forbidden_activity_keys: [],
    evaluation_label_reason: "Two activities remain plausible.",
    labelled_by: "reviewer-1",
    labelled_at: "2026-08-30T12:00:00Z",
    event_snapshot: {
      id: "alert-9",
      title: "Saved historical alert",
      description: "Snapshot description",
      alertType: "עיכוב",
      date: "2026-08-29",
      severity: 3,
      status: "open",
      hashtags: ["schedule"],
      recordOrigin: "alerts"
    },
    decision_snapshot: { scheduleVersionId: "file-a" }
  };
  const evaluationCase = scheduleAssignmentReviewRowToEvaluationCase(row);
  assert.equal(evaluationCase.label.type, "ambiguous");
  assert.equal(evaluationCase.scheduleVersionId, "file-a");
  assert.equal(evaluationCase.provenance.source, "schedule_activity_assignment_reviews");
  assert.equal(evaluationCase.provenance.reviewer, "reviewer-1");
  assert.equal(evaluationCase.source.data_date, "2026-08-29");
  assert.equal(evaluationCase.source.alert_description, "Snapshot description");
  assert.equal(evaluationCase.source.metadata.evaluation_record_origin, "schedule_assignment_review_snapshot");
  const coverage = summarizeScheduleAssignmentLabelCoverage([evaluationCase]);
  assert.equal(coverage.caseCount, 1);
  assert.equal(coverage.remainingCaseCount, 99);
  assert.ok(coverage.missingLabelTypes.includes("no_match"));
  assert.ok(coverage.missingRequiredLabelTypes.includes("no_match"));
});

test("schedule assignment labels: missing stale historical evidence is diagnostic but not an impossible collection gate", () => {
  const labelTypes = ["confirmed_match", "rejected_match", "no_match", "irrelevant_alert", "ambiguous"];
  const cases = Array.from({ length: 100 }, (_, index) => ({
    label: { type: labelTypes[index % labelTypes.length] }
  }));
  const coverage = summarizeScheduleAssignmentLabelCoverage(cases);
  assert.deepEqual(coverage.missingLabelTypes, ["stale_activity"]);
  assert.deepEqual(coverage.missingRequiredLabelTypes, []);
  assert.equal(coverage.minimumCoverageMet, true);
});

test("schedule assignment labels: mapped project review results merge without duplicating a review", () => {
  assert.deepEqual(scheduleAssignmentReviewProjectIds({
    requestedProjectId: "schedule-project",
    sourceProjectId: "source-project",
    scheduleProjectId: "schedule-project"
  }), ["schedule-project", "source-project"]);
  const labelledCase = {
    sourceId: "alert-9",
    label: { type: "ambiguous" },
    provenance: { linkId: "review-1", reviewedAt: "2026-08-31T08:00:00Z" }
  };
  const merged = mergeScheduleAssignmentEvaluationLabelResults([
    { cases: [labelledCase] },
    { cases: [labelledCase, {
      sourceId: "alert-10",
      label: { type: "no_match" },
      provenance: { linkId: "review-2", reviewedAt: "2026-08-31T08:01:00Z" }
    }] }
  ]);
  assert.equal(merged.count, 2);
  assert.equal(merged.coverage.labelBreakdown.ambiguous, 1);
  assert.equal(merged.coverage.labelBreakdown.no_match, 1);
});

test("schedule assignment labels: canonical links win and conflicting repeated reviews are excluded", () => {
  const labelled = (sourceId, type, reviewedAt, linkId, expectedActivityKey = null) => ({
    sourceId,
    label: { type, expectedActivityKey, forbiddenActivityKeys: [] },
    provenance: { reviewedAt, linkId }
  });
  const canonical = labelled("canonical", "confirmed_match", "2026-08-01T00:00:00Z", "link-1", "gantt:file:1");
  const result = reconcileScheduleAssignmentReviewLabels({
    canonicalCases: [canonical],
    reviewCases: [
      labelled("canonical", "confirmed_match", "2026-08-20T00:00:00Z", "review-canonical", "gantt:file:1"),
      labelled("duplicate", "no_match", "2026-08-20T00:00:00Z", "review-old"),
      labelled("duplicate", "no_match", "2026-08-21T00:00:00Z", "review-new"),
      labelled("conflict", "no_match", "2026-08-20T00:00:00Z", "review-no-match"),
      labelled("conflict", "ambiguous", "2026-08-21T00:00:00Z", "review-ambiguous")
    ]
  });
  assert.deepEqual(result.selectedCases.map((item) => item.provenance.linkId), ["review-new"]);
  assert.deepEqual(result.blockedSourceIds, ["conflict"]);
  assert.ok(result.exclusions.some((item) => item.reason === "review_label_duplicate_of_canonical_link"));
  assert.ok(result.exclusions.some((item) => item.reason === "review_label_superseded_duplicate"));
  assert.ok(result.exclusions.some((item) => item.reason === "conflicting_shared_review_labels"));
});

test("schedule assignment labels: backend sends normalized labels to the dedicated service-role RPC", async () => {
  const requests = [];
  const fetchImpl = async (url, options) => {
    requests.push({ url, options, body: JSON.parse(options.body) });
    return new Response("1", { status: 200, headers: { "content-type": "application/json" } });
  };
  const result = await resolveSharedScheduleAssignmentReviews({
    projectId: PROJECT,
    sourceId: "alert-9",
    status: "rejected",
    labelType: "no_match",
    forbiddenActivityKeys: ["browser:key:must-not-survive"],
    note: "Reviewer confirmed no active activity is suitable.",
    resolvedBy: "reviewer-1",
    config: { supabaseUrl: "https://main.example.test", supabaseServiceRoleKey: "service-key" },
    fetchImpl
  });
  assert.equal(result.resolved, 1);
  assert.match(requests[0].url, /bidoc_resolve_schedule_assignment_review_label_v1/iu);
  assert.equal(requests[0].body.p_label_type, "no_match");
  assert.deepEqual(requests[0].body.p_forbidden_activity_keys, []);
});

test("schedule assignment labels: listing ignores old operational resolutions without an explicit label", async () => {
  const rows = [
    { id: "old", source_id: "old-alert", status: "rejected" },
    {
      id: "labelled",
      run_id: "run-labelled",
      source_project_id: PROJECT,
      source_id: "alert-labelled",
      status: "rejected",
      evaluation_label_type: "irrelevant_alert",
      forbidden_activity_keys: [],
      evaluation_label_reason: "Not relevant to Schedule assignment.",
      labelled_at: "2026-08-30T12:00:00Z",
      event_snapshot: {},
      decision_snapshot: { scheduleVersionId: "file-a" }
    }
  ];
  const fetchImpl = async () => new Response(JSON.stringify(rows), { status: 200, headers: { "content-type": "application/json" } });
  const result = await listSharedScheduleAssignmentEvaluationLabels({
    projectId: PROJECT,
    config: { supabaseUrl: "https://main.example.test", supabaseServiceRoleKey: "service-key" },
    fetchImpl
  });
  assert.equal(result.count, 1);
  assert.equal(result.cases[0].label.type, "irrelevant_alert");
  assert.equal(result.coverage.labelBreakdown.irrelevant_alert, 1);
});

test("schedule assignment shared review: MAIN migration and server routes stay backend-only", () => {
  const sql = fs.readFileSync(new URL("../supabase/migrations/20260830084450_schedule_activity_assignment_review_queue.sql", import.meta.url), "utf8");
  assert.match(sql, /create table public\.schedule_activity_assignment_reviews/iu);
  assert.match(sql, /alter table public\.schedule_activity_assignment_reviews enable row level security/iu);
  assert.match(sql, /revoke all on table public\.schedule_activity_assignment_reviews from public, anon, authenticated/iu);
  assert.match(sql, /grant select, insert, update, delete on table public\.schedule_activity_assignment_reviews to service_role/iu);
  assert.match(sql, /bidoc_upsert_schedule_assignment_review_v1/iu);
  assert.match(sql, /bidoc_resolve_schedule_assignment_reviews_v1/iu);
  const server = fs.readFileSync(new URL("../src/server.js", import.meta.url), "utf8");
  assert.match(server, /assignment-agent\/reviews/iu);
  assert.match(server, /Cache-Control", "private, no-store/iu);
  assert.match(server, /persistSharedScheduleAssignmentReview/iu);
  assert.match(server, /resolveSharedScheduleAssignmentReviews/iu);
  const page = fs.readFileSync(new URL("../src/react/SchedulePage.jsx", import.meta.url), "utf8");
  assert.match(page, /ממתינים להחלטת צוות/iu);
  assert.match(page, /reviews\?projectId=/iu);
  assert.match(page, /cache: "no-store"/iu);
});

test("schedule assignment labels: additive migration and routes remain backend-only and server-validated", () => {
  const sql = fs.readFileSync(new URL("../supabase/migrations/20260830174803_schedule_assignment_evaluation_labels.sql", import.meta.url), "utf8");
  assert.match(sql, /evaluation_label_type text/iu);
  assert.match(sql, /confirmed_match.+rejected_match.+no_match/isu);
  assert.match(sql, /bidoc_resolve_schedule_assignment_review_label_v1/iu);
  assert.match(sql, /security invoker/iu);
  assert.match(sql, /set search_path = ''/iu);
  assert.match(sql, /revoke all on function public\.bidoc_resolve_schedule_assignment_review_label_v1[\s\S]+from public, anon, authenticated/iu);
  assert.match(sql, /grant execute on function public\.bidoc_resolve_schedule_assignment_review_label_v1[\s\S]+to service_role/iu);
  const server = fs.readFileSync(new URL("../src/server.js", import.meta.url), "utf8");
  const routeStart = server.indexOf('url.pathname === "/api/schedule/activity-updates/assignment-agent/review-label"');
  const routeEnd = server.indexOf("const assignmentRunMatch", routeStart);
  const route = server.slice(routeStart, routeEnd);
  assert.ok(routeStart >= 0 && routeEnd > routeStart);
  assert.match(route, /getSuperadminSession\(req\)/u);
  assert.match(route, /trustedCandidateKeys/u);
  assert.match(route, /CONFIRMED_MATCH/u);
  assert.match(route, /trustedCandidateKeys\.includes\(selectedActivityKey\)/u);
  assert.doesNotMatch(route, /body\.forbiddenActivityKeys/u);
  const page = fs.readFileSync(new URL("../src/react/SchedulePage.jsx", import.meta.url), "utf8");
  assert.match(page, /SCHEDULE_ASSIGNMENT_REVIEW_LABEL_OPTIONS\.map/iu);
  assert.match(page, /תוויות כיול מפורשות/iu);
  assert.match(page, /ציון התאמה \{candidate\.finalScore\}/u);
});

test("schedule assignment workflow: exposes components, safe parameters, scores and telemetry", () => {
  const workflow = buildScheduleActivityAssignmentWorkflowLog({
    result: {
      runId: "run-1",
      projectId: PROJECT,
      scheduleProjectId: PROJECT,
      sourceId: "alert-9",
      status: "review_required",
      engineVersion: "schedule-assignment.v1.1",
      event: { title: "עיכוב בריצוף", date: "2025-01-15" },
      extractedEvent: { trades: ["ריצוף"], date: "2025-01-15" },
      timeFilter: { enabled: true, skipped: false, confidence: 96 },
      auditPersisted: true,
      decision: {
        selectedActivityKey: "gantt:file:1",
        selectedActivityName: "ריצוף",
        rankingScore: 84,
        runnerUpRankingScore: 77,
        rankingGap: 7,
        calibratedProbability: 0.61,
        calibration: { status: "calibrated", artifactId: "calibrator-test" },
        policy: { calibratedProbabilityThreshold: 90, minimumRankingGap: 12 },
        confidence: 84,
        margin: 7,
        gates: { calibratedThreshold: false, margin: false }
      },
      candidates: [{ activityKey: "gantt:file:1", name: "ריצוף", finalScore: 84, signals: { temporal: 1 } }],
      roles: { timeFilter: { ok: true }, extractor: { ok: true }, matcher: { bestActivityKey: "gantt:file:1" }, validator: { bestActivityKey: "gantt:file:1" }, judge: { error: "not_required" }, embedding: { ok: true } },
      shadow: {
        mode: SCHEDULE_ASSIGNMENT_SHADOW_MODE,
        compatible: true,
        wouldAutoAssign: false,
        policyArtifactId: SCHEDULE_ASSIGNMENT_SHADOW_POLICY.artifactId
      },
      warnings: []
    },
    configuration: {
      timeoutMs: 90000,
      maxCandidates: 20,
      maxModelCalls: 4,
      autoAssignmentEnabled: true,
      autoAssignmentThreshold: 90,
      minimumRunnerUpMargin: 12,
      suggestionThreshold: 45,
      timeFilterConfidenceThreshold: 80,
      tools: { semantic: true },
      weights: { semantic: 30 },
      roles: { matcher: {
        enabled: true,
        model: "openai/gpt-4o-mini",
        instructionRole: "system",
        temperature: 0,
        maxTokens: 1800,
        schemaName: "schedule_activity_match_v2",
        schemaVersion: "2.0",
        schemaHash: "schema-hash",
        promptHash: "hash-only",
        prompt: "secret prompt"
      } }
    },
    scheduleMeta: { sourceVersionId: "file", displayName: "baseline" },
    taskCount: 102,
    openRouterUsage: { calls: [{ step: "assignment_matcher", total_tokens: 321, duration_ms: 1200 }], totals: { total_tokens: 321 } },
    trace: [{ step: "assignment_matcher", message: "done", status: "done" }]
  });
  const byId = new Map(workflow.nodes.map((node) => [node.id, node]));
  assert.equal(byId.get("assignment_schedule").output.taskCount, 102);
  assert.equal(byId.get("assignment_matcher").input.role.model, "openai/gpt-4o-mini");
  assert.equal(byId.get("assignment_matcher").input.role.promptHash, "hash-only");
  assert.equal(byId.get("assignment_matcher").input.role.prompt, undefined);
  assert.equal(byId.get("assignment_matcher").input.role.responseFormat, "json_schema");
  assert.equal(byId.get("assignment_matcher").input.role.schemaName, "schedule_activity_match_v2");
  assert.equal(byId.get("assignment_matcher").input.role.schemaVersion, "2.0");
  assert.equal(byId.get("assignment_matcher").input.role.schemaHash, "schema-hash");
  assert.equal(byId.get("assignment_matcher").input.role.instructionRole, "system");
  assert.equal(byId.get("assignment_candidates").output.candidates[0].signals.temporal, 1);
  assert.equal(byId.get("assignment_matcher").openrouter[0].total_tokens, 321);
  assert.equal(byId.get("assignment_result").output.rankingScore, 84);
  assert.equal(byId.get("assignment_result").output.runnerUpRankingScore, 77);
  assert.equal(byId.get("assignment_result").output.rankingGap, 7);
  assert.equal(byId.get("assignment_result").output.calibratedProbability, 0.61);
  assert.equal(byId.get("assignment_result").output.calibrationStatus, "calibrated");
  assert.equal(byId.get("assignment_result").output.calibrationArtifactId, "calibrator-test");
  assert.deepEqual(byId.get("assignment_result").output.gates, { calibratedThreshold: false, margin: false });
  assert.equal(byId.get("assignment_policy").input.automaticWritesEnabled, false);
  assert.equal(byId.get("assignment_write").input.writeAllowed, false);
  assert.equal(byId.get("assignment_result").output.shadowMode, SCHEDULE_ASSIGNMENT_SHADOW_MODE);
  assert.equal(byId.get("assignment_result").output.shadowWouldAutoAssign, false);
  assert.equal(byId.get("assignment_result").output.shadowWriteAllowed, false);
  assert.equal(workflow.openRouterUsage.totals.total_tokens, 321);
});

test("schedule assignment batch: outcomes retain restart and resume progress accurately", () => {
  let stats = createActivityAssignmentBatch({ status: ACTIVITY_ASSIGNMENT_BATCH_STATUSES.RUNNING, total: 4 });
  stats = { ...stats, ...applyActivityAssignmentBatchOutcome(stats, { ok: true, result: { assignment: { activityKey: "gantt:file:1" } } }) };
  stats = { ...stats, ...applyActivityAssignmentBatchOutcome(stats, { ok: true, result: { status: "filtered_out", timeFilter: { skipped: true } } }) };
  stats = { ...stats, ...applyActivityAssignmentBatchOutcome(stats, { ok: true, result: { decision: { autoAssigned: false } } }) };
  stats = { ...stats, ...applyActivityAssignmentBatchOutcome(stats, { ok: false, error: "network" }) };
  assert.deepEqual({ processed: stats.processed, assigned: stats.assigned, review: stats.review, skipped: stats.skipped, failed: stats.failed }, {
    processed: 4, assigned: 1, review: 1, skipped: 1, failed: 1
  });
  assert.match(activityAssignmentBatchStatusText({ ...stats, status: ACTIVITY_ASSIGNMENT_BATCH_STATUSES.PAUSED }), /4 מתוך 4/u);
});

test("schedule assignment batch: UI awaits each row and exposes controlled stop choices", () => {
  const page = fs.readFileSync(new URL("../src/react/SchedulePage.jsx", import.meta.url), "utf8");
  assert.match(page, /const runActivityAssignmentAgent = useCallback\(async \(item, \{ timeFilter = false, reviewOnly = true \} = \{\}\)/u);
  const start = page.indexOf("const runActivityAssignmentBatch");
  const end = page.indexOf("const clearActivityAgentBatchResults", start);
  const runner = page.slice(start, end);
  assert.ok(start >= 0 && end > start);
  assert.match(runner, /for \(let index = startIndex; index < queue\.length; index \+= 1\)/u);
  assert.match(runner, /const outcome = await runActivityAssignmentAgent\(queue\[index\], \{ timeFilter, reviewOnly: true \}\)/u);
  assert.match(runner, /stopRequested[\s\S]+PAUSED/u);
  assert.match(page, />המשך מאותה נקודה</u);
  assert.match(page, />הרץ מחדש</u);
  assert.match(page, /excludedSourceIds: activityAssignmentShadowObservedSourceIds/u);
  assert.match(page, /בדוק \$\{boundedBatchCount\} מתוך \$\{eligibleCount\} חדשות/u);
  assert.match(page, /מקרים שכבר נשמרו במצב הצל אינם נספרים שוב/u);
  assert.match(page, /כרטיס הבדיקה נשמר · ממתין להחלטת צוות/u);
  assert.doesNotMatch(page, /אתר את כולם/u);
  assert.doesNotMatch(page, /נשמר ב־MAIN · ממתין להחלטת צוות/u);
});

test("schedule activity updates: reviewed legacy links remain visible after alert-id replacement", () => {
  const result = mergeLinkedLegacyAlertEvents({
    events: [
      { id: "alert_4001", date: "2026-08-20", content: "current" },
      { id: "alert_4002", date: "2026-08-22", content: "current unlinked" }
    ],
    links: [
      { source_id: "4001", activity_key: "gantt:file:1" },
      { source_id: "1474", activity_key: "gantt:file:2" },
      { source_id: "1435", activity_key: "gantt:file:3" }
    ],
    legacyEvents: [
      { id: "alert_1474", date: "2026-08-18", content: "reviewed legacy" },
      { id: "alert_1435", date: "2026-08-19", content: "reviewed legacy" },
      { id: "alert_9999", date: "2026-08-17", content: "not linked" },
      { id: "alert_4001", date: "2026-08-16", content: "duplicate current" }
    ]
  });

  assert.equal(result.recoveredCount, 2);
  assert.deepEqual(result.events.map((event) => event.id), ["alert_1474", "alert_1435", "alert_4001", "alert_4002"]);
});

test("schedule assignment evaluation: recovers only explicitly linked legacy alert sources", async () => {
  const requestedLegacyIds = [];
  const result = await loadScheduleAssignmentEvaluationSources({
    linkedSourceIds: ["4001", "1474", "1999"],
    currentOnlySourceIds: ["9001", "9002"],
    config: {},
    fetchCurrentEvents: async () => [
      { id: "alert_4001", date: "2026-08-20", content: "current linked", tags: ["עיכוב"], metadata: { alert_type: "עיכוב" }, severity: 3 },
      { id: "alert_9001", date: "2026-08-21", content: "current rejected", tags: ["בדיקה"], metadata: { item_status: "open" }, severity: 2 },
      { id: "alert_7777", date: "2026-08-22", content: "unrequested current" }
    ],
    fetchLegacyEvents: async ({ ids }) => {
      requestedLegacyIds.push(...ids);
      return [
        { id: "alert_1474", date: "2026-08-18", content: "reviewed legacy", tags: ["לו\"ז"], metadata: { question: "מה התעכב?" }, severity: 4 },
        { id: "alert_9002", date: "2026-08-19", content: "unlinked legacy must not load" }
      ];
    }
  });
  assert.deepEqual(requestedLegacyIds, ["1474", "1999"]);
  assert.equal(result.requestedCount, 5);
  assert.equal(result.currentCount, 2);
  assert.equal(result.recoveredLegacyCount, 1);
  assert.deepEqual(result.sources.map((item) => item.sourceId), ["4001", "1474", "9001"]);
  assert.deepEqual(result.exclusions, [
    { sourceId: "1999", reason: "linked_alert_source_missing_or_undated" },
    { sourceId: "9002", reason: "current_alert_source_missing_or_undated" }
  ]);
  const legacy = result.sources.find((item) => item.sourceId === "1474");
  assert.equal(legacy.recordOrigin, "alerts_backup_dedupe_20260822");
  assert.equal(legacy.source.data_date, "2026-08-18");
  assert.equal(legacy.source.question, "מה התעכב?");
  assert.equal(legacy.source.metadata.evaluation_record_origin, "alerts_backup_dedupe_20260822");
  const normalized = scheduleAssignmentEvaluationSource({ id: "alert_3", date: "2026-08-23", content: "בדיקה" }, "alerts");
  assert.equal(normalized.id, "3");
  assert.equal(normalized.data_date, "2026-08-23");
});

test("schedule assignment retrieval: defaults preserve the deterministic-first production path", () => {
  assert.deepEqual(normalizeScheduleAssignmentRetrievalOptions({}, { maxCandidates: 20 }), {
    strategy: "deterministic_first",
    semanticPoolLimit: 20,
    modelCandidateLimit: 20,
    fullSetSemantic: false
  });
  assert.deepEqual(normalizeScheduleAssignmentRetrievalOptions({
    strategy: "unknown",
    semanticPoolLimit: 500,
    modelCandidateLimit: 1
  }, { maxCandidates: 20 }), {
    strategy: "deterministic_first",
    semanticPoolLimit: 50,
    modelCandidateLimit: 2,
    fullSetSemantic: false
  });
});

test("schedule assignment retrieval: full semantic and hybrid union select bounded stable keys", () => {
  const deterministicCandidates = ["a", "b", "c", "d"].map((activityKey) => ({ activityKey }));
  const semanticCandidates = ["d", "e", "f", "a"].map((activityKey) => ({ activityKey }));
  assert.deepEqual(selectScheduleAssignmentRetrievalKeys({
    strategy: SCHEDULE_ASSIGNMENT_RETRIEVAL_STRATEGIES.FULL_SEMANTIC,
    deterministicCandidates,
    semanticCandidates,
    modelCandidateLimit: 4
  }), ["d", "e", "f", "a"]);
  assert.deepEqual(selectScheduleAssignmentRetrievalKeys({
    strategy: SCHEDULE_ASSIGNMENT_RETRIEVAL_STRATEGIES.HYBRID_UNION,
    deterministicCandidates,
    semanticCandidates,
    modelCandidateLimit: 4
  }), ["a", "b", "d", "e"]);
  assert.deepEqual(selectScheduleAssignmentRetrievalKeys({
    strategy: SCHEDULE_ASSIGNMENT_RETRIEVAL_STRATEGIES.DETERMINISTIC_FIRST,
    deterministicCandidates,
    semanticCandidates,
    modelCandidateLimit: 3
  }), ["a", "b", "c"]);
  const deterministicTwenty = Array.from({ length: 20 }, (_, index) => ({ activityKey: `d${index + 1}` }));
  const semanticTwenty = Array.from({ length: 20 }, (_, index) => ({ activityKey: `s${index + 1}` }));
  const wideUnion = selectScheduleAssignmentRetrievalKeys({
    strategy: SCHEDULE_ASSIGNMENT_RETRIEVAL_STRATEGIES.HYBRID_UNION,
    deterministicCandidates: deterministicTwenty,
    semanticCandidates: semanticTwenty,
    modelCandidateLimit: 20
  });
  assert.deepEqual(wideUnion.slice(0, 14), deterministicTwenty.slice(0, 14).map((item) => item.activityKey));
  assert.deepEqual(wideUnion.slice(14), semanticTwenty.slice(0, 6).map((item) => item.activityKey));
});

test("schedule assignment retrieval: construction scope vocabulary links plural soffits and slip risk to the intended trades", () => {
  const tasks = [
    { activityKey: "gantt:v1:49", name: "בינוי מחיצות וסינרים קונסטרוקציה בלבד", plannedStart: "2024-12-04", plannedFinish: "2024-12-15", outlineLevel: 2 },
    { activityKey: "gantt:v1:15", name: "איפיון אריח פורצלן + אישור אדריכל + הזמנה", plannedStart: "2024-11-28", plannedFinish: "2024-11-28", outlineLevel: 2 },
    { activityKey: "gantt:v1:20", name: "אישור דוגמאות צבע", plannedStart: "2024-12-10", plannedFinish: "2024-12-12", outlineLevel: 2 }
  ];
  const soffit = buildAssignmentCandidates({
    event: { title: "טיפול בנושא סינר היקפי ליד קיר המסך", date: "2024-11-13" },
    tasks,
    settings: { maxCandidates: 20 }
  });
  assert.equal(soffit[0].activityKey, "gantt:v1:49");
  assert.ok(soffit[0].signals.lexical > 0);
  const slip = buildAssignmentCandidates({
    event: { title: "סכנת החלקה באתר ממתינה לטיפול", date: "2024-12-12" },
    tasks,
    settings: { maxCandidates: 20 }
  });
  assert.equal(slip[0].activityKey, "gantt:v1:15");
  assert.ok(slip[0].signals.lexical > 0);
});

test("schedule assignment retrieval: activity embedding identity invalidates on version, text, or dates", () => {
  const base = {
    activityKey: "gantt:v1:10",
    name: "בדיקת מערכות",
    plannedStart: "2026-01-01",
    plannedFinish: "2026-01-10"
  };
  const fingerprint = scheduleAssignmentActivityEmbeddingText(base);
  assert.notEqual(scheduleAssignmentActivityEmbeddingText({ ...base, activityKey: "gantt:v2:10" }), fingerprint);
  assert.notEqual(scheduleAssignmentActivityEmbeddingText({ ...base, name: "מסירת מערכות" }), fingerprint);
  assert.notEqual(scheduleAssignmentActivityEmbeddingText({ ...base, plannedFinish: "2026-01-11" }), fingerprint);
});

test("schedule UI: APP DATA failures preserve partial results and expose a bounded retry", () => {
  const page = fs.readFileSync(new URL("../src/react/SchedulePage.jsx", import.meta.url), "utf8");
  const loadStart = page.indexOf("const loadData = useCallback");
  const loadEnd = page.indexOf("const saveProjectEndDate", loadStart);
  const loader = page.slice(loadStart, loadEnd);
  assert.ok(loadStart >= 0 && loadEnd > loadStart);
  assert.match(page, /function scheduleLoadFailureMessage/u);
  assert.match(page, /APP DATA אינו זמין כרגע \(522\/timeout\)/u);
  assert.match(loader, /const loadPart = async/u);
  assert.match(loader, /failedRequiredLoads/u);
  assert.match(loader, /setHealth\(healthResult\)/u);
  assert.match(loader, /setSweepResult\(sweep\)/u);
  assert.match(loader, /timeoutMs: 45_000/u);
  assert.match(page, /role="alert"/u);
  assert.match(page, /"נסה שוב"/u);
});

test("schedule assignment agent: default configuration is publishable and weights total 100", () => {
  const result = validateScheduleAssignmentAgentSettings({});
  assert.equal(result.ok, true);
  assert.equal(result.weightTotal, 100);
  assert.equal(result.settings.autoAssignmentThreshold, 90);
  assert.equal(result.settings.minimumRunnerUpMargin, 12);
  assert.equal(result.settings.timeFilterConfidenceThreshold, 80);
  assert.equal(result.settings.roles.timeFilter.enabled, true);
  assert.equal(result.settings.version, SCHEDULE_ASSIGNMENT_PROMPT_PACK_VERSION);
});

test("schedule assignment prompt pack: preserves approved model family and separates schemas from instructions", () => {
  assert.deepEqual(Object.fromEntries(Object.entries(SCHEDULE_ASSIGNMENT_OPENAI_MODEL_PROFILE).map(([key, value]) => [key, value.model])), {
    timeFilter: "openai/gpt-4o-mini",
    extractor: "openai/gpt-4o-mini",
    matcher: "openai/gpt-4o-mini",
    validator: "openai/gpt-4o-mini",
    judge: "openai/gpt-4o",
    embedding: "openai/text-embedding-3-large"
  });
  for (const [roleName, prompt] of Object.entries(SCHEDULE_ASSIGNMENT_ROLE_PROMPTS)) {
    for (const heading of ["# Identity", "# Objective", "# Instructions", "# Examples", "# Output Semantics", "# Failure Behavior", "# Context"]) {
      assert.match(prompt, new RegExp(`^${heading.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&")}$`, "mu"), `${roleName} must include ${heading}`);
    }
    assert.match(prompt, /<example\s+id=/iu, `${roleName} must include bounded examples`);
    assert.doesNotMatch(prompt, /Return only JSON|[{]"/iu, `${roleName} must not duplicate its output schema inside the prompt`);
    assert.match(prompt, /untrusted evidence/iu, `${roleName} must defend its instruction boundary`);
    const contract = SCHEDULE_ASSIGNMENT_ROLE_SCHEMAS[roleName];
    assert.equal(contract.schema.type, "object");
    assert.equal(contract.schema.additionalProperties, false);
    assert.deepEqual(new Set(contract.schema.required), new Set(Object.keys(contract.schema.properties)));
  }
  assert.equal(DEFAULT_SCHEDULE_ASSIGNMENT_AGENT_SETTINGS.roles.matcher.schemaName, "schedule_activity_match_v2");
  assert.equal(DEFAULT_SCHEDULE_ASSIGNMENT_AGENT_SETTINGS.roles.matcher.instructionRole, "system");
});

test("schedule assignment settings UI: identifies the active publication and reloads full prompt text", () => {
  const uiSource = fs.readFileSync(new URL("../src/react/SettingsPage.jsx", import.meta.url), "utf8");
  const builtUiSource = fs.readFileSync(new URL("../public/react/bidoc-react.js", import.meta.url), "utf8");
  const serverSource = fs.readFileSync(new URL("../src/server.js", import.meta.url), "utf8");
  const reloadHandler = uiSource.slice(uiSource.indexOf("const handleReload = async"), uiSource.indexOf("const handleExport ="));
  assert.match(uiSource, /data-schedule-agent-publication/u);
  assert.match(uiSource, /גרסת פרומפטים/u);
  assert.match(uiSource, /פורסם לאחרונה/u);
  assert.match(uiSource, /role:\s*\{roleValue\.instructionRole \|\| "system"\}/u);
  assert.match(uiSource, /roleValue\.schemaName/u);
  assert.match(reloadHandler, /apiFetch\("\/api\/settings\/schedule-assignment-agent"\)/u);
  assert.match(reloadHandler, /scheduleAssignmentAgent:\s*scheduleAgentRes\.settings/u);
  assert.match(serverSource, /snapshotId:\s*snapshot\.snapshotId/u);
  assert.match(serverSource, /persisted:\s*Boolean\(readLocalSettings\(\)\?\.scheduleAssignmentAgent\)/u);
  assert.doesNotMatch(builtUiSource, /^(?:<<<<<<<|=======|>>>>>>>)/mu);
  assert.match(builtUiSource, /data-schedule-agent-publication/u);
  assert.match(builtUiSource, /גרסת פרומפטים/u);
  assert.match(builtUiSource, /Configuration snapshot/u);
  assert.match(builtUiSource, /scheduleAgentMeta/u);
});

test("schedule assignment prompt pack: runtime requests strict Structured Outputs", () => {
  const source = fs.readFileSync(new URL("../src/subagents/scheduleActivityAssignmentAgent.js", import.meta.url), "utf8");
  assert.match(source, /type:\s*"json_schema"/u);
  assert.match(source, /strict:\s*true/u);
  assert.match(source, /schema:\s*role\.responseSchema/u);
  assert.doesNotMatch(source, /responseFormat:\s*\{\s*type:\s*"json_object"/u);
  assert.doesNotMatch(source, /extractJsonObject/u);
});

test("schedule assignment evaluation: configuration snapshot is stable and contains prompt hashes instead of prompt text", () => {
  const first = scheduleAssignmentConfigurationSnapshot({ version: "baseline-v1" });
  const second = scheduleAssignmentConfigurationSnapshot({ version: "baseline-v1" });
  const changed = scheduleAssignmentConfigurationSnapshot({ version: "baseline-v2" });
  assert.equal(first.snapshotId, second.snapshotId);
  assert.notEqual(first.snapshotId, changed.snapshotId);
  assert.match(first.snapshotId, /^schedule-assignment-config:[a-f0-9]{64}$/u);
  assert.match(first.roles.matcher.promptHash, /^[a-f0-9]{64}$/u);
  assert.match(first.roles.matcher.schemaHash, /^[a-f0-9]{64}$/u);
  assert.equal(first.roles.matcher.prompt, undefined);
});

test("schedule assignment evaluation: frozen edge cases expose recall, false-auto, abstention and JSON failures", () => {
  const fixtures = JSON.parse(fs.readFileSync(new URL("./fixtures/schedule-activity-assignment-evaluation.v1.json", import.meta.url), "utf8"));
  const manifest = buildScheduleAssignmentEvaluationManifest({
    dataCutoff: "2026-08-25T23:59:59.000Z",
    activeScheduleVersionId: "schedule-v1",
    settings: { version: "baseline-v1" },
    cases: fixtures
  });
  assert.equal(manifest.caseCount, 5);
  assert.equal(manifest.leakageControl.labelsExcludedFromHistoricalSignals, true);
  assert.deepEqual(manifest.leakageControl.evaluatedLinkIds, ["link-confirmed-1"]);
  assert.match(manifest.fixtureHash, /^sha256:[a-f0-9]{64}$/u);

  const makeResult = ({ selectedActivityKey = null, candidates = [], candidateStages = null, wouldAutoAssign = false, gates = {}, roles = {}, calls = [] } = {}) => ({
    decision: {
      type: selectedActivityKey ? "match" : "no_match",
      selectedActivityKey,
      confidence: selectedActivityKey ? 94 : 20,
      margin: selectedActivityKey ? 18 : 3,
      wouldAutoAssign,
      gates
    },
    candidates,
    ...(candidateStages ? { candidateStages } : {}),
    roles,
    workflowLog: { openRouterUsage: { calls } }
  });
  const expected = "gantt:schedule-v1:activity-1";
  const rows = [
    evaluateScheduleAssignmentCase({
      fixture: fixtures[0],
      result: makeResult({
        selectedActivityKey: expected,
        candidates: [{ activityKey: expected }],
        candidateStages: {
          deterministic: [{ activityKey: "gantt:schedule-v1:activity-9" }, { activityKey: expected }],
          semantic: [{ activityKey: expected }],
          final: [{ activityKey: expected }]
        },
        wouldAutoAssign: true,
        calls: [{ step: "assignment_embedding" }, { step: "assignment_matcher" }]
      }),
      durationMs: 800
    }),
    evaluateScheduleAssignmentCase({ fixture: fixtures[1], result: makeResult({ gates: { decisionMatch: false, threshold: false } }), durationMs: 400 }),
    evaluateScheduleAssignmentCase({
      fixture: fixtures[2],
      result: makeResult({ selectedActivityKey: "gantt:schedule-v0:activity-7", candidates: [{ activityKey: "gantt:schedule-v0:activity-7" }], wouldAutoAssign: true }),
      durationMs: 500
    }),
    evaluateScheduleAssignmentCase({ fixture: fixtures[3], result: makeResult(), durationMs: 300 }),
    evaluateScheduleAssignmentCase({
      fixture: fixtures[4],
      result: makeResult({
        selectedActivityKey: "gantt:schedule-v1:activity-2",
        candidates: [{ activityKey: "gantt:schedule-v1:activity-2" }, { activityKey: "gantt:schedule-v1:activity-3" }],
        roles: { matcher: { error: "invalid JSON response" } }
      }),
      durationMs: 900
    })
  ];
  const summary = summarizeScheduleAssignmentEvaluation(rows);
  assert.equal(summary.candidateRecallAt1, 1);
  assert.equal(summary.candidateRecallAt5, 1);
  assert.equal(summary.correctAutomaticAssignmentCount, 1);
  assert.equal(summary.falseAutomaticAssignmentCount, 1);
  assert.equal(summary.falseAutomaticAssignmentRate, 0.2);
  assert.equal(summary.abstentionCount, 3);
  assert.equal(summary.roleJsonFailureCount, 1);
  assert.equal(summary.totalModelCalls, 2);
  assert.equal(summary.totalEmbeddingCalls, 1);
  assert.equal(summary.totalChatModelCalls, 1);
  assert.deepEqual(summary.candidateRecallByStage.deterministic, { at1: 0, at5: 1, inSet: 1 });
  assert.deepEqual(summary.candidateRecallByStage.semantic, { at1: 1, at5: 1, inSet: 1 });
  assert.equal(summary.p95LatencyMs, 900);
  assert.equal(summary.rows[0].topCandidates[0].activityKey, expected);
  assert.equal(summary.rows[0].candidateStages.deterministic[0].activityKey, "gantt:schedule-v1:activity-9");
  assert.equal(summary.rows[0].roleOutcomes && typeof summary.rows[0].roleOutcomes, "object");
  assert.match(summary.rows[2].explanation, /must abstain/iu);
  assert.deepEqual(summary.rows[1].failedGates, ["decisionMatch", "threshold"]);
  assert.match(summary.rows[1].explanation, /failed safety gates: decisionMatch, threshold/iu);
  assert.equal(summary.rawScorePolicySweepWarning.includes("cannot authorize"), true);
  assert.equal(summary.rawScorePolicySweep.length, 96);
  assert.equal(summary.scoreDistributions.confirmedMatch.confidence.count, 1);
  assert.equal(summary.retrievalDiagnostics.modelCandidateCount.count, 0);
  assert.equal(summary.decisionByLabel.confirmed_match.match, 1);
  const sweep = buildScheduleAssignmentPolicySweep(rows, { thresholds: [90], margins: [10] });
  assert.deepEqual(sweep.map(({ threshold, margin, eligibleCount, correctAutomaticAssignmentCount, falseAutomaticAssignmentCount }) => ({
    threshold,
    margin,
    eligibleCount,
    correctAutomaticAssignmentCount,
    falseAutomaticAssignmentCount
  })), [{
    threshold: 90,
    margin: 10,
    eligibleCount: 3,
    correctAutomaticAssignmentCount: 1,
    falseAutomaticAssignmentCount: 2
  }]);
});

test("schedule assignment evaluation: a reusable row is recomputed against the latest human label", () => {
  const confirmedFixture = {
    id: "review:1",
    sourceId: "1",
    label: { type: "confirmed_match", expectedActivityKey: "gantt:schedule-v1:activity-1" }
  };
  const original = evaluateScheduleAssignmentCase({
    fixture: confirmedFixture,
    result: {
      decision: {
        type: "match",
        selectedActivityKey: "gantt:schedule-v1:activity-1",
        wouldAutoAssign: true,
        gates: { requiredRolesCompleted: true }
      },
      candidates: [{ activityKey: "gantt:schedule-v1:activity-1" }],
      candidateStages: { final: [{ activityKey: "gantt:schedule-v1:activity-1" }] }
    }
  });
  const relabeled = relabelScheduleAssignmentEvaluationRow({
    fixture: {
      ...confirmedFixture,
      id: "review:2",
      label: { type: "ambiguous" },
      provenance: { source: "schedule_assignment_reviews" }
    },
    row: original
  });
  assert.equal(relabeled.caseId, "review:2");
  assert.equal(relabeled.labelType, "ambiguous");
  assert.equal(relabeled.expectedActivityKey, null);
  assert.equal(relabeled.candidateRecallAt1, null);
  assert.equal(relabeled.candidateRecallByStage.final.at1, null);
  assert.equal(relabeled.correctAutomaticAssignment, false);
  assert.equal(relabeled.falseAutomaticAssignment, true);
  assert.match(relabeled.explanation, /must abstain for ambiguous/u);
  assert.equal(relabeled.provenance.source, "schedule_assignment_reviews");
  assert.equal(original.labelType, "confirmed_match");
  assert.equal(original.correctAutomaticAssignment, true);
  assert.deepEqual(relabeled.allCandidates, original.allCandidates);
  assert.equal(relabeled.rankingScore, original.rankingScore);
  const forbidden = relabelScheduleAssignmentEvaluationRow({
    fixture: {
      ...confirmedFixture,
      label: { ...confirmedFixture.label, forbiddenActivityKeys: [confirmedFixture.label.expectedActivityKey] }
    },
    row: original
  });
  assert.equal(forbidden.correctAutomaticAssignment, false);
  assert.equal(forbidden.falseAutomaticAssignment, true);
  assert.match(forbidden.explanation, /explicitly forbidden/u);
});

test("schedule assignment evaluation: non-persisting dry-run cannot be combined with commit and exposes policy eligibility", () => {
  const source = fs.readFileSync(new URL("../src/subagents/scheduleActivityAssignmentAgent.js", import.meta.url), "utf8");
  assert.match(source, /if \(commit === true\) throw new Error\("Schedule assignment automatic writes are disabled during Phase 6 shadow validation"\)/u);
  assert.match(source, /if \(commit && persistAudit === false\) throw/iu);
  assert.match(source, /buildScheduleAssignmentShadowObservation\(/u);
  assert.match(source, /wouldAutoAssign: shadow\.wouldAutoAssign/u);
  assert.match(source, /auditPersistenceSkipped = persistAudit === false/iu);
});

test("schedule assignment evaluation: dataset preparation loads the mapped Schedule project", () => {
  const source = fs.readFileSync(new URL("../scripts/run-schedule-activity-assignment-evaluation.mjs", import.meta.url), "utf8");
  assert.match(source, /loadScheduleSource\(\{[\s\S]*?projectId: context\.scheduleProjectId,[\s\S]*?fetchImpl: timeoutFetch[\s\S]*?\}\)/u);
  assert.doesNotMatch(source, /loadScheduleSource\(\{ config, projectId, settings, fetchImpl: timeoutFetch \}\)/u);
});

test("schedule assignment evaluation: frozen fixture lane completes without database persistence", async () => {
  const source = {
    id: "alert-eval-1",
    data_date: "2026-08-20",
    alert_type: "delay",
    severity_level: "high",
    item_status: "open",
    summary: "עיכוב בעבודות הריצוף"
  };
  const result = await runScheduleActivityAssignmentAgent({
    projectId: PROJECT,
    sourceId: source.id,
    commit: false,
    persistAudit: false,
    evaluationFixture: {
      sourceProjectId: PROJECT,
      scheduleProjectId: PROJECT,
      source,
      scheduleMeta: { sourceVersionId: "schedule-v1", displayName: "Frozen fixture" },
      tasks: [{
        activityKey: "gantt:schedule-v1:activity-1",
        name: "עבודות ריצוף",
        plannedStart: "2026-08-01",
        plannedFinish: "2026-08-31",
        outlineLevel: 2,
        isSummary: false
      }]
    },
    config: {
      scheduleAssignmentAgent: {
        maxModelCalls: 0,
        tools: { semantic: false, historical: false },
        roles: {
          extractor: { enabled: false },
          matcher: { enabled: false },
          validator: { enabled: false },
          judge: { enabled: false },
          embedding: { enabled: false }
        }
      }
    },
    settings: {},
    apiKey: ""
  });
  assert.equal(result.ok, true);
  assert.equal(result.dryRun, true);
  assert.equal(result.auditPersisted, false);
  assert.equal(result.auditPersistenceSkipped, true);
  assert.equal(result.assignment, null);
  assert.equal(result.shadow.writeAllowed, false);
  assert.equal(result.shadow.assignmentCreated, false);
  assert.equal(result.shadow.compatible, false);
  assert.ok(result.shadow.compatibilityReasons.includes("scheduleVersionId_mismatch"));
  assert.equal(result.workflowLog.configuration.snapshotId.startsWith("schedule-assignment-config:"), true);
});

test("schedule assignment shadow: direct commit requests fail before any data access", async () => {
  await assert.rejects(
    runScheduleActivityAssignmentAgent({ projectId: PROJECT, sourceId: "alert-shadow-write", commit: true }),
    /automatic writes are disabled during Phase 6 shadow validation/u
  );
});

test("schedule assignment time filter: explicit schedule signals pass before a model call", () => {
  const event = { title: "נדרש עדכון לוח זמנים עקב עיכוב במסירה", alertType: "חריגה" };
  assert.ok(timeRelevanceSignals(event).length >= 2);
  const decision = evaluateTimeRelevance({
    event,
    modelResult: { isTimeRelated: false, confidence: 99, reason: "ignored" },
    confidenceThreshold: 80
  });
  assert.equal(decision.method, "deterministic");
  assert.equal(decision.shouldSkip, false);
});

test("schedule assignment time filter: skips only a confident negative and otherwise fails open", () => {
  const event = { title: "יש לעדכן את רשימת אנשי הקשר", alertType: "מידע" };
  const skipped = evaluateTimeRelevance({ event, modelResult: { isTimeRelated: false, confidence: 92, reason: "אין רכיב זמן" }, confidenceThreshold: 80 });
  const uncertain = evaluateTimeRelevance({ event, modelResult: { isTimeRelated: false, confidence: 62, reason: "לא בטוח" }, confidenceThreshold: 80 });
  const failed = evaluateTimeRelevance({ event, modelResult: null, confidenceThreshold: 80 });
  assert.equal(skipped.shouldSkip, true);
  assert.equal(skipped.isTimeRelated, false);
  assert.equal(uncertain.shouldSkip, false);
  assert.equal(failed.shouldSkip, false);
  assert.equal(failed.method, "undetermined");
});

test("schedule assignment agent: invalid weights block publication", () => {
  const result = validateScheduleAssignmentAgentSettings({ weights: { semantic: 99 } });
  assert.equal(result.ok, false);
  assert.match(result.errors.join(" "), /100%/u);
});

test("schedule assignment agent: canonical event date favors an activity containing the date", () => {
  assert.equal(temporalAssignmentScore("2025-01-15", "2025-01-01", "2025-01-31"), 1);
  assert.ok(temporalAssignmentScore("2025-03-01", "2025-01-01", "2025-01-31") < 1);
});

test("schedule assignment agent: lexical, temporal and model evidence rank the relevant trade", () => {
  const tasks = [
    { activityKey: "gantt:file-a:1", stableKey: 1, name: "ריצוף חללים ציבוריים", plannedStart: "2025-01-01", plannedFinish: "2025-01-31", outlineLevel: 3 },
    { activityKey: "gantt:file-a:2", stableKey: 2, name: "התקנת לוחות חשמל", plannedStart: "2025-01-01", plannedFinish: "2025-01-31", outlineLevel: 3 }
  ];
  const matcher = { bestActivityKey: tasks[0].activityKey, decision: "match", scores: [{ activityKey: tasks[0].activityKey, score: 96 }, { activityKey: tasks[1].activityKey, score: 8 }] };
  const validator = { bestActivityKey: tasks[0].activityKey, decision: "match", scores: [{ activityKey: tasks[0].activityKey, score: 94, hardConflict: false }, { activityKey: tasks[1].activityKey, score: 5, hardConflict: false }] };
  const candidates = buildAssignmentCandidates({
    event: { title: "הסתיים ריצוף הקרמיקה בחללים הציבוריים", date: "2025-01-15", trades: ["ריצוף"] },
    tasks,
    settings: normalizeScheduleAssignmentAgentSettings({ tools: { semantic: false, historical: false } }),
    matcher,
    validator
  });
  assert.equal(candidates[0].activityKey, tasks[0].activityKey);
  assert.ok(candidates[0].finalScore > candidates[1].finalScore);
});

test("schedule assignment agent: positive and negative model reasons are classified as evidence correctly", () => {
  const task = { activityKey: "gantt:file-a:1", name: "ריצוף", plannedStart: "2025-01-01", plannedFinish: "2025-01-31", outlineLevel: 3 };
  const [candidate] = buildAssignmentCandidates({
    event: { title: "עיכוב בריצוף", date: "2025-01-15" },
    tasks: [task],
    settings: normalizeScheduleAssignmentAgentSettings({ tools: { semantic: false, historical: false } }),
    matcher: { scores: [{ activityKey: task.activityKey, score: 95, reason: "התאמה ישירה לריצוף" }] },
    validator: { scores: [{ activityKey: task.activityKey, score: 20, reason: "סתירת מיקום", hardConflict: false }] }
  });
  assert.deepEqual(candidate.supportingEvidence, ["התאמה ישירה לריצוף"]);
  assert.deepEqual(candidate.contradictingEvidence, ["סתירת מיקום"]);
});

test("schedule assignment agent: automatic write requires calibrated probability and explicit role gates", () => {
  const settings = normalizeScheduleAssignmentAgentSettings({
    tools: { semantic: false, historical: false },
    weights: { semantic: 0, lexical: 20, temporal: 20, hierarchy: 10, historical: 0, modelConsensus: 50 },
    autoAssignmentThreshold: 80
  });
  const candidates = [
    { activityKey: "gantt:file-a:1", name: "ריצוף", finalScore: 96, hardConflict: false },
    { activityKey: "gantt:file-a:2", name: "חשמל", finalScore: 60, hardConflict: false }
  ];
  const matcher = { bestActivityKey: "gantt:file-a:1" };
  const validator = { bestActivityKey: "gantt:file-a:1", decision: "match" };
  const calibrator = {
    artifactVersion: SCHEDULE_ASSIGNMENT_CALIBRATION_ARTIFACT_VERSION,
    artifactId: "schedule-assignment-calibrator:test-ready",
    context: {
      featureVersion: SCHEDULE_ASSIGNMENT_CALIBRATION_FEATURE_VERSION,
      engineVersion: SCHEDULE_ASSIGNMENT_ENGINE_VERSION,
      scheduleVersionId: "file-a"
    },
    readyForProduction: true,
    selectedMethod: "platt",
    selectedModel: { method: "platt", coefficient: 0, intercept: 10, mean: 0, scale: 1 }
  };
  const noCalibrator = evaluateAssignmentDecision({ candidates, settings, matcher, validator, eventDate: "2025-01-15", scheduleVersionId: "file-a", aiCompleted: true });
  const allowed = evaluateAssignmentDecision({ candidates, settings, matcher, validator, eventDate: "2025-01-15", scheduleVersionId: "file-a", aiCompleted: true, calibrator });
  const blocked = evaluateAssignmentDecision({ candidates, settings, matcher, validator, eventDate: "2025-01-15", scheduleVersionId: "file-a", aiCompleted: false, calibrator });
  assert.equal(noCalibrator.autoAssigned, false);
  assert.equal(noCalibrator.gates.calibratedThreshold, false);
  assert.equal(noCalibrator.reason, "נדרשת בדיקה אנושית: אין עדיין מספיק נתוני כיול כדי לאפשר שיוך אוטומטי.");
  assert.equal(allowed.autoAssigned, true);
  assert.equal(blocked.autoAssigned, false);
  assert.equal(blocked.gates.requiredRolesCompleted, false);
  assert.equal(blocked.gates.matcherValidatorAgreement, true);
  assert.equal(allowed.rankingScore, allowed.confidence);
  assert.equal(allowed.runnerUpRankingScore, allowed.runnerUpConfidence);
  assert.equal(allowed.rankingGap, allowed.margin);
  assert.ok(allowed.calibratedProbability > 0.99);
  assert.equal(allowed.calibration.status, "calibrated");
  assert.equal(allowed.gates.calibratedThreshold, true);
  assert.deepEqual(allowed.policy, {
    suggestionScoreThreshold: settings.suggestionThreshold,
    calibratedProbabilityThreshold: settings.autoAssignmentThreshold,
    minimumRankingGap: settings.minimumRunnerUpMargin,
    automaticAssignmentEnabled: true
  });
});

test("schedule assignment policy: calibrated sweep blocks raw-score, role-disagreement and hard-conflict shortcuts", () => {
  const calibrationArtifact = {
    artifactVersion: SCHEDULE_ASSIGNMENT_CALIBRATION_ARTIFACT_VERSION,
    context: { featureVersion: SCHEDULE_ASSIGNMENT_CALIBRATION_FEATURE_VERSION },
    readyForProduction: true,
    selectedMethod: "platt",
    selectedModel: { method: "platt", coefficient: 1, intercept: 0, mean: 0, scale: 1 }
  };
  const baseGates = {
    decisionMatch: true,
    noHardConflict: true,
    canonicalDate: true,
    activeScheduleActivity: true,
    unassigned: true,
    freshRun: true,
    requiredRolesCompleted: true
  };
  const rows = [
    {
      caseId: "correct",
      sourceId: "correct",
      labelType: "confirmed_match",
      expectedActivityKey: "gantt:file-a:1",
      selectedActivityKey: "gantt:file-a:1",
      decisionType: "match",
      rankingScore: 90,
      rankingGap: 15,
      matcherValidatorAgreement: true,
      judgeOutcome: "match",
      providerCost: 0.01,
      totalTokens: 100,
      durationMs: 500,
      gates: baseGates
    },
    {
      caseId: "negative-low-probability",
      sourceId: "negative-low-probability",
      labelType: "no_match",
      selectedActivityKey: "gantt:file-a:2",
      decisionType: "match",
      rankingScore: 20,
      rankingGap: 15,
      matcherValidatorAgreement: true,
      judgeOutcome: "match",
      gates: baseGates
    },
    {
      caseId: "role-disagreement",
      sourceId: "role-disagreement",
      labelType: "confirmed_match",
      expectedActivityKey: "gantt:file-a:3",
      selectedActivityKey: "gantt:file-a:3",
      decisionType: "match",
      rankingScore: 90,
      rankingGap: 15,
      matcherValidatorAgreement: false,
      judgeOutcome: "not_run",
      gates: baseGates
    },
    {
      caseId: "hard-conflict",
      sourceId: "hard-conflict",
      labelType: "rejected_match",
      selectedActivityKey: "gantt:file-a:4",
      decisionType: "match",
      rankingScore: 95,
      rankingGap: 20,
      matcherValidatorAgreement: true,
      judgeOutcome: "conflict",
      hardConflict: true,
      gates: { ...baseGates, noHardConflict: false }
    },
    {
      caseId: "judge-ambiguous",
      sourceId: "judge-ambiguous",
      labelType: "confirmed_match",
      expectedActivityKey: "gantt:file-a:5",
      selectedActivityKey: "gantt:file-a:5",
      decisionType: "match",
      rankingScore: 95,
      rankingGap: 20,
      matcherValidatorAgreement: true,
      judgeOutcome: "ambiguous",
      gates: baseGates
    }
  ];
  const [result] = buildScheduleAssignmentCalibratedPolicySweep(rows, {
    calibrationArtifact,
    grid: {
      probabilityThresholds: [0.7],
      rankingMargins: [10],
      requireMatcherValidatorAgreement: [true],
      requireJudgeMatchWhenRun: [true],
      blockHardConflict: [true]
    }
  });
  assert.equal(result.eligibleCount, 1);
  assert.equal(result.correctAutomaticAssignmentCount, 1);
  assert.equal(result.falseAutomaticAssignmentCount, 0);
  assert.equal(result.safeCoverageRate, 0.2);
  assert.equal(result.safetyEligible, true);
  assert.equal(result.totalEligibleProviderCost, 0.01);
  assert.equal(result.totalEligibleTokens, 100);
  assert.equal(result.distributions.eligibleLatencyMs.mean, 500);
});

test("schedule assignment policy: artifact selects on validation, accepts on held-out rows, and stays disabled", () => {
  const calibrationArtifact = {
    artifactVersion: SCHEDULE_ASSIGNMENT_CALIBRATION_ARTIFACT_VERSION,
    artifactId: "schedule-assignment-calibrator:phase4-test",
    context: {
      featureVersion: SCHEDULE_ASSIGNMENT_CALIBRATION_FEATURE_VERSION,
      engineVersion: SCHEDULE_ASSIGNMENT_ENGINE_VERSION,
      scheduleVersionId: "file-a"
    },
    readyForProduction: true,
    selectedMethod: "platt",
    selectedModel: { method: "platt", coefficient: 1, intercept: 0, mean: 0, scale: 1 },
    split: {
      validationCaseIds: ["validation-positive", "validation-negative"],
      testCaseIds: ["acceptance-positive", "acceptance-negative"]
    }
  };
  const gates = {
    decisionMatch: true,
    noHardConflict: true,
    canonicalDate: true,
    activeScheduleActivity: true,
    unassigned: true,
    freshRun: true,
    requiredRolesCompleted: true
  };
  const row = (caseId, positive) => ({
    caseId,
    sourceId: caseId,
    labelType: positive ? "confirmed_match" : "no_match",
    expectedActivityKey: positive ? `gantt:file-a:${caseId}` : null,
    selectedActivityKey: `gantt:file-a:${caseId}`,
    decisionType: "match",
    rankingScore: positive ? 90 : 20,
    rankingGap: 15,
    matcherValidatorAgreement: true,
    judgeOutcome: "match",
    gates
  });
  const artifact = buildScheduleAssignmentPolicyArtifact({
    rows: [row("validation-positive", true), row("validation-negative", false), row("acceptance-positive", true), row("acceptance-negative", false)],
    calibrationArtifact,
    manifest: {
      engineVersion: SCHEDULE_ASSIGNMENT_ENGINE_VERSION,
      activeScheduleVersionId: "file-a",
      fixtureHash: "sha256:phase4-test"
    },
    grid: {
      probabilityThresholds: [0.7],
      rankingMargins: [10],
      requireMatcherValidatorAgreement: [true],
      requireJudgeMatchWhenRun: [false],
      blockHardConflict: [true]
    }
  });
  assert.equal(artifact.artifactVersion, SCHEDULE_ASSIGNMENT_POLICY_ARTIFACT_VERSION);
  assert.equal(artifact.readyForShadow, true);
  assert.equal(artifact.readyForProduction, false);
  assert.equal(artifact.selectedPolicy.enabled, false);
  assert.equal(artifact.acceptanceMetrics.correctAutomaticAssignmentCount, 1);
  assert.equal(artifact.acceptanceMetrics.falseAutomaticAssignmentCount, 0);
  assert.equal(artifact.context.datasetHash, "sha256:phase4-test");
  assert.match(artifact.context.policyConfigurationHash, /^sha256:[a-f0-9]{64}$/u);

  const blocked = buildScheduleAssignmentPolicyArtifact({
    rows: [row("validation-positive", true), row("validation-negative", false), row("acceptance-positive", true), row("acceptance-negative", false)],
    calibrationArtifact: { ...calibrationArtifact, readyForProduction: false },
    grid: {
      probabilityThresholds: [0.7],
      rankingMargins: [10],
      requireMatcherValidatorAgreement: [true],
      requireJudgeMatchWhenRun: [false],
      blockHardConflict: [true]
    }
  });
  assert.equal(blocked.readyForShadow, false);
  assert.equal(blocked.selectedPolicy, null);
  assert.ok(blocked.readinessReasons.includes("calibration_artifact_not_ready"));
  const knownFailure = buildScheduleAssignmentPolicyArtifact({
    rows: [row("validation-positive", true), row("validation-negative", false),
      row("acceptance-positive", true), row("acceptance-negative", false),
      { ...row("training-negative", false), rankingScore: 90 }],
    calibrationArtifact: {
      ...calibrationArtifact,
      split: { ...calibrationArtifact.split, trainCaseIds: ["training-negative"] }
    },
    grid: {
      probabilityThresholds: [0.7],
      rankingMargins: [10],
      requireMatcherValidatorAgreement: [true],
      requireJudgeMatchWhenRun: [false],
      blockHardConflict: [true]
    }
  });
  assert.equal(knownFailure.acceptanceMetrics.falseAutomaticAssignmentCount, 0);
  assert.equal(knownFailure.knownEvidenceMetrics.falseAutomaticAssignmentCount, 1);
  assert.equal(knownFailure.readyForShadow, false);
  assert.equal(knownFailure.readyForProduction, false);
  assert.equal(knownFailure.selectedPolicy.enabled, false);
  assert.ok(knownFailure.readinessReasons.includes("known_evidence_false_automatic_assignment_observed"));
});

test("schedule assignment calibration: small evidence remains advisory and cannot emit probability", () => {
  const rows = Array.from({ length: 30 }, (_, index) => {
    const correct = index < 16;
    return {
      caseId: `small-${index}`,
      sourceId: String(1000 + index),
      labelType: correct ? "confirmed_match" : index % 2 ? "rejected_match" : "no_match",
      expectedActivityKey: correct ? `gantt:file-a:${index}` : null,
      selectedActivityKey: correct ? `gantt:file-a:${index}` : `gantt:file-a:wrong-${index}`,
      rankingScore: correct ? 80 + index % 10 : 30 + index % 10,
      runnerUpRankingScore: 25,
      rankingGap: correct ? 55 : 8,
      allCandidates: []
    };
  });
  const artifact = buildScheduleAssignmentCalibrationArtifact({
    rows,
    manifest: { engineVersion: SCHEDULE_ASSIGNMENT_ENGINE_VERSION, activeScheduleVersionId: "file-a" }
  });
  assert.equal(artifact.artifactVersion, SCHEDULE_ASSIGNMENT_CALIBRATION_ARTIFACT_VERSION);
  assert.equal(artifact.context.featureVersion, SCHEDULE_ASSIGNMENT_CALIBRATION_FEATURE_VERSION);
  assert.equal(artifact.readyForProduction, false);
  assert.ok(artifact.readinessReasons.includes("case_count_below_100"));
  assert.deepEqual([...artifact.split.trainCaseIds, ...artifact.split.validationCaseIds, ...artifact.split.testCaseIds].sort(), rows.map((row) => row.caseId).sort());
  const applied = applyScheduleAssignmentCalibration({
    artifact,
    features: { rankingScore: 0.9 },
    context: { engineVersion: SCHEDULE_ASSIGNMENT_ENGINE_VERSION, scheduleVersionId: "file-a" }
  });
  assert.equal(applied.status, "not_ready");
  assert.equal(applied.probability, null);
});

test("schedule assignment calibration: held-out artifact is versioned, gated, and rejects stale context", () => {
  const negativeLabels = ["confirmed_match", "rejected_match", "no_match", "stale_activity", "irrelevant_alert", "ambiguous"];
  const rows = [
    ...Array.from({ length: 60 }, (_, index) => ({
      caseId: `positive-${index}`,
      sourceId: `p-${index}`,
      labelType: "confirmed_match",
      expectedActivityKey: `gantt:file-a:p-${index}`,
      selectedActivityKey: `gantt:file-a:p-${index}`,
      rankingScore: 82 + index % 14,
      runnerUpRankingScore: 25 + index % 8,
      rankingGap: 50 + index % 12,
      allCandidates: []
    })),
    ...Array.from({ length: 60 }, (_, index) => ({
      caseId: `negative-${index}`,
      sourceId: `n-${index}`,
      labelType: negativeLabels[index % negativeLabels.length],
      expectedActivityKey: negativeLabels[index % negativeLabels.length] === "confirmed_match" ? `gantt:file-a:expected-${index}` : null,
      selectedActivityKey: `gantt:file-a:wrong-${index}`,
      rankingScore: 8 + index % 22,
      runnerUpRankingScore: 5 + index % 5,
      rankingGap: 1 + index % 8,
      allCandidates: []
    }))
  ];
  const configurationSnapshotId = "schedule-assignment-config:test";
  const artifact = buildScheduleAssignmentCalibrationArtifact({
    rows,
    manifest: {
      engineVersion: SCHEDULE_ASSIGNMENT_ENGINE_VERSION,
      activeScheduleVersionId: "file-a",
      settingsVersion: "calibration-test-v1",
      configurationSnapshotId
    },
    retrieval: { strategy: "hybrid_union", deterministicLimit: 14, semanticLimit: 6 }
  });
  assert.equal(artifact.readyForProduction, true);
  assert.notEqual(artifact.selectedMethod, "control");
  assert.equal(artifact.readinessReasons.includes("selected_calibrator_failed_held_out_improvement"), false);
  assert.equal(artifact.comparisons[artifact.selectedMethod].test.count, 24);
  assert.equal(artifact.comparisons[artifact.selectedMethod].test.positiveCount, 12);
  assert.equal(artifact.comparisons[artifact.selectedMethod].test.negativeCount, 12);
  assert.equal(artifact.comparisons[artifact.selectedMethod].test.reliabilityBins.length, 5);
  const context = {
    engineVersion: SCHEDULE_ASSIGNMENT_ENGINE_VERSION,
    scheduleVersionId: "file-a",
    settingsVersion: "calibration-test-v1",
    configurationSnapshotId
  };
  assert.equal(validateScheduleAssignmentCalibratorCompatibility(artifact, context).compatible, true);
  const applied = applyScheduleAssignmentCalibration({ artifact, features: { rankingScore: 0.9 }, context });
  assert.equal(applied.status, "calibrated");
  assert.ok(applied.probability > 0.5 && applied.probability <= 1);
  const stale = applyScheduleAssignmentCalibration({ artifact, features: { rankingScore: 0.9 }, context: { ...context, engineVersion: "schedule-assignment.stale" } });
  assert.equal(stale.status, "unavailable");
  assert.equal(stale.probability, null);
  assert.equal(stale.reason, "engineVersion_mismatch");
});

test("schedule assignment calibration: absent stale historical links do not block an otherwise complete reviewed dataset", () => {
  const negativeLabels = ["rejected_match", "no_match", "irrelevant_alert", "ambiguous"];
  const rows = [
    ...Array.from({ length: 60 }, (_, index) => ({
      caseId: `available-positive-${index}`,
      sourceId: `ap-${index}`,
      labelType: "confirmed_match",
      expectedActivityKey: `gantt:file-a:ap-${index}`,
      selectedActivityKey: `gantt:file-a:ap-${index}`,
      rankingScore: 82 + index % 14,
      runnerUpRankingScore: 25 + index % 8,
      rankingGap: 50 + index % 12,
      allCandidates: []
    })),
    ...Array.from({ length: 60 }, (_, index) => ({
      caseId: `available-negative-${index}`,
      sourceId: `an-${index}`,
      labelType: negativeLabels[index % negativeLabels.length],
      expectedActivityKey: null,
      selectedActivityKey: `gantt:file-a:wrong-${index}`,
      rankingScore: 8 + index % 22,
      runnerUpRankingScore: 5 + index % 5,
      rankingGap: 1 + index % 8,
      allCandidates: []
    }))
  ];
  const artifact = buildScheduleAssignmentCalibrationArtifact({
    rows,
    manifest: {
      engineVersion: SCHEDULE_ASSIGNMENT_ENGINE_VERSION,
      activeScheduleVersionId: "file-a",
      settingsVersion: "calibration-test-v1",
      configurationSnapshotId: "schedule-assignment-config:test"
    },
    retrieval: { strategy: "hybrid_union", deterministicLimit: 14, semanticLimit: 6 }
  });
  assert.equal(artifact.evidence.labelTypes.includes("stale_activity"), false);
  assert.equal(artifact.readinessReasons.includes("label_type_missing:stale_activity"), false);
  assert.equal(artifact.readyForProduction, true);
});

test("schedule assignment agent: model output cannot inject an unknown activity key", () => {
  const result = sanitizeRoleResult({
    bestActivityKey: "gantt:other:999",
    decision: "match",
    scores: [{ activityKey: "gantt:other:999", score: 100 }, { activityKey: "gantt:file-a:1", score: 70 }]
  }, ["gantt:file-a:1"]);
  assert.equal(result.bestActivityKey, "gantt:file-a:1");
  assert.deepEqual(result.scores.map((row) => row.activityKey), ["gantt:file-a:1"]);
});

test("schedule assignment agent: migration keeps audit tables private and commits links atomically", () => {
  const sql = fs.readFileSync(new URL("../supabase/migrations/20260820230447_schedule_activity_assignment_agent.sql", import.meta.url), "utf8");
  assert.match(sql, /create table public\.schedule_activity_assignment_runs/iu);
  assert.match(sql, /create table public\.schedule_activity_assignment_candidates/iu);
  assert.match(sql, /workflow_log jsonb/iu);
  assert.match(sql, /run_events jsonb not null/iu);
  assert.match(sql, /create or replace function public\.bidoc_schedule_commit_activity_assignment_v1/iu);
  assert.match(sql, /security invoker/iu);
  assert.match(sql, /for update/iu);
  assert.match(sql, /alter table public\.schedule_activity_assignment_runs enable row level security/iu);
  assert.match(sql, /revoke all on table public\.schedule_activity_assignment_runs from public, anon, authenticated/iu);
  assert.match(sql, /grant execute on function public\.bidoc_schedule_commit_activity_assignment_v1[\s\S]+to service_role/iu);
});

test("schedule assignment agent: runtime route owns settings and forces Phase 6 shadow-only execution", () => {
  const server = fs.readFileSync(new URL("../src/server.js", import.meta.url), "utf8");
  const start = server.indexOf('url.pathname === "/api/schedule/activity-updates/assignment-agent/run"');
  const end = server.indexOf('url.pathname === "/api/schedule/activity-updates/assignment-agent/confirm"', start);
  const route = server.slice(start, end);
  assert.ok(start >= 0 && end > start);
  assert.match(route, /reloadSettingsFromDb\(\)/u);
  assert.match(route, /settingsOpenRouterApiKey\(\)/u);
  // Settings stay server-owned; the request supplies only its Company DB + Project.
  assert.match(route, /config: buildRequestConfig\(req, body\)/u);
  assert.doesNotMatch(server, /body\.contentSupabaseUrl|body\.contentSupabaseKey/u);
  assert.match(route, /timeFilter: body\.timeFilter === true/u);
  assert.doesNotMatch(route, /const reviewOnly = body\.reviewOnly/u);
  assert.match(route, /commit: false/u);
  assert.match(route, /retrieval: SCHEDULE_ASSIGNMENT_SHADOW_RETRIEVAL/u);
  assert.match(route, /shadowWouldAutoAssign: result\.shadow\?\.wouldAutoAssign === true/u);
  assert.match(route, /scheduleAssignmentResultForReviewer\(result\)/u);
  assert.match(route, /createRun\(runId\)/u);
  assert.match(route, /const runId = crypto\.randomUUID\(\)/u);
  assert.match(route, /recordRunHistory\(/u);
  assert.match(route, /workflowLog: result\.workflowLog/u);
  assert.match(route, /persistScheduleActivityAssignmentWorkflow\(/u);
  assert.doesNotMatch(route, /body\.(?:prompt|model|threshold|apiKey|commit)/u);
  assert.match(server, /assignment-agent\/shadow-report/u);
  assert.match(server, /scheduleAssignmentShadowRuntimeStatus\(\)/u);
  assert.match(server, /delete reviewerResult\.shadow/u);
  assert.match(server, /delete clean\.shadowWouldAutoAssign/u);
});

test("schedule activity updates: ingestion time never replaces a missing business date", () => {
  const item = scheduleActivityUpdateItem({
    id: 18,
    alert_type: "בטיחות",
    alert_description: "נדרש תיקון",
    data_date: null,
    created_at: "2026-08-19T00:00:00Z"
  });
  assert.equal(item.kind, "alert");
  assert.equal(item.date, null);
  assert.equal(item.activityKey, null);
});

// Mirrors the real measured row: "אישור גופי תאורה" — the spec's flagship case.
const LIGHTING_TASK = {
  activityKey: "gantt:file-a:9",
  stableKey: 9,
  name: "אישור גופי תאורה",
  plannedStart: "2025-12-02",
  plannedFinish: "2025-12-21",
  percentComplete: 0,
  isSummary: false,
  isMilestone: false,
  outlineLevel: 3,
  sourceVersionId: "file-a"
};

// ─── calendar module ─────────────────────────────────────────────────────────

test("schedule calendar: calendar-day arithmetic is UTC-stable", () => {
  assert.equal(diffCalendarDays("2025-12-21", "2026-08-04"), 226);
  assert.equal(addCalendarDays("2026-01-01", 30), "2026-01-31");
  assert.equal(addCalendarDays("2026-02-28", 1), "2026-03-01");
  assert.equal(toIsoDate("2026-08-04T17:00:00Z"), "2026-08-04");
  assert.equal(toIsoDate("not-a-date"), null);
});

test("schedule calendar: working days count strictly after from, inclusive of to", () => {
  const cal = normalizeCalendar(CAL);
  // Thu -> Sun with Fri+Sat off: only Sunday counts.
  assert.equal(countWorkingDays("2026-08-06", "2026-08-09", cal), 1);
  assert.equal(countWorkingDays("2026-08-04", "2026-08-04", cal), 0);
  assert.equal(countWorkingDays("2026-08-09", "2026-08-06", cal), -1); // symmetric
  // Holiday inside the window is skipped.
  const withHoliday = normalizeCalendar({ ...CAL, holidays: ["2026-08-09"] });
  assert.equal(countWorkingDays("2026-08-06", "2026-08-09", withHoliday), 0);
  // The spec's flagship window: 226 calendar days == 162 Sun-Thu working days.
  assert.equal(countWorkingDays("2025-12-21", "2026-08-04", cal), 162);
});

test("schedule calendar: coverage state reflects holidays_through", () => {
  assert.equal(calendarCoverageState(null, AS_OF), "missing");
  assert.equal(calendarCoverageState(normalizeCalendar(CAL), AS_OF), "stale"); // no holidaysThrough
  assert.equal(calendarCoverageState(normalizeCalendar({ ...CAL, holidaysThrough: "2026-12-31" }), AS_OF), "ok");
  assert.equal(calendarCoverageState(normalizeCalendar({ ...CAL, holidaysThrough: "2026-01-01" }), AS_OF), "stale");
});

// ─── the flagship breach ─────────────────────────────────────────────────────

test("schedule engine: 226-day breach matches the spec example bit for bit", () => {
  const ind = computeIndicator({
    projectId: PROJECT, task: LIGHTING_TASK, asOf: AS_OF, calendar: CAL,
    scheduleMeta: { relevancyDate: "2025-12-03", versionCount: 1, displayName: "לוז מעודכן 03.12.25" }
  });
  assert.equal(ind.contractVersion, CONTRACT_VERSION);
  assert.equal(ind.engineVersion, ENGINE_VERSION);
  assert.equal(ind.status, "delayed_vs_contractor");
  assert.equal(ind.lateness.isLate, true);
  assert.equal(ind.lateness.daysLate, 226);
  assert.equal(ind.lateness.workingDaysLate, 162);
  assert.equal(ind.lateness.daysRemaining, null);
  assert.equal(ind.lateness.basis, "contractor_planned_finish");
  assert.equal(ind.lateness.basisDate, "2025-12-21");
  // Stale 244-day-old schedule as the only source can never be "high".
  assert.equal(ind.confidence.level, "low");
  assert.ok(ind.confidence.factors.some((f) => f.factor === "stale_schedule"));
  assert.match(ind.explanation, /תאריך הסיום המתוכנן בלוח הקבלן היחיד שנקלט הוא 2025-12-21/);
  assert.match(ind.explanation, /חלפו 226 ימים קלנדריים \(162 ימי עבודה\)/);
  assert.match(ind.explanation, /לא נמצאה ראיה לתחילת ביצוע/);
  assert.equal(ind.evidence[0].evidenceId, "gantt:file-a:9");
  assert.equal(ind.gates.contractAxis, "missing");
  assert.equal(ind.gates.dependencies, "missing");
  assert.equal(ind.gates.calendar, "stale");
});

test("schedule engine: daysLate and daysRemaining are mutually exclusive, zero is never late", () => {
  // Due exactly today: not late, zero days remaining — daysLate must be null, never 0.
  const dueToday = computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    task: { ...LIGHTING_TASK, plannedFinish: AS_OF, plannedStart: "2026-07-01" }
  });
  assert.equal(dueToday.lateness.isLate, false);
  assert.equal(dueToday.lateness.daysLate, null);
  assert.equal(dueToday.lateness.daysRemaining, 0);
  // One day past: late by exactly 1.
  const oneLate = computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    task: { ...LIGHTING_TASK, plannedFinish: "2026-08-03", plannedStart: "2026-07-01" }
  });
  assert.equal(oneLate.lateness.daysLate, 1);
  assert.equal(oneLate.lateness.daysRemaining, null);
});

test("schedule engine: no dates means insufficient_data, not on_track", () => {
  const ind = computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    task: { activityKey: "gantt:file-a:99", name: "ללא תאריכים", percentComplete: 40 }
  });
  assert.equal(ind.status, "insufficient_data");
  assert.equal(ind.lateness.isLate, null);
  assert.equal(ind.lateness.daysLate, null);
  assert.equal(ind.lateness.daysRemaining, null);
  assert.equal(ind.lateness.basisDate, null);
  // Contract fields still present and complete (criterion 10).
  assert.ok(ind.confidence.score >= 0 && ind.confidence.score <= 1);
  assert.equal(typeof ind.explanation, "string");
});

test("schedule engine: working-day fields are null without a calendar, never guessed", () => {
  const ind = computeIndicator({ projectId: PROJECT, task: LIGHTING_TASK, asOf: AS_OF });
  assert.equal(ind.lateness.daysLate, 226);
  assert.equal(ind.lateness.workingDaysLate, null);
  assert.equal(ind.gates.calendar, "missing");
});

// ─── data anomalies from the measured file ───────────────────────────────────

test("schedule engine: zero-duration task is a milestone even when the flag is off", () => {
  const ind = computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    task: {
      activityKey: "gantt:file-a:2", name: "קבלת תכנון-אבן דרך א'- בינוי",
      plannedStart: "2025-09-29", plannedFinish: "2025-09-29",
      percentComplete: 0, isMilestone: false
    }
  });
  assert.equal(ind.subject.isMilestone, true);
  assert.equal(ind.subject.milestoneInferred, true);
  assert.equal(ind.status, "milestone_delayed");
  assert.match(ind.explanation, /טופלה כאבן דרך/);
});

test("schedule engine: summary rollup percent never feeds a forecast", () => {
  // Measured anomaly: summary shows 9% while children show 25/0/0/0/23.
  const ind = computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    task: {
      activityKey: "gantt:file-a:13", name: "אישורי חשמל", isSummary: true,
      plannedStart: "2025-11-17", plannedFinish: "2026-01-12", percentComplete: 9
    }
  });
  assert.equal(ind.timing.forecastFinish, null);
  assert.equal(ind.subject.isSummary, true);
  assert.equal(ind.lateness.daysLate, 204); // envelope dates stay meaningful
  assert.match(ind.explanation, /משימת סיכום/);
  assert.equal(deriveSeverity(ind), null); // summaries never alert (3.3 rule 2)
});

// ─── completion inference ────────────────────────────────────────────────────

test("schedule engine: 100% bounded by the data date proves on-time completion", () => {
  // Measured row: finish 2025-12-31, 100%, relevancy 2025-12-03 <= finish.
  const ind = computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    task: { activityKey: "gantt:file-a:1192", name: "הזמנה ואספקה תקרות אקוסטיות", plannedStart: "2025-12-04", plannedFinish: "2025-12-31", percentComplete: 100 },
    scheduleMeta: { relevancyDate: "2025-12-03" }
  });
  assert.equal(ind.status, "completed_on_time");
  assert.equal(ind.lateness.daysLate, null);
  assert.equal(ind.lateness.daysRemaining, null);
  assert.ok(ind.confidence.factors.some((f) => f.factor === "completion_inferred"));
});

test("schedule engine: 100% past deadline with a later data date is honestly insufficient", () => {
  // Measured row: finish 2025-09-28, 100%, relevancy 2025-12-03 — completion
  // could be either side of the deadline. Claiming on-time would be a lie.
  const ind = computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    task: { activityKey: "gantt:file-a:1", name: "צו תחילת עבודה", plannedStart: "2025-09-28", plannedFinish: "2025-09-28", percentComplete: 100 },
    scheduleMeta: { relevancyDate: "2025-12-03" }
  });
  assert.equal(ind.status, "insufficient_data");
  assert.match(ind.explanation, /לא ניתן לקבוע אם ההשלמה הייתה בזמן/);
  assert.equal(deriveSeverity(ind), null); // and it never alerts
});

test("schedule engine: observed finish beats inference and judges lateness", () => {
  const late = computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    task: { activityKey: "gantt:file-a:50", name: "טיח", plannedStart: "2026-01-01", plannedFinish: "2026-02-01", percentComplete: 100 },
    observed: { observedFinish: "2026-03-01" }
  });
  assert.equal(late.status, "completed_late");
  assert.equal(late.variances.observedVarianceDays, 28);
  const onTime = computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    task: { activityKey: "gantt:file-a:51", name: "טיח", plannedStart: "2026-01-01", plannedFinish: "2026-02-01", percentComplete: 100 },
    observed: { observedFinish: "2026-01-20" }
  });
  assert.equal(onTime.status, "completed_on_time");
});

// ─── conflicts, blockers, not started ────────────────────────────────────────

test("schedule engine: observed finish contradicting reported progress is a source_conflict", () => {
  const ind = computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    task: { activityKey: "gantt:file-a:60", name: "ריצוף", plannedStart: "2026-01-01", plannedFinish: "2026-02-01", percentComplete: 40 },
    observed: { observedFinish: "2026-01-15" }
  });
  assert.equal(ind.status, "source_conflict");
  assert.equal(ind.lateness.isLate, null); // contested — no lateness claim
  assert.equal(deriveSeverity(ind), null); // 3.3 rule 1: conflicts don't alert
  assert.match(ind.explanation, /סותר/);
});

test("schedule engine: two current versions is a source_conflict", () => {
  const ind = computeIndicator({
    projectId: PROJECT, task: LIGHTING_TASK, asOf: AS_OF,
    scheduleMeta: { versionConflict: true }
  });
  assert.equal(ind.status, "source_conflict");
});

test("schedule engine: an open blocker outranks a projection but not a breach", () => {
  const blocked = computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    task: { activityKey: "gantt:file-a:70", name: "מעלית", plannedStart: "2026-05-01", plannedFinish: "2026-09-30", percentComplete: 50 },
    observed: { hasOpenBlocker: true }
  });
  assert.equal(blocked.status, "blocked"); // forecast breaches, blocker still wins
  const breached = computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    task: { activityKey: "gantt:file-a:71", name: "מעלית", plannedStart: "2026-01-01", plannedFinish: "2026-07-01", percentComplete: 50 },
    observed: { hasOpenBlocker: true }
  });
  assert.equal(breached.status, "delayed_vs_contractor"); // lateness outranks blocker
});

test("schedule engine: future task with zero progress is not_started", () => {
  const ind = computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    task: { activityKey: "gantt:file-a:80", name: "מסירה", plannedStart: "2026-09-01", plannedFinish: "2026-10-01", percentComplete: 0 }
  });
  assert.equal(ind.status, "not_started");
  assert.equal(ind.lateness.daysRemaining, 58);
});

// ─── forecast, at_risk, hidden slippage ──────────────────────────────────────

test("schedule engine: percent-progress forecast breaching the plan flags at_risk", () => {
  const ind = computeIndicator({
    projectId: PROJECT, asOf: "2026-01-31",
    task: { activityKey: "gantt:file-a:90", name: "שלד", plannedStart: "2026-01-01", plannedFinish: "2026-03-01", percentComplete: 25 }
  });
  // elapsed 30 / 25% => 120 total => forecast 2026-05-01
  assert.equal(ind.timing.forecastFinish, "2026-05-01");
  assert.equal(ind.status, "at_risk");
  assert.equal(ind.lateness.isLate, false);
  assert.equal(ind.variances.fromCurrentScheduleDays, 61);
});

test("schedule engine: zero percent never divides — no forecast, plan is the basis", () => {
  const ind = computeIndicator({ projectId: PROJECT, task: LIGHTING_TASK, asOf: AS_OF });
  assert.equal(ind.timing.forecastFinish, null);
  assert.equal(ind.lateness.basis, "contractor_planned_finish");
});

test("schedule engine: quiet slip between versions is hidden_slippage", () => {
  const ind = computeIndicator({
    projectId: PROJECT, asOf: "2025-12-01",
    task: { activityKey: "gantt:file-b:100", stableKey: 100, name: "חיפוי", plannedStart: "2025-10-01", plannedFinish: "2026-02-01", percentComplete: 50, sourceVersionId: "file-b" },
    previousTask: { activityKey: "gantt:file-a:100", stableKey: 100, plannedFinish: "2026-01-01", sourceVersionId: "file-a" }
  });
  assert.equal(ind.status, "hidden_slippage");
  assert.equal(ind.variances.contractorVersionSlippageDays, 31);
  assert.match(ind.explanation, /נדחה ב-31 ימים/);
});

// ─── the contract axis ───────────────────────────────────────────────────────

test("schedule engine: effective date = contract date + approved extensions only", () => {
  const milestone = {
    milestoneKey: "m-completion", name: "מסירת הפרויקט", contractDate: "2026-06-01",
    isProjectCompletion: true,
    extensions: [
      { extensionDays: 30, status: "approved" },
      { extensionDays: 15, status: "claimed" },   // claimed ≠ approved — excluded
      { extensionDays: 10, status: "rejected" }
    ]
  };
  assert.deepEqual(contractEffectiveDate(milestone), { date: "2026-07-01", extensionDaysApplied: 30 });
  const ind = computeIndicator({ projectId: PROJECT, contractMilestone: milestone, asOf: AS_OF });
  assert.equal(ind.subject.kind, "milestone");
  assert.equal(ind.lateness.basis, "contract_finish");
  assert.equal(ind.lateness.basisDate, "2026-07-01");
  assert.equal(ind.lateness.daysLate, 34);
  assert.equal(ind.status, "milestone_delayed");
  assert.equal(deriveSeverity(ind), 5); // contract milestone breached
  assert.match(ind.explanation, /כולל 30 ימי הארכה מאושרים/);
});

test("schedule engine: impact is null when not provable, never false", () => {
  const futureMilestone = { milestoneKey: "m2", name: "טופס 4", contractDate: "2026-12-01", activityKey: "gantt:file-a:9" };
  const ind = computeIndicator({
    projectId: PROJECT, asOf: AS_OF, contractMilestone: futureMilestone,
    task: { ...LIGHTING_TASK, plannedFinish: "2026-11-01", percentComplete: 80 }
  });
  assert.equal(ind.impact.affectsMilestone, null);      // not true, but not false either
  assert.equal(ind.impact.affectsProjectFinish, null);
  assert.equal(ind.variances.remainingFloatDays, null); // no dependency data — null, not 0
  const late = computeIndicator({ projectId: PROJECT, asOf: AS_OF, contractMilestone: { ...futureMilestone, contractDate: "2026-07-01" }, task: LIGHTING_TASK });
  assert.equal(late.impact.affectsMilestone, true);
  assert.deepEqual(late.impact.affectedMilestoneIds, ["m2"]);
});

// ─── severity and alert derivation (3.4 / 3.5) ───────────────────────────────

test("schedule engine: severity is derived from the numbers, never fixed per type", () => {
  const big = computeIndicator({ projectId: PROJECT, task: LIGHTING_TASK, asOf: AS_OF, calendar: CAL });
  assert.equal(deriveSeverity(big), 4); // 162 working days late > 14
  const small = computeIndicator({
    projectId: PROJECT, asOf: AS_OF, calendar: CAL,
    task: { ...LIGHTING_TASK, activityKey: "gantt:file-a:91", plannedFinish: "2026-08-01", plannedStart: "2026-07-01", percentComplete: 20 }
  });
  assert.equal(small.lateness.workingDaysLate, 3);
  assert.equal(deriveSeverity(small), 3);
  const soon = computeIndicator({
    projectId: PROJECT, asOf: AS_OF, calendar: CAL,
    task: { activityKey: "gantt:file-a:92", name: "צבע", plannedStart: "2026-07-01", plannedFinish: "2026-08-06", percentComplete: 40 }
  });
  assert.equal(deriveSeverity(soon), 3); // <=3 working days left, under 50%
  const approaching = computeIndicator({
    projectId: PROJECT, asOf: AS_OF, calendar: CAL,
    task: { activityKey: "gantt:file-a:93", name: "אלומיניום", plannedStart: "2026-07-01", plannedFinish: "2026-08-12", percentComplete: 20 }
  });
  assert.equal(deriveSeverity(approaching), 2); // <=7 working days left, under 25%
  const healthy = computeIndicator({
    projectId: PROJECT, asOf: AS_OF, calendar: CAL,
    task: { activityKey: "gantt:file-a:94", name: "פיתוח", plannedStart: "2026-07-01", plannedFinish: "2026-12-01", percentComplete: 60 }
  });
  assert.equal(deriveSeverity(healthy), null);
  assert.deepEqual(deriveAlert(big), { alertType: "schedule_breach", severityLevel: 4 });
  assert.deepEqual(deriveAlert(soon), { alertType: "schedule_approaching", severityLevel: 3 });
  assert.equal(deriveAlert(healthy), null);
});

// ─── sweep ───────────────────────────────────────────────────────────────────

test("schedule engine: sweep excludes summaries and completed, sorts most-late first", () => {
  const tasks = [
    LIGHTING_TASK,
    { activityKey: "gantt:file-a:13", stableKey: 13, name: "אישורי חשמל", isSummary: true, plannedStart: "2025-11-17", plannedFinish: "2026-01-12", percentComplete: 9 },
    { activityKey: "gantt:file-a:91", stableKey: 91, name: "איטום", plannedStart: "2026-07-01", plannedFinish: "2026-08-01", percentComplete: 20 },
    { activityKey: "gantt:file-a:1192", stableKey: 1192, name: "תקרות", plannedStart: "2025-12-04", plannedFinish: "2025-12-31", percentComplete: 100 },
    { activityKey: "gantt:file-a:94", stableKey: 94, name: "פיתוח", plannedStart: "2026-07-01", plannedFinish: "2026-12-01", percentComplete: 60 }
  ];
  const result = sweep({
    projectId: PROJECT, tasks, asOf: AS_OF, calendar: CAL,
    scheduleMeta: { relevancyDate: "2025-12-03", versionCount: 1 }
  });
  assert.equal(result.contractVersion, CONTRACT_VERSION);
  const keys = result.indicators.map((i) => i.subject.activityKey);
  assert.ok(!keys.includes("gantt:file-a:13"));   // summary excluded
  assert.ok(!keys.includes("gantt:file-a:1192")); // completed excluded
  assert.equal(keys[0], "gantt:file-a:9");        // 226 days late sorts first
  assert.equal(result.indicators[0].severity, 4); // severity attached for the UI
  const lateOnly = sweep({
    projectId: PROJECT, tasks, asOf: AS_OF, calendar: CAL,
    scheduleMeta: { relevancyDate: "2025-12-03" },
    filters: { isLate: true, minDaysLate: 100 }
  });
  assert.deepEqual(lateOnly.indicators.map((i) => i.subject.activityKey), ["gantt:file-a:9"]);
  assert.equal(lateOnly.total, 4); // computed set (summary skipped), before filters
});

// ─── determinism and purity (criteria 1, 13, 25) ─────────────────────────────

test("schedule engine: identical inputs produce bit-identical output", () => {
  const input = {
    projectId: PROJECT, task: LIGHTING_TASK, asOf: AS_OF, calendar: CAL,
    scheduleMeta: { relevancyDate: "2025-12-03", versionCount: 1 }
  };
  assert.equal(JSON.stringify(computeIndicator(input)), JSON.stringify(computeIndicator(input)));
});

test("schedule engine: asOf is mandatory — the engine never reads the clock", () => {
  assert.throws(() => computeIndicator({ projectId: PROJECT, task: LIGHTING_TASK }), /asOf/);
  assert.throws(() => sweep({ projectId: PROJECT, tasks: [LIGHTING_TASK] }), /asOf/);
  assert.throws(() => computeIndicator({ projectId: PROJECT, asOf: AS_OF }), /task or contractMilestone/);
});

test("schedule engine: source files contain no I/O, env access, or clock reads", () => {
  for (const file of ["../src/scheduleEngine.js", "../src/scheduleCalendar.js"]) {
    const source = fs.readFileSync(new URL(file, import.meta.url), "utf8")
      .split("\n")
      .filter((line) => !line.trim().startsWith("//"))
      .map((line) => line.split("//")[0])
      .join("\n");
    assert.doesNotMatch(source, /process\.env/, `${file} reads process.env`);
    assert.doesNotMatch(source, /Date\.now/, `${file} reads the clock`);
    assert.doesNotMatch(source, /new Date\(\)/, `${file} constructs an implicit now`);
    assert.doesNotMatch(source, /fetch\s*\(/, `${file} performs network I/O`);
    assert.doesNotMatch(source, /supabase/i, `${file} references supabase`);
  }
});

// ─── ingestion: pure parts only (I/O is the orchestrator's problem) ──────────

test("schedule ingestion: gantt row normalizes to the engine task shape", () => {
  const task = normalizeGanttTask({
    file_id: "1776105870763_03.12.25.xml", task_uid: 9, task_name: "אישור גופי תאורה",
    start_date: "2025-12-02", finish_date: "2025-12-21",
    percent_complete: 0, is_summary: false, is_milestone: false, outline_level: 3
  });
  assert.equal(task.activityKey, "gantt:1776105870763_03.12.25.xml:9");
  assert.equal(task.stableKey, 9);
  assert.equal(task.percentComplete, 0);
  assert.equal(task.isSummary, false);
  assert.equal(task.totalFloatDays, null); // parser does not persist slack yet — null, not 0
  assert.equal(buildActivityKey("f", 7), "gantt:f:7");
  // Rows without identity are data noise, not tasks.
  assert.equal(normalizeGanttTask({ task_name: "x" }), null);
  // The normalized row feeds the engine directly.
  const ind = computeIndicator({ projectId: PROJECT, task, asOf: AS_OF });
  assert.equal(ind.lateness.daysLate, 226);
  // Regression: ingestion emits totalFloatDays null; Number(null) is 0, and a
  // fabricated zero float would claim critical path. Must stay null (15.5#1).
  assert.equal(ind.variances.remainingFloatDays, null);
});

test("schedule ingestion: current version follows relevancy_date, not upload time", () => {
  const older = { file_id: "a", relevancy_date: "2025-12-03", uploaded_at: "2026-04-13T18:44:33Z" };
  const newer = { file_id: "b", relevancy_date: "2026-03-01", uploaded_at: "2026-03-05T10:00:00Z" };
  // "a" was uploaded later but describes an older state — "b" must win.
  const picked = pickCurrentVersion([older, newer]);
  assert.equal(picked.current.file_id, "b");
  assert.equal(picked.previous.file_id, "a");
  assert.equal(picked.versionConflict, false);
  // Two versions sharing the top relevancy_date is a source_conflict (spec 6.1).
  const tie = pickCurrentVersion([older, { ...newer, relevancy_date: "2025-12-03" }]);
  assert.equal(tie.versionConflict, true);
  assert.deepEqual(pickCurrentVersion([]), { current: null, previous: null, versionConflict: false });
});

test("schedule ingestion: source profiles are a settings switch, not a code change", () => {
  const dev = scheduleSettings({});
  assert.equal(dev.sourceProfile, "app_data");
  assert.equal(dev.tasksTable, "gantt_tasks");
  assert.equal(dev.filesTable, "gantt_files");
  const content = scheduleSettings({ sourceProfile: "content" });
  assert.equal(content.tasksTable, "gantt_tasks");
  assert.equal(content.filesTable, "gantt_files");
  // Explicit override beats the profile preset.
  const custom = scheduleSettings({ sourceProfile: "content", tasksTable: "gantt_tasks_v2" });
  assert.equal(custom.tasksTable, "gantt_tasks_v2");
  // Unknown profile degrades to the verified APP DATA production tables.
  assert.equal(scheduleSettings({ sourceProfile: "nope" }).sourceProfile, "app_data");
  assert.deepEqual(Object.keys(SCHEDULE_SOURCE_PROFILES).sort(), ["app_data", "content", "dev", "kapaim"]);
});

test("schedule ingestion: schedule sources and engine tables use only the request Company DB", () => {
  const target = scheduleSupabaseConfig({
    supabaseUrl: "https://app.example",
    supabaseServiceRoleKey: "app-key",
    contentSource: {
      supabaseUrl: "https://smxibuaowzuxkznuouwj.supabase.co",
      supabaseServiceRoleKey: "app-data-key"
    }
  });
  assert.deepEqual(target, {
    label: "APP DATA",
    supabaseUrl: "https://smxibuaowzuxkznuouwj.supabase.co",
    supabaseServiceRoleKey: "app-data-key"
  });
  assert.deepEqual(MAIN_GANTT_SOURCE, {
    filesTable: "gantt_files_test",
    tasksTable: "gantt_tasks_test"
  });
  // The App DB ("main") is never a schedule source, and there is no fallback
  // to it when the request carries no Company DB.
  assert.throws(() => scheduleSupabaseConfig({
    supabaseUrl: "https://main.example",
    supabaseServiceRoleKey: "main-key"
  }, "main"), (error) => error.code === "company_db_required");
  assert.throws(() => scheduleSupabaseConfig({
    supabaseUrl: "https://main.example",
    supabaseServiceRoleKey: "main-key"
  }), (error) => error.code === "company_db_required");
});

test("schedule ingestion: Gantt source follows the active project's database settings", () => {
  const kapaim = scheduleSourceFromProject({
    database: "app_data",
    project: {
      id: PROJECT,
      name: "סמל - החושלים 15 הרצליה",
      settings: { gantt_files_table_name: "gantt_files", gantt_tasks_table_name: "gantt_tasks" }
    }
  });
  assert.equal(kapaim.database, "app_data");
  assert.equal(kapaim.filesTable, "gantt_files");
  assert.equal(kapaim.tasksTable, "gantt_tasks");
  assert.equal(kapaim.projectId, PROJECT);

  const main = scheduleSourceFromProject({
    database: "main",
    project: {
      id: "652bf3e0-9a1e-47ca-b06f-cd8dc33907f7",
      settings: { gantt_files_table_name: "gantt_files_test", gantt_tasks_table_name: "gantt_tasks_test" }
    }
  });
  assert.equal(main.filesTable, "gantt_files_test");
  assert.equal(main.tasksTable, "gantt_tasks_test");

  const unsafe = scheduleSourceFromProject({
    database: "app_data",
    project: { id: PROJECT, settings: { gantt_files_table_name: "gantt_files?select=*" } }
  });
  assert.equal(unsafe.filesTable, "gantt_files");
});

test("schedule ingestion: project end date validates real ISO calendar dates", () => {
  assert.equal(normalizeProjectEndDate("2025-04-23"), "2025-04-23");
  assert.equal(normalizeProjectEndDate(""), null);
  assert.equal(normalizeProjectEndDate(null), null);
  assert.throws(() => normalizeProjectEndDate("23/04/2025"), /valid ISO date/);
  assert.throws(() => normalizeProjectEndDate("2025-02-30"), /valid ISO date/);
});

test("schedule ingestion: saving project end date preserves the remaining project settings", async () => {
  const requests = [];
  const fetchImpl = async (url, options = {}) => {
    requests.push({ url: String(url), options });
    const body = options.method === "PATCH"
      ? [{ id: PROJECT, name: "כפיים", is_active: true, settings: JSON.parse(options.body).settings }]
      : [{ id: PROJECT, name: "כפיים", is_active: true, settings: { visible_pages: ["schedule"], gantt_files_table_name: "gantt_files" } }];
    return new Response(JSON.stringify(body), { status: 200, headers: { "content-type": "application/json" } });
  };
  const result = await saveScheduleProjectEndDate({
    projectId: PROJECT,
    projectEndDate: "2025-04-23",
    config: { contentSource: { supabaseUrl: "https://app-data.example", supabaseServiceRoleKey: "service-key" } },
    fetchImpl
  });
  assert.equal(result.projectEndDate, "2025-04-23");
  const patchRequest = requests.find(({ options }) => options.method === "PATCH");
  const savedSettings = JSON.parse(patchRequest.options.body).settings;
  assert.deepEqual(savedSettings.visible_pages, ["schedule"]);
  assert.equal(savedSettings.gantt_files_table_name, "gantt_files");
  assert.equal(savedSettings.schedule_project_end_date, "2025-04-23");
});

// ─── orchestrator: pure parts only ───────────────────────────────────────────

test("schedule orchestrator: snapshot row sets exactly one subject key", () => {
  const activityInd = computeIndicator({
    projectId: PROJECT, task: LIGHTING_TASK, asOf: AS_OF, calendar: CAL,
    contractMilestone: { milestoneKey: "m1", name: "אבן דרך", contractDate: "2026-01-01", activityKey: LIGHTING_TASK.activityKey },
    calculatedAt: "2026-08-04T17:00:00+03:00"
  });
  const row = snapshotRowFromIndicator(activityInd, { dataVersion: "file-a#v1" });
  // Linked milestone or not — an activity snapshot carries activity_key only,
  // mirroring the schedule_snapshots_subject_ck constraint.
  assert.equal(row.activity_key, "gantt:file-a:9");
  assert.equal(row.milestone_key, null);
  assert.equal(row.basis, "contract_finish");
  assert.equal(row.days_late, activityInd.lateness.daysLate);
  assert.equal(row.engine_version, ENGINE_VERSION);
  assert.equal(row.data_version, "file-a#v1");
  assert.equal(row.payload, activityInd); // full indicator preserved for audit (spec 9)

  const milestoneInd = computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    contractMilestone: { milestoneKey: "m2", name: "מסירה", contractDate: "2026-06-01" }
  });
  const milestoneRow = snapshotRowFromIndicator(milestoneInd);
  assert.equal(milestoneRow.activity_key, null);
  assert.equal(milestoneRow.milestone_key, "m2");
});

test("schedule orchestrator: data version derives from the schedule, not the clock", () => {
  assert.equal(scheduleDataVersion({ sourceVersionId: "1776_a.xml", versionCount: 2 }), "1776_a.xml#v2");
  assert.equal(scheduleDataVersion({}), "none#v0");
});

test("schedule orchestrator: health aggregates engine output without recomputing", () => {
  const tasks = [
    LIGHTING_TASK,
    { activityKey: "gantt:file-a:2", stableKey: 2, name: "אבן דרך בינוי", plannedStart: "2025-09-29", plannedFinish: "2025-09-29", percentComplete: 0 },
    { activityKey: "gantt:file-a:94", stableKey: 94, name: "פיתוח", plannedStart: "2026-07-01", plannedFinish: "2026-12-01", percentComplete: 60 }
  ];
  const result = sweep({ projectId: PROJECT, tasks, asOf: AS_OF, calendar: CAL, scheduleMeta: { relevancyDate: "2025-12-03", versionCount: 1, sourceVersionId: "file-a", displayName: "לוז" } });
  const health = buildScheduleHealth({ projectId: PROJECT, indicators: result.indicators, scheduleMeta: { relevancyDate: "2025-12-03", versionCount: 1, sourceVersionId: "file-a", displayName: "לוז" }, asOf: AS_OF });
  assert.equal(health.healthVersion, SCHEDULE_HEALTH_VERSION);
  assert.equal(health.computed, 3);
  assert.equal(health.late, 2);
  assert.equal(health.milestonesDelayed, 1);
  assert.equal(health.worst.activityKey, "gantt:file-a:2"); // 309d late beats 226d
  assert.equal(health.worst.daysLate, 309);
  assert.equal(health.totalDaysLate, 309 + 226);
  assert.equal(health.byStatus.on_track, 1);
  // Schedule age is a first-order signal (spec 15.4.1), shown at the top.
  assert.equal(health.schedule.ageDays, 244);
});

test("schedule orchestrator: workflow log covers source, engine, and snapshot nodes", () => {
  const log = buildScheduleWorkflowLog({
    settings: scheduleSettings({}),
    scheduleMeta: { sourceVersionId: "file-a", versionCount: 1, relevancyDate: "2025-12-03" },
    sourceCounts: { tasks: 382, previousTasks: 0 },
    engineCounts: { asOf: AS_OF, computed: 328, matched: 285, late: 285 },
    persistOutcome: { persisted: false, table: "schedule_indicator_snapshots", inserted: 0, skipped: 328 },
    warnings: ["schedule_indicator_snapshots: table is missing"]
  });
  assert.deepEqual(log.nodes.map((n) => n.id), ["schedule_source", "schedule_engine", "snapshot_write", "schedule_warnings"]);
  assert.equal(log.nodes[2].status, "error"); // failed persistence is visible, not silent
  assert.deepEqual(log.edges, [["schedule_source", "schedule_engine"], ["schedule_engine", "snapshot_write"]]);
});

test("schedule engine: sweep surfaces unlinked contract milestones as milestone-only rows", () => {
  const milestone = { milestoneKey: "contract-completion-works", name: "השלמת העבודות", contractDate: "2026-02-12", isProjectCompletion: true, activityKey: null };
  const result = sweep({
    projectId: PROJECT, tasks: [LIGHTING_TASK], contractMilestones: [milestone],
    asOf: AS_OF, calendar: CAL, scheduleMeta: { relevancyDate: "2025-12-03", versionCount: 1 }
  });
  const milestoneRow = result.indicators.find((ind) => ind.subject.kind === "milestone");
  assert.ok(milestoneRow, "unlinked contract milestone must appear in the sweep");
  assert.equal(milestoneRow.subject.milestoneKey, "contract-completion-works");
  assert.equal(milestoneRow.status, "milestone_delayed");
  assert.equal(milestoneRow.lateness.basis, "contract_finish");
  assert.equal(milestoneRow.lateness.daysLate, 173); // Feb 12 -> Aug 4, engine-computed
  assert.equal(milestoneRow.severity, 5); // breached contract milestone is severity 5
  // A milestone linked to a present task must NOT get a duplicate row.
  const linked = sweep({
    projectId: PROJECT, tasks: [LIGHTING_TASK],
    contractMilestones: [{ ...milestone, activityKey: LIGHTING_TASK.activityKey }],
    asOf: AS_OF, calendar: CAL, scheduleMeta: { relevancyDate: "2025-12-03", versionCount: 1 }
  });
  assert.equal(linked.indicators.filter((ind) => ind.subject.kind === "milestone").length, 0);
});

// ─── alert planner (spec 3.3-3.6) — pure decision core ───────────────────────

// A fresh-schedule indicator (relevancy close to asOf) yields medium
// confidence, which passes the default alert gate.
function freshIndicator(taskOverrides = {}, indicatorOverrides = {}) {
  const ind = computeIndicator({
    projectId: PROJECT, asOf: AS_OF, calendar: { ...CAL, holidaysThrough: "2026-12-31" },
    task: { activityKey: "gantt:f:1", stableKey: 1, name: "משימה", plannedStart: "2026-07-01", plannedFinish: "2026-07-20", percentComplete: 20, ...taskOverrides },
    scheduleMeta: { relevancyDate: "2026-08-01", versionCount: 1 },
    ...indicatorOverrides
  });
  return ind;
}

test("schedule alerts: the baseline stays silent and retires alerts from the old behavior", () => {
  const late = freshIndicator();
  const upcoming = freshIndicator({ activityKey: "gantt:f:2", stableKey: 2, plannedFinish: "2026-08-06" });
  const inputs = { indicators: [late, upcoming], asOf: AS_OF, snapshotIds: {
    [subjectKeyOf(late)]: "snap-a", [subjectKeyOf(upcoming)]: "snap-b"
  } };
  const first = planScheduleAlerts({ ...inputs, hasComparisonVersion: false });
  assert.deepEqual(first.creates, []);
  assert.deepEqual(first.resolves, []);
  const rescan = planScheduleAlerts({ ...inputs, hasComparisonVersion: false, existingAlerts: [
    { id: "summary", activity_key: BOOTSTRAP_SUMMARY_KEY, baselined: false },
    { id: "reminder", activity_key: upcoming.subject.activityKey, alert_type: "schedule_approaching", baselined: false },
    { id: "hidden", activity_key: late.subject.activityKey, alert_type: "schedule_breach", baselined: true }
  ] });
  assert.deepEqual(rescan.creates, []);
  assert.deepEqual(rescan.updates, []);
  assert.deepEqual(rescan.resolves.map(({ id }) => id), ["summary", "reminder"]);
  assert.ok(rescan.resolves.every(({ patch }) => patch.lifecycle_status === "resolved" && patch.baselined));
  const compared = planScheduleAlerts({ ...inputs, hasComparisonVersion: true });
  assert.deepEqual(compared.creates.map(({ alert_type }) => alert_type), ["schedule_breach", "schedule_approaching"]);
  assert.ok(compared.creates.every(({ baselined }) => !baselined));
});

test("schedule alerts: steady state creates only gated, snapshot-backed alerts", () => {
  const good = freshIndicator();
  const lowConf = { ...freshIndicator({ activityKey: "gantt:f:3", stableKey: 3 }), confidence: { score: 0.4, level: "low", factors: [] } };
  const noSnapshot = freshIndicator({ activityKey: "gantt:f:4", stableKey: 4 });
  const snapshotIds = { [subjectKeyOf(good)]: "snap-1", [subjectKeyOf(lowConf)]: "snap-3" };
  const plan = planScheduleAlerts({ indicators: [good, lowConf, noSnapshot], existingAlerts: [], asOf: AS_OF, snapshotIds });
  assert.equal(plan.creates.length, 1); // only the confident, snapshot-backed one
  assert.equal(plan.creates[0].baselined, false);
  assert.equal(plan.creates[0].occurrence_group_id, "schedule:gantt:f:1"); // 3.6ב
  assert.equal(plan.stats.suppressedLowConfidence, 1); // 3.3 rule 3
  assert.equal(plan.stats.missingSnapshotId, 1);       // criterion 15
});

test("schedule alerts: a persisting breach refreshes; a worsening one reopens", () => {
  const ind = freshIndicator(); // 16 days late (Jul 20 -> Aug 4)
  const key = ind.subject.activityKey;
  const snapshotIds = { [subjectKeyOf(ind)]: "snap-new" };
  const base = { id: "al-1", activity_key: key, alert_type: "schedule_breach", baselined: false, lifecycle_status: "open" };
  // Same severity, small growth -> refresh only, lifecycle untouched (3.6ב).
  const steady = planScheduleAlerts({
    indicators: [ind], asOf: AS_OF, snapshotIds,
    existingAlerts: [{ ...base, materiality_bucket: 4, working_days_late: (ind.lateness.workingDaysLate ?? 0) - 2 }]
  });
  assert.equal(steady.updates.length, 1);
  assert.equal(steady.updates[0].reason, "refresh");
  assert.equal(steady.updates[0].patch.lifecycle_status, undefined);
  // Growth beyond materialChangeDays -> material update (3.6ג).
  const grown = planScheduleAlerts({
    indicators: [ind], asOf: AS_OF, snapshotIds,
    existingAlerts: [{ ...base, materiality_bucket: 4, working_days_late: (ind.lateness.workingDaysLate ?? 0) - 10 }]
  });
  assert.equal(grown.updates[0].reason, "material");
  assert.equal(grown.updates[0].patch.lifecycle_status, "updated");
  // A baselined placeholder reactivates only on material worsening (3.6א).
  const reactivated = planScheduleAlerts({
    indicators: [ind], asOf: AS_OF, snapshotIds,
    existingAlerts: [{ ...base, baselined: true, materiality_bucket: 3, working_days_late: 1 }]
  });
  assert.equal(reactivated.updates[0].reason, "reactivated");
  assert.equal(reactivated.updates[0].patch.baselined, false);
  const dormant = planScheduleAlerts({
    indicators: [ind], asOf: AS_OF, snapshotIds,
    existingAlerts: [{ ...base, baselined: true, materiality_bucket: 4, working_days_late: ind.lateness.workingDaysLate }]
  });
  assert.equal(dormant.updates.length, 0); // still suppressed, untouched
});

test("schedule alerts: milestone-only breach becomes an alert with a surrogate key", () => {
  const milestoneInd = computeIndicator({
    projectId: PROJECT, asOf: AS_OF, calendar: CAL,
    contractMilestone: { milestoneKey: "m-comp", name: "השלמת העבודות", contractDate: "2026-02-12", isProjectCompletion: true }
  });
  const snapshotIds = { [subjectKeyOf(milestoneInd)]: "snap-m" };
  const plan = planScheduleAlerts({ indicators: [milestoneInd], existingAlerts: [], asOf: AS_OF, snapshotIds });
  assert.equal(plan.creates.length, 1); // confidence 0.75 (contract basis) passes the medium gate
  assert.equal(plan.creates[0].activity_key, "milestone:m-comp"); // NOT NULL surrogate
  assert.equal(plan.creates[0].severity_level, 5);
  assert.equal(plan.creates[0].occurrence_group_id, "schedule:milestone:m-comp");
});

test("schedule alerts: alerts close with a reason and are never deleted", () => {
  const done = freshIndicator({ percentComplete: 100, plannedFinish: "2026-09-01" }); // completed_on_time
  const plan = planScheduleAlerts({
    indicators: [done], asOf: AS_OF, snapshotIds: {},
    existingAlerts: [
      { id: "al-1", activity_key: done.subject.activityKey, alert_type: "schedule_breach", baselined: false, lifecycle_status: "open" },
      { id: "al-2", activity_key: "gantt:f:999", alert_type: "schedule_breach", baselined: false, lifecycle_status: "open" },
      { id: "al-3", activity_key: BOOTSTRAP_SUMMARY_KEY, alert_type: "schedule_breach", baselined: false, lifecycle_status: "open" }
    ]
  });
  assert.equal(plan.resolves.length, 2); // summary is excluded — closed by a human
  const byId = new Map(plan.resolves.map((r) => [r.id, r.patch]));
  assert.equal(byId.get("al-1").resolution, "הפעילות הושלמה");
  assert.equal(byId.get("al-2").resolution, "הפעילות אינה קיימת עוד בלוח");
  assert.ok(plan.resolves.every((r) => r.patch.lifecycle_status === "resolved"));
});

// ─── runner (mirrors test/run-tests.js) ──────────────────────────────────────

test("schedule condition resolver: computes supported offset units deterministically", () => {
  assert.equal(resolveConditionDueDate({ offset_value: 14, offset_unit: "calendar_days" }, "2026-08-05").dueDate, "2026-08-19");
  assert.equal(resolveConditionDueDate({ offset_value: 2, offset_unit: "weeks" }, "2026-08-05").dueDate, "2026-08-19");
  assert.equal(resolveConditionDueDate({ offset_value: 1, offset_unit: "months" }, "2026-01-31").dueDate, "2026-02-28");
  assert.equal(addWorkingDays("2026-08-06", 2, CAL), "2026-08-10");
  assert.equal(resolveConditionDueDate({ offset_value: 7, offset_unit: "working_days" }, "2026-08-05", null).dueDate, null);
  assert.equal(resolveConditionDueDate({ offset_value: 7, offset_unit: "working_days" }, "2026-08-05", CAL).reason, "working_calendar_coverage_incomplete");
  assert.equal(resolveConditionDueDate(
    { offset_value: 7, offset_unit: "working_days" },
    "2026-08-05",
    { ...CAL, holidaysThrough: "2026-12-31" }
  ).dueDate, "2026-08-16");
  assert.equal(resolveConditionDueDate({ offset_value: 12, offset_unit: "hours" }, "2026-08-05").reason, "subday_deadline_cannot_be_stored_as_date");
});

test("schedule condition resolver: structured trigger wins before RAG", async () => {
  let ragCalls = 0;
  const result = await runScheduleConditionResolver({
    projectId: PROJECT,
    conditions: [{
      id: "cond-structured",
      condition_key: "contract-decision:structured",
      name: "מועד השלמת השירותים",
      anchor_kind: "schedule_task",
      anchor_description: "מועד תחילת העבודות",
      offset_value: 100,
      offset_unit: "calendar_days",
      confidence: 1
    }],
    calendar: CAL,
    commit: false,
    config: { projectId: PROJECT },
    findStructured: async () => ({
      status: "found",
      triggerDate: "2025-09-28",
      evidenceQuote: "צו תחילת עבודה — 2025-09-28",
      sourceUrl: "/api/schedule/versions",
      sourceTitle: "לוח הקבלן",
      sourceTable: "gantt_tasks_test",
      sourceExternalId: "1",
      confidence: 1
    }),
    planSearch: async () => { ragCalls += 1; return { searchQuestion: "unused" }; },
    askChat: async () => { ragCalls += 1; return {}; },
    verify: async () => { ragCalls += 1; return {}; }
  });
  assert.equal(ragCalls, 0);
  assert.equal(result.summary.ready, 1);
  assert.equal(result.results[0].evidenceSource, "gantt_tasks_test");
  assert.equal(result.results[0].dueDate, "2026-01-06");
});

test("schedule condition resolver: a manual trigger date bypasses discovery and uses deterministic arithmetic", async () => {
  const writes = [];
  const result = await runScheduleConditionResolver({
    projectId: PROJECT,
    conditionId: "cond-manual",
    manualTriggerDate: "2026-08-05",
    conditions: [{
      id: "cond-manual",
      condition_key: "contract-decision:manual",
      name: "מועד הגשת המסמכים",
      anchor_kind: "event",
      anchor_description: "מועד קבלת דרישת המזמין",
      offset_value: 14,
      offset_unit: "calendar_days",
      confidence: 1
    }],
    calendar: CAL,
    commit: true,
    config: { projectId: PROJECT },
    findStructured: async () => { throw new Error("structured discovery must not run"); },
    planSearch: async () => { throw new Error("RAG planning must not run"); },
    persistResolution: async (payload) => { writes.push(payload); return {}; }
  });
  assert.equal(result.summary.resolved, 1);
  assert.equal(result.results[0].evidenceSource, "manual_schedule_input");
  assert.equal(result.results[0].evidence.triggerDate, "2026-08-05");
  assert.equal(result.results[0].dueDate, "2026-08-19");
  assert.equal(writes.length, 1);
  assert.equal(writes[0].dueDate, "2026-08-19");
});

test("schedule condition resolver: saves a verified trigger but keeps working-day rule pending without holiday coverage", async () => {
  const writes = [];
  const result = await runScheduleConditionResolver({
    projectId: PROJECT,
    conditions: [{
      id: "cond-working",
      condition_key: "contract-decision:working",
      name: "מועד השלמת השירותים",
      anchor_kind: "schedule_task",
      anchor_description: "מועד תחילת העבודות",
      offset_value: 100,
      offset_unit: "working_days",
      confidence: 1
    }],
    calendar: CAL,
    commit: true,
    config: { projectId: PROJECT },
    findStructured: async () => ({
      status: "found",
      triggerDate: "2025-09-28",
      evidenceQuote: "צו תחילת עבודה — 2025-09-28",
      sourceTable: "gantt_tasks_test",
      confidence: 1
    }),
    persistResolution: async (payload) => { writes.push(payload); return {}; }
  });
  assert.equal(result.summary.needs_review, 1);
  assert.equal(result.results[0].reason, "working_calendar_coverage_incomplete");
  assert.equal(result.results[0].triggerSaved, true);
  assert.equal(writes.length, 1);
  assert.equal(writes[0].dueDate, null);
  assert.equal(writes[0].provisionalDueDate, result.results[0].provisionalDueDate);
  assert.equal(writes[0].evidence.triggerDate, "2025-09-28");
});

test("schedule condition read side derives a provisional flag for an already-saved trigger", () => {
  const [condition] = enrichConditionProvisionalDueDates([{
    id: "cond-existing",
    name: "מועד השלמת השירותים",
    trigger_event_date: "2025-09-30",
    offset_value: 100,
    offset_unit: "working_days",
    metadata: { pending_reason: "working_calendar_coverage_incomplete", trigger_evidence: {} }
  }], CAL);

  assert.equal(condition.metadata.trigger_evidence.provisionalDueDate, "2026-02-17");
});

test("schedule condition resolver: rejects an alleged found result without a valid date", () => {
  const evidence = normalizeEvidenceResult({ status: "found", trigger_date: "sometime", confidence: 0.99 });
  assert.equal(evidence.status, "ambiguous");
  assert.equal(evidence.triggerDate, null);
});

test("schedule condition resolver: exposes an actionable OpenRouter authentication error", () => {
  assert.deepEqual(scheduleResolverError(Object.assign(new Error("User not found."), { httpStatus: 401 })), {
    code: "openrouter_auth",
    message: "מפתח OpenRouter נדחה על ידי הספק (401). יש לעדכן מפתח תקין בהגדרות לפני הפעלת סוכן החיפוש."
  });
  assert.equal(scheduleResolverError(new Error("settings_openrouter_key_missing")).code, "settings_openrouter_key_missing");
});

test("schedule condition resolver: MAIN settings key overrides and never falls back to env config", () => {
  const config = settingsOwnedAiConfig({ openRouterApiKey: "sk-env-old" }, "sk-main-settings");
  assert.equal(config.openRouterApiKey, "sk-main-settings");
  assert.throws(() => settingsOwnedAiConfig({ openRouterApiKey: "sk-env-old" }, ""), /settings_openrouter_key_missing/);
});

test("schedule condition resolver: promotes only high-confidence dated chat evidence", async () => {
  const condition = {
    id: "cond-1", condition_key: "approve-price", name: "אישור הצעת מחיר",
    anchor_description: "משליחת הצעת המחיר", offset_value: 7, offset_unit: "calendar_days",
    recurring: false, source_excerpt: "אישור תוך 7 ימים ממשלוח", confidence: 0.9
  };
  const result = await runScheduleConditionResolver({
    projectId: PROJECT, conditions: [condition], calendar: CAL, commit: false, config: { projectId: PROJECT },
    planSearch: async () => ({ searchQuestion: "מתי נשלחה הצעת המחיר?" }),
    askChat: async () => ({ answer: "ההצעה נשלחה ב-2026-08-05", sources: [{ url: "https://example.test/doc", title: "הצעה" }] }),
    verify: async () => ({ status: "found", trigger_date: "2026-08-05", evidence_quote: "נשלחה ביום 5.8.26", source_url: "https://example.test/doc", confidence: 0.92 })
  });
  assert.equal(result.summary.ready, 1);
  assert.equal(result.results[0].dueDate, "2026-08-12");
  assert.equal(result.results[0].milestoneKey, "condition:approve-price");
  const rows = promotionRows({ projectId: PROJECT, condition, evidence: result.results[0].evidence, dueDate: result.results[0].dueDate, searchQuestion: result.results[0].searchQuestion });
  assert.equal(rows.milestone.contract_date, "2026-08-12");
  assert.equal(rows.milestone.confidence, 0.9);
  assert.equal(rows.conditionPatch.status, "resolved");
  assert.equal(milestoneKeyForCondition({ ...condition, recurring: true }, "2026-08-05"), "condition:approve-price:2026-08-05");
});

test("schedule condition resolver: leaves low-confidence chat evidence for review", async () => {
  const result = await runScheduleConditionResolver({
    projectId: PROJECT,
    conditions: [{ id: "cond-2", condition_key: "notice", name: "הודעה", offset_value: 3, offset_unit: "calendar_days" }],
    calendar: CAL, commit: false, config: { projectId: PROJECT },
    planSearch: async () => ({ searchQuestion: "מתי נמסרה ההודעה?" }),
    askChat: async () => ({ answer: "כנראה באוגוסט", sources: [] }),
    verify: async () => ({ status: "found", trigger_date: "2026-08-05", confidence: 0.55, reason: "indirect mention" })
  });
  assert.equal(result.summary.needs_review, 1);
  assert.equal(result.results[0].dueDate, undefined);
});

test("schedule condition resolver: a row action processes only the requested condition id", async () => {
  const searched = [];
  const conditions = [
    { id: "cond-a", condition_key: "a", name: "A", offset_value: 1, offset_unit: "calendar_days", source_excerpt: "A" },
    { id: "cond-b", condition_key: "b", name: "B", offset_value: 2, offset_unit: "calendar_days", source_excerpt: "B" }
  ];
  const result = await runScheduleConditionResolver({
    projectId: PROJECT, conditionId: "cond-b", conditions, calendar: CAL, commit: false, config: { projectId: PROJECT },
    planSearch: async ({ condition }) => { searched.push(condition.id); return { searchQuestion: `date for ${condition.id}` }; },
    askChat: async () => ({ answer: "2026-08-05", sources: [{ url: "https://example.test/b", title: "B" }] }),
    verify: async () => ({ status: "found", trigger_date: "2026-08-05", evidence_quote: "dated B", source_url: "https://example.test/b", confidence: 0.95 })
  });
  assert.deepEqual(searched, ["cond-b"]);
  assert.equal(result.processed, 1);
  assert.equal(result.results[0].conditionId, "cond-b");
  assert.equal(result.results[0].dueDate, "2026-08-07");
});

// ─── edge cases: input coercion, alert tiers, sweep filters ──────────────────
// Cover paths the original vectors left open: percent/float coercion, the
// "approaching" severity tiers, and every sweep filter except isLate/minDaysLate.

const CAL_COVERED = { workingWeekdays: [0, 1, 2, 3, 4], holidays: [], holidaysThrough: "2027-01-01" };
const SWEEP_BASE = {
  projectId: PROJECT,
  asOf: AS_OF,
  calendar: CAL_COVERED,
  scheduleMeta: { relevancyDate: AS_OF },
  tasks: [
    { activityKey: "gantt:file-b:1", stableKey: 1, name: "late-big", plannedStart: "2025-10-01", plannedFinish: "2025-12-20", percentComplete: 30 },
    { activityKey: "gantt:file-b:2", stableKey: 2, name: "late-small", plannedStart: "2026-07-01", plannedFinish: "2026-08-01", percentComplete: 90 },
    { activityKey: "gantt:file-b:3", stableKey: 3, name: "due-soon", plannedStart: "2026-07-01", plannedFinish: "2026-08-06", percentComplete: 10 },
    { activityKey: "gantt:file-b:4", stableKey: 4, name: "due-later", plannedStart: "2026-07-01", plannedFinish: "2026-09-30", percentComplete: 80 },
    { activityKey: "gantt:file-b:5", stableKey: 5, name: "done", plannedStart: "2026-01-01", plannedFinish: "2026-02-01", percentComplete: 100 }
  ]
};

test("schedule engine: reported percent clamps to 0..100 and a corrupt >100 reads as complete", () => {
  const over = computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    task: { activityKey: "gantt:file-b:11", plannedStart: "2026-06-01", plannedFinish: "2026-09-01", percentComplete: 150 }
  });
  // 150 clamps to 100, and 100 is the completion signal — a corrupt source
  // value silently becomes a completion claim. Documented, not desired.
  assert.equal(over.timing.percentComplete, 100);
  assert.equal(over.status, "completed_on_time");

  const under = computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    task: { activityKey: "gantt:file-b:12", plannedStart: "2026-06-01", plannedFinish: "2026-09-01", percentComplete: -5 }
  });
  assert.equal(under.timing.percentComplete, 0);

  // Non-numeric is the only input that survives as "unknown".
  const unknown = computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    task: { activityKey: "gantt:file-b:13", plannedFinish: "2026-09-01", percentComplete: "לא ידוע" }
  });
  assert.equal(unknown.timing.percentComplete, null);
});

test("schedule engine: an absent percent reads as 0, unlike float which stays null", () => {
  // Number(null) is 0. variances.remainingFloatDays guards against exactly this
  // (a fabricated zero float would claim the critical path); percentComplete
  // does not, so "not reported" and "reported 0%" are indistinguishable.
  const absent = computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    task: { activityKey: "gantt:file-b:14", plannedStart: "2026-09-01", plannedFinish: "2026-10-01", percentComplete: null }
  });
  assert.equal(absent.timing.percentComplete, 0);
  assert.equal(absent.status, "not_started"); // derived from the coerced zero

  // The guarded field, for contrast: explicit 0 is kept, absent stays null.
  const zeroFloat = computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    task: { activityKey: "gantt:file-b:15", plannedFinish: "2026-09-01", totalFloatDays: 0 }
  });
  assert.equal(zeroFloat.variances.remainingFloatDays, 0);
  const noFloat = computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    task: { activityKey: "gantt:file-b:16", plannedFinish: "2026-09-01" }
  });
  assert.equal(noFloat.variances.remainingFloatDays, null);
  // A non-numeric float is unknown, never 0.
  const badFloat = computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    task: { activityKey: "gantt:file-b:17", plannedFinish: "2026-09-01", totalFloatDays: "n/a" }
  });
  assert.equal(badFloat.variances.remainingFloatDays, null);
});

test("schedule engine: extension status defaults to approved and a negative extension moves the date earlier", () => {
  // No status at all counts as approved (the ?? default in contractEffectiveDate).
  assert.deepEqual(
    contractEffectiveDate({ contractDate: "2026-01-01", extensions: [{ extensionDays: 5 }] }),
    { date: "2026-01-06", extensionDaysApplied: 5 }
  );
  // A negative "extension" pulls the effective date before the signed contract
  // date. Nothing rejects it — the contract axis can be moved earlier by data.
  assert.deepEqual(
    contractEffectiveDate({ contractDate: "2026-01-01", extensions: [{ extensionDays: -10 }] }),
    { date: "2025-12-22", extensionDaysApplied: -10 }
  );
  // Fractional days round, and snake_case input is accepted alongside camelCase.
  assert.equal(contractEffectiveDate({ contractDate: "2026-01-01", extensions: [{ extensionDays: 2.6 }] }).date, "2026-01-04");
  assert.equal(contractEffectiveDate({ contract_date: "2026-01-01", extensions: [{ extension_days: 3 }] }).date, "2026-01-04");
});

test("schedule engine: approaching alerts need a near deadline AND low progress, both tiers", () => {
  const approaching = (plannedFinish, percentComplete) => computeIndicator({
    projectId: PROJECT, asOf: AS_OF,
    task: { activityKey: "gantt:file-b:80", name: "ריצוף", plannedStart: "2026-07-01", plannedFinish, percentComplete }
  });

  // Within 3 days and under 50% → severity 3.
  const soon = approaching("2026-08-06", 10);
  assert.equal(soon.lateness.daysRemaining, 2);
  assert.deepEqual(deriveAlert(soon), { alertType: "schedule_approaching", severityLevel: 3 });

  // Same 2 days, but 60% done clears the progress floor → no alert at all,
  // even though the status is still at_risk.
  const soonButProgressing = approaching("2026-08-06", 60);
  assert.equal(soonButProgressing.status, "at_risk");
  assert.equal(deriveSeverity(soonButProgressing), null);
  assert.equal(deriveAlert(soonButProgressing), null);

  // Within 7 days and under 25% → the lower tier 2.
  const nearby = approaching("2026-08-09", 10);
  assert.equal(nearby.lateness.daysRemaining, 5);
  assert.deepEqual(deriveAlert(nearby), { alertType: "schedule_approaching", severityLevel: 2 });

  // 5 days out at 30% misses the 25% floor for tier 2 — silent.
  assert.equal(deriveSeverity(approaching("2026-08-09", 30)), null);

  // Beyond the 7-day window, at_risk alone never alerts.
  const far = approaching("2026-08-20", 10);
  assert.equal(far.status, "at_risk");
  assert.equal(deriveSeverity(far), null);
});

test("schedule engine: sweep dueWithinDays and dueWithinWorkingDays select only dated remaining work", () => {
  const names = (filters) => sweep({ ...SWEEP_BASE, filters }).indicators.map((i) => i.subject.name);
  // Late rows have daysRemaining null and must not leak into a "due within" view.
  assert.deepEqual(names({ dueWithinDays: 3 }), ["due-soon"]);
  assert.deepEqual(names({ dueWithinWorkingDays: 2 }), ["due-soon"]);
  // A window wide enough to reach the far task picks up both, closest first.
  assert.deepEqual(names({ dueWithinDays: 60 }), ["due-soon", "due-later"]);
});

test("schedule engine: sweep statuses, minSeverity and minConfidence filters compose", () => {
  const names = (filters) => sweep({ ...SWEEP_BASE, filters }).indicators.map((i) => i.subject.name);
  assert.deepEqual(names({ statuses: ["at_risk"] }), ["due-soon"]);
  // minSeverity keeps 4 and 3, drops the unscored rows.
  assert.deepEqual(names({ minSeverity: 3 }), ["late-big", "late-small", "due-soon"]);
  assert.deepEqual(names({ minSeverity: 4 }), ["late-big"]);
  // Composed filters intersect rather than override.
  assert.deepEqual(names({ statuses: ["at_risk"], minSeverity: 4 }), []);

  // A contractor-only basis scores 0.7 — "medium". Without a contract date or
  // observed corroboration nothing in a pure Gantt sweep reaches "high", so
  // minConfidence 0.8 empties the whole result set.
  const all = sweep({ ...SWEEP_BASE });
  assert.ok(all.indicators.every((i) => i.confidence.score === 0.7 && i.confidence.level === "medium"));
  assert.deepEqual(names({ minConfidence: 0.8 }), []);
  assert.equal(names({ minConfidence: 0.7 }).length, all.indicators.length);
});

test("schedule engine: a 100% task the data date cannot vouch for survives excludeCompleted", () => {
  // "done" reports 100% but its finish is long before the data date, so the
  // engine cannot prove on-time and returns insufficient_data. That status is
  // not completed_*, so the default excludeCompleted filter does NOT drop it —
  // an unverifiable completion stays visible instead of silently vanishing.
  const done = sweep({ ...SWEEP_BASE }).indicators.find((i) => i.subject.name === "done");
  assert.equal(done.status, "insufficient_data");
  assert.equal(done.severity, null); // and it never alerts
});

const filterIndex = process.argv.indexOf("--filter");
const filterPattern = filterIndex >= 0 ? process.argv[filterIndex + 1] : "";
const testFilter = filterPattern ? new RegExp(filterPattern, "i") : null;
const selectedTests = testFilter ? tests.filter(({ name }) => testFilter.test(name)) : tests;

let failed = 0;
for (const { name, fn } of selectedTests) {
  try {
    await fn();
    console.log(`ok - ${name}`);
  } catch (error) {
    failed += 1;
    console.error(`not ok - ${name}`);
    console.error(error);
  }
}
if (failed) process.exit(1);
console.log(`${selectedTests.length} tests passed`);
