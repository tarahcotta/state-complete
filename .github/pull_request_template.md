## What changed

<!-- One or two sentences. Link the Figma frame if this started in design. -->

## Checklist

**Tokens and Figma**
- [ ] No token changes, **or**:
  - [ ] I exported `tokens.json` with the **Token Sync** plugin (Compare → Export), or I edited it here and will run **Preview import → Apply** in Figma after merging
  - [ ] New tokens have a real usage note (no `TODO`)
  - [ ] Renamed or removed tokens are listed below, and the version bump is **major**
- [ ] I ran `node scripts/build.mjs` and committed the generated files

**States**
- [ ] New or changed components cover every state (default, hover, pressed, focus, disabled, loading; plus empty, error, partial and success for data)

**WCAG 2.2 AA** (rules and tests: [`docs/wcag-2.2-aa.md`](../docs/wcag-2.2-aa.md))
- [ ] No component behavior changed, **or** each changed component passes, checked in code in Light and Dark:
  - [ ] Its baseline: contrast (`node scripts/check-contrast.mjs`), non-color cues, 200% zoom, 320px wide, text spacing; for interactive components also keyboard only, visible focus, 24×24 targets, nothing happens on focus alone, and name/role/state with a screen reader
  - [ ] Every rule listed for it under **By component**
- [ ] New component or new behavior: its rules are added to `a11y/wcag-2.2-aa.json` (never edited in Figma) and `node scripts/build.mjs` is run. After merging, Figma is updated with **Token Sync → Compare criteria → Rebuild changed sections**

**Release notes**
- [ ] `CHANGELOG.md` has an entry under **Unreleased**

## Breaking changes

<!-- Renamed or removed tokens, props or components, and how to migrate. Write "None" if there are none. -->
