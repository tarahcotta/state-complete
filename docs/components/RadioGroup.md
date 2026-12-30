# RadioGroup

One choice from two to six visible options.

## Rules
- Use when the options need to be compared side by side. More than six: Select or Combobox.
- Pick a default only when one is safe and most likely; otherwise leave none selected and require a choice.
- Option descriptions explain consequences ("Standard rates apply").

## Accessibility
- A `<fieldset>` with a `<legend>`, built from native radios: Tab enters and leaves, arrow keys move the choice.
- An error is one message on the group. The rings stay neutral: no single option is wrong.
- `error` and `helper` are linked with `aria-describedby`; option descriptions are linked to their radio.
- The whole label is the 24px+ target (WCAG 2.5.8).
