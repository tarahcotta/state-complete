# Checkbox

An independent yes/no choice that takes effect when the form is submitted.

## When to use
- One opt-in ("Email me updates"), or several independent choices in a list.
- **Not** for settings that apply immediately: use Toggle. **Not** for choosing exactly one option: use a radio group.

## Rules
- Word the label so that checked means yes: "Email me updates", not "Don't email me".
- The whole row (box + label) is the click target, at least 24px tall.
- **Mixed** (`checked: 'mixed'`) is only for a parent whose children are partly checked. Clicking it checks all of them.
- The input is a real `<input type="checkbox">`, so Space toggles it, it submits with the form, and screen readers announce checked, not checked and mixed without extra ARIA.

## The consumer provides
- `label`, and an optional `description` for consequences ("For 30 days on this browser").
- Group several checkboxes in a `<fieldset>` with a `<legend>` that names the question.

## Accessibility
- The box outline is `border-default` (3:1 against the background, WCAG 1.4.11). The checked fill is `bg-accent`, with the checkmark in `text-on-accent`.
- Focus draws `--focus-ring` around the box.
