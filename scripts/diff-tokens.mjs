// Human-readable diff of two tokens.json files, for pull-request review.
// Usage: node scripts/diff-tokens.mjs <old.json> <new.json>
// With no arguments it compares tokens/tokens.json against the last commit (git show HEAD:...).
// In CI the output goes to the job summary, so reviewers see token changes without reading JSON.
import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

const [a, b] = process.argv.slice(2);
const load = p => JSON.parse(readFileSync(p, 'utf8'));
let oldT, newT;
if (a && b) { oldT = load(a); newT = load(b); }
else {
  const base = process.env.BASE_REF ? `origin/${process.env.BASE_REF}` : 'HEAD';
  try { oldT = JSON.parse(execSync(`git show ${base}:tokens/tokens.json`, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })); }
  catch { console.log('No earlier tokens.json to compare with.'); process.exit(0); }
  newT = load('tokens/tokens.json');
}

const flat = t => {
  const out = {};
  for (const c of t.color?.tokens ?? []) {
    if (typeof c.value === 'string') out[`color ${c.name}`] = c.value;
    else for (const [th, v] of Object.entries(c.value)) out[`color ${c.name} (${th})`] = v;
  }
  for (const fam of ['spacing', 'radius', 'shadow', 'size']) for (const x of t[fam]?.tokens ?? []) {
    if (typeof x.value === 'string') out[`${fam} ${x.name}`] = x.value;
    else for (const [th, v] of Object.entries(x.value)) out[`${fam} ${x.name} (${th})`] = v;
  }
  for (const g of t.type?.groups ?? []) for (const s of g.styles) out[`type ${s.name}`] = `${s.fontSize}/${s.lineHeight} ${s.fontWeight}${s.letterSpacing ? ' ' + s.letterSpacing : ''}`;
  for (const f of t.type?.fonts ?? []) out[`font ${f.family} ${f.file}`] = f.weight;
  return out;
};
const A = flat(oldT), B = flat(newT);
const rows = [];
for (const k of new Set([...Object.keys(A), ...Object.keys(B)])) {
  if (!(k in A)) rows.push(`| Added | \`${k}\` | | \`${B[k]}\` |`);
  else if (!(k in B)) rows.push(`| **Removed** | \`${k}\` | \`${A[k]}\` | |`);
  else if (String(A[k]).toLowerCase() !== String(B[k]).toLowerCase()) rows.push(`| Changed | \`${k}\` | \`${A[k]}\` | \`${B[k]}\` |`);
}
if (!rows.length) { console.log('### Tokens\nNo token value changes.'); process.exit(0); }
const removed = rows.filter(r => r.startsWith('| **Removed')).length;
console.log(`### Tokens: ${rows.length} change${rows.length === 1 ? '' : 's'}${removed ? ` (${removed} removed: a breaking change, bump the major version)` : ''}\n`);
console.log('| | Token | Before | After |\n|---|---|---|---|\n' + rows.join('\n'));
