// Builds everything generated from the two sources of truth:
//   tokens/tokens.json → tokens/tokens.css
//   icons/icons.json   → icons/svg/*.svg
// and syncs both (plus the React bundle and docs) into the Claude plugin's references.
// Usage: node scripts/build.mjs   (no dependencies)
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const p = (...s) => join(root, ...s);
const tokens = JSON.parse(readFileSync(p('tokens/tokens.json'), 'utf8'));

// ---- tokens.css ----
const themes = tokens.color.themes.map(t => t.id);
const first = themes[0];
const valueFor = (v, theme) => (typeof v === 'string' ? v : v[theme] ?? v[first]);
const lines = [`/* ${tokens.name} — generated from tokens/tokens.json by scripts/build.mjs. Do not edit. */`];
// Self-hosted fonts (paths relative to tokens/tokens.css)
for (const f of tokens.type.fonts ?? []) {
  lines.push(`@font-face { font-family: "${f.family}"; src: url("../${f.file}") format("woff2"); font-weight: ${f.weight}; font-style: ${f.style ?? 'normal'}; font-display: swap;${f.unicodeRange ? ` unicode-range: ${f.unicodeRange};` : ''} }`);
}
themes.forEach((theme, i) => {
  const sel = i === 0 ? `:root, [data-theme="${theme}"]` : `[data-theme="${theme}"]`;
  lines.push(`${sel} {`);
  for (const t of tokens.color.tokens) lines.push(`  --${t.name}: ${valueFor(t.value, theme)};`);
  for (const t of tokens.shadow?.tokens ?? []) lines.push(`  --${t.name}: ${valueFor(t.value, theme)};`);
  lines.push('}');
});
lines.push(':root {');
for (const fam of ['spacing', 'radius']) for (const t of tokens[fam].tokens) lines.push(`  --${t.name}: ${t.value};`);
for (const [k, v] of Object.entries(tokens.type.families)) lines.push(`  --font-${k}: ${v};`);
lines.push('}');
for (const g of tokens.type.groups) for (const s of g.styles) {
  lines.push(`.${s.name} { font-family: var(--font-${s.family ?? g.family}); font-size: ${s.fontSize}; line-height: ${s.lineHeight}; font-weight: ${s.fontWeight};${s.letterSpacing ? ` letter-spacing: ${s.letterSpacing};` : ''} }`);
}
// Responsive display: one size down on narrow screens
const ds = tokens.type.groups.flatMap(g => g.styles).find(s => s.name === 'display-s');
if (ds) lines.push(`@media (max-width: 639px) { .display { font-size: ${ds.fontSize}; line-height: ${ds.lineHeight}; letter-spacing: ${ds.letterSpacing ?? 'normal'}; } }`);
// Typography utilities
lines.push('.tabular-nums { font-variant-numeric: tabular-nums; } /* counts, prices, tables, pagination, stats */');
lines.push('.prose { max-width: 65ch; } /* 45–75 characters per line for running text */');
lines.push('@media (prefers-color-scheme: dark) { :root:not([data-theme]) {');
for (const t of tokens.color.tokens) lines.push(`  --${t.name}: ${valueFor(t.value, 'dark')};`);
for (const t of tokens.shadow?.tokens ?? []) lines.push(`  --${t.name}: ${valueFor(t.value, 'dark')};`);
lines.push('} }');
writeFileSync(p('tokens/tokens.css'), lines.join('\n') + '\n');

// ---- icons ----
const icons = JSON.parse(readFileSync(p('icons/icons.json'), 'utf8'));
rmSync(p('icons/svg'), { recursive: true, force: true });
mkdirSync(p('icons/svg'), { recursive: true });
for (const [name, body] of Object.entries(icons)) {
  writeFileSync(p('icons/svg', `${name}.svg`),
    `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${body}</svg>\n`);
}

// ---- Claude plugin references stay in sync with the sources ----
const ref = p('plugins/claude/state-complete-ds/skills/state-complete-design-system/references');
copyFileSync(p('tokens/tokens.json'), join(ref, 'tokens.json'));
copyFileSync(p('icons/icons.json'), join(ref, 'icons.json'));
for (const f of ['bundle.js', 'bundle.css', 'index.d.ts']) copyFileSync(p('packages/react/src', f), join(ref, f));
copyFileSync(p('docs/brand-book.md'), join(ref, 'brand-book.md'));
const comps = readdirSync(p('docs/components')).filter(f => f.endsWith('.md')).sort();
writeFileSync(join(ref, 'components.md'), '# Component guidelines\n\n' + comps.map(f => readFileSync(p('docs/components', f), 'utf8').replace(/^# /m, '## ')).join('\n'));

console.log(`tokens.css: ${tokens.color.tokens.length} colors × ${themes.length} themes · icons: ${Object.keys(icons).length} · plugin references synced`);
