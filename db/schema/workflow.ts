import { relations } from "drizzle-orm";
import { integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export const sessionStatuses = [
  "active",
  "interrupted",
  "resumable",
  "completed",
  "unsupported"
] as const;

export const feedbackStates = ["success", "failure", "unavailable", "resumable"] as const;

export const eventTypes = [
  "started",
  "step_changed",
  "autosaved",
  "interrupted",
  "resumed",
  "completed",
  "unsupported"
] as const;

export const workflowDefinitions = sqliteTable("workflow_definitions", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  scopeSummary: text("scope_summary").notNull(),
  excludedBehaviors: text("excluded_behaviors").notNull().default("[]"),
  targetTimeReductionPercent: integer("target_time_reduction_percent").notNull().default(20),
  createdAt: integer("created_at").notNull()
});

export const workflowSessions = sqliteTable("workflow_sessions", {
  id: text("id").primaryKey(),
  workflowId: text("workflow_id")
    .notNull()
    .references(() => workflowDefinitions.id, { onDelete: "cascade" }),
  userKey: text("user_key"),
  status: text("status", { enum: sessionStatuses }).notNull(),
  currentStep: text("current_step").notNull(),
  progressPayload: text("progress_payload").notNull().default("{}"),
  startedAt: integer("started_at").notNull(),
  lastSavedAt: integer("last_saved_at").notNull(),
  completedAt: integer("completed_at"),
  resumeAvailableUntil: integer("resume_available_until")
});

export const workflowEvents = sqliteTable("workflow_events", {
  id: text("id").primaryKey(),
  sessionId: text("session_id")
    .notNull()
    .references(() => workflowSessions.id, { onDelete: "cascade" }),
  eventType: text("event_type", { enum: eventTypes }).notNull(),
  stepId: text("step_id"),
  occurredAt: integer("occurred_at").notNull(),
  metadata: text("metadata").notNull().default("{}")
});

export const userFeedbackStatesTable = sqliteTable(
  "user_feedback_states",
  {
    id: text("id").primaryKey(),
    sessionId: text("session_id")
      .notNull()
      .references(() => workflowSessions.id, { onDelete: "cascade" }),
    state: text("state", { enum: feedbackStates }).notNull(),
    message: text("message").notNull(),
    nextActionLabel: text("next_action_label"),
    nextActionTarget: text("next_action_target"),
    updatedAt: integer("updated_at").notNull()
  },
  (table) => ({
    sessionIdIdx: uniqueIndex("user_feedback_states_session_id_idx").on(table.sessionId)
  })
);

export const workflowDefinitionRelations = relations(workflowDefinitions, ({ many }) => ({
  sessions: many(workflowSessions)
}));

export const workflowSessionRelations = relations(workflowSessions, ({ one, many }) => ({
  workflowDefinition: one(workflowDefinitions, {
    fields: [workflowSessions.workflowId],
    references: [workflowDefinitions.id]
  }),
  events: many(workflowEvents),
  feedback: one(userFeedbackStatesTable, {
    fields: [workflowSessions.id],
    references: [userFeedbackStatesTable.sessionId]
  })
}));

export const workflowEventRelations = relations(workflowEvents, ({ one }) => ({
  session: one(workflowSessions, {
    fields: [workflowEvents.sessionId],
    references: [workflowSessions.id]
  })
}));

export const userFeedbackStateRelations = relations(userFeedbackStatesTable, ({ one }) => ({
  session: one(workflowSessions, {
    fields: [userFeedbackStatesTable.sessionId],
    references: [workflowSessions.id]
  })
}));

export type SessionStatus = (typeof sessionStatuses)[number];
export type FeedbackState = (typeof feedbackStates)[number];
export type WorkflowEventType = (typeof eventTypes)[number];
