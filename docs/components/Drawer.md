# Drawer

A side panel for details or editing without leaving the page.

## States
- Details, Edit, Unsaved changes (`dirty`) and Loading.

## Rules
- Title names the object or task. Footer holds Save and Cancel.
- With `dirty`, closing first asks to discard, inside the drawer.
- Full width under 480px.

## Accessibility
- A native `<dialog>` named by its heading. Modal by default: focus moves in, Tab wraps, Esc closes and focus returns to the trigger.
- `modal={false}` leaves the page usable and doesn't trap focus.
- The close button is named "Close".
