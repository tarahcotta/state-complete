# Notification

A toast confirming something the user did, or reporting background work. **NotificationStack** is the region toasts render into.

## Types
- **success**: closes itself after 6 seconds.
- **undo**: with an Undo action; stays until closed.
- **error**: what failed and a Retry; stays until closed.
- **progress**: a bar for background work; stays until it finishes.

## Rules
- Never use a toast for something the user must act on; use an Alert or Modal.
- Render the NotificationStack once, when the app loads, and add toasts into it.

## Accessibility
- Never takes focus (WCAG 4.1.3). Errors use `role="alert"`, so they interrupt; everything else is announced politely.
- Auto-dismiss pauses while the pointer or focus is on the toast (WCAG 2.2.1), and never applies with an action.
- Action and Close are real buttons; Close is named "Dismiss notification".
