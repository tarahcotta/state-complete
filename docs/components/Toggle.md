# Toggle

A switch for a setting that takes effect the moment it's flipped, with no Save button.

## When to use
- Settings and preferences that apply immediately: notifications, appearance, feature switches.
- **Not** inside a form that needs Save or Submit. There, a toggle suggests the change already happened. Use Checkbox.

## Rules
- The label names the setting ("Weekly digest email"), not the action ("Turn on digest"). On or off is the state.
- Flip it right away, then save. Set the new `checked` value together with `loading`: the knob moves, shows a spinner and ignores further flips until the save resolves. If it fails, flip back and say why near the toggle. Waiting for the server before moving the knob feels broken, and people click again.
- If a toggle is disabled, say why in `description`: "Only workspace owners can change this."

## Accessibility
- Rendered as `<button role="switch" aria-checked>`. Space and Enter flip it, and screen readers announce "switch, on" and "switch, off".
- The label and description are wired with `aria-labelledby` and `aria-describedby`.
- On/off doesn't rely on color alone: the knob position changes too. The off-state knob (`border-default`) and track outline meet 3:1 (WCAG 1.4.11).
- The whole row is the target: clicking the label or description flips the switch. The track itself is 40×24.
