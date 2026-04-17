# Weather App Workflow MVP

This repository contains a Remix 2 + React 18 workflow prototype for testing a faster, resumable weather-planning brief.

## Stack

- Node.js 20 LTS
- TypeScript 5.x
- Remix 2 with React 18
- SQLite with Drizzle ORM
- Vitest and Playwright

## Commands

```bash
npm install
npm run db:migrate
npm run dev
npm run lint
npm run test
npm run build
```

## Implemented Slices

- MVP workflow with autosave, resume, and completion benchmarking
- Reviewer-facing change scope summary at `/change-summary`
- Unsupported-state handling when required completion inputs are missing

## Validation Notes

- Completion benchmarking compares the current run against a 90-second baseline.
- Unsupported completion attempts preserve session progress and guide the user back to the missing fields.
- React 18 is used because the current Remix 2 package line peers against React 18 in this environment.
