import type { InferSelectModel } from "drizzle-orm";

import { workflowSessions } from "../../db/schema/workflow";
import {
  defaultWorkflowFormPayload,
  normalizeWorkflowFormPayload,
  workflowSteps,
  type WorkflowSessionSnapshot,
  type WorkflowStep
} from "./workflow-session";
import { workflowSessionSchema, type WorkflowSession } from "../validators/workflow-session";

export const workflowSessionTable = workflowSessions;

type WorkflowSessionRow = InferSelectModel<typeof workflowSessionTable>;

export type HydratedWorkflowSession = WorkflowSessionSnapshot &
  Omit<WorkflowSession, "currentStep" | "progressPayload">;

export function createNewWorkflowSession(workflowId: string, userKey?: string) {
  const timestamp = Date.now();
  const parsed = workflowSessionSchema.parse({
    id: crypto.randomUUID(),
    workflowId,
    userKey,
    status: "active",
    currentStep: workflowSteps[0],
    progressPayload: defaultWorkflowFormPayload,
    startedAt: timestamp,
    lastSavedAt: timestamp,
    completedAt: null,
    resumeAvailableUntil: null
  });

  return {
    ...parsed,
    currentStep: workflowSteps[0],
    progressPayload: defaultWorkflowFormPayload,
    completedAt: parsed.completedAt ?? null,
    resumeAvailableUntil: parsed.resumeAvailableUntil ?? null,
    userKey: parsed.userKey ?? undefined
  } satisfies HydratedWorkflowSession;
}

export function toHydratedWorkflowSession(row: WorkflowSessionRow): HydratedWorkflowSession {
  return {
    ...row,
    currentStep: (row.currentStep as WorkflowStep) || workflowSteps[0],
    progressPayload: normalizeWorkflowFormPayload(JSON.parse(row.progressPayload)),
    completedAt: row.completedAt ?? null,
    resumeAvailableUntil: row.resumeAvailableUntil ?? null,
    userKey: row.userKey ?? undefined
  };
}
