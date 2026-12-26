# ADR 0063: Pre-A1 exam stage-first pool, offline pause, and single-item stepper

## Status: Accepted

## Context

ADR 0062 establishes hybrid-by-skill construction for the Pre-A1 chapter exam
(deterministic assembly for `phonics`, `picture-words`, and `listen-tap`; AI-filled
`alphabet`). Three companion decisions needed resolution before implementation:
(1) where the deterministic sections draw their vocabulary/media candidates,
(2) how the exam behaves when the AI provider is unreachable and the buffer is empty,
and (3) what player layout best supports picture grids and audio prompts for Pre-A1
learners (evaluated via a 3-variant UI prototype: single-item stepper vs 4 skill rooms
vs full exam sheet + jump rail).

## Decision

1. **Stage-first pool with curated fallback:** Deterministic sections (`phonics`,
   `picture-words`, `listen-tap`) draw primarily from the admin-approved `targetVocab`
   of the corresponding Pre-A1 shared path stages, filtered to words with **approved**
   image/audio assets in the media store / curated pack. If a stage has fewer than 3
   eligible items or needs additional distractors, the assembler tops up from the
   bundled curated Pre-A1 pools (`ALPHABET_ENTRIES`, `PICTURE_MATCH_ROUNDS`,
   `LISTEN_TAP_ROUNDS`).
2. **Keep ADR 0037 offline pause behavior:** If the AI provider is unreachable and no
   valid buffered exam exists, the gate pauses (`Chapter exam on pause`) rather than
   synthesizing a deterministic `alphabet` fallback. Legacy text-only buffered exams
   that fail the new discriminated-union schema are treated as stale so they refresh
   when online.
3. **Single-item focus stepper (Variant A):** The Pre-A1 exam player renders **one
   multimodal question at a time** with a top progress bar, clickable step indicator,
   skill badge, spacious modality-specific tap targets (letter tiles, 2×2 picture grids,
   audio replay buttons), and `Previous` / `Next` / single `Submit exam` navigation.

## Consequences

- Learners are examined primarily on the exact words they practiced in their approved
  Pre-A1 stages without blocking exam generation on thin stages.
- Offline gate semantics stay identical to ADR 0037 (pre-buffer first, pause on empty
  buffer, never free-unlock A1).
- Single-item focus eliminates visual clutter and multi-audio overlap on mobile and
  kid screens while preserving single-submit deterministic scoring (ADRs 0038–0039).
