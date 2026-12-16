# Textarea

Multi-line text, with an optional character limit.

## Rules
- State the limit before typing (`maxLength` shows "Up to 280 characters").
- Let people type past the limit and then say by how much. Never cut their text.
- Give it enough `rows` for the expected answer.

## Accessibility
- The count is linked with `aria-describedby` but not read on every keystroke. It is announced at 20 and 10 characters left and when over (WCAG 4.1.3).
- Over the limit becomes an error: "Shorten this to 40 characters. It's 5 over."
- Read-only stays focusable and copyable; prefer it to disabled.
