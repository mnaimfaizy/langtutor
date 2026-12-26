# ADR 0058: Per-user client read cache with proactive library prefetch

## Status: Accepted

## Context

Under ADR 0057, the PWA must support read-only offline access to learner content even though
`HttpContentRepository` reads through Next.js Server Actions (`POST`), which Service Workers
cannot cache. Relying purely on visited-on-demand caching would leave unvisited passages or decks
unavailable if the user goes offline before opening each item.

## Decision

1. **Read-through client cache behind `ContentRepository`:** Wrap `HttpContentRepository` in a
   client-side caching decorator (wired in `lib/registry.ts`, preserving the `ContentRepository`
   seam) backed by IndexedDB.
   - Online reads fetch from the server and mirror results into the local read cache.
   - When offline (or when a server read fails due to network unavailability), reads fall back to
     the local cache.
2. **Proactive background prefetch:** On app load while authenticated and online, run a
   best-effort background prefetch that warms the read cache with the user's core library
   (profile, settings, gamification, passages/content, cards/decks/collections, active path units,
   and pre-A1 media references as scoped).
3. **Per-user scoping:** Cached records are scoped to the authenticated `userId` so multi-user
   sessions on a shared device never mix cached data.

## Consequences

- Feature components continue to import only the `ContentRepository` interface (seam discipline
  intact).
- Prefetching must be throttled/non-blocking so it never delays initial page interactivity or
  overwhelms the server.
- Multi-user privacy on shared devices requires a clear cache-clearing policy on sign-out and
  auth/route-shell handling while offline (next ADRs).
