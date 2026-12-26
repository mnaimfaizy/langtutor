# ADR 0061: Offline read-only UX and repository write guard

## Status: Accepted

## Context

Under ADR 0057, mutations are online-only while cached content remains readable offline. Without
an explicit guard at the `ContentRepository` seam and clear UI affordances, offline users would
hit generic Server Action network errors when clicking review ratings, saving settings, or
triggering AI generation.

## Decision

1. **Repository-level write guard:** The client-side offline caching decorator around
   `HttpContentRepository` rejects write operations while offline with a typed
   `OfflineReadOnlyError` so no call site silently fails or corrupts local cache state.
2. **Global offline banner:** Render a persistent, non-blocking "Offline — read-only mode" banner
   in the app shell whenever the browser is offline (reactive to `online`/`offline` events and
   network failures).
3. **Disable key primary write controls:** Primary mutating actions (SRS rating buttons, settings
   save, AI content generation) disable while offline with an accessible offline hint; any other
   write attempt surfaces `OfflineReadOnlyError` cleanly via inline message/toast.

## Consequences

- Consistent, predictable read-only behavior across every module without silently dropping user
  work.
- Call sites can rely on a shared online-status hook (`useOnlineStatus`) and `OfflineReadOnlyError`
  instead of ad-hoc `navigator.onLine` checks.
