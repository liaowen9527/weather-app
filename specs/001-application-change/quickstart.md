# Quickstart: Application Change Definition

## Prerequisites

- Node.js 20 LTS
- npm 10+
- React runtime installed through project dependencies via Remix 2 and React 18

## Initial Setup

1. Install dependencies.
2. Initialize the SQLite database.
3. Start the development server.

```bash
npm install
npm run db:migrate
npm run dev
```

## Suggested Implementation Order

1. Create the `WorkflowDefinition`, `WorkflowSession`, `WorkflowEvent`, and `UserFeedbackState` models.
2. Implement SQLite schema and persistence for resumable workflow sessions.
3. Build the primary Remix route and action flow for the changed task.
4. Add user feedback states for success, unsupported, and resumable outcomes.
5. Instrument timing events for workflow start, resume, and completion.
6. Add tests for core-task speed, preserved progress, and unsupported states.

## Validation Commands

```bash
npm run test
npm run build
npm run test:e2e
```

## Manual Validation

1. Capture a baseline completion time for the existing workflow.
2. Complete the changed workflow end to end and confirm the flow is at least 20% faster.
3. Interrupt the workflow mid-task, reload or leave the page, and confirm the saved session resumes correctly.
4. Trigger an unsupported state and confirm the user sees a clear explanation and next step.
5. Open `/change-summary` and confirm the in-scope, unchanged, and out-of-scope summaries match the workflow behavior.

## Current Validation Status

- `npm run lint`: passing
- `npm run typecheck`: passing
- `npm test`: passing
- `npm run build`: passing
