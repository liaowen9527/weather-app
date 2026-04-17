# Tasks: City Weather Search

**Input**: Design documents from `/specs/002-weather-frontend/`  
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Validation is required because the specification defines measurable search, unit toggle, and responsive behavior.

**Organization**: Tasks are grouped by user story to preserve independent delivery and validation.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Prepare the existing Remix app for the new weather-search slice.

- [X] T001 Update feature-facing documentation and routing context in `.specify/feature.json`, `README.md`, and `app/root.tsx`
- [X] T002 [P] Define weather search contracts and validation helpers in `specs/002-weather-frontend/contracts/weather-search.openapi.yaml` and `app/validators/weather-search.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Build the shared weather data normalization layer that every story depends on.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T003 Create shared weather types and icon mapping helpers in `app/models/weather.ts` and `app/services/weather-icons.tsx`
- [X] T004 Implement upstream city lookup and current-weather normalization in `app/services/weather.server.ts`
- [X] T005 Add focused unit coverage for temperature conversion, condition mapping, and API normalization helpers in `tests/unit/weather.test.ts`

**Checkpoint**: Weather lookup foundation is ready for UI stories.

---

## Phase 3: User Story 1 - Search and View Weather (Priority: P1) 🎯 MVP

**Goal**: Let a user search for a city and see current temperature, humidity, wind speed, and icon details in one card view.

**Independent Test**: Search for a valid city and confirm the card renders the resolved location and current weather metrics; search for an invalid city and confirm a clear error message is shown.

### Implementation for User Story 1

- [X] T006 [US1] Implement the weather API route in `app/routes/api.weather.ts`
- [X] T007 [P] [US1] Build the weather result card and icon presentation in `app/components/weather-card.tsx` and `app/services/weather-icons.tsx`
- [X] T008 [US1] Replace the landing route with the searchable weather experience in `app/routes/_index.tsx` and `app/components/weather-search.tsx`
- [X] T009 [US1] Add end-to-end coverage for successful and invalid searches in `tests/integration/weather.spec.ts`

**Checkpoint**: User Story 1 is independently functional as the MVP.

---

## Phase 4: User Story 2 - Toggle Temperature Units (Priority: P2)

**Goal**: Let users switch between Celsius and Fahrenheit without repeating the search.

**Independent Test**: After a successful search, switch units and confirm the displayed temperature and unit label update immediately.

### Implementation for User Story 2

- [X] T010 [US2] Add unit-toggle state and temperature formatting in `app/components/weather-search.tsx` and `app/components/weather-card.tsx`
- [X] T011 [US2] Extend end-to-end coverage for unit switching in `tests/integration/weather.spec.ts`

**Checkpoint**: User Stories 1 and 2 work independently and together.

---

## Phase 5: User Story 3 - Responsive Card Layout (Priority: P3)

**Goal**: Deliver a clean card-based layout that remains usable on mobile and desktop.

**Independent Test**: Verify the same city search flow remains readable and functional at mobile and desktop viewport sizes.

### Implementation for User Story 3

- [X] T012 [US3] Refine the responsive shell and card layout in `app/root.tsx`, `app/components/weather-search.tsx`, and `app/components/weather-card.tsx`
- [X] T013 [US3] Add viewport-focused end-to-end checks in `tests/integration/weather.spec.ts`

**Checkpoint**: All user stories are independently functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Finalize docs, remove obsolete feature references from the main experience, and validate the full slice.

- [X] T014 [P] Update feature documentation in `README.md` and `specs/002-weather-frontend/quickstart.md`
- [X] T015 Remove outdated workflow-specific test coverage that no longer matches the landing experience in `tests/integration/workflow.spec.ts`
- [X] T016 Run lint, typecheck, unit, build, and E2E validation for the final feature slice

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies.
- **Foundational (Phase 2)**: Depends on Setup and blocks all user stories.
- **US1 (Phase 3)**: Depends on Foundational.
- **US2 (Phase 4)**: Depends on US1 rendering path and Foundational helpers.
- **US3 (Phase 5)**: Depends on US1 layout and can finalize after US2.
- **Polish (Phase 6)**: Depends on all stories being complete.

### Parallel Opportunities

- T002 can run in parallel with T001.
- T003 and T004 can be split across model and service work once setup is done.
- T007 can run alongside T006 after the foundational model is in place.
- T014 can run in parallel with final validation preparation.

## Parallel Example: User Story 1

```bash
Task: "Implement the weather API route in app/routes/api.weather.ts"
Task: "Build the weather result card and icon presentation in app/components/weather-card.tsx and app/services/weather-icons.tsx"
```

## Notes

- `[P]` tasks touch separate files and can be delegated in parallel.
- `[US1]`, `[US2]`, and `[US3]` labels map each task back to the specification.
- Validation must cover both successful and failing search flows before completion.