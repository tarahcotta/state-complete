# Token Sync (Figma plugin)

Keeps the Figma kit's variables and text styles in step with `tokens/tokens.json`, and its WCAG 2.2 AA sections in step with `a11y/wcag-2.2-aa.json`. The repo is the source of truth for both. It works on any Figma plan: Figma's variables REST API is Enterprise-only, but plugins can read and write variables everywhere.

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

## WCAG 2.2 AA criteria

The accessibility rules live in one place: `a11y/wcag-2.2-aa.json`. The Figma file's **WCAG 2.2 AA** page and each component's **“Passes WCAG 2.2 AA when”** section are generated from it, so never edit them by hand.

| You changed… | Do this |
|---|---|
| **A rule, a criterion or a baseline** | Edit `a11y/wcag-2.2-aa.json` → `node scripts/build.mjs` (validates it, regenerates `docs/wcag-2.2-aa.md` and this plugin) → open a pull request. After merging: pull, build, then in Figma run the plugin → **Compare criteria** → **Rebuild changed sections**. |
| **Nothing, but you want to check** | **Compare criteria** lists every difference. CI does the same against the live file when the repository has a `FIGMA_TOKEN` secret. |

**What CI does when Figma differs** (the job summary always says which case applied and why):
- **Pull request:** warns, never fails. Figma is rebuilt after merging, so a pull request that changes a rule is expected to differ until then.
- **Push to `main` that changed the JSON:** warns once. The rule change has only just reached `main`, so Figma can't have been rebuilt yet.
- **Any other push to `main`:** fails. The difference isn't a rule change waiting to be applied: a section was edited by hand in Figma, or an earlier rule change was never rebuilt. `main` stays red until Figma matches.

The plugin carries the JSON from its last build, so it always applies the version you pulled. Rebuilding replaces only sections that differ, keeps their position, and uses the kit's text styles and color variables.

**Not synced:** OpenType settings (the plugin API can't set them), and effects other than the focus ring, which lives in `tokens.json` only.

## Run it
Figma desktop app → **Plugins → Development → Import plugin from manifest…** → this folder's `manifest.json`.

`code.js` is generated from `sync-core.js` + `wcag-core.js` + `a11y/wcag-2.2-aa.json` + `main.js` by `node scripts/build.mjs`, so edit those files. `node scripts/test-token-sync.mjs` and `node scripts/test-wcag-sync.mjs` test the mapping.

**Turning on the CI drift check:** create a Figma personal access token with read-only file content access, then add it to the GitHub repository as an Actions secret named `FIGMA_TOKEN` (Settings → Secrets and variables → Actions). Without it the check is skipped with a notice.
