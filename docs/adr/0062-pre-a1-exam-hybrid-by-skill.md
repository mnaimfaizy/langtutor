# ADR 0062: Pre-A1 chapter exam hybrid-by-skill construction

## Status: Accepted

## Context

ADR 0037 specified that chapter exams have a fixed curriculum shape with AI-filled items.
In slice 1 (ADR 0043, issue #115), the Pre-A1 chapter exam asked the LLM to generate 12
text-only multiple-choice questions across `alphabet`, `phonics`, `picture-words`, and
`listen-tap`. Because Pre-A1 learners rely on admin-approved images and TTS audio (ADRs
0021, 0028) and the LLM was not constrained to approved stage vocabulary, the exam drifted
above Pre-A1 level and forced visual/audio skills into plain text MCQs (issue #121).

## Decision

For the **Pre-A1 chapter exam** (refining ADR 0037 for Pre-A1):

1. **Media-bound skills (`phonics`, `picture-words`, `listen-tap`) are assembled
   deterministically** from the learner’s completed Pre-A1 stages and the **approved
   media catalog** (approved images + approved TTS audio), weighted by learner
   weaknesses/error history when available. The LLM does not invent words or asset keys
   for these sections.
2. **Text-capable skill (`alphabet`) remains AI-filled**, grounded in the bundled Pre-A1
   curriculum guide and alphabet stage scope, and Zod-validated.
3. **Post-exam Teacher report** remains AI-generated from the deterministic score
   breakdown (ADR 0038–0039 unchanged).
4. **Discriminated-union item schema:** exam items carry an explicit `kind` discriminator
   so Pre-A1 multimodal items and future A1–C2 chapter exam item types share one clean
   contract.

## Consequences

- Eliminates level drift and unapproved-media mismatches in `phonics`, `picture-words`,
  and `listen-tap`.
- Preserves the pending media gate (ADRs 0021, 0028): exam items can only reference
  approved assets that actually exist in the media store / curated pack.
- Keeps deterministic scoring (70% overall / 50% per-skill floor, ADRs 0038–0039) intact.
- `lib/path/exam/fill.ts` and `/api/path/exam/fill` shrink their LLM prompt to `alphabet`
  items (grounded in the Pre-A1 guide) while merging deterministically assembled items
  for the other three skills.
