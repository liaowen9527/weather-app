import {
  createWorkflowDefinitionMetadata,
  DEFAULT_WORKFLOW_DEFINITION_INPUT
} from "../models/workflow-definition.server";
import type { ChangeScopeViewModel } from "../models/change-scope.server";

export function buildChangeScopeViewModel(): ChangeScopeViewModel {
  const metadata = createWorkflowDefinitionMetadata();

  return {
    summary:
      "This view distinguishes the behavior introduced by the optimized workflow from the behavior intentionally left unchanged or excluded.",
    items: [
      ...metadata.intendedBehaviors.map((detail) => ({
        label: DEFAULT_WORKFLOW_DEFINITION_INPUT.name,
        detail,
        status: "intended" as const
      })),
      ...metadata.unchangedBehaviors.map((detail) => ({
        label: "Unchanged",
        detail,
        status: "unchanged" as const
      })),
      ...DEFAULT_WORKFLOW_DEFINITION_INPUT.excludedBehaviors.map((detail) => ({
        label: "Out of scope",
        detail,
        status: "excluded" as const
      }))
    ]
  };
}
