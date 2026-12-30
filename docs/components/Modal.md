# Modal

A dialog that blocks the page until people respond, built on the native `<dialog>` element with `showModal()`.

## Behavior
- **Focus:** moves to the first field or button in the body (or `initialFocusRef`) when it opens, wraps with Tab and Shift+Tab, and returns to the trigger when it closes.
- **The page behind is inert** and doesn't scroll.
- **Esc and Close call `onClose`** with the reason. So does a click on the backdrop, unless the dialog holds a form field or a danger button: a stray click must not lose typed input or dismiss a destructive question. `closeOnBackdrop` overrides that. Set `dismissible={false}` only when a choice is required; then provide the choice in the footer.
- **Named by its title** (`aria-labelledby`) and described by `description` (`aria-describedby`).
- **At 320px** it fits the screen with a 16px margin, the body scrolls inside, and footer buttons stack full width with the main action on top.

## Rules
- **Use a modal only when people must answer before going on.** For information or optional tasks, use a Drawer, an inline panel or a new page.
- **Destructive confirmations name the object and the consequence:** title "Delete Checkout redesign?", description "The project and its 31 files are deleted for everyone. This can't be undone." The danger button repeats the verb: "Delete project".
- **Footer order:** cancel first, main action last.
- **Don't stack modals.** If a modal needs another one, it should be a page.

## The consumer provides
- `open` and `onClose` (you control visibility), `title`, `description`, body content and `footer` buttons.
