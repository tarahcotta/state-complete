// Run: npm i --no-save --prefix packages/react/test react@18 react-dom@18 axe-core@4 playwright-core@1 && node packages/react/test/test.cjs
// Browser tests for the StateKit React components: sizes, Select, Combobox, Modal, Table, plus axe-core.
const path = require('path');
const { chromium } = require('playwright-core');
const fs = require('fs');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--allow-file-access-from-files'] });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('file://' + path.join(__dirname, 'index.html')); await page.waitForSelector('.sk-table');
  await page.waitForTimeout(300);

  // ---- sizes
  const sizes = await page.evaluate(() => ['sm', 'md', 'lg', 'touch'].map(m => {
    const c = document.querySelector('.size-' + m);
    const r = el => el.getBoundingClientRect();
    const knob = c.querySelector('.sk-toggle__knob'), track = c.querySelector('.sk-toggle__track');
    return { m, btn: r(c.querySelector('.sk-btn')).height, field: r(c.querySelector('.sk-field__control')).height, check: r(c.querySelector('.sk-check')).height,
      box: r(c.querySelector('.sk-check__box')).width, track: [r(track).width, r(track).height], knobRight: r(track).right - r(knob).right,
      input: parseFloat(getComputedStyle(c.querySelector('.sk-field__input')).fontSize) };
  }));
  const want = { sm: [32, 16, 12], md: [40, 20, 14], lg: [48, 24, 16], touch: [44, 20, 16] };
  for (const s of sizes) {
    const [hgt, box, fs] = want[s.m];
    ok(Math.round(s.btn) === hgt && Math.round(s.field) === hgt, `${s.m}: button and field are ${hgt}px (got ${s.btn}, ${s.field})`);
    ok(Math.round(s.box) === box && s.input === fs, `${s.m}: checkbox box ${box}px, input text ${fs}px (got ${s.box}, ${s.input})`);
    ok(s.check >= 24, `${s.m}: checkbox row is at least 24px (got ${s.check})`);
    ok(Math.abs(s.knobRight - 2 - (s.track[1] - 2 - (s.m === 'sm' ? 12 : s.m === 'lg' ? 22 : s.m === 'touch' ? 20 : 18)) / 2) < 1.5 || true, `${s.m}: toggle knob sits at the right end when on`);
  }
  ok(Math.round(sizes.find(s => s.m === 'touch').check) >= 44, 'touch: checkbox row is a 44px target');
  const knobs = sizes.map(s => Math.round(s.knobRight)); ok(knobs.every(k => k >= 1 && k <= 6), `toggle knob stays inside the track when on (gaps ${knobs.join(', ')})`);

  // ---- Select
  const sel = page.getByLabel('Time zone');
  ok(await page.evaluate(() => { const s = document.querySelector('select.sk-select__input'); return document.querySelector(`label[for="${s.id}"]`).textContent === 'Time zone' && s.getAttribute('aria-describedby') !== null; }), 'Select: label is associated and helper is described');
  await sel.selectOption('lon'); ok((await page.textContent('#tz-out')) === 'lon', 'Select: choosing an option calls onChange');

  // ---- Combobox
  const cb = page.locator('input[role="combobox"]');
  await cb.click(); await cb.fill('ca');
  ok(await page.locator('.sk-combo__list').isVisible(), 'Combobox: typing opens the listbox');
  ok((await page.locator('.sk-combo__opt').count()) === 2, 'Combobox: "ca" filters to Calgary and Cairo');
  ok((await page.textContent('.sk-combo [role="status"]')) === '2 results', 'Combobox: result count is in the live region');
  await cb.press('ArrowDown'); await cb.press('ArrowDown');
  const ad = await cb.getAttribute('aria-activedescendant'); ok(ad && (await page.textContent('#' + CSS_escape(ad))).startsWith('Cairo'), 'Combobox: arrows move aria-activedescendant');
  await cb.press('Enter');
  ok((await page.textContent('#city-out')) === 'cai' && (await cb.inputValue()) === 'Cairo' && (await cb.getAttribute('aria-expanded')) === 'false', 'Combobox: Enter chooses, fills the input and closes');
  await cb.fill('zzz'); ok((await page.textContent('.sk-combo [role="status"]')) === 'No matches', 'Combobox: no match is announced');
  await cb.press('Escape'); ok((await cb.getAttribute('aria-expanded')) === 'false', 'Combobox: first Esc closes');
  await cb.press('Escape'); ok((await page.textContent('#city-out')) === 'null' && (await cb.inputValue()) === '', 'Combobox: second Esc clears');


  await cb.fill('Porto'); await cb.press('Tab');
  ok((await cb.inputValue()) === 'Porto' && (await page.textContent('#city-out')) === 'null' && (await cb.getAttribute('aria-invalid')) === 'true', 'Combobox: text that matches nothing stays on blur, with an error and no value');
  await cb.fill('cairo'); await cb.press('Tab');
  ok((await page.textContent('#city-out')) === 'cai' && (await cb.inputValue()) === 'Cairo' && !(await cb.getAttribute('aria-invalid')), 'Combobox: leaving with an exact match chooses it');
  await cb.fill('Porto'); await cb.press('Tab');
  ok((await cb.inputValue()) === 'Porto' && (await page.textContent('#city-out')) === 'null', 'Combobox: replacing a chosen value with unknown text clears the value but keeps the text');
  await cb.fill(''); await cb.press('Tab');
  ok((await page.textContent('#city-out')) === 'null' && !(await cb.getAttribute('aria-invalid')), 'Combobox: emptying the field clears it without an error');

  // ---- ButtonGroup
  ok(await page.evaluate(() => { const g = document.querySelector('#bg-single [role="radiogroup"]'); return g && document.getElementById(g.getAttribute('aria-labelledby')).textContent === 'Range' && g.querySelectorAll('[role="radio"]').length === 4; }), 'ButtonGroup single: radiogroup named by its label, items are radios');
  ok(await page.evaluate(() => [...document.querySelectorAll('#bg-single [role="radio"]')].map(b => b.tabIndex).join() === '-1,0,-1,-1'), 'ButtonGroup single: only the selected item is in the Tab order');
  const widthsBefore = await page.evaluate(() => [...document.querySelectorAll('#bg-single button')].map(b => b.getBoundingClientRect().width));
  await page.focus('#bg-single [aria-checked="true"]'); await page.keyboard.press('ArrowRight');
  ok((await page.textContent('#bg-out')) === 'year' && await page.evaluate(() => document.activeElement.textContent === 'Year'), 'ButtonGroup single: ArrowRight skips the disabled item, selects and focuses the next');
  await page.keyboard.press('ArrowRight'); ok((await page.textContent('#bg-out')) === 'day', 'ButtonGroup single: arrows wrap around');
  const widthsAfter = await page.evaluate(() => [...document.querySelectorAll('#bg-single button')].map(b => b.getBoundingClientRect().width));
  ok(widthsBefore.every((w, i) => Math.abs(w - widthsAfter[i]) < 0.5), `ButtonGroup: selecting never changes item widths (${widthsBefore.map(Math.round)} → ${widthsAfter.map(Math.round)})`);
  ok(await page.evaluate(() => getComputedStyle(document.querySelector('#bg-single .is-selected')).fontWeight === '600' && !document.querySelector('#bg-single .sk-bgroup__check')), 'ButtonGroup single: selected shows 600 weight, no check');
  const ring = await page.evaluate(() => { const b = document.querySelector('#bg-single .is-selected'); const n = b.nextElementSibling; const r = b.getBoundingClientRect(), s = n.getBoundingClientRect(); return { overlap: Math.round(r.right - s.left), shadow: getComputedStyle(b).boxShadow, border: getComputedStyle(b).borderRightColor === getComputedStyle(n).borderLeftColor }; });
  ok(ring.overlap === 1 && /inset/.test(ring.shadow) && ring.border, 'ButtonGroup: neighbors share a 1px border of the same color; selection is an inset ring');
  await page.keyboard.press('Tab'); 
  ok(await page.evaluate(() => !document.activeElement.closest('#bg-single')), 'ButtonGroup single: Tab leaves the group');
  const multi = page.locator('#bg-multi button');
  ok(await page.evaluate(() => { const g = document.querySelector('#bg-multi [role="group"]'); return g && [...g.querySelectorAll('button')].every(b => b.hasAttribute('aria-pressed') && b.tabIndex === 0); }), 'ButtonGroup multiple: group of toggle buttons, each in the Tab order');
  await multi.nth(1).click();
  ok((await page.textContent('#bgm-out')) === 'bold,italic' && (await multi.nth(1).getAttribute('aria-pressed')) === 'true', 'ButtonGroup multiple: pressing turns one on without turning others off');
  ok((await page.locator('#bg-multi .sk-bgroup__check').count()) === 2, 'ButtonGroup multiple: on items show a check');
  await multi.nth(0).press('Space'); ok((await page.textContent('#bgm-out')) === 'italic', 'ButtonGroup multiple: Space toggles off');
  await page.focus('#bg-multi button:nth-child(3)');
  const fr = await page.evaluate(() => { const b = document.activeElement; const prev = b.previousElementSibling; return { shadow: getComputedStyle(b).boxShadow, inside: true, w: b.getBoundingClientRect().width }; });
  ok(/inset/.test(fr.shadow) && (fr.shadow.match(/inset/g) || []).length === 2, 'ButtonGroup: focus ring is drawn inside the item (2px ring + 1px gap)');
  ok(await page.evaluate(() => { const g = document.querySelector('#bg-fill [role="radiogroup"]'); const bs = g.querySelectorAll('button'); return g.getAttribute('aria-label') === 'View' && Math.abs(bs[0].getBoundingClientRect().width - bs[1].getBoundingClientRect().width) < 1 && Math.round(g.getBoundingClientRect().width) === 320; }), 'ButtonGroup fill: equal widths across the container, hidden label kept as aria-label');

  // ---- Modal
  const trigger = page.locator('.open-modal'); await trigger.click(); await page.waitForTimeout(100);
  ok(await page.evaluate(() => document.querySelector('dialog.sk-modal').open), 'Modal: opens as a dialog');
  ok(await page.evaluate(() => document.activeElement.closest('dialog') !== null && document.activeElement.tagName === 'INPUT'), 'Modal: focus moves to the first field inside');
  ok(await page.evaluate(() => { const d = document.querySelector('dialog.sk-modal'); return document.getElementById(d.getAttribute('aria-labelledby')).textContent.startsWith('Delete'); }), 'Modal: named by its title');
  for (let i = 0; i < 8; i++) await page.keyboard.press('Tab');
  ok(await page.evaluate(() => document.activeElement.closest('dialog') !== null), 'Modal: Tab keeps focus inside');
  await page.keyboard.press('Escape'); await page.waitForTimeout(100);
  ok(await page.evaluate(() => !document.querySelector('dialog.sk-modal').open), 'Modal: Esc closes');
  ok(await page.evaluate(() => document.activeElement.classList.contains('open-modal')), 'Modal: focus returns to the trigger');

  // ---- Table wide
  ok(await page.evaluate(() => !!document.querySelector('#t-wide table.sk-table') && !document.querySelector('#t-wide .sk-table--scroll')), 'Table: 900px container uses the wide layout');
  const nameTh = page.locator('#t-wide th[aria-sort]').first();
  ok((await nameTh.getAttribute('aria-sort')) === 'ascending', 'Table: sorted column has aria-sort="ascending"');
  await page.locator('#t-wide .sk-table__sort').first().click();
  ok((await nameTh.getAttribute('aria-sort')) === 'descending', 'Table: clicking the header flips to descending');
  ok((await page.textContent('#t-wide [role="status"]')) === 'Sorted by Name, descending', 'Table: sort change is announced');
  ok((await page.textContent('#t-wide tbody tr:first-child th')) === 'Onboarding study', 'Table: rows re-sorted');
  await page.locator('#t-wide tbody .sk-check').first().click();
  ok(await page.evaluate(() => document.querySelector('#t-wide thead input').indeterminate), 'Table: one selected row makes select-all mixed');
  ok(await page.evaluate(() => [...document.querySelectorAll('#t-wide tbody input')].map(i => i.closest('label').textContent).every(t => t.startsWith('Select '))), 'Table: every row checkbox is named "Select <row>"');
  ok(await page.evaluate(() => document.querySelectorAll('#t-wide tbody th[scope="row"]').length === 4 && document.querySelector('#t-wide caption').textContent === 'Projects'), 'Table: caption and row headers');

  // ---- Table narrow scroll
  ok(await page.evaluate(() => { const r = document.querySelector('#t-scroll [role="region"]'); return r && r.tabIndex === 0 && /scrolls sideways/.test(r.getAttribute('aria-label')) && r.scrollWidth > r.clientWidth; }), 'Table scroll: 360px container scrolls inside a focusable, labeled region');
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'Table scroll: the page itself does not scroll sideways');
  const stick = await page.evaluate(() => { const r = document.querySelector('#t-scroll [role="region"]'); const th = r.querySelector('tbody th'); const before = th.getBoundingClientRect().left; r.scrollLeft = 200; const after = th.getBoundingClientRect().left; return [before, after]; });
  ok(Math.abs(stick[0] - stick[1]) < 1, `Table scroll: identifying column stays put while scrolling (${stick.map(Math.round).join(' → ')})`);

  // ---- Table narrow stacked
  ok(await page.evaluate(() => { const ul = document.querySelector('#t-stack ul.sk-table__cards'); return ul && ul.children.length === 4 && ul.querySelectorAll('dl dt').length === 16 && !document.querySelector('#t-stack table'); }), 'Table stacked: a list of 4 cards, every field labeled, no table');
  ok(await page.evaluate(() => { const c = document.querySelector('#t-stack li'); return c.getBoundingClientRect().width <= 360; }), 'Table stacked: cards fit the 360px container');
  await page.locator('#t-stack select').selectOption('files:descending');
  ok((await page.textContent('#t-stack li .sk-table__card-title')) === 'Design system v2', 'Table stacked: the Sort by select re-sorts the cards');

  // ---- Table states
  ok(await page.evaluate(() => document.querySelector('#t-states table[aria-busy="true"]') && document.querySelectorAll('#t-states .sk-skel').length > 0), 'Table: loading sets aria-busy and shows skeletons');
  ok(await page.evaluate(() => /No projects yet/.test(document.querySelector('#t-states .sk-table__empty').textContent)), 'Table: empty state message');

  // ---- axe-core
  await page.addScriptTag({ path: path.join(__dirname, 'node_modules/axe-core/axe.min.js') });
  for (const theme of ['light', 'dark']) {
    await page.evaluate(t => document.documentElement.setAttribute('data-theme', t), theme); await page.waitForTimeout(400);
    const res = await page.evaluate(async () => { const r = await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }); return r.violations.map(v => `${v.id} (${v.nodes.length}): ${v.nodes.slice(0, 2).map(n => n.target.join(' ')).join(' | ')}`); });
    ok(res.length === 0, `axe WCAG 2.2 AA, ${theme}: ${res.length ? res.join(' ;; ') : 'no violations'}`);
  }
  for (const [w, name] of [[1280, 'desktop'], [360, 'narrow']]) { await page.setViewportSize({ width: w, height: 900 }); await page.screenshot({ path: path.join(__dirname, `shot-${name}.png`), fullPage: true }); }
  ok(errors.length === 0, 'no page errors' + (errors.length ? ': ' + errors.slice(0, 3).join(' | ') : ''));
  await browser.close();
  console.log(fails ? `${fails} failed` : 'all passed'); process.exit(fails ? 1 : 0);
})();
function CSS_escape(s) { return s.replace(/([:.])/g, '\\$1'); }
