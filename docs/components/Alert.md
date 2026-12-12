# Alert

An inline message about the page or a task: what happened, what it means, and what to do next.

## Tones
- **info**: context worth knowing (maintenance, a new limit).
- **success**: a background action finished.
- **warning**: something will go wrong soon unless someone acts (trial ending, storage nearly full).
- **danger**: something failed or is blocked now.

## Rules
- Title says the situation, body says the consequence or the fix, and at most one or two actions.
- **Dismissible only when ignoring it is safe.** Leave out `onDismiss` for a danger alert the user still has to resolve.
- Errors tied to a single field go under that field (TextField `error`), not in a page alert. A page alert can summarize them and link to each field.
- Confirming something the user just did belongs in a toast (Notification in the Figma kit), not here.

## Accessibility
- `danger` renders `role="alert"` (announced immediately). Other tones render `role="status"` (announced when the screen reader is idle). Insert the alert into a container that already exists on the page; live regions mounted at the same moment as their content are often skipped.
- The icon is decorative. The tone is also in the title, so color is never the only signal.
- The dismiss button is 24×24 (WCAG 2.5.8) with `aria-label="Dismiss"`. Override it with `dismissLabel` to name what's being dismissed.
