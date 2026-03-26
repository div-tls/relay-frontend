/**
 * ============================================================
 *  ExampleFetch.tsx — READ-ONLY REFERENCE
 *  Do NOT modify this file. Study the pattern, then apply it
 *  in SessionDashboard.tsx.
 * ============================================================
 *
 *  This file demonstrates the full React Query + Suspense
 *  pattern using a real HTTP request to httpbin.org.
 */

import { Suspense } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";

// ─── 1. Plain async fetch function (no hooks) ───────────────
// This is just a normal async function. It has nothing to do
// with React — you could call it from Node, a test, anywhere.
async function fetchGreeting(): Promise<string> {
  const res = await fetch("https://httpbin.org/get?msg=hello");
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  return json.args.msg as string;
}

// ─── 2. Component using useSuspenseQuery ─────────────────────
// useSuspenseQuery does three things for you:
//   • Calls fetchGreeting automatically
//   • Caches the result under the given queryKey
//   • **Suspends** the component while the fetch is in flight
//
// Because of suspension, you do NOT need:
//   - useState to hold the data
//   - useEffect to trigger the fetch
//   - an `isLoading` boolean or loading check
//
// When this component renders for the first time, React will
// "pause" it and show the nearest <Suspense> fallback instead.
// Once the data arrives, React re-renders this component with
// `data` already populated — guaranteed to be defined.
function Greeting() {
  const { data } = useSuspenseQuery({
    queryKey: ["example-greeting"],
    queryFn: fetchGreeting,
  });

  return <p>The API responded with: <strong>{data}</strong></p>;
}

// ─── 3. Parent with <Suspense> boundary ──────────────────────
// <Suspense fallback={...}> tells React: "while any child
// inside me is suspended (i.e. waiting for data), render the
// fallback UI instead." Once every suspended child resolves,
// React swaps the fallback out for the real content.
//
// Think of it like a try/catch, but for loading states.
export function ExampleFetchDemo() {
  return (
    <Suspense fallback={<p>Loading greeting...</p>}>
      <Greeting />
    </Suspense>
  );
}
