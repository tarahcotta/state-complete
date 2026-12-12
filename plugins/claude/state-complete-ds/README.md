# State-Complete DS

Brings the State-Complete Components design system into Claude.

- **state-complete-design-system** (automatic): when you ask Claude to build or review UI, it uses your tokens (Light and Dark), the React component bundle, 57 icons, the writing rules and the WCAG AA baseline.
- **/state-audit**: give it a Figma link, screenshot or code. It returns the missing states ranked P1–P3, with fixes.
- **/a11y-annotate**: produces focus order, name/role/state, heading, landmark, alt, live-region and motion annotations in the A11y Annotations Kit format, plus a keyboard and screen-reader test script.

Works best with the Figma connector, so Claude can read your frames directly.

## Install

```
/plugin install state-complete-ds --marketplace tarahcotta/state-complete
```
