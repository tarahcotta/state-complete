# Badge

A short, read-only status label: Draft, In review, Published, Failed.

## Rules
- **Words carry the meaning, color supports it.** "Failed" in red, never a red dot alone. About 1 in 12 men can't tell red from green apart.
- **Tone follows meaning, not decoration:** neutral (inactive or draft), accent (in progress or selected), success (done), warning (needs attention soon), danger (failed or blocked).
- One to two words. Longer statuses belong in an Alert or helper text.
- Badges aren't interactive. For a removable filter, build a chip with its own button.

## The consumer provides
- The status text, and the mapping from your data states to the five tones. Write it down so "Expiring" doesn't end up red in one view and amber in another.

## Accessibility
- Every tone's text passes 4.5:1 on its own tint in both themes. Watch for one placement: a neutral badge on a row in its hover state shares the same `bg-subtle` fill, so the pill disappears. Use `dot` there, or the accent tone.
