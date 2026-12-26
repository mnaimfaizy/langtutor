# ADR 0059: Clear per-user offline caches on sign-out

## Status: Accepted

## Context

Lang-Tutor is multi-user (ADR 0001, ADR 0002), and multiple learners (e.g. parent and kid) may
share a single browser/device. While IndexedDB can be keyed by `userId`, Serwist's runtime HTTP
caches (`pages`, `pages-rsc`, `pages-rsc-prefetch`, `apis`, `others`) are origin-wide and not
user-scoped. Leaving dynamic caches intact across sign-out risks leaking one user's cached HTML,
RSC payloads, or data to the next user.

## Decision

1. **On sign-out**, clear both:
   - the signed-out user's IndexedDB offline read cache, and
   - Serwist's dynamic runtime caches (`pages`, `pages-rsc`, `pages-rsc-prefetch`, `apis`,
     `others`) — preserving only static app assets (JS/CSS/fonts/icons/precached `/~offline`).
2. **On sign-in**, if any stale offline cache from a different `userId` is detected in IndexedDB
   (e.g. after an expired session without explicit sign-out), wipe it before warming the new
   user's cache.

## Consequences

- Prevents cross-user data leakage on shared devices while keeping static shell assets fast.
- Only the currently signed-in user has offline content cached on a given browser.
- Sign-out flow (`app/logout-button.tsx` / auth sign-out handler) must coordinate cache cleanup
  before redirecting to `/login`.
