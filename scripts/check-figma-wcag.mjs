// Drift check: does the Figma file still say what a11y/wcag-2.2-aa.json says?
// Reads the WCAG 2.2 AA page and each component page over the Figma REST API and compares them
// with the same core the Token Sync plugin uses. Needs a FIGMA_TOKEN (read-only personal access
// token with file content read scope); without one it prints a notice and exits 0.
//
// Usage: FIGMA_TOKEN=... node scripts/check-figma-wcag.mjs [--event pull_request|push] [--tree F]
//   --event pull_request  warn only: Figma is rebuilt after merge, so a PR that changes a rule
//                         is expected to differ
//   --event push          (main) fail, unless this push changed a11y/wcag-2.2-aa.json
//                         (set WCAG_JSON_CHANGED=true): then warn once, and the next push fails
//   (no --event)          report only, exit 0 (local runs)
//   --tree F              compare against a saved node tree (JSON array of pages) instead of the API
import { readFileSync, appendFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const FILE_KEY = process.env.FIGMA_FILE_KEY || 'YljESe4JWBm9RjhHxKZGHQ';
const require = createRequire(import.meta.url);
const core = require('../plugins/figma/token-sync/wcag-core.js');
const json = JSON.parse(readFileSync(new URL('../a11y/wcag-2.2-aa.json', import.meta.url), 'utf8'));
const args = process.argv.slice(2);
const arg = name => (args.includes(name) ? args[args.indexOf(name) + 1] : null);
const event = arg('--event');
const treeFile = arg('--tree');
const jsonChanged = process.env.WCAG_JSON_CHANGED === 'true';
const summary = s => { if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, s + '\n'); console.log(s); };
const FIX = 'pull the repo, run `node scripts/build.mjs`, then in Figma run **Token Sync → Compare criteria → Rebuild changed sections**. Don’t edit the sections in Figma by hand: the JSON is the source of truth.';

async function api(path) {
  const r = await fetch('https://api.figma.com/v1' + path, { headers: { 'X-Figma-Token': process.env.FIGMA_TOKEN } });
  if (!r.ok) throw new Error(`Figma API ${r.status} on ${path}: ${(await r.text()).slice(0, 200)}`);
  return r.json();
}

let pages;
if (treeFile) pages = JSON.parse(readFileSync(treeFile, 'utf8'));
else {
  if (!process.env.FIGMA_TOKEN) {
    summary('### WCAG criteria in Figma\n\nSkipped: there is no `FIGMA_TOKEN` secret, so CI can’t read the Figma file. Add a read-only Figma token as a repository secret named `FIGMA_TOKEN` to turn this check on. On pull requests from forks, GitHub never shares secrets, so it is always skipped there.');
    console.log('::notice::Figma WCAG drift check skipped: no FIGMA_TOKEN secret.');
    process.exit(0);
  }
  const top = await api(`/files/${FILE_KEY}?depth=1`);
  const wanted = top.document.children.filter(p => p.name === core.WCAG_REF_PAGE || json.components[p.name]);
  const nodes = await api(`/files/${FILE_KEY}/nodes?ids=${wanted.map(p => encodeURIComponent(p.id)).join(',')}`);
  pages = wanted.map(p => nodes.nodes[p.id].document);
}

const changes = core.wcagCompare(core.wcagModel(json), core.wcagReadTree(pages, json));
if (!changes.length) {
  summary(`### WCAG criteria in Figma\n\n✅ Figma matches \`a11y/wcag-2.2-aa.json\`: the reference page and ${Object.keys(json.components).length} component sections.`);
  process.exit(0);
}

const where = [...new Set(changes.map(c => c.where))];
const cell = s => String(s ?? '—').replace(/\|/g, '\\|').replace(/\n/g, ' ').slice(0, 140);
const table = `| Where | What | Figma | JSON |\n|---|---|---|---|\n` +
  changes.slice(0, 60).map(c => `| ${cell(c.where)} | ${cell(c.kind + ' · ' + c.field)} | ${cell(c.have)} | ${cell(c.want)} |`).join('\n') +
  (changes.length > 60 ? `\n\n…and ${changes.length - 60} more.` : '');
const found = `${changes.length} difference(s) in ${where.length} section(s): ${where.join(', ')}.`;

let fail = false, headline, why;
if (event === 'pull_request') {
  headline = '⚠️ Warning only (pull request)';
  why = 'This check never fails a pull request. Figma is rebuilt from the JSON **after** merging, so a pull request that changes a rule is expected to differ from Figma until then. If this pull request doesn’t touch `a11y/wcag-2.2-aa.json`, the difference was already on `main`, and the next push to `main` will fail until it is fixed.';
} else if (event === 'push' && jsonChanged) {
  headline = '⚠️ Warning, not failing this push';
  why = 'This push changed `a11y/wcag-2.2-aa.json`, and Figma can only be rebuilt after the change is on `main`, so a difference is expected right now. Rebuild Figma before the next push: **the next push to `main` fails if Figma still differs.**';
} else if (event === 'push') {
  fail = true;
  headline = '❌ Failing: Figma and the JSON have drifted apart';
  why = 'This push didn’t change `a11y/wcag-2.2-aa.json`, so the difference isn’t a rule change waiting to be applied. Either a section was edited by hand in Figma, or an earlier rule change was merged and never rebuilt. `main` stays red until Figma matches the JSON again, because a design file that says something different from the repo means designers and engineers are working from different rules.';
} else {
  headline = 'Report only (local run)';
  why = 'Run in CI with `--event pull_request` or `--event push` to warn or fail.';
}

summary(`### WCAG criteria in Figma\n\n**${headline}.** ${found}\n\n**Why:** ${why}\n\n**To fix:** ${FIX}\n\n${table}`);
const plain = s => s.replace(/\*\*|`/g, '');
console.log(`::${fail ? 'error' : 'warning'} title=WCAG criteria in Figma::${plain(headline)}. ${plain(found)} ${plain(why)}`);
process.exit(fail ? 1 : 0);
