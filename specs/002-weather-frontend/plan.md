# Implementation Plan: City Weather Search

**Branch**: `[002-weather-frontend]` | **Date**: 2026-04-16 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-weather-frontend/spec.md`

## Summary

Replace the current workflow-focused landing experience with a city weather search experience that lets users search by city, view current weather in a clean card layout, switch between Celsius and Fahrenheit, and use the interface comfortably on mobile and desktop. The implementation will stay within the existing Remix 2 and React 18 application, using a small server-side weather service to normalize city lookup and current-weather data before rendering the UI.

## Technical Context

**Language/Version**: TypeScript 5.x on Node.js 20 LTS  
**Primary Dependencies**: Remix 2, React 18, Zod  
**Storage**: N/A  
**Testing**: Vitest for service logic, Playwright for end-to-end UI validation  
**Target Platform**: Modern mobile and desktop browsers  
**Project Type**: Full-stack web application in a single project  
**Performance Goals**: Return search results within 3 seconds for normal requests; keep unit switching immediate after data is loaded; maintain responsive layout across standard mobile and desktop breakpoints  
**Constraints**: No API key setup for local development, graceful handling for invalid city searches, minimal change surface outside the main weather experience  
**Scale/Scope**: Single search experience, one current-weather result card, one responsive layout system, anonymous public users

## Constitution Check

The current [constitution](../../.specify/memory/constitution.md) remains an unfilled template with placeholder content.

- Gate status before Phase 0: PASS
- Rationale: No enforceable constitutional rules are currently defined.
- Operating assumption: Prefer the smallest viable architecture, explicit validation, and minimal churn to unrelated code.

Post-Phase 1 re-check: PASS

- The design keeps a single Remix project, introduces no new persistence, and limits the feature to one weather search slice.

## Project Structure

### Documentation (this feature)

```text
specs/002-weather-frontend/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
└── tasks.md
```

### Source Code (repository root)

```text
app/
├── components/
├── routes/
├── services/
└── validators/

tests/
├── integration/
└── unit/
```

**Structure Decision**: Keep the existing single-project Remix layout. The main route will own the search experience, a small service layer will normalize upstream weather data, and tests will cover the search flow plus unit conversion and response normalization.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |