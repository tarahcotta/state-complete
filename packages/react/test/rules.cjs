// Run: npm i --no-save --prefix packages/react/test react@18 react-dom@18 axe-core@4 playwright-core@1 && node packages/react/test/rules.cjs
// Rules that the Figma kit, the docs and the code all state. Each one contradicted another source once (audit, 30 Dec 2026).
const path = require('path');
const { chromium } = require('playwright-core');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const SMALL = ['a[href]', 'button', 'select', 'input:not([type="checkbox"]):not([type="radio"])', 'textarea', '.sk-check', '.sk-radio', '.sk-toggle', '[role="option"]', '[role^="menuitem"]', '[role="tab"]', 'summary'].join(',');

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--allow-file-access-from-files'] });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  page.setDefaultTimeout(5000);
  const ev = (fn, arg) => page.evaluate(fn, arg);

  // ---- Touch: every target at least 44px, on every component of the two test pages
  const small = sel => ev(sel => {
    document.documentElement.dataset.size = 'touch';
    document.querySelectorAll('[data-size]').forEach(e => { if (e !== document.documentElement) e.dataset.size = 'touch'; });
    const bad = {};
    document.querySelectorAll(sel).forEach(el => {
      if (!/(^|\s)sk-/.test(el.className) || (el.matches('.sk-field__input') && !el.closest('.sk-field__control'))) return; // the page's own test buttons
      if (!el.getClientRects().length || el.closest('[inert], .sk-shell__skip')) return;
      const t = el.closest('.sk-toggle, .sk-select .sk-field__control, .sk-textarea__control') || (el.matches('.sk-field__input') ? el.closest('.sk-field__control') : null) || el;
      let { width: w, height: h } = t.getBoundingClientRect();
      const after = getComputedStyle(el, '::after');
      if (after.content !== 'none' && after.position === 'absolute' && after.inset === '0px') { const c = el.offsetParent && el.closest('li, .sk-grid__card'); if (c) ({ width: w, height: h } = c.getBoundingClientRect()); }
      if (w < 43.9 || h < 43.9) { const k = (el.className || el.tagName) + ' ' + Math.round(w) + 'x' + Math.round(h); bad[k] = (bad[k] || 0) + 1; }
    });
    return Object.entries(bad).map(([k, n]) => k + ' (' + n + ')');
  }, sel);
  for (const f of ['index.html', 'more.html']) {
    await page.goto('file://' + path.join(__dirname, f)); await page.waitForSelector('.sk-btn'); await page.waitForTimeout(300);
    const bad = await small(SMALL);
    ok(!bad.length, `Touch: every target in ${f} is at least 44×44${bad.length ? ': ' + bad.join(', ') : ''}`);
  }

  // ---- The sticky checkbox column and the sticky name column meet, in every size
  await page.goto('file://' + path.join(__dirname, 'index.html')); await page.waitForSelector('.sk-table--scroll.has-check');
  for (const size of ['sm', 'md', 'lg', 'touch']) {
    const gaps = await ev(size => { document.documentElement.dataset.size = size; return [...document.querySelectorAll('.sk-table--scroll.has-check')].filter(t => t.getClientRects().length).map(t => { const c = t.querySelector('tbody .sk-table__check'), n = t.querySelector('tbody .is-first'); return [c.getBoundingClientRect().width, parseFloat(getComputedStyle(n).left)].map(Math.round); }); }, size);
    ok(gaps.length && gaps.every(g => g[0] === g[1]), `Table scroll: no gap between the pinned columns in ${size} (${JSON.stringify(gaps)})`);
  }

  // ---- The rest, on a page of its own
  await ev(() => {
    delete document.documentElement.dataset.size;
    document.body.innerHTML = '<div id="r"></div>';
    const h = React.createElement, K = StateKit, log = window.log = [], n = () => {};
    function Save() { const s = React.useState(false); return h(K.Button, { loading: s[0], onClick: () => s[1](true) }, s[0] ? 'Saving…' : 'Save all changes'); }
    function Dlg(p) { return h(K.Modal, Object.assign({ open: window.dlg === p.k, title: p.k, onClose: r => log.push(p.k + ':' + r) }, p.p), p.children); }
    const root = ReactDOM.createRoot(document.getElementById('r'));
    window.draw = () => root.render(h('div', null,
      h('div', { id: 'sv' }, h(Save)),
      h('div', { id: 'tg' }, h(K.Toggle, { label: 'Digest', description: 'Weekly email', onChange: v => log.push('t:' + v) })),
      h('div', { id: 'tgd' }, h(K.Toggle, { label: 'Locked', defaultChecked: true, disabled: true, onChange: () => log.push('disabled') })),
      h('div', { id: 'rg' }, h(K.RadioGroup, { label: 'Plan', error: 'Choose a plan', options: [{ value: 'a', label: 'Free' }, { value: 'b', label: 'Pro' }] })),
      h('div', { id: 'tf' }, h(K.TextField, { label: 'Email', error: 'Enter an email like name@example.com' })),
      h('div', { id: 'tfo' }, h(K.TextField, { label: 'Email', error: 'Error: typed by hand' })),
      h('div', { id: 'ro' }, h(K.TextField, { label: 'Email', readOnly: true, defaultValue: 'a@b.co' })),
      h('div', { id: 'pg' }, h(K.Pagination, { page: 2, pageCount: 5, onChange: n })),
      h('div', { id: 'pb' }, h(K.ProgressBar, { label: 'Import', value: 60, status: 'error', error: 'Row 41 has no email.' })),
      h('div', { id: 'al' }, h(K.Alert, { tone: 'warning', title: 'Card expires soon' }, 'x')),
      h(K.NotificationStack, null, h(K.Notification, { type: 'error', title: 'Couldn’t upload', onDismiss: n }), h(K.Notification, { type: 'undo', title: 'Moved', onDismiss: n })),
      h(Dlg, { k: 'plain', p: { footer: h(K.Button, null, 'Got it') } }, 'Text'),
      h(Dlg, { k: 'form' }, h(K.TextField, { label: 'Name' })),
      h(Dlg, { k: 'danger', p: { footer: h(K.Button, { variant: 'danger' }, 'Delete') } }, 'Text'),
      h(Dlg, { k: 'forced', p: { closeOnBackdrop: true } }, h(K.TextField, { label: 'Name' }))));
    window.draw();
  });
  await page.waitForTimeout(200);
  const css = (s, p) => ev(([s, p]) => getComputedStyle(document.querySelector(s))[p], [s, p]);
  const token = t => ev(t => { const d = document.createElement('i'); d.style.color = 'var(' + t + ')'; document.body.append(d); const c = getComputedStyle(d).color; d.remove(); return c; }, t);

  await page.click('#tg .sk-toggle__desc'); await page.click('#tg .sk-toggle__track');
  ok((await ev(() => log.join())) === 't:true,t:false', 'Toggle: the row and the switch each flip it exactly once');
  const rest = await css('#tgd .sk-toggle__track', 'backgroundColor');
  await page.click('#tgd .sk-toggle__label', { force: true }); await page.hover('#tgd .sk-toggle__track', { force: true }); await page.waitForTimeout(250);
  ok((await css('#tgd .sk-toggle__track', 'backgroundColor')) === rest && !(await ev(() => log.includes('disabled'))), 'Toggle: a disabled switch that is on ignores hover and clicks');
  ok((await ev(() => [...document.querySelectorAll('#rg .sk-radio__dot')].map(e => getComputedStyle(e).borderColor).join('|'))) === [0, 0].fill(await token('--border-default')).join('|'), 'RadioGroup: an error leaves the rings neutral');
  ok((await page.textContent('#rg .sk-field__help')) === 'Error: Choose a plan' && (await page.textContent('#tf .sk-field__help')) === 'Error: Enter an email like name@example.com', 'Fields: error messages start with "Error:"');
  ok((await page.textContent('#tfo .sk-field__help')) === 'Error: typed by hand', 'Fields: "Error:" is not doubled');
  ok((await css('#ro .sk-field__control', 'borderTopColor')) === await token('--border-default'), 'TextField: a read-only field keeps a visible outline');
  ok((await css('#pg [aria-current]', 'backgroundColor')) === await token('--bg-accent'), 'Pagination: the current page is a filled accent');
  ok((await css('#pb .sk-progress__fill', 'backgroundColor')) === await token('--text-danger'), 'ProgressBar: errors use text-danger, not the destructive fill');
  ok(await ev(() => document.querySelector('#al [role="status"]') && document.querySelector('.sk-toast--error').getAttribute('role') === 'alert' && !document.querySelector('.sk-toast--undo').hasAttribute('role')), 'Alert warning is polite; only error toasts are role="alert"');
  const before = await ev(() => document.querySelector('#sv button').getBoundingClientRect().width); await page.click('#sv button');
  ok(Math.abs(await ev(() => document.querySelector('#sv button').getBoundingClientRect().width) - before) < 0.5 && (await page.textContent('#sv button')) === 'Saving…', 'Button: swapping the label while loading keeps the width');
  for (const [k, closes] of [['plain', true], ['form', false], ['danger', false], ['forced', true]]) {
    await ev(k => { log.length = 0; window.dlg = k; window.draw(); }, k); await page.waitForTimeout(100); await page.mouse.click(5, 5);
    ok((await ev(() => log.join())) === (closes ? k + ':backdrop' : ''), `Modal: the backdrop ${closes ? 'closes' : 'does not close'} a ${k} dialog`);
  }

  // ---- Combobox in a form: Save stops while the text matches no option, and the form can tell that from a blank
  await ev(() => {
    document.body.innerHTML = '<div id="f"></div>';
    const h = React.createElement, K = StateKit; window.saves = 0; window.calls = [];
    const opts = [{ value: 'cai', label: 'Cairo' }, { value: 'osl', label: 'Oslo' }];
    ReactDOM.createRoot(document.getElementById('f')).render(h('form', { onSubmit: e => { e.preventDefault(); window.saves++; } },
      h(K.Button, { type: 'submit' }, 'Save'), // above the field, so the open list doesn't cover it
      h(K.Combobox, { label: 'City', optional: true, options: opts, onChange: (v, o, info) => window.calls.push([v, info ? info.unmatched : null]) })));
  });
  const city = page.locator('#f input'), save = page.locator('#f button[type=submit]');
  const seen = () => ev(() => { const r = [window.saves, JSON.stringify(window.calls)]; window.saves = 0; window.calls = []; return r.join(' '); });
  await save.click();
  ok((await seen()) === '1 []', 'Combobox form: an optional field left blank saves');
  await city.fill('Porto'); await save.click(); await page.waitForTimeout(100);
  ok((await seen()) === '0 [[null,"Porto"]]', 'Combobox form: Save stops on unknown text, and onChange names the text');
  ok(await city.evaluate(e => document.activeElement === e && e.value === 'Porto'), 'Combobox form: the stopped Save moves focus to the field and keeps the text');
  await save.click(); await page.waitForTimeout(100);
  ok((await seen()) === '0 []', 'Combobox form: a second Save still stops, and nothing is reported twice');
  await city.fill('Lima'); await city.press('Enter'); await page.waitForTimeout(100);
  ok((await seen()) === '0 [[null,"Lima"]]' && (await city.getAttribute('aria-invalid')) === 'true', 'Combobox form: Enter does not submit unknown text');
  await city.fill(''); await save.click();
  ok((await seen()) === '1 [[null,null]]', 'Combobox form: clearing the text reports a blank and Save works again');
  await city.fill('oslo'); await city.press('Enter');
  ok((await seen()) === '0 [["osl",null]]', 'Combobox form: Enter on an exact match chooses it');
  await city.press('Enter');
  ok((await seen()) === '1 []', 'Combobox form: the next Enter submits');
  await browser.close(); console.log(fails ? fails + ' failed' : 'all passed'); process.exit(fails ? 1 : 0);
})();
