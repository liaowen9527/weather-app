# Quickstart: City Weather Search

## Prerequisites

- Node.js 20 LTS
- npm 10+

## Setup

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Open the local app URL shown by Remix, then search for a city such as `Beijing`, `Shanghai`, or `London`.

## Validation Commands

```bash
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
```

## Manual Validation

1. Search for a valid city and confirm the weather card shows temperature, humidity, wind speed, and an icon.
2. Toggle between Celsius and Fahrenheit and confirm the temperature value updates without re-running the search.
3. Search for an invalid city and confirm a clear error message appears while the search box remains available.
4. Check the layout on a narrow mobile viewport and a wide desktop viewport.

## Current Validation Status

- `npm run lint`: passing
- `npm run typecheck`: passing
- `npm test`: passing
- `npm run test:e2e`: passing
- `npm run build`: passing