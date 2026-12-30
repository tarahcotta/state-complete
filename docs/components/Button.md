# Button

A button starts an action on the current page: save, send, delete, open a dialog.

## When to use
- **Primary**: the one action that finishes the task in this view. One per view, so the next step is never in doubt.
- **Secondary**: every other action, including Cancel.
- **Danger**: actions that destroy data (delete, remove, revoke). Not for errors, and not as decoration.
- To go to another page, use a link. Links navigate and buttons act; screen readers announce them differently.

## States
Default, Hover, Pressed, Focus, Disabled and Loading are all designed, because engineers otherwise invent the missing ones and they never match.

## Keep it enabled
Prefer an enabled button that validates on click: show the inline errors, then move focus to the first invalid field. Disabled buttons don't say what's missing.
When a button truly can't act, `disabled` sets `aria-disabled="true"`, not the HTML `disabled` attribute. The button stays in the tab order, screen readers still announce it, and clicks do nothing. Put the reason in visible text and pass its id as `disabledReasonId`.

## Loading
`loading` swaps the leading icon for a spinner and sets `aria-busy`. Change the label to the verb in progress ("Saving…") at the same time. The button keeps the width it had, so the layout doesn't jump, and repeat clicks are ignored. Use it for actions that take longer than about 1 second; faster ones don't need it.

## The consumer provides
- The label: a specific verb and object ("Save changes", "Send invite"), not "OK" or "Submit".
- Icons for the `leading` / `trailing` slots: 16px and decorative (`aria-hidden`). An icon-only button needs an `aria-label`.

## Accessibility
- Focus ring: `--focus-ring` with a 2px gap, so it stays visible on accent fills in both themes.
- Target is 40px tall by default, 32 in sm, 48 in lg and 44 in touch (WCAG 2.5.8 asks for at least 24×24).
- Label contrast: `text-on-accent` on `bg-accent` passes 4.5:1 in Light and Dark, including hover and pressed.
