# Research: Application Change Definition

## Decision 1: Use a single full-stack web application

- Decision: Implement the feature in a single Remix-based web application rather than splitting frontend and backend into separate projects.
- Rationale: The repository has no existing source code, so the lowest-complexity starting point is one TypeScript codebase with server-rendered routes and browser interactions in the same project. This keeps workflow timing, recovery logic, and validation in one place while avoiding cross-service coordination for a first feature slice.
- Alternatives considered:
  - Separate React frontend plus Node API: rejected because it adds network and deployment complexity before the feature scope is proven.
  - Desktop or mobile-first application: rejected because the specification only requires application users to complete a core task faster and does not justify platform-specific delivery cost.

## Decision 2: Standardize on TypeScript 5.x, Node.js 20 LTS, and React 18

- Decision: Use TypeScript 5.x running on Node.js 20 LTS with Remix 2 and React 18 for all application code.
- Rationale: One language across UI, server routes, and validation reduces coordination cost in an empty repository and supports fast iteration for a feature that must be measured against completion-time goals. React 18 is selected because the published Remix 2 toolchain in this repository currently peers against React 18 rather than React 19.
- Alternatives considered:
  - Python plus separate frontend: rejected because multi-language coordination is unnecessary for the initial scope.
  - Pure client-side JavaScript: rejected because resumable progress and validation benefit from typed server-side handling.

## Decision 3: Persist resumable progress in SQLite

- Decision: Store workflow-session state in SQLite and expose it through server-side actions/loaders.
- Rationale: SQLite provides transactional durability without operational overhead, which is appropriate for a greenfield repository and the requirement to preserve partial progress when workflows are interrupted.
- Alternatives considered:
  - In-memory session state: rejected because interrupted sessions would be lost.
  - Remote managed database: rejected because it adds infrastructure overhead before scale needs are established.

## Decision 4: Validate with Vitest and Playwright

- Decision: Use Vitest for unit-level workflow logic and Playwright for end-to-end validation of success, interruption, and resume paths.
- Rationale: The specification depends on both measurable task speed improvement and reliable progress recovery. Unit tests protect calculations and state transitions; browser-level tests validate the actual task flow and interruption scenarios.
- Alternatives considered:
  - Unit tests only: rejected because they cannot demonstrate resumed user journeys.
  - Manual testing only: rejected because the success criteria require repeatable measurement.

## Decision 5: Track success primarily through task completion time

- Decision: Measure the main outcome as time to complete the core workflow before and after the change, with a target of at least 20% improvement.
- Rationale: The specification explicitly chose faster completion as the success metric, so the design should include event timing around workflow start, step transitions, interruption, resume, and completion.
- Alternatives considered:
  - Error-rate reduction as the primary metric: rejected because it is secondary to the chosen success criterion.
  - Satisfaction survey as the primary metric: rejected because it is less objective for the initial release.