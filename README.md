# Weather Search Frontend

This repository contains a Remix 2 + React 18 weather search frontend for looking up current city weather in a responsive card layout.

## Stack

- Node.js 20 LTS
- TypeScript 5.x
- Remix 2 with React 18
- Vitest and Playwright

## Commands

```bash
npm install
npm run dev
npm run lint
npm run test
npm run test:e2e
npm run build
```

## Implemented Experience

- Search by city name from the main landing page
- View current temperature, humidity, wind speed, and a weather icon in a clean card UI
- Toggle between Celsius and Fahrenheit without re-running the search
- Use the same experience on mobile and desktop layouts

## Validation Notes

- The app uses a no-key weather lookup flow to keep local development simple.
- The UI handles invalid city searches with a visible recovery message.
- React 18 is used because the current Remix 2 package line peers against React 18 in this environment.
