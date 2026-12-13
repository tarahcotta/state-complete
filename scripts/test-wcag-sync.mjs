// Unit tests for the WCAG sync core: a Figma-shaped tree built from the JSON must compare clean,
// and each kind of drift (edited rule, missing section, extra criterion, reordered rows,
// edited reference row) must be reported.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const core = require('../plugins/figma/token-sync/wcag-core.js');
const json = JSON.parse(readFileSync(new URL('../a11y/wcag-2.2-aa.json', import.meta.url), 'utf8'));
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('FAIL ' + m); } };
const T = s => ({ type: 'TEXT', name: s, characters: s });
const F = (name, children) => ({ type: 'FRAME', name, children });

// A tree with the same names and text order as the Figma builders produce.
function treeFrom(model) {
  const pages = Object.entries(model.pages).map(([name, p]) => ({ name, children: [F(name + ' — State matrix', [
    F('Header', [T('COMPONENT'), T(name)]),
    F(core.WCAG_ROW, [T('ACCESSIBILITY'), T('Passes WCAG 2.2 AA when'), T(p.baseline), F('Criteria', p.rows.map(r => F('Criterion / ' + r.id, [T(r.code), T(r.name), T(r.rule)])))]),
  ])] }));
  const R = model.reference;
  pages.push({ name: core.WCAG_REF_PAGE, children: [F(core.WCAG_REF_FRAME, [
    F('Header', [T('ACCESSIBILITY · WCAG 2.2 AA'), T('When a component passes WCAG 2.2 AA'), T(R.intro)]),
    F('How it works', [F('A component passes when', [T('A component passes when'), ...R.passes.map(T)]), ...R.baselines.map(b => F(b.title, [T(b.title), ...b.lines.map(T)]))]),
    F('Criteria', [F('Row / Header', [T('Criterion')]), ...R.rows.map(r => F('Row / ' + r.id, [F('Criterion', [T(r.code), T(r.name)]), T(r.passes), T(r.test), T(r.decidedBy)]))]),
  ])] });
  return pages;
}
const clone = o => JSON.parse(JSON.stringify(o));

ok(core.wcagValidate(json).length === 0, 'the JSON validates');
const model = core.wcagModel(json);
ok(Object.keys(model.pages).length === Object.keys(json.components).length, 'a model page per component');
ok(model.reference.rows.length === json.criteria.length, 'a reference row per criterion');
ok(model.pages.Button.baseline.startsWith('Baseline · every interactive component: 1.4.1 · 1.4.3'), 'baseline line format');
ok(core.wcagDecidedBy(json, '1.4.3').startsWith('every component (baseline)'), 'shared criteria read as every component');

const tree = treeFrom(model);
ok(core.wcagCompare(model, core.wcagReadTree(tree, json)).length === 0, 'a tree built from the JSON compares clean');

let t = clone(tree); t.find(p => p.name === 'Button').children[0].children[1].children[3].children[0].children[2].characters = 'Edited in Figma';
let ch = core.wcagCompare(model, core.wcagReadTree(t, json));
ok(ch.length === 1 && ch[0].where === 'Button' && ch[0].field === '1.1.1 rule', 'detects a rule edited in Figma');

t = clone(tree); t.find(p => p.name === 'Toggle').children[0].children.pop();
ch = core.wcagCompare(model, core.wcagReadTree(t, json));
ok(ch.length === 1 && ch[0].kind === 'missing' && ch[0].field === 'section', 'detects a missing section');

t = clone(tree); t.find(p => p.name === 'Tabs').children[0].children[1].children[3].children.push(F('Criterion / 2.5.8', [T('2.5.8 · AA'), T('Target Size (Minimum)'), T('Added in Figma')]));
ch = core.wcagCompare(model, core.wcagReadTree(t, json));
ok(ch.length === 1 && ch[0].kind === 'extra', 'detects a criterion that exists only in Figma');

t = clone(tree); const rows = t.find(p => p.name === 'Calendar').children[0].children[1].children[3].children; rows.push(rows.shift());
ch = core.wcagCompare(model, core.wcagReadTree(t, json));
ok(ch.length === 1 && ch[0].field === 'order', 'detects reordered rows');

t = clone(tree); t.find(p => p.name === core.WCAG_REF_PAGE).children[0].children[2].children[1].children[1].characters = 'Edited';
ch = core.wcagCompare(model, core.wcagReadTree(t, json));
ok(ch.length === 1 && ch[0].where === core.WCAG_REF_PAGE && ch[0].field === '1.1.1 passes', 'detects an edited reference row');

t = clone(tree).filter(p => p.name !== 'Icons');
ch = core.wcagCompare(model, core.wcagReadTree(t, json));
ok(ch.length === 1 && ch[0].kind === 'no-page', 'reports a component with no page');

const bad = clone(json); bad.components.Button.rules.push(['9.9.9', 'x']);
ok(core.wcagValidate(bad).some(p => p.includes('9.9.9')), 'validation catches an unknown criterion');

if (fails) { console.log(`${fails} WCAG sync test(s) failed`); process.exit(1); }
console.log('wcag sync: all tests passed');
