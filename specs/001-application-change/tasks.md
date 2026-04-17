# Tasks: Application Change Definition

**Input**: Design documents from `/specs/001-application-change/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: No separate test-authoring tasks are included because the feature specification does not explicitly request TDD or test-first execution. Validation and benchmarking are still included through implementation and polish tasks.

**Organization**: Tasks are grouped by user story to preserve independent delivery and validation.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the single-project Remix workspace and baseline developer tooling.

- [X] T001 Initialize the Node.js workspace, scripts, and dependencies in package.json
- [X] T002 Configure Remix, Vite, and TypeScript bootstrapping in remix.config.js, vite.config.ts, and tsconfig.json
- [X] T003 [P] Configure linting and validation runners in eslint.config.js, vitest.config.ts, and playwright.config.ts
- [X] T004 [P] Create the initial application shell and landing route in app/root.tsx and app/routes/_index.tsx

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Build the shared persistence, validation, and instrumentation pieces required by every story.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T005 Create the workflow persistence schema and initial migration in db/schema/workflow.ts and db/migrations/0001_initial.sql
- [X] T006 [P] Implement SQLite and Drizzle connection setup in db/client.ts and db/schema/index.ts
- [X] T007 [P] Implement shared workflow definition and session validators in app/validators/workflow-definition.ts and app/validators/workflow-session.ts
- [X] T008 [P] Create shared session-state and feedback services in app/services/session-state.server.ts and app/services/user-feedback.server.ts
- [X] T009 [P] Add task-timing and benchmarking utilities in app/services/workflow-metrics.server.ts

**Checkpoint**: Foundation ready; user story implementation can now proceed.

---

## Phase 3: User Story 1 - Use the requested change (Priority: P1) 🎯 MVP

**Goal**: Deliver the faster core-task workflow with resumable progress and successful completion handling.

**Independent Test**: A representative user can start the workflow, make progress, resume after interruption, and finish the task in the changed flow without relying on other story-specific UI.

### Implementation for User Story 1

- [X] T010 [P] [US1] Create WorkflowDefinition and WorkflowSession models in app/models/workflow-definition.server.ts and app/models/workflow-session.server.ts
- [X] T011 [P] [US1] Create WorkflowEvent and UserFeedbackState models in app/models/workflow-event.server.ts and app/models/user-feedback-state.server.ts
- [X] T012 [US1] Implement session lifecycle operations for create, save, resume, and complete in app/services/workflow-session.server.ts
- [X] T013 [US1] Implement workflow session contract routes in app/routes/workflow-sessions.ts, app/routes/workflow-sessions.$sessionId.ts, and app/routes/workflow-sessions.$sessionId.complete.ts
- [X] T014 [US1] Build the optimized core-task flow with autosave and resume entry points in app/routes/_index.tsx and app/components/workflow-form.tsx
- [X] T015 [US1] Wire success confirmation and completion-time capture into the happy path in app/components/workflow-form.tsx and app/components/workflow-success.tsx

**Checkpoint**: User Story 1 is independently functional as the MVP workflow.

---

## Phase 4: User Story 2 - Understand the change boundaries (Priority: P2)

**Goal**: Make scope boundaries and intended behavior changes explicit for stakeholders and reviewers.

**Independent Test**: A reviewer can open the scope summary, identify in-scope and out-of-scope behaviors, and compare intended behavior against unchanged behavior without needing unsupported-state handling.

### Implementation for User Story 2

- [X] T016 [P] [US2] Extend workflow definition metadata for scope summaries and excluded behaviors in app/models/workflow-definition.server.ts
- [X] T017 [P] [US2] Create the scope comparison view model in app/models/change-scope.server.ts
- [X] T018 [US2] Implement intended-vs-unchanged behavior comparison logic in app/services/change-scope.server.ts
- [X] T019 [US2] Build the stakeholder-facing scope summary page in app/routes/change-summary.tsx and app/components/change-scope-summary.tsx
- [X] T020 [US2] Surface scope summary access from the main workflow entry point in app/routes/_index.tsx and app/components/workflow-form.tsx

**Checkpoint**: User Story 2 communicates scope boundaries independently of unsupported-state recovery work.

---

## Phase 5: User Story 3 - Handle unsupported or incomplete situations (Priority: P3)

**Goal**: Provide clear recovery guidance when prerequisites fail or the workflow is interrupted before completion.

**Independent Test**: A user can trigger an unsupported or incomplete state, receive a clear explanation, preserve progress, and return later to resume without needing the stakeholder scope-summary page.

### Implementation for User Story 3

- [X] T021 [P] [US3] Implement prerequisite and unsupported-state validators in app/validators/workflow-prerequisites.ts and app/validators/workflow-session.ts
- [X] T022 [P] [US3] Create resumable and unavailable feedback components in app/components/workflow-feedback.tsx
- [X] T023 [US3] Extend interrupted, resumable, and unsupported session handling in app/services/session-state.server.ts and app/services/workflow-session.server.ts
- [X] T024 [US3] Return resumable and unsupported contract responses from app/routes/workflow-sessions.$sessionId.ts and app/routes/workflow-sessions.$sessionId.complete.ts
- [X] T025 [US3] Wire recovery guidance and resume messaging into app/routes/_index.tsx and app/components/workflow-form.tsx

**Checkpoint**: All user stories are independently functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Finalize documentation, performance tuning, and end-to-end validation across stories.

- [X] T026 [P] Document local setup, benchmarking, and manual validation steps in README.md and specs/001-application-change/quickstart.md
- [X] T027 Optimize completion-time hotspots in app/components/workflow-form.tsx and app/services/workflow-metrics.server.ts
- [X] T028 [P] Record final validation notes and any contract refinements in specs/001-application-change/quickstart.md and specs/001-application-change/contracts/workflow-session.openapi.yaml

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; can start immediately.
- **Foundational (Phase 2)**: Depends on Phase 1 and blocks all user stories.
- **User Story 1 (Phase 3)**: Depends on Phase 2 only.
- **User Story 2 (Phase 4)**: Depends on Phase 2 only.
- **User Story 3 (Phase 5)**: Depends on Phase 2 only.
- **Polish (Phase 6)**: Depends on completion of the stories being shipped.

### User Story Dependencies

- **US1**: No dependencies beyond the foundational phase.
- **US2**: No dependencies beyond the foundational phase; it reuses shared workflow metadata but remains independently testable.
- **US3**: No dependencies beyond the foundational phase; it reuses shared session persistence but remains independently testable.

### Within Each User Story

- Models and metadata before services.
- Services before route handlers.
- Route handlers before route-level UI wiring.
- Story checkpoint validation before moving to the next priority slice.

### Parallel Opportunities

- T003 and T004 can run in parallel after T001-T002.
- T006, T007, T008, and T009 can run in parallel after T005.
- T010 and T011 can run in parallel within US1.
- T016 and T017 can run in parallel within US2.
- T021 and T022 can run in parallel within US3.
- T026 and T028 can run in parallel during the polish phase.

---

## Parallel Example: User Story 1

```bash
Task: "Create WorkflowDefinition and WorkflowSession models in app/models/workflow-definition.server.ts and app/models/workflow-session.server.ts"
Task: "Create WorkflowEvent and UserFeedbackState models in app/models/workflow-event.server.ts and app/models/user-feedback-state.server.ts"
```

## Parallel Example: User Story 2

```bash
Task: "Extend workflow definition metadata for scope summaries and excluded behaviors in app/models/workflow-definition.server.ts"
Task: "Create the scope comparison view model in app/models/change-scope.server.ts"
```

## Parallel Example: User Story 3

```bash
Task: "Implement prerequisite and unsupported-state validators in app/validators/workflow-prerequisites.ts and app/validators/workflow-session.ts"
Task: "Create resumable and unavailable feedback components in app/components/workflow-feedback.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational.
3. Complete Phase 3: User Story 1.
4. Validate the core workflow can be resumed and completed faster than the prior experience.

### Incremental Delivery

1. Finish Setup and Foundational once.
2. Deliver US1 as the MVP workflow improvement.
3. Add US2 to clarify scope for reviewers and stakeholders.
4. Add US3 to complete unsupported-state and interruption recovery behavior.
5. Finish with polish, benchmarking, and documentation.

### Parallel Team Strategy

1. One developer completes setup and persistence foundations.
2. After Phase 2, separate developers can own US1, US2, and US3 in parallel.
3. Rejoin for polish, benchmarking, and final documentation.

---

## Notes

- `[P]` tasks touch separate files and can be delegated in parallel.
- `[US1]`, `[US2]`, and `[US3]` labels map each task back to the specification.
- Each story remains independently testable after the foundational phase.
- Run the validation flow from specs/001-application-change/quickstart.md at each story checkpoint.