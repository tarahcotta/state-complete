# ProgressBar

Progress of one task. **Steps** shows progress through a multi-step flow.

## ProgressBar states
- **active** with a value, or `indeterminate` when the end isn't known.
- **paused**, **error** (with what failed) and **complete**.

## Steps rules
- Three to seven steps. Completed steps can link back (`href`).
- Each step shows an icon and a word for its state. Errors use `text-danger`, never the destructive `bg-danger` fill.

## Accessibility
- `role="progressbar"` named by its label, with a value and `aria-valuetext`. Indeterminate drops the value and sets `aria-busy`.
- Complete and error are announced politely (WCAG 4.1.3).
- Steps is a `nav` with an ordered list; the current step has `aria-current="step"`.
