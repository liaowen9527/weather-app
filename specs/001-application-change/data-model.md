# Data Model: Application Change Definition

## Entity: WorkflowDefinition

- Purpose: Represents the core task flow being optimized by the feature.
- Fields:
  - `workflowId`: stable identifier
  - `name`: user-facing workflow name
  - `scopeSummary`: description of the in-scope behavior
  - `excludedBehaviors`: list of explicitly out-of-scope behaviors
  - `targetTimeReductionPercent`: numeric target, default `20`
- Relationships:
  - One `WorkflowDefinition` has many `WorkflowSession` records.
- Validation:
  - `name` is required.
  - `targetTimeReductionPercent` must be greater than `0`.
  - `scopeSummary` must describe only the changed workflow.

## Entity: WorkflowSession

- Purpose: Stores in-progress or completed user work so interrupted workflows can resume safely.
- Fields:
  - `sessionId`: stable identifier
  - `workflowId`: foreign key to `WorkflowDefinition`
  - `userKey`: optional user or anonymous session key
  - `status`: `active | interrupted | resumable | completed | unsupported`
  - `currentStep`: current workflow step identifier
  - `progressPayload`: serialized task data needed for resume
  - `startedAt`: workflow start timestamp
  - `lastSavedAt`: most recent persisted timestamp
  - `completedAt`: completion timestamp, nullable
  - `resumeAvailableUntil`: optional expiration timestamp
- Relationships:
  - Many `WorkflowSession` records belong to one `WorkflowDefinition`.
  - One `WorkflowSession` may emit many `WorkflowEvent` records.
- Validation:
  - `status` must be one of the enumerated values.
  - `progressPayload` must contain only fields required to resume the current step.
  - `completedAt` is required when `status` is `completed`.

## Entity: WorkflowEvent

- Purpose: Captures timing and state changes used for success measurement and troubleshooting.
- Fields:
  - `eventId`: stable identifier
  - `sessionId`: foreign key to `WorkflowSession`
  - `eventType`: `started | step_changed | autosaved | interrupted | resumed | completed | unsupported`
  - `stepId`: related step identifier, nullable
  - `occurredAt`: timestamp
  - `metadata`: structured event details
- Relationships:
  - Many `WorkflowEvent` records belong to one `WorkflowSession`.
- Validation:
  - `eventType` is required.
  - `metadata` must avoid duplicating the full session payload.

## Entity: UserFeedbackState

- Purpose: Represents the visible outcome shown to users when the changed workflow succeeds, fails, or cannot continue.
- Fields:
  - `feedbackId`: stable identifier
  - `sessionId`: foreign key to `WorkflowSession`
  - `state`: `success | failure | unavailable | resumable`
  - `message`: user-facing explanation
  - `nextActionLabel`: optional next-step label
  - `nextActionTarget`: optional route or action identifier
- Relationships:
  - One `WorkflowSession` may have zero or one current `UserFeedbackState`.
- Validation:
  - `message` is required for every state.
  - `nextActionTarget` is required when the state is `resumable`.

## State Transitions

- `WorkflowSession`: `active -> resumable` when progress is saved and the user leaves or the flow is interrupted.
- `WorkflowSession`: `active -> unsupported` when prerequisites or scope constraints prevent completion.
- `WorkflowSession`: `resumable -> active` when the user resumes saved progress.
- `WorkflowSession`: `active -> completed` when the task finishes successfully.
- `WorkflowSession`: `unsupported -> resumable` is not allowed without a user-visible corrective action.