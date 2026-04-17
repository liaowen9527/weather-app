import type { WorkflowEventType } from "../../db/schema/workflow";
import type { WorkflowStep } from "./workflow-session";

export function createWorkflowEventRecord(
  sessionId: string,
  eventType: WorkflowEventType,
  stepId: WorkflowStep | null,
  metadata: Record<string, unknown> = {}
) {
  return {
    id: crypto.randomUUID(),
    sessionId,
    eventType,
    stepId,
    occurredAt: Date.now(),
    metadata: JSON.stringify(metadata)
  };
}
