import { and, desc, eq, or } from "drizzle-orm";

import { getDb } from "../../db/client";
import {
  userFeedbackStatesTable,
  workflowDefinitions,
  workflowEvents,
  workflowSessions
} from "../../db/schema/workflow";
import {
  createWorkflowDefinitionRecord,
  DEFAULT_WORKFLOW_DEFINITION_INPUT
} from "../models/workflow-definition.server";
import { createWorkflowEventRecord } from "../models/workflow-event.server";
import {
  createNewWorkflowSession,
  toHydratedWorkflowSession,
  type HydratedWorkflowSession
} from "../models/workflow-session.server";
import {
  normalizeWorkflowFormPayload,
  type WorkflowFormPayload,
  type WorkflowStep
} from "../models/workflow-session";
import {
  createResumableFeedback,
  createSuccessFeedback
} from "../models/user-feedback-state.server";
import { computeResumeAvailableUntil, createUnsupportedState } from "./session-state.server";
import { createBenchmarkSummary } from "./workflow-metrics.server";

export function ensureDefaultWorkflowDefinition() {
  const db = getDb();
  const existing = db
    .select()
    .from(workflowDefinitions)
    .where(eq(workflowDefinitions.id, DEFAULT_WORKFLOW_DEFINITION_INPUT.id))
    .get();

  if (existing) {
    return {
      ...existing,
      excludedBehaviors: JSON.parse(existing.excludedBehaviors) as string[]
    };
  }

  const inserted = createWorkflowDefinitionRecord(DEFAULT_WORKFLOW_DEFINITION_INPUT);
  db.insert(workflowDefinitions).values(inserted).run();

  return {
    ...inserted,
    excludedBehaviors: DEFAULT_WORKFLOW_DEFINITION_INPUT.excludedBehaviors
  };
}

export function getWorkflowSession(sessionId: string) {
  const db = getDb();
  const row = db
    .select()
    .from(workflowSessions)
    .where(eq(workflowSessions.id, sessionId))
    .get();

  return row ? toHydratedWorkflowSession(row) : null;
}

export function getLatestWorkflowSession(userKey: string, workflowId: string) {
  const db = getDb();
  const row = db
    .select()
    .from(workflowSessions)
    .where(
      and(
        eq(workflowSessions.workflowId, workflowId),
        eq(workflowSessions.userKey, userKey),
        or(
          eq(workflowSessions.status, "active"),
          eq(workflowSessions.status, "resumable")
        )
      )
    )
    .orderBy(desc(workflowSessions.lastSavedAt))
    .get();

  return row ? toHydratedWorkflowSession(row) : null;
}

export function createWorkflowSession(userKey: string, workflowId: string) {
  ensureDefaultWorkflowDefinition();

  const db = getDb();
  const nextSession = createNewWorkflowSession(workflowId, userKey);

  db.insert(workflowSessions)
    .values({
      ...nextSession,
      progressPayload: JSON.stringify(nextSession.progressPayload)
    })
    .run();

  db.insert(workflowEvents)
    .values(createWorkflowEventRecord(nextSession.id, "started", nextSession.currentStep, {
      source: "create-session"
    }))
    .run();

  return nextSession as HydratedWorkflowSession;
}

function upsertFeedback(record: ReturnType<typeof createResumableFeedback>) {
  const db = getDb();

  db.insert(userFeedbackStatesTable)
    .values(record)
    .onConflictDoUpdate({
      target: userFeedbackStatesTable.sessionId,
      set: {
        state: record.state,
        message: record.message,
        nextActionLabel: record.nextActionLabel,
        nextActionTarget: record.nextActionTarget,
        updatedAt: record.updatedAt
      }
    })
    .run();
}

export function markUnsupportedWorkflowSession(
  sessionId: string,
  currentStep: WorkflowStep,
  progressPayload: WorkflowFormPayload,
  message: string,
  nextActionLabel?: string,
  nextActionTarget?: string
) {
  const existing = getWorkflowSession(sessionId);

  if (!existing) {
    return null;
  }

  const db = getDb();
  const now = Date.now();
  const unsupported = createUnsupportedState(message, nextActionLabel, nextActionTarget);

  db.update(workflowSessions)
    .set({
      currentStep,
      progressPayload: JSON.stringify(normalizeWorkflowFormPayload(progressPayload)),
      status: unsupported.status,
      lastSavedAt: now,
      resumeAvailableUntil: computeResumeAvailableUntil(now)
    })
    .where(eq(workflowSessions.id, sessionId))
    .run();

  db.insert(workflowEvents)
    .values(createWorkflowEventRecord(sessionId, "unsupported", currentStep, { message }))
    .run();

  const feedback = {
    ...createResumableFeedback(sessionId),
    state: unsupported.feedbackState,
    message: unsupported.message,
    nextActionLabel: unsupported.nextActionLabel,
    nextActionTarget: unsupported.nextActionTarget,
    updatedAt: now
  };
  upsertFeedback(feedback);

  return {
    session: getWorkflowSession(sessionId),
    feedback
  };
}

export function saveWorkflowSession(
  sessionId: string,
  currentStep: WorkflowStep,
  progressPayload: WorkflowFormPayload
) {
  const existing = getWorkflowSession(sessionId);

  if (!existing) {
    return null;
  }

  const db = getDb();
  const now = Date.now();

  db.update(workflowSessions)
    .set({
      currentStep,
      progressPayload: JSON.stringify(normalizeWorkflowFormPayload(progressPayload)),
      status: "resumable",
      lastSavedAt: now,
      resumeAvailableUntil: computeResumeAvailableUntil(now)
    })
    .where(eq(workflowSessions.id, sessionId))
    .run();

  db.insert(workflowEvents)
    .values(createWorkflowEventRecord(sessionId, "autosaved", currentStep, { autosavedAt: now }))
    .run();

  const feedback = createResumableFeedback(sessionId);
  upsertFeedback(feedback);

  return {
    session: getWorkflowSession(sessionId),
    feedback
  };
}

export function completeWorkflowSession(
  sessionId: string,
  currentStep: WorkflowStep,
  progressPayload: WorkflowFormPayload,
  baselineDurationMs: number
) {
  const existing = getWorkflowSession(sessionId);

  if (!existing) {
    return null;
  }

  const db = getDb();
  const completedAt = Date.now();

  db.update(workflowSessions)
    .set({
      currentStep,
      progressPayload: JSON.stringify(normalizeWorkflowFormPayload(progressPayload)),
      status: "completed",
      lastSavedAt: completedAt,
      completedAt,
      resumeAvailableUntil: null
    })
    .where(eq(workflowSessions.id, sessionId))
    .run();

  db.insert(workflowEvents)
    .values(createWorkflowEventRecord(sessionId, "completed", currentStep, { completedAt }))
    .run();

  const session = getWorkflowSession(sessionId);

  if (!session) {
    return null;
  }

  const benchmarkSummary = createBenchmarkSummary(
    baselineDurationMs,
    completedAt - session.startedAt
  );
  const feedback = createSuccessFeedback(sessionId, benchmarkSummary.improvementPercent);
  upsertFeedback(feedback);

  return {
    benchmarkSummary,
    feedback,
    session
  };
}
