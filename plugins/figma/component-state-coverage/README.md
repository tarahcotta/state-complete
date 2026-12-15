# Component State Coverage (Figma plugin)

Select a component set and see which of the ten states it's missing: default, hover, pressed, focus, disabled, loading, empty, error, partial and success. It also flags variants whose description doesn't say *why* the state looks the way it does, states that look identical to the resting variant, and states drawn for only some of a set's combinations. It's the [State-Complete Components](https://www.figma.com/design/YljESe4JWBm9RjhHxKZGHQ) idea as a tool that works on any design system.

![The panel in Light: Table with two partial states and the "Not applicable" form open](preview-light.png)

## Use it
1. Open a Design file and run **Plugins → Component State Coverage**.
2. Select a component set, a component, an instance (it checks the set behind it), or a frame or section that holds sets. Or switch to **This page** to check every set on the page.
3. Open a set to see each state:
   - **✓ Present**, with the variant property that provides it (`State=Hover`, or `Disabled=true`).
   - **◐ Gaps**: drawn for some combinations but not others, for example Loading for `Layout=Wide` only.
   - **✕ Missing**, with a line on why the state matters.
   - **– Not applicable**, with the reason someone gave, who gave it and when.
4. **Not applicable…** asks *why* the component doesn't need that state. A reason is required: it's what tells the next designer and engineer the gap is on purpose. Starting points are offered as chips, but you edit and save the text yourself. **Mark all missing not applicable…** does several at once with one reason (a Button's data states, say).
5. **Map these values** appears when a set uses names the checker doesn't know. Pick the state each one means, or **Other (not one of the ten)** for real variants that aren't states (Filled, Selected, Read-only).
6. **Export** gives the whole report as Markdown for a PR, an issue or a handoff doc.

## The mapping
Teams name states differently: Mouse for hover, Busy for loading, Active for selected. The **Mapping** tab is where a team says what its names mean.
- Each of the ten states has built-in names (listed under each field). Add your own, comma separated.
- **Other** holds values that are real variants but not states. Checked, Selected, Filled, Read-only and a few more are built in.
- **Properties that are never states** stops `Size=Default` counting as the Default state.
- Boolean variant properties work: `Is busy = true / false` counts as Loading if "busy" maps to Loading.
- The mapping is saved in the file, so everyone working in it uses the same one. **Copy mapping** and **Import** move it between files.

A value only counts as a state once it's mapped. Until then it shows under **Map these values** and counts as an open item, so a new naming scheme is never silently ignored.

## Where it stores things
Shared plugin data in the namespace `state_coverage`:
- `mapping` on the document.
- `na` on each component set: `{ "hover": { reason, by, at }, "loading@Layout=Scroll": { … } }`.

Because the decisions live on the component set, they travel with it when the file is published as a library. Sets from a library are read-only here: you can see their coverage, and you mark states in the library file itself. Anyone with the file can read plugin data, so write reasons you'd be happy to see in a description.

No network access. Your Figma name is stored with each Not applicable decision.

## How it decides
- **A property is state-like** if its name contains *state*, *status* or *interaction*, or if any of its values maps to a non-default state. So `Value=Indeterminate` on a Checkbox counts as Gaps even though the property isn't called State.
- **Default** is any variant in no other state. A set with no state property at all has an implicit default and everything else missing.
- **Gaps** compares combinations of the other properties: if `Layout=Scroll` exists but never with `State=Loading`, Loading has a gap for Scroll. You can mark a single combination not applicable.
- **No reason written**: the description is empty, or has fewer than three words beyond the set's name and its property values. "Table — Default." restates; "Pointer only. Never the only affordance: touch has no hover." is a reason.
- **Looks identical**: Hover, Pressed, Focus or Disabled renders the same fills, strokes, effects, text and child sizes as the resting variant in the same combination.

## Develop
```
cd plugins/figma/component-state-coverage
npm i --no-save esbuild@0.24 typescript@5 @figma/plugin-typings
npx tsc -p tsconfig.json   # typecheck
node build.mjs             # writes code.js
node test-logic.mjs        # 26 tests on the detection logic, using the kit's real property names
```
Edit `src/` and `ui.html`, never `code.js`.

Try it: Figma desktop app → open a Design file → **Plugins → Development → Import plugin from manifest…** → choose `manifest.json`.

## Publish
Submitted to Figma Community on 2026-12-15 as [Component State Coverage](https://www.figma.com/community/plugin/1714782994514343965/component-state-coverage), plugin id `1714782994514343965`, waiting for Figma's review. Keep this id in `manifest.json`: a different id publishes a new plugin instead of updating this one.

To publish an update: in the desktop app, **Plugins → Development → Component State Coverage → Publish new version**.
