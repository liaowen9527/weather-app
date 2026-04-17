# Research: City Weather Search

## Decision 1: Use the existing Remix route as the primary weather search entry point

- Decision: Replace the current landing route experience in `app/routes/_index.tsx` with the city weather search flow.
- Rationale: The repository already ships a single-entry Remix application, so reusing the main route avoids adding navigation complexity for a feature centered on one search interaction.
- Alternatives considered:
  - Add a separate route for weather search: rejected because it would keep the outdated workflow UI as the default landing page.
  - Build a standalone client app outside Remix: rejected because it would duplicate routing and build infrastructure already present in the repo.

## Decision 2: Use a server-side weather service with no-key public APIs

- Decision: Query city lookup and current weather through a server-side service that combines a no-key geocoding endpoint with a no-key current-weather endpoint.
- Rationale: This avoids API key setup for local development, keeps external response shapes out of the UI, and allows the app to return one normalized weather view model to the frontend.
- Alternatives considered:
  - Call third-party APIs directly from the browser: rejected because it exposes third-party shapes to the UI and makes error handling harder to centralize.
  - Introduce a paid/keyed API: rejected because the spec does not justify credential management for an MVP.

## Decision 3: Keep unit conversion client-side after data normalization

- Decision: Store both Celsius and Fahrenheit temperatures in the normalized result view model so unit switching is immediate after one search.
- Rationale: The spec requires quick unit toggling, and calculating both values once avoids repeated network requests.
- Alternatives considered:
  - Re-fetch on every unit toggle: rejected because it adds unnecessary latency and complexity.
  - Calculate conversions inline throughout the UI: rejected because it spreads formatting rules across components.

## Decision 4: Replace workflow-specific UI components with focused weather components

- Decision: Introduce dedicated weather-search and weather-card components rather than adapting the existing workflow form components.
- Rationale: The current components encode workflow-specific fields and autosave behavior that are unrelated to city weather lookup.
- Alternatives considered:
  - Reuse the workflow form structure: rejected because it would require removing most of the existing behavior anyway.
  - Keep both experiences side-by-side: rejected because the new feature should become the main user-facing flow.