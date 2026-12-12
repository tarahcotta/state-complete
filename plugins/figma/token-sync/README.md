# Token Sync (Figma plugin)

Keeps the Figma kit's variables and text styles in step with `tokens/tokens.json`, the repo's source of truth. It works on any Figma plan: Figma's variables REST API is Enterprise-only, but plugins can read and write variables everywhere.

| You changed… | Do this |
|---|---|
| **A color, spacing, radius or text style in Figma** | Run the plugin → paste or choose the repo's `tokens.json` → **Compare** to see the differences → **Export tokens.json** → replace `tokens/tokens.json` → `node scripts/build.mjs` → open a pull request. CI posts a table of every token change for review. |
| **`tokens.json` in the repo** | Run the plugin → choose the new `tokens.json` → **Preview import** → **Apply to Figma**. |

**What it maps**
- Color collection `Color` (modes = themes): `color/bg/accent` ↔ `bg-accent`.
- Collections `Spacing` and `Radius`: `spacing/md` ↔ `spacing-md`.
- Text styles: `Heading/M` ↔ `heading-m`.

**What it never does**
- Delete anything. Tokens that exist on only one side are listed for you to decide.
- Lose information that only exists in the JSON. Usage notes, font files, shadows and meta are kept on export.
- Break aliases. When an imported color matches a `Primitives` swatch, the semantic variable stays linked to that swatch (indigo/700), not turned into raw hex.

**Not synced:** OpenType settings (the plugin API can't set them), and effects other than the focus ring, which lives in `tokens.json` only.

## Run it
Figma desktop app → **Plugins → Development → Import plugin from manifest…** → this folder's `manifest.json`.

`code.js` is generated from `sync-core.js` + `main.js` by `node scripts/build.mjs`, so edit those two files. `node scripts/test-token-sync.mjs` tests the mapping.
