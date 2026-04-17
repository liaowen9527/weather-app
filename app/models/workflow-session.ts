import { z } from "zod";

import type { SessionStatus } from "../validators/workflow-session";

export const workflowSteps = ["details", "priorities", "review"] as const;

export const workflowFormPayloadSchema = z.object({
  sessionTitle: z.string().default("Daily Weather Plan"),
  location: z.string().default(""),
  forecastWindow: z.string().default("Today"),
  primaryGoal: z.string().default(""),
  planningNotes: z.string().default(""),
  backupPlan: z.string().default("")
});

export type WorkflowStep = (typeof workflowSteps)[number];
export type WorkflowFormPayload = z.infer<typeof workflowFormPayloadSchema>;

export type WorkflowSessionSnapshot = {
  completedAt: number | null;
  currentStep: WorkflowStep;
  id: string;
  lastSavedAt: number;
  progressPayload: WorkflowFormPayload;
  resumeAvailableUntil: number | null;
  startedAt: number;
  status: SessionStatus;
  userKey?: string;
  workflowId: string;
};

export const defaultWorkflowFormPayload: WorkflowFormPayload = workflowFormPayloadSchema.parse({});

export function normalizeWorkflowFormPayload(input: unknown): WorkflowFormPayload {
  return workflowFormPayloadSchema.parse(input || {});
}
