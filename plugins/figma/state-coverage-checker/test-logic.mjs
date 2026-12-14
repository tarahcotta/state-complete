// Unit tests for src/logic.ts. Run: node test-logic.mjs
// The fixtures copy the property names and values of real sets in the State-Complete Components Kit.
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const here = dirname(fileURLToPath(import.meta.url));
const out = await build({ entryPoints: [join(here, 'src/logic.ts')], bundle: true, format: 'esm', write: false, platform: 'node' });
const L = await import('data:text/javascript,' + encodeURIComponent(out.outputFiles[0].text));
let fails = 0;
const eq = (a, b, m) => { const ok = JSON.stringify(a) === JSON.stringify(b); console.log((ok ? 'ok   ' : 'FAIL ') + m + (ok ? '' : `\n     got ${JSON.stringify(a)}\n     want ${JSON.stringify(b)}`)); if (!ok) fails++; };

// Build a set from property options; `skip` drops combinations; `desc` writes descriptions.
let n = 0;
function makeSet(name, props, { skip = () => false, desc = () => 'Shown when the pointer rests on it; must differ from default.', look = () => String(++n) } = {}) {
  const combos = props.reduce((acc, p) => acc.flatMap(c => p.values.map(v => ({ ...c, [p.name]: v }))), [{}]);
  const variants = combos.filter(c => !skip(c)).map(c => {
    const vname = Object.entries(c).map(([k, v]) => `${k}=${v}`).join(', ');
    return { id: 'v' + (++n), name: vname, props: c, description: desc(c, vname), look: look(c) };
  });
  return { id: 's-' + name, name, props, variants, remote: false };
}
const S = (r, st) => r.states.find(s => s.state === st);
const statuses = r => Object.fromEntries(r.states.map(s => [s.state, s.status]));
const M = L.emptyMapping();

// Button: Type × State (Default, Hover, Pressed, Focus, Disabled, Loading). No data states.
const button = makeSet('Button', [{ name: 'Type', values: ['Primary', 'Secondary', 'Danger'] }, { name: 'State', values: ['Default', 'Hover', 'Pressed', 'Focus', 'Disabled', 'Loading'] }]);
let r = L.analyze(button, M, {});
eq(statuses(r), { default: 'present', hover: 'present', pressed: 'present', focus: 'present', disabled: 'present', loading: 'present', empty: 'missing', error: 'missing', partial: 'missing', success: 'missing' }, 'Button: six states present, four data states missing');
eq([r.covered, r.applicable, r.open], [6, 10, 4], 'Button: 6 of 10 covered, 4 open');
r = L.analyze(button, M, { empty: { reason: 'Holds no data', by: 'T', at: '' }, partial: { reason: 'Holds no data', by: 'T', at: '' } });
eq([S(r, 'empty').status, r.covered, r.applicable, r.open], ['na', 6, 8, 2], 'N/A removes a state from the denominator and from open');

// Holes: Danger has no Hover.
r = L.analyze(makeSet('Button', button.props, { skip: c => c.Type === 'Danger' && c.State === 'Hover' }), M, {});
eq([S(r, 'hover').status, S(r, 'hover').holes], ['partial', ['Type=Danger']], 'hole: Hover is partial, missing for Type=Danger');
r = L.analyze(makeSet('Button', button.props, { skip: c => c.Type === 'Danger' && c.State === 'Hover' }), M, { 'hover@Type=Danger': { reason: 'Danger is touch only', by: 'T', at: '' } });
eq([S(r, 'hover').status, S(r, 'hover').holesNA.length], ['present', 1], 'hole marked N/A: Hover counts as present');

// Text field: Filled and Read-only are real variants but not states.
const tf = makeSet('Text field', [{ name: 'State', values: ['Default', 'Hover', 'Focus', 'Filled', 'Error', 'Disabled', 'Read-only'] }]);
r = L.analyze(tf, M, {});
eq([r.unmapped, r.others], [[], ['State=Filled', 'State=Read-only']], 'Text field: Filled and Read-only are Other, not unmapped');
eq(S(r, 'default').status, 'present', 'Text field: Filled is not mistaken for a missing default');

// Checkbox: Indeterminate on the Value property is the Partial state.
const cb = makeSet('Checkbox', [{ name: 'Value', values: ['Unchecked', 'Checked', 'Indeterminate'] }, { name: 'State', values: ['Default', 'Hover', 'Focus', 'Disabled'] }]);
r = L.analyze(cb, M, {});
eq([S(r, 'partial').status, S(r, 'partial').via], ['present', ['Value=Indeterminate']], 'Checkbox: Value=Indeterminate counts as Partial');
eq(S(r, 'default').via, ['State=Default'], 'Checkbox: default comes from the State property, not from Unchecked');

