// Run: npm i --no-save --prefix packages/react/test react@18 react-dom@18 axe-core@4 playwright-core@1 && node packages/react/test/more.cjs
// Browser tests for the components added in 0.3.0 (layout, navigation, forms, data display, feedback, overlays),
// each against its rules in a11y/wcag-2.2-aa.json, plus axe-core in Light and Dark.
const path = require('path');
const { chromium } = require('playwright-core');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const txt = (page, sel) => page.textContent(sel);

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--allow-file-access-from-files'] });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('file://' + path.join(__dirname, 'more.html')); await page.waitForSelector('.sk-shell'); await page.waitForTimeout(300);
  const ev = (fn, arg) => page.evaluate(fn, arg);

  // ---- AppShell
  ok(await ev(() => { const f = document.querySelector('a, button, input'); return f.classList.contains('sk-shell__skip') && document.getElementById(f.getAttribute('href').slice(1)).tagName === 'MAIN'; }), 'AppShell: a skip link to main is the first focusable element');
  ok(await ev(() => ['header', 'main', 'footer'].every(t => document.querySelector('.sk-shell > ' + t + ', .sk-shell > .sk-shell__body > ' + t))), 'AppShell: header, main and footer landmarks');
  ok(await ev(() => document.querySelectorAll('h1').length === 1 && document.querySelector('h1').textContent === 'StateKit test page'), 'PageHeading: page level renders one h1');

  // ---- Layout
  ok(await ev(() => document.querySelector('hr.sk-divider').getAttribute('aria-hidden') === 'true'), 'Divider: decorative by default (aria-hidden)');
  ok(await ev(() => document.querySelector('.sk-lc').tagName === 'UL' && document.querySelectorAll('.sk-lc > li').length === 2), 'ListContainer: a list of items');

  // ---- Navbar
  ok(await ev(() => { const n = document.querySelector('#nb-wide nav'); return n.getAttribute('aria-label') === 'Main' && n.closest('header') && n.querySelector('[aria-current="page"]').textContent === 'Projects'; }), 'Navbar: labeled nav inside the header, current link has aria-current');
  const menuBtn = page.locator('#nb-narrow .sk-navbar__menu');
  ok(await menuBtn.isVisible() && (await menuBtn.getAttribute('aria-expanded')) === 'false' && !(await page.locator('#nb-narrow .sk-navbar__links').count()), 'Navbar: at 320px the links collapse into a menu button');
  await menuBtn.click();
  ok((await menuBtn.getAttribute('aria-expanded')) === 'true' && (await page.locator('#nb-narrow .sk-navbar__link').count()) === 2, 'Navbar: the menu button opens the links and sets aria-expanded');
  await page.keyboard.press('Escape');
  ok((await menuBtn.getAttribute('aria-expanded')) === 'false' && await ev(() => document.activeElement.classList.contains('sk-navbar__menu')), 'Navbar: Esc closes the menu and focus returns to the button');

  // ---- Breadcrumbs
  ok(await ev(() => { const n = document.querySelector('#crumbs nav'); return n.getAttribute('aria-label') === 'Breadcrumb' && n.querySelector('ol') && n.querySelector('[aria-current="page"]').textContent === 'Checkout redesign' && !n.querySelector('[aria-current="page"]').closest('a'); }), 'Breadcrumbs: nav "Breadcrumb" > ol, current page has aria-current and is not a link');
  const more = page.locator('#crumbs .sk-crumbs__more');
  ok((await more.getAttribute('aria-label')) === 'Show 2 more breadcrumbs', 'Breadcrumbs: collapsed crumbs open with a named button');
  await more.click(); ok((await page.locator('#crumbs li').count()) === 5 && await ev(() => document.activeElement.textContent === 'Projects'), 'Breadcrumbs: expanding shows every crumb and focuses the first revealed one');

  // ---- Pagination
  ok(await ev(() => { const n = document.querySelector('#pager nav'); return n.getAttribute('aria-label') === 'Pagination' && n.querySelector('[aria-current="page"]').textContent === '5'; }), 'Pagination: nav "Pagination", current page has aria-current');
  ok(await ev(() => document.querySelector('#pager .sk-page--prev').getAttribute('aria-label') === 'Previous page' && document.querySelector('#pager .sk-page--next').getAttribute('aria-label') === 'Next page'), 'Pagination: Previous and Next are named');
  ok(await ev(() => [...document.querySelectorAll('#pager .sk-page')].every(b => b.getBoundingClientRect().width >= 24 && b.getBoundingClientRect().height >= 24)), 'Pagination: every target is at least 24×24');
  ok(await ev(() => [...document.querySelectorAll('#pager li')].map(l => l.textContent.replace('Previous', 'P').replace('Next', 'N')).join(' ') === 'P 1 … 4 5 6 … 12 N'), 'Pagination: 1 … 4 5 6 … 12 around page 5');
  await page.locator('#pager .sk-page--next').click(); ok((await txt(page, '#pg-out')) === '6', 'Pagination: Next goes to page 6');

  // ---- Sidebar + VerticalNav
  ok(await ev(() => { const n = document.querySelector('#side nav'); return n.getAttribute('aria-label') && n.querySelector('[aria-current="page"]').textContent.startsWith('Home'); }), 'VerticalNav: labeled nav, current item has aria-current');
  ok(await ev(() => { const c = document.querySelector('#side .is-current'); return getComputedStyle(c).fontWeight === '600' && getComputedStyle(c, '::before').width === '3px'; }), 'VerticalNav: current item has a bar and weight, not only color');
  const sec = page.locator('#side .sk-vnav__toggle');
  ok((await sec.getAttribute('aria-expanded')) === 'true', 'VerticalNav: collapsible section exposes aria-expanded');
  await sec.click(); ok((await sec.getAttribute('aria-expanded')) === 'false' && !(await page.locator('#side a[href="#c"]').isVisible()), 'VerticalNav: collapsing a section hides its items');
  const col = page.locator('#side .sk-sidebar__collapse');
  ok((await col.getAttribute('aria-expanded')) === 'true' && (await col.textContent()) === 'Collapse navigation', 'Sidebar: collapse button names what it collapses and exposes aria-expanded');
  await col.click();
  ok((await col.getAttribute('aria-expanded')) === 'false' && await ev(() => { const a = document.querySelector('#side a[href="#i"]'); return a.querySelector('.sk-sr').textContent === 'Inbox' && a.getBoundingClientRect().width <= 40; }), 'Sidebar: collapsed items are icon-only and keep their names');
  await page.focus('#side a[href="#i"]'); await page.keyboard.press('Shift+Tab'); await page.keyboard.press('Tab');
  ok(await ev(() => getComputedStyle(document.querySelector('#side a[href="#i"] .sk-vnav__tip')).visibility === 'visible'), 'Sidebar: a collapsed item shows its tooltip on keyboard focus');
  await page.keyboard.press('Escape');
  ok(await ev(() => getComputedStyle(document.querySelector('#side a[href="#i"] .sk-vnav__tip')).visibility === 'hidden'), 'Sidebar: Esc hides the tooltip');
  await col.click();

  // ---- DropdownMenu
  const trig = page.locator('#menu .sk-btn');
  ok((await trig.getAttribute('aria-haspopup')) === 'menu' && (await trig.getAttribute('aria-expanded')) === 'false', 'Dropdown: trigger has aria-haspopup="menu" and aria-expanded');
  await trig.focus(); await page.keyboard.press('ArrowDown');
  ok((await trig.getAttribute('aria-expanded')) === 'true' && await ev(() => document.activeElement.getAttribute('role') === 'menuitem' && document.activeElement.textContent.startsWith('Edit')), 'Dropdown: ArrowDown opens and focuses the first item');
  await page.keyboard.press('End'); ok(await ev(() => document.activeElement.textContent.startsWith('Delete')), 'Dropdown: End jumps to the last item');
  await page.keyboard.press('d'); ok(await ev(() => document.activeElement.textContent.startsWith('Duplicate')), 'Dropdown: typing a letter jumps to the next item starting with it');
  await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter');
  ok((await txt(page, '#menu-out')) === '' && (await trig.getAttribute('aria-expanded')) === 'true', 'Dropdown: a disabled item does nothing');
  await page.keyboard.press('Escape');
  ok((await trig.getAttribute('aria-expanded')) === 'false' && await ev(() => document.activeElement.getAttribute('aria-haspopup') === 'menu'), 'Dropdown: Esc closes and focus returns to the trigger');
  await page.keyboard.press('Enter'); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter');
  ok((await txt(page, '#menu-out')) === 'dup', 'Dropdown: Enter runs the focused item');

  // ---- RadioGroup
  ok(await ev(() => { const f = document.querySelector('#radios fieldset'); return f.getAttribute('role') === 'radiogroup' && f.querySelector('legend').textContent === 'Notify me by'; }), 'RadioGroup: radiogroup (fieldset) labeled by its legend');
  await page.focus('#radios input[value="email"]'); await page.keyboard.press('ArrowDown');
  ok((await txt(page, '#r-out')) === 'sms' && await ev(() => document.activeElement.value === 'sms' && document.activeElement.checked), 'RadioGroup: arrow keys move the selection');
  await page.keyboard.press('Tab'); ok(await ev(() => !document.activeElement.closest('#radios')), 'RadioGroup: Tab leaves the group');

  // ---- Textarea
  ok(await ev(() => /Up to 40 characters/.test(document.querySelector('#ta').textContent)), 'Textarea: the limit is stated before typing');
  const ta = page.locator('#ta textarea');
  await ta.fill('a'.repeat(10)); await page.waitForTimeout(50);
  ok((await txt(page, '#ta [role="status"]')) === '', 'Textarea: no announcement far from the limit');
  await ta.fill('a'.repeat(22)); await page.waitForTimeout(50);
  ok((await txt(page, '#ta [role="status"]')) === '18 characters left', 'Textarea: announces at 20 left');
  await ta.fill('a'.repeat(23)); await page.waitForTimeout(50);
  ok((await txt(page, '#ta [role="status"]')) === '18 characters left', 'Textarea: no re-announcement on every keystroke');
  await ta.fill('a'.repeat(45)); await page.waitForTimeout(50);
  ok((await ta.getAttribute('aria-invalid')) === 'true' && await ev(() => { const t = document.querySelector('#ta textarea'); return t.getAttribute('aria-describedby').split(' ').some(id => /over/.test(document.getElementById(id).textContent)); }), 'Textarea: over the limit is an error in text, linked with aria-describedby');

  // ---- FormSection
  await page.locator('#form button[type="submit"]').click(); await page.waitForTimeout(50);
  ok(await ev(() => document.activeElement.classList.contains('sk-form__summary') && /Fix 1 problem/.test(document.activeElement.textContent)), 'FormSection: on submit, focus moves to the error summary');
  await page.locator('#form .sk-form__summary a').click();
  ok(await ev(() => document.activeElement.id === 'f-name'), 'FormSection: the summary links move focus to the field');
  ok(await ev(() => document.querySelector('#form [role="status"]').textContent === 'Saved'), 'FormSection: "Saved" is in a role="status" region');

  // ---- ActionPanel
  ok(await ev(() => { const s = document.querySelector('#apanel section'); return document.getElementById(s.getAttribute('aria-labelledby')).textContent === 'Delete project' && s.querySelector('[role="status"]').textContent === 'Export ready'; }), 'ActionPanel: named by its heading; success is in a status region');

  // ---- Avatar
  ok(await ev(() => { const av = document.querySelector('.sk-avatar:has(.sk-avatar__status)'); const a = av.querySelector('[role="img"]'); return a.getAttribute('aria-label') === 'Tarah Cotta' && av.textContent.includes('online'); }), 'Avatar: named by the person, status also in text');
  ok(await ev(() => { const m = document.querySelector('#avs .sk-avatar--more'); return m.getAttribute('aria-label') === '2 more people' && m.textContent === '+2'; }), 'AvatarGroup: "+2" is named "2 more people"');

  // ---- DataList
  ok(await ev(() => { const l = document.querySelectorAll('#dl ul > li'); return l.length === 2 && l[0].querySelector('a').textContent === 'Ana Ruiz'; }), 'DataList: rows are list items; the main link names the item');
  ok(await ev(() => { const b = document.querySelector('#dl .sk-item__trail button'); const r = b.getBoundingClientRect(); return b.tabIndex === 0 && r.width >= 24 && r.height >= 24; }), 'DataList: row actions are in the Tab order and at least 24×24');
  ok(await ev(() => /couldn’t be loaded/.test(document.querySelector('#dl [role="status"]').textContent)), 'DataList: partial results show a warning');
  ok(await ev(() => document.querySelector('#dl-load ul').getAttribute('aria-busy') === 'true'), 'DataList: loading sets aria-busy');
  ok(await ev(() => document.querySelector('#dl-err [role="alert"]') && /Try again/.test(document.querySelector('#dl-err').textContent)), 'DataList: error is an alert with a retry');
  ok(await ev(() => /Nothing here yet/.test(document.querySelector('#dl-empty').textContent)), 'DataList: empty state');

  // ---- DescriptionList
  ok(await ev(() => document.querySelector('#desc dl') && document.querySelectorAll('#desc dt').length === 3), 'DescriptionList: dl, dt and dd');
  ok(await ev(() => document.querySelector('#desc .sk-desc__edit button').textContent === 'Edit Full name'), 'DescriptionList: Edit buttons name their row');
  ok(await ev(() => { const d = document.querySelector('#desc'); return d.scrollWidth <= d.clientWidth + 1; }), 'DescriptionList: long values wrap');

  // ---- Feed
  ok(await ev(() => { const u = document.querySelector('#feed .is-unread'); return u.querySelector('.sk-feed__dot') && /Unread/.test(u.textContent) && getComputedStyle(u.querySelector('.sk-feed__line')).fontWeight === '600'; }), 'Feed: unread shows a dot, bold text and "Unread"');
  await page.click('#feed-add'); await page.waitForTimeout(50);
  ok((await txt(page, '#feed [role="status"]')) === '2 new updates', 'Feed: new items are announced as a batch');

  // ---- GridList
  ok(await ev(() => document.querySelectorAll('#grid ul > li').length === 3 && [...document.querySelectorAll('#grid .sk-check__label')].map(l => l.textContent).join() === 'Select Checkout.fig,Select Brand.fig,Select Research notes'), 'GridList: cards are list items with named selection checkboxes');
  ok(await ev(() => { const c = document.querySelectorAll('#grid-narrow li'); return c[1].getBoundingClientRect().top > c[0].getBoundingClientRect().top; }), 'GridList: one column at 320px');

  // ---- Stat
  ok(await ev(() => { const s = document.querySelectorAll('#stats .sk-stat'); return s[0].tagName === 'DL' && s[0].querySelector('dt').textContent === 'Revenue' && /Up 12%/.test(s[0].textContent) && s[0].querySelector('.sk-icon'); }), 'Stat: label is a dt for its value; trend has an arrow and words');
  ok(await ev(() => document.querySelectorAll('#stats .sk-stat')[1].querySelector('.sk-stat__trend').classList.contains('is-bad')), 'Stat: sentiment can mark an increase as bad');
  ok(await ev(() => /No data|Not enough/.test(document.querySelectorAll('#stats .sk-stat')[3].textContent)), 'Stat: no data says so in words');

  // ---- Calendar
  ok(await ev(() => { const g = document.querySelector('#cal [role="grid"]'); const t = g.querySelector('[aria-current="date"]'); return t && t.textContent === '16' && /December 16, 2026/.test(t.getAttribute('aria-label')); }), 'Calendar: role="grid", today has aria-current="date" and a full date name');
  ok(await ev(() => document.querySelectorAll('#cal [role="grid"] button[tabindex="0"]').length === 1), 'Calendar: one Tab stop in the grid');
  await page.focus('#cal button[tabindex="0"]');
  await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowDown');
  ok(await ev(() => document.activeElement.textContent === '24'), 'Calendar: arrows move by day and week');
  await page.keyboard.press('ArrowRight'); await page.keyboard.press('Enter');
  ok((await txt(page, '#cal-out')) === '' && await ev(() => document.activeElement.getAttribute('aria-disabled') === 'true' && /unavailable/.test(document.activeElement.getAttribute('aria-label'))), 'Calendar: a disabled day is named unavailable and can’t be chosen');
  await page.keyboard.press('PageDown');
  ok(await ev(() => document.activeElement.textContent === '25' && /January 25, 2027/.test(document.activeElement.getAttribute('aria-label'))), 'Calendar: PageDown moves a month');
  await page.keyboard.press('Home'); ok(await ev(() => /Sunday/.test(document.activeElement.getAttribute('aria-label'))), 'Calendar: Home goes to the start of the week');
  await page.keyboard.press('Enter'); ok((await txt(page, '#cal-out')) === 'Sun Jan 24 2027' && await ev(() => document.activeElement.closest('td').getAttribute('aria-selected') === 'true'), 'Calendar: Enter selects and the day exposes aria-selected');
  ok(await page.waitForFunction(() => document.querySelector('#cal input').value === '2027-01-24', null, { timeout: 2000 }).then(() => true, () => false), 'Calendar: the typed date field follows the selection');
  // range
  await page.locator('#cal-r button[aria-label*="December 9,"]').click();
  ok(/Start set to Dec 9/.test(await txt(page, '#cal-r [role="status"]')) && /Choose an end date/.test(await txt(page, '#cal-r')), 'Calendar range: the first pick sets the start and says the end is missing');
  await page.locator('#cal-r button[aria-label*="December 5,"]').click();
  ok(/Start moved to Dec 5/.test(await txt(page, '#cal-r [role="status"]')), 'Calendar range: a day before the start moves the start, and says so');
  await page.locator('#cal-r button[aria-label*="December 12,"]').hover();
  ok(await ev(() => document.querySelectorAll('#cal-r .sk-day.is-preview').length === 7), 'Calendar range: hovering previews the range with a dashed edge');
  await page.locator('#cal-r button[aria-label*="December 12,"]').click();
  ok((await txt(page, '#calr-out')) === '5-12' && await ev(() => /start of range/.test(document.querySelector('#cal-r .is-start').getAttribute('aria-label')) && /end of range/.test(document.querySelector('#cal-r .is-end').getAttribute('aria-label'))), 'Calendar range: ends add "start/end of range" to their names');

  // ---- Progress
  ok(await ev(() => { const p = document.querySelectorAll('#prog [role="progressbar"]'); return p[0].getAttribute('aria-valuenow') === '42' && document.getElementById(p[0].getAttribute('aria-labelledby')).textContent === 'Uploading 3 files' && p[1].getAttribute('aria-busy') === 'true' && !p[1].hasAttribute('aria-valuenow'); }), 'ProgressBar: labeled with a value; indeterminate drops the value and sets aria-busy');
  ok(await ev(() => [...document.querySelectorAll('#prog [role="status"]')].map(s => s.textContent).join('|') === '||Import stopped: row 41 has no email.|Export complete'), 'ProgressBar: completion and errors are announced');
  ok(await ev(() => { const c = document.querySelector('#steps [aria-current="step"]'); return c && /Shipping/.test(c.textContent) && /Current step/.test(c.textContent) && /Completed/.test(document.querySelector('#steps .is-complete').textContent) && document.querySelector('#steps .is-complete .sk-icon'); }), 'Steps: current has aria-current="step"; states show icons and words');

  // ---- Notifications
  ok(await ev(() => document.querySelector('.sk-toasts [role="status"]') && !document.activeElement.closest('.sk-toast')), 'Notification: in a status region, never takes focus');
  await page.click('#toast-add'); await page.hover('.sk-toast--success'); await page.waitForTimeout(1800);
  ok((await txt(page, '#toast-count')) === '2', 'Notification: auto-dismiss pauses while hovered');
  await page.mouse.move(5, 5); await page.waitForTimeout(1800);
  ok((await txt(page, '#toast-count')) === '1', 'Notification: auto-dismisses after the pointer leaves');
  await page.waitForTimeout(500); ok((await txt(page, '#toast-count')) === '1', 'Notification: a toast with an action stays until closed');
  ok(await ev(() => [...document.querySelectorAll('.sk-toast button')].map(b => b.textContent || b.getAttribute('aria-label')).join() === 'Undo,Dismiss notification'), 'Notification: action and Close are keyboard buttons with names');

  // ---- Drawer
  await page.click('.open-drawer'); await page.waitForTimeout(100);
  ok(await ev(() => { const d = document.querySelector('dialog.sk-drawer'); return d.open && document.getElementById(d.getAttribute('aria-labelledby')).textContent === 'Edit details' && document.activeElement.closest('dialog') === d; }), 'Drawer: opens as a dialog named by its heading, focus moves inside');
  await page.fill('dialog.sk-drawer input', 'x'); await page.keyboard.press('Escape'); await page.waitForTimeout(50);
  ok(await ev(() => document.querySelector('dialog.sk-drawer').open && /Discard/.test(document.querySelector('.sk-drawer__confirm').textContent)), 'Drawer: with unsaved changes, Esc asks before closing');
  await page.locator('.sk-drawer__confirm .sk-btn--danger').click(); await page.waitForTimeout(100);
  ok(await ev(() => !document.querySelector('dialog.sk-drawer').open && document.activeElement.classList.contains('open-drawer')), 'Drawer: discarding closes it and focus returns to the trigger');
  await page.click('.open-drawer'); await page.waitForTimeout(50); await page.keyboard.press('Escape'); await page.waitForTimeout(50);
  ok(await ev(() => !document.querySelector('dialog.sk-drawer').open), 'Drawer: Esc closes it when nothing changed');
  await page.setViewportSize({ width: 320, height: 800 }); await page.click('.open-drawer'); await page.waitForTimeout(100);
  ok(await ev(() => Math.round(document.querySelector('dialog.sk-drawer').getBoundingClientRect().width) === window.innerWidth), 'Drawer: full width at 320px');
  await page.keyboard.press('Escape'); await page.setViewportSize({ width: 1280, height: 900 });

  // ---- Command palette
  await page.click('.open-cmdk'); await page.waitForTimeout(100);
  const ci = page.locator('.sk-cmdk input');
  ok(await ev(() => document.activeElement.getAttribute('role') === 'combobox' && document.activeElement.getAttribute('aria-controls') === document.querySelector('.sk-cmdk [role="listbox"]').id), 'Command palette: focus lands in a combobox that controls the listbox');
  await ci.fill('in'); await page.waitForTimeout(50);
  ok((await txt(page, '.sk-cmdk [role="status"]')) === '2 results', 'Command palette: the result count is announced');
  await page.keyboard.press('ArrowDown');
  ok(await ev(() => { const i = document.querySelector('.sk-cmdk input'); return /Settings/.test(document.getElementById(i.getAttribute('aria-activedescendant')).textContent); }), 'Command palette: arrows move aria-activedescendant');
  await page.keyboard.press('Enter'); await page.waitForTimeout(100);
  ok((await txt(page, '#cmdk-out')) === 'set' && await ev(() => document.activeElement.classList.contains('open-cmdk')), 'Command palette: Enter runs the command, closes and returns focus');
  await page.click('.open-cmdk'); await page.waitForTimeout(50); await page.keyboard.press('Escape'); await page.waitForTimeout(50);
  ok(await ev(() => !document.querySelector('.sk-cmdk').open && document.activeElement.classList.contains('open-cmdk')), 'Command palette: Esc closes and returns focus');

  // ---- axe-core, Light and Dark, wide and 320px
  await page.addScriptTag({ path: path.join(__dirname, 'node_modules/axe-core/axe.min.js') });
  for (const [theme, w] of [['light', 1280], ['dark', 1280], ['light', 320]]) {
    await page.setViewportSize({ width: w, height: 900 });
    await ev(t => document.documentElement.setAttribute('data-theme', t), theme); await page.waitForTimeout(400);
    const res = await ev(async () => { const r = await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }); return r.violations.map(v => `${v.id} (${v.nodes.length}): ${v.nodes.slice(0, 3).map(n => n.target.join(' ')).join(' | ')}`); });
    ok(res.length === 0, `axe WCAG 2.2 AA, ${theme} ${w}px: ${res.length ? res.join(' ;; ') : 'no violations'}`);
  }
  ok(await ev(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'Reflow: nothing scrolls the page sideways at 320px');
  for (const [w, name] of [[1280, 'desktop'], [360, 'narrow']]) { await page.setViewportSize({ width: w, height: 900 }); await page.screenshot({ path: path.join(__dirname, `more-${name}.png`), fullPage: true }); }
  ok(errors.length === 0, 'no page errors' + (errors.length ? ': ' + errors.slice(0, 3).join(' | ') : ''));
  await browser.close();
  console.log(fails ? `${fails} failed` : 'all passed'); process.exit(fails ? 1 : 0);
})();
