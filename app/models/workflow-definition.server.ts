import type { WorkflowDefinitionInput } from "../validators/workflow-definition";

export const DEFAULT_WORKFLOW_DEFINITION_INPUT: WorkflowDefinitionInput = {
  id: "weather-planning-brief",
  name: "Weather Planning Brief",
  scopeSummary:
    "Guide a user from location and priorities to a completed weather planning brief in one streamlined workflow.",
  excludedBehaviors: [
    "Historical weather analysis",
    "Long-range travel itinerary planning",
    "Unsupported recovery messaging outside resumable progress"
  ],
  targetTimeReductionPercent: 20
};

export const defaultWorkflowScopeMetadata = {
  intendedBehaviors: [
    "Guide users through a single streamlined planning brief",
    "Preserve progress automatically when a user is interrupted",
    "Show benchmark feedback after successful completion"
  ],
  unchangedBehaviors: [
    "Weather data sourcing remains out of scope for this MVP scaffold",
    "The workflow still centers on one user and one session at a time"
  ]
};

export function createWorkflowDefinitionRecord(input: WorkflowDefinitionInput) {
  return {
    ...input,
    excludedBehaviors: JSON.stringify(input.excludedBehaviors),
    createdAt: Date.now()
  };
}

export function createWorkflowDefinitionMetadata() {
  return {
    ...DEFAULT_WORKFLOW_DEFINITION_INPUT,
    ...defaultWorkflowScopeMetadata
  };
}