// Table: Layout × State with only Wide fully drawn; Sorted and Selected are Other.
const table = makeSet('Table', [{ name: 'Layout', values: ['Wide', 'Scroll', 'Stacked'] }, { name: 'State', values: ['Default', 'Sorted', 'Selected', 'Loading', 'Empty'] }],
  { skip: c => c.Layout !== 'Wide' && c.State !== 'Default', desc: (c, vn) => `Table — ${c.State}.` });
r = L.analyze(table, M, {});
eq([S(r, 'loading').status, S(r, 'loading').holes], ['partial', ['Layout=Scroll', 'Layout=Stacked']], 'Table: Loading drawn for Wide only');
eq(r.noReason.length, 7, 'Table: "Table — Default." only restates the name, so no reason');

// Team naming: unknown values are unmapped until the team maps them.
const team = makeSet('Chip', [{ name: 'Interaction', values: ['Idle', 'Mouse', 'Keyboard', 'Greyed'] }]);
r = L.analyze(team, M, {});
eq(r.unmapped.map(u => u.value), ['Mouse', 'Keyboard', 'Greyed'], 'team names: unknown values on a state-named property are unmapped');
eq(S(r, 'default').via, ['Interaction=Idle'], 'team names: an unmapped value never counts as the resting variant');
r = L.analyze(team, { ...M, values: { mouse: 'hover', keyboard: 'focus', greyed: 'disabled' } }, {});
eq([S(r, 'hover').status, S(r, 'focus').status, S(r, 'disabled').status, r.unmapped.length], ['present', 'present', 'present', 0], 'team mapping turns them into states');
eq(L.analyze(makeSet('Tab', [{ name: 'State', values: ['Default', 'Active'] }]), { ...M, values: { active: 'other' } }, {}).states.find(s => s.state === 'pressed').status, 'missing', 'team can remap Active (tabs: selected) away from Pressed');

// Boolean variant properties.
r = L.analyze(makeSet('Row', [{ name: 'Is busy', values: ['false', 'true'] }, { name: 'Disabled', values: ['False', 'True'] }]), { ...M, values: { busy: 'loading' } }, {});
eq([S(r, 'loading').status, S(r, 'disabled').status, S(r, 'default').status], ['present', 'present', 'present'], 'boolean properties: Is busy=true → Loading, Disabled=True → Disabled');

// Ignored properties: Size=Default is not the default state, and a set with no state property says so.
r = L.analyze(makeSet('Avatar', [{ name: 'Size', values: ['Default', 'Large'] }]), M, {});
eq([S(r, 'default').via, S(r, 'hover').status], [['every variant (no state property found)'], 'missing'], 'no state property: default is implicit, the rest missing');

// A lone component (no variants).
r = L.analyze({ id: 'c', name: 'Divider', props: [], variants: [{ id: 'c', name: 'Divider', props: {}, description: '', look: 'x' }], remote: false }, M, {});
eq([S(r, 'default').status, r.open, r.noReason[0].why], ['present', 9, 'empty'], 'lone component: default only, empty description');

// Lookalikes: Hover renders identically to Default.
r = L.analyze(makeSet('Link', [{ name: 'State', values: ['Default', 'Hover', 'Focus'] }], { look: c => (c.State === 'Focus' ? 'b' : 'a') }), M, {});
eq(r.lookalikes.map(l => l.state), ['hover'], 'lookalike: Hover identical to Default is flagged; Focus is not');

// Reasons.
eq(L.hasReason('Primary button — Hover. Pointer only. Never the only affordance: touch has no hover.', 'Button', ['Primary', 'Hover']), 'ok', 'reason: the kit’s Button description counts');
eq(L.hasReason('Checkbox — Unchecked, Default.', 'Checkbox', ['Unchecked', 'Default']), 'restates', 'reason: restating the name does not count');
eq(L.hasReason('  ', 'X', []), 'empty', 'reason: blank is empty');

// Mapping file.
const mj = L.mappingToJSON({ values: { mouse: 'hover', bogus: 'nope' }, ignoreProps: ['Size'] });
eq(L.mappingFromJSON(mj), { values: { mouse: 'hover' }, ignoreProps: ['size'] }, 'mapping JSON round trip drops unknown targets');
let threw = false; try { L.mappingFromJSON('{"a":1}') } catch { threw = true }
eq(threw, true, 'mapping import rejects other JSON');

// Markdown.
const md = L.markdown([L.analyze(button, M, { empty: { reason: 'Holds no data', by: 'T', at: '' } })], 'Kit', '2026-12-14').split('\n');
eq(md.slice(0, 6), ['# State coverage: Kit', '', 'Checked 2026-12-14. 1 component set.', '', '| Component | Covered | Open | No reason |', '|---|---|---|---|'], 'markdown header');
eq(md.includes('- – Not applicable: **Empty**. Holds no data'), true, 'markdown keeps the N/A reason');
console.log(fails ? `${fails} failed` : 'all passed'); process.exit(fails ? 1 : 0);
