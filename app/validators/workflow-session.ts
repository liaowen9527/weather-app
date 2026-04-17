import { z } from "zod";

export const sessionStatusSchema = z.enum([
  "active",
  "interrupted",
  "resumable",
  "completed",
  "unsupported"
]);

export const workflowEventTypeSchema = z.enum([
  "started",
  "step_changed",
  "autosaved",
  "interrupted",
  "resumed",
  "completed",
  "unsupported"
]);

export const feedbackStateSchema = z.enum(["success", "failure", "unavailable", "resumable"]);

export const workflowSessionSchema = z.object({
  id: z.string().min(1),
  workflowId: z.string().min(1),
  userKey: z.string().min(1).optional(),
  status: sessionStatusSchema,
  currentStep: z.string().min(1),
  progressPayload: z.record(z.string(), z.unknown()).default({}),
  startedAt: z.number().int().nonnegative(),
  lastSavedAt: z.number().int().nonnegative(),
  completedAt: z.number().int().nonnegative().nullable().optional(),
  resumeAvailableUntil: z.number().int().nonnegative().nullable().optional()
});

export const workflowSessionUpdateSchema = workflowSessionSchema.pick({
  status: true,
  currentStep: true,
  progressPayload: true,
  lastSavedAt: true,
  completedAt: true,
  resumeAvailableUntil: true
});

export const workflowEventSchema = z.object({
  id: z.string().min(1),
  sessionId: z.string().min(1),
  eventType: workflowEventTypeSchema,
  stepId: z.string().min(1).nullable().optional(),
  occurredAt: z.number().int().nonnegative(),
  metadata: z.record(z.string(), z.unknown()).default({})
});

export const feedbackStateDetailSchema = z.object({
  id: z.string().min(1),
  sessionId: z.string().min(1),
  state: feedbackStateSchema,
  message: z.string().min(1),
  nextActionLabel: z.string().min(1).optional(),
  nextActionTarget: z.string().min(1).optional(),
  updatedAt: z.number().int().nonnegative()
});

export type SessionStatus = z.infer<typeof sessionStatusSchema>;
export type WorkflowSession = z.infer<typeof workflowSessionSchema>;
export type WorkflowSessionUpdate = z.infer<typeof workflowSessionUpdateSchema>;
export type WorkflowEvent = z.infer<typeof workflowEventSchema>;
export type FeedbackStateDetail = z.infer<typeof feedbackStateDetailSchema>;
