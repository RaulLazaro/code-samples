# 03 — Live City Rankings (2023)

**[Live demo](https://code-samples.raullazaro.com/demo/03-city-rankings/)**

**Stack:** React 17, RxJS, styled-components, live data (mocked in the page).

## The challenge

Build a live-updating dashboard of cities ranked by a pollution metric. The
backend streams updated rankings to the client in real time via Server-Sent
Events; the UI must update automatically, support filtering by country,
population range and name, sorting, and pagination, and provide a per-city
detail view.

## What it demonstrates

- **Real-time streaming:** the original Express backend emitted SSE updates
  every second, recomputing each city's metric and re-ranking the full list.
  That behaviour is reproduced by an **in-page store**
  (`src/Services/citiesStore.js`) seeded from the real 500-city dataset
  (`public/data.json`): it updates once a second and pushes the new snapshot to
  an RxJS observable. No server and no service worker — a worker's memory is
  not durable, and a failed registration used to leave the table empty.
- React functional components, RxJS observables, styled-components theming
- Table sorting/filtering (country, population range, name) and pagination
- Per-city detail route

## How it runs

Open the demo: the in-page store seeds the 500-city dataset and immediately
starts the one-second re-ranking. There is no first-visit reload, no worker
registration to wait for and no fallback path that can render an empty table.

> Note: the original project brief was not preserved in the source repository,
> so this description summarizes what the implementation does.

```bash
npm install
npm run build   # outputs build/
```
