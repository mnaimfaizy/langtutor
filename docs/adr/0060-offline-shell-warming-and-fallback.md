# ADR 0060: Offline route shell warming and `/~offline` fallback

## Status: Accepted

## Context

Even with learner data proactively prefetched into IndexedDB (ADR 0058), Next.js App Router
requires cached HTML/RSC payloads to render routes offline. Navigating to an unvisited dynamic
route such as `/reading/[id]` or `/listening/[id]` while offline will miss Serwist's runtime
cache and hit the `/~offline` fallback.

## Decision

1. **Warm core route shells during background prefetch:** When authenticated and online,
   proactively warm Serwist's cache for core top-level routes (`/home`, `/reading`, `/deck`,
   `/listening`, `/path`, `/review`) plus up to **N = 20** most recent/seeded `/reading/[id]` and
   `/listening/[id]` routes (bounded and non-blocking).
2. **Keep `/~offline` and `/manifest.webmanifest` public in `proxy.ts`:** Both paths must bypass
   the auth redirect in `proxy.ts` so browser installability checks (`manifest.webmanifest`) and
   Serwist precaching (`/~offline`) work regardless of session cookie state.
3. **Accurate `/~offline` fallback:** Update `/~offline` copy to reflect read-only offline mode
   (ADR 0057) and include links back to cached core routes (`/home`, `/reading`, `/deck`) so
   learners aren't stranded at a dead end.

## Consequences

- Recently used and seeded passages open offline even if the user didn't manually click them
  before losing connectivity.
- Uncached URLs degrade gracefully to `/~offline` with a clear path back to cached offline
  content.
- `proxy.ts` no longer blocks PWA installability or service worker precaching.
