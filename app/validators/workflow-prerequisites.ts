import { normalizeWorkflowFormPayload } from "../models/workflow-session";

export type WorkflowPrerequisiteFailure = {
  message: string;
  nextActionLabel: string;
  nextActionTarget: string;
};

export function validateWorkflowPrerequisites(input: unknown): WorkflowPrerequisiteFailure | null {
  const payload = normalizeWorkflowFormPayload(input);

  if (!payload.location.trim()) {
    return {
      message: "Add a location before completing the workflow so the brief stays scoped to a real trip or activity.",
      nextActionLabel: "Add location",
      nextActionTarget: "/"
    };
  }

  if (!payload.primaryGoal.trim()) {
    return {
      message: "Set the primary goal before completion so the workflow can generate a usable weather plan.",
      nextActionLabel: "Add goal",
      nextActionTarget: "/"
    };
  }

  return null;
}
