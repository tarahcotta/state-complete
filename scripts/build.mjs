// Builds everything generated from the sources of truth:
//   tokens/tokens.json       → tokens/tokens.css
//   icons/icons.json         → icons/svg/*.svg
//   a11y/wcag-2.2-aa.json    → docs/wcag-2.2-aa.md
// and syncs them (plus the React bundle and docs) into the Claude plugin's references.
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

// ---- WCAG 2.2 AA pass criteria: validate, then write docs/wcag-2.2-aa.md ----
const wcag = JSON.parse(readFileSync(p('a11y/wcag-2.2-aa.json'), 'utf8'));
const crit = new Map(wcag.criteria.map(c => [c.id, c]));
const problems = [];
for (const b of Object.values(wcag.baselines)) for (const id of b.criteria) if (!crit.has(id)) problems.push(`baseline lists unknown criterion ${id}`);
for (const [name, c] of Object.entries(wcag.components)) {
  if (!wcag.baselines[c.baseline]) problems.push(`${name}: unknown baseline "${c.baseline}"`);
  for (const [id, rule] of c.rules) {
    if (!crit.has(id)) problems.push(`${name}: unknown criterion ${id}`);
    if (!rule || !rule.trim()) problems.push(`${name} ${id}: empty rule`);
  }
}
if (problems.length) { console.error('a11y/wcag-2.2-aa.json:\n  ' + problems.join('\n  ')); process.exit(1); }
const decidedBy = id => {
  const parts = [];
  for (const [key, b] of Object.entries(wcag.baselines)) if (b.criteria.includes(id)) parts.push(`${b.label.toLowerCase()} (baseline)`);
  if (parts.length === 2) parts.splice(0, 2, 'every component (baseline)');
  const named = Object.entries(wcag.components).filter(([, c]) => c.rules.some(([r]) => r === id)).map(([n]) => n);
  if (named.length) parts.push(named.join(', '));
  if (!parts.length && crit.get(id).note) parts.push(crit.get(id).note);
  return parts.join('; ');
};
const cell = s => s.replace(/\|/g, '\\|');
let md = `<!-- GENERATED by scripts/build.mjs from a11y/wcag-2.2-aa.json. Edit the JSON, not this file. -->\n# WCAG 2.2 AA pass criteria\n\n${wcag.standard}\n\n## A component passes when\n\n${wcag.passes.map(s => `- ${s}`).join('\n')}\n\n## Baselines\n\n`;
for (const b of Object.values(wcag.baselines)) md += `- **${b.label}:** ${b.criteria.map(id => `${id} ${crit.get(id).name}`).join(' · ')}\n`;
md += `\n## Criteria\n`;
for (const pr of ['Perceivable', 'Operable', 'Understandable', 'Robust']) {
  md += `\n### ${pr}\n\n| Criterion | Level | Passes when | How to test | Decided by |\n|---|---|---|---|---|\n`;
  for (const c of wcag.criteria.filter(c => c.principle === pr)) md += `| ${c.id} ${c.name} | ${c.level} | ${cell(c.passes)} | ${cell(c.test)} | ${cell(decidedBy(c.id))} |\n`;
}
md += `\n## By component\n\nEach component meets its baseline plus these rules. The same text is on the component's page in Figma, under “Passes WCAG 2.2 AA when”.\n`;
for (const [name, c] of Object.entries(wcag.components)) {
  md += `\n### ${name}\n\nBaseline: ${wcag.baselines[c.baseline].label.toLowerCase()}.\n\n`;
  for (const [id, rule] of c.rules) md += `- **${id} ${crit.get(id).name} (${crit.get(id).level}):** ${rule}\n`;
}
writeFileSync(p('docs/wcag-2.2-aa.md'), md);
console.log(`wcag: ${wcag.criteria.length} criteria · ${Object.keys(wcag.components).length} components · docs/wcag-2.2-aa.md written`);

// ---- Claude plugin references stay in sync with the sources ----
const ref = p('plugins/claude/state-complete-ds/skills/state-complete-design-system/references');
copyFileSync(p('docs/wcag-2.2-aa.md'), join(ref, 'wcag-2.2-aa.md'));
copyFileSync(p('tokens/tokens.json'), join(ref, 'tokens.json'));
copyFileSync(p('icons/icons.json'), join(ref, 'icons.json'));
for (const f of ['bundle.js', 'bundle.css', 'index.d.ts']) copyFileSync(p('packages/react/src', f), join(ref, f));
copyFileSync(p('docs/brand-book.md'), join(ref, 'brand-book.md'));
const comps = readdirSync(p('docs/components')).filter(f => f.endsWith('.md')).sort();
writeFileSync(join(ref, 'components.md'), '# Component guidelines\n\n' + comps.map(f => readFileSync(p('docs/components', f), 'utf8').replace(/^# /m, '## ')).join('\n'));

console.log(`tokens.css: ${tokens.color.tokens.length} colors × ${themes.length} themes · icons: ${Object.keys(icons).length} · plugin references synced`);

// ---- Figma Token Sync plugin: code.js = sync-core.js + main.js ----
const ts = p('plugins/figma/token-sync');
const core = readFileSync(join(ts, 'sync-core.js'), 'utf8').split('\nif (typeof module')[0];
writeFileSync(join(ts, 'code.js'), '// GENERATED by scripts/build.mjs from sync-core.js + main.js. Do not edit.\n' + core + '\n' + readFileSync(join(ts, 'main.js'), 'utf8'));
console.log('token-sync plugin: code.js built');
