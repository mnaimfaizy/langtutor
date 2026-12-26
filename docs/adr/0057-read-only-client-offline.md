# ADR 0057: Read-only client offline cache (revisiting ADR 0007)

## Status: Accepted

## Context

ADR 0007 accepted that moving learner data to server-side SQLite/Supabase (ADR 0002) meant pure
client-only offline was no longer supported, and cloud offline sync/write queues were out of scope.
In practice (issue #112), users opening the installed PWA without internet expect to still view
their offline content rather than hitting a dead end on every Server Action call.

## Decision

1. **Support read-only client offline** when the server or internet is unreachable (both cloud
   mode and local mode when the local server is unavailable).
2. **Mutations remain online-only.** Writes (SRS reviews, exercise completions, XP/gamification
   updates, settings edits, AI generation) are paused/disabled while offline with clear UI
   feedback.
3. **No offline write queue or conflict-resolution sync.** Deferred write sync remains out of
   scope, avoiding split-brain state across devices and keeping the server database the single
   source of truth.

## Consequences

- Partially supersedes ADR 0007's "pure client-only offline is no longer supported" statement by
  allowing **read-only** access to cached content without a reachable server, while preserving
  ADR 0007's boundary on offline writes/sync.
- Because Next.js Server Actions use `POST` (uncacheable by Service Workers), read-only offline
  requires a client-side read cache strategy (decided in subsequent ADRs).
- Interactive screens that normally mutate state (review, writing, path exercises, settings) must
  gracefully degrade to read-only / offline-disabled states when offline.
