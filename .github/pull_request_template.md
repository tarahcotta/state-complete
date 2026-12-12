## What changed

<!-- One or two sentences. Link the Figma frame if this started in design. -->

## Checklist

**Tokens and Figma**
- [ ] No token changes, **or**:
  - [ ] I exported `tokens.json` with the **Token Sync** plugin (Compare → Export), or I edited it here and will run **Preview import → Apply** in Figma after merging
  - [ ] New tokens have a real usage note (no `TODO`)
  - [ ] Renamed or removed tokens are listed below, and the version bump is **major**
- [ ] I ran `node scripts/build.mjs` and committed the generated files

**Quality**
- [ ] `node scripts/check-contrast.mjs` passes (WCAG AA, Light and Dark)
- [ ] New or changed components cover every state (default, hover, pressed, focus, disabled, loading; plus empty, error, partial and success for data)
- [ ] Checked at 320px wide and in Dark mode
- [ ] Interactive targets are at least 24×24, and focus is visible

**Release notes**
- [ ] `CHANGELOG.md` has an entry under **Unreleased**

## Breaking changes

<!-- Renamed or removed tokens, props or components, and how to migrate. Write "None" if there are none. -->
