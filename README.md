# Relay Simulator — Session Tracker (Frontend)

## Getting Started

The app is pre-wired and ready to run. Start by reading
`src/examples/ExampleFetch.tsx` — it shows you everything
you need to know about React Query before writing any code.

---

## API

Base URL: `https://69c4623ab780a9ba03e988c5.mockapi.io/relay/api/v1`

| Endpoint | Description |
|---|---|
| `GET /orgs` | Returns all organizations |
| `GET /sessions?orgId={id}` | Returns sessions for a given org |

The fetch functions are already implemented in `src/api/client.ts`.
You do not need to write any fetch logic — just import and use them.

---

## Your Task

Work in `src/components/SessionDashboard.tsx`.

Build a dashboard that:
1. Fetches and displays orgs as switchable buttons
2. Shows sessions for the selected org in a table
3. Uses `useSuspenseQuery` and `<Suspense>` for all loading states

Structure is up to you — the scaffolding is a starting point, not a constraint.

---

## Bonus (if time allows)

- Paginate sessions using `?page=1&limit=5` query params
- Add an `ErrorBoundary` around the session list

---

## Notes

- `App.tsx`, `index.tsx`, and `src/api/client.ts` are pre-wired. Do not modify them.
- `src/examples/ExampleFetch.tsx` is a reference — do not modify it.
- Styling is not required. Focus on correctness and structure.
- If something feels ambiguous, make a decision and be ready to
  talk through your reasoning.