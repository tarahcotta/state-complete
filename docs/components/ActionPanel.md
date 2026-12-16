# ActionPanel

One consequential action with a heading that says what it does, a sentence on the consequence, and the button.

## States
- **Default** and **Destructive** (red border, danger Button).
- **Blocked**: `blockedReason` says what to change first. Point the Button's `disabledReasonId` at `blockedReasonId`.
- **Loading**: put `loading` on the Button.
- **Success**: `success` text appears beside the action.

## Rules
- The heading names the action ("Delete project"), never "Danger zone".
- The description states what is lost and for whom ("Removes the project and its 31 files for everyone").

## Accessibility
- The section is named by its heading.
- Success is announced politely and focus stays on the action (WCAG 4.1.3).
