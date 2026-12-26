# Session 38 — Principles cards flattened (2026-12-26)

**Owner order:** the three Working principles cards should not float —
keep the stacking concept, remove the floating/depth effects.

**Change:** card chrome is flat (solid surface, no shadow, no
gradient) and the scale-down/dim driver was removed from
`components/principles-stack.tsx`, which is now pure CSS sticky
stacking with the same peek offsets. No client JS.
