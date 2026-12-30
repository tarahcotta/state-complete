# TextField

A single-line text input with a persistent label, helper text, and an error message in the same slot.

## Anatomy
Label, then input, then helper. When `error` is set it replaces the helper, the outline turns `border-danger`, the message starts with "Error:", and the input gets `aria-invalid="true"`. The message is tied to the input with `aria-describedby`, so screen readers read it on focus.

## Rules
- **Label is always visible.** A placeholder disappears as soon as someone types, so it can't be the label (recognition over recall). Use the placeholder for format only ("name@example.com").
- **Placeholder contrast.** Placeholders use `text-secondary`, not `text-disabled`, so they pass 4.5:1. Many kits get this wrong.
- **Validate on blur, not on every keystroke.** Errors that appear mid-typing punish people for being unfinished.
- **Error copy says what happened and how to fix it**: "Add the domain after @, like name@example.com", not "Invalid input".
- **Don't type "Error:" yourself.** The component adds it, so the meaning never rests on color. Translate it with `errorPrefix`.
- **Mark the minority.** If most fields are required, mark only the optional ones with `optional`.
- **Read-only over disabled.** For a value the user can see but not change, `readOnly` keeps it focusable and copyable. Its outline stays `border-default`, because people still need to find the field. Disabled fields drop out of the tab order and fail contrast by design.

## The consumer provides
- `label`, and `helper` and `error` text.
- `autoComplete` for personal data (`email`, `name`, `current-password`). WCAG 1.3.5 requires it.
- Slot content: `leading` (decorative 16px icon) and `trailing` (an icon, or an icon button such as Show password with its own `aria-label` and a 24×24 target).
