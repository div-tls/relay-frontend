/**
 * ============================================================
 *  SessionDashboard.tsx — YOUR WORKSPACE
 * ============================================================
 *
 *  TASK
 *  ----
 *  Build a small dashboard that lets a user:
 *
 *    1. See a row of buttons — one per Org (fetched from the API).
 *       Clicking a button selects that org.
 *
 *    2. See a table of Sessions for the currently selected org.
 *       Columns: scenario, score, createdAt.
 *
 *  APPROACH
 *  --------
 *  Use the same pattern shown in `src/examples/ExampleFetch.tsx`:
 *
 *    • Write a component that calls `useSuspenseQuery` with the
 *      appropriate fetch function from `src/api/client.ts`.
 *    • Wrap that component in `<Suspense fallback={...}>` so
 *      React shows a loading message while data is in flight.
 *
 *  You should end up with:
 *    - OrgSwitcher  — fetches orgs, renders buttons
 *    - SessionList  — fetches sessions for a given orgId, renders table
 *    - SessionDashboard (default export) — holds `selectedOrgId`
 *      state, renders OrgSwitcher + SessionList inside Suspense
 *
 *  REFERENCE
 *  ---------
 *  Open `src/examples/ExampleFetch.tsx` and study the three
 *  numbered sections before you start coding here.
 *
 *  RULES
 *  -----
 *  • All imports you need are already at the top of this file.
 *  • You only need to edit THIS file — everything else is
 *    pre-wired and working.
 *  • Don't worry about styling — plain HTML is fine.
 */

/**
 * ============================================================
 *  DISCUSSION QUESTIONS (verbal — do not answer in code)
 * ============================================================
 *
 *  1. Why does `useSuspenseQuery` remove the need for a
 *     loading boolean? What mechanism does React use instead?
 *
 *  2. When `selectedOrgId` changes, what happens to the
 *     SessionList component? Does it re-mount or re-render?
 *     How does the Suspense boundary respond?
 *
 *  3. Where would you place an `<ErrorBoundary>` in this
 *     component tree, and why? What errors would it catch?
 *
 *  4. If the user switches back to an org they already viewed,
 *     how does React Query's cache help? Does a new network
 *     request fire immediately?
 */

import { useState, Suspense } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { fetchOrgs, fetchSessions } from "../api/client";
import type { Org, Session } from "../api/client";

// ─── OrgSwitcher ─────────────────────────────────────────────
// Fetches the list of orgs and renders a button for each one.
// The currently selected org should be visually distinguishable.
function OrgSwitcher(_props: {
  selectedOrgId: string | null;
  onSelect: (orgId: string) => void;
}) {
  // TODO: use useSuspenseQuery to fetch orgs, then map to buttons
  return <div></div>;
}

// ─── SessionList ─────────────────────────────────────────────
// Fetches sessions for the given orgId and renders them in a
// table with columns: scenario, score, createdAt.
function SessionList(_props: { orgId: string }) {
  // TODO: use useSuspenseQuery to fetch sessions, then render table
  return <div></div>;
}

// ─── SessionDashboard (default export) ───────────────────────
export default function SessionDashboard() {
  // TODO: uncomment and use: const [selectedOrgId, setSelectedOrgId] = useState<string | null>(null);

  // TODO: render OrgSwitcher (always visible)
  // TODO: conditionally render SessionList when an org is selected
  // TODO: wrap components that fetch data in <Suspense fallback={...}>
  return <div></div>;
}
