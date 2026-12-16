# FormSection

A titled group of fields with a footer for the submit button and save status.

## Rules
- Validate on submit, then pass `errors` (`{ fieldId, message }`) and bump `submitCount`. Also give each field its own `error`.
- Messages say how to fix it ("Enter your name"), not what's wrong with the user.
- `status="saving"` then `"saved"` for autosave or after submit. Don't disable the button while saving; set `loading` on it.

## Accessibility
- With `onSubmit` it renders a `<form noValidate>` named by its title.
- After a failed submit the error summary takes focus and lists each problem as a link to its field (WCAG 3.3.1).
- Saving and Saved are announced politely (WCAG 4.1.3).
