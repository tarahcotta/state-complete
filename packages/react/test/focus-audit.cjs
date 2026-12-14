// Focus ring audit: focuses every control from the keyboard and checks, from screen pixels, that its
// focus indicator is visible on all four sides. Catches rings that a neighbor paints over (shared borders,
// sticky columns) or that a scrolling or overflow:hidden parent clips.
// Run: npm i --no-save --prefix packages/react/test react@18 react-dom@18 axe-core@4 playwright-core@1 pngjs@7 && node packages/react/test/focus-audit.cjs
const path = require('path');
const { chromium } = require('playwright-core');
const { PNG } = require('pngjs');

const FOCUS = { light: [0x4f, 0x46, 0xe5], dark: [0x81, 0x8c, 0xf8] };
const near = (r, g, b, c) => Math.abs(r - c[0]) + Math.abs(g - c[1]) + Math.abs(b - c[2]) < 90;

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--allow-file-access-from-files'] });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
  await page.goto('file://' + path.join(__dirname, 'index.html')); await page.waitForSelector('.sk-table'); await page.waitForTimeout(300);
  let fails = 0, checked = 0;
  for (const theme of ['light', 'dark']) {
    await page.evaluate(t => document.documentElement.setAttribute('data-theme', t), theme); await page.waitForTimeout(300);
    const count = await page.evaluate(() => {
      // Everything reachable with Tab (tabindex -1 items, like radios in a group, are covered by their component tests)
      const sel = 'button:not(:disabled), input:not(:disabled), select, textarea, a[href], [tabindex]';
      window.__targets = [...document.querySelectorAll(sel)].filter(el => el.tabIndex >= 0 && el.getClientRects().length && !el.closest('dialog:not([open])') && !el.closest('[hidden]'));
      return window.__targets.length;
    });
    for (let i = 0; i < count; i++) {
      // keyboard modality, then focus, then find which element the focus style landed on
      await page.keyboard.press('Shift');
      const info = await page.evaluate(i => {
        const el = window.__targets[i];
        const chain = []; for (let n = el, d = 0; n && d < 4; n = n.parentElement, d++) chain.push(n);
        const before = chain.map(n => { const s = getComputedStyle(n); return s.boxShadow + '|' + s.outlineStyle + s.outlineWidth + s.outlineColor + '|' + s.borderColor; });
        const boxOf = n => { const r = n.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; };
        el.scrollIntoView({ block: 'center', inline: 'nearest' });
        el.focus({ preventScroll: true });
        const after = chain.map(n => { const s = getComputedStyle(n); return s.boxShadow + '|' + s.outlineStyle + s.outlineWidth + s.outlineColor + '|' + s.borderColor; });
        // an invisible element (a native input under a custom checkbox) can't be the visible indicator
        const k = after.findIndex((a, j) => a !== before[j] && getComputedStyle(chain[j]).opacity !== '0');
        // checkbox/toggle inputs cover their row; the ring is drawn on a sibling box
        let host = k === -1 ? null : chain[k];
        if (!host) { const box = el.parentElement && el.parentElement.querySelector('.sk-check__box, .sk-toggle__track'); if (box && getComputedStyle(box).boxShadow !== 'none') host = box; }
        const name = (el.getAttribute('aria-label') || el.textContent || el.value || el.name || el.tagName).trim().slice(0, 30);
        const where = (el.closest('section') && el.closest('section').querySelector('h2') || {}).textContent || '';
        return { name, where, focused: document.activeElement === el, host: host ? boxOf(host) : null };
      }, i);
      if (!info.focused) continue;
      if (!info.host) { fails++; console.log(`FAIL ${theme} · ${info.where} · "${info.name}": no visible focus style`); continue; }
      const pad = 7, b = info.host;
      const clip = { x: Math.max(0, b.x - pad), y: Math.max(0, b.y - pad), width: b.w + pad * 2, height: b.h + pad * 2 };
      const png = PNG.sync.read(await page.screenshot({ clip }));
      const s = 2, W = png.width, H = png.height, ox = (b.x - clip.x) * s, oy = (b.y - clip.y) * s;
      const hit = (x, y) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return false; const p = (y * W + x) * 4; return near(png.data[p], png.data[p + 1], png.data[p + 2], FOCUS[theme]); };
      // For each side, sample the middle 60% of the edge across a band from 6px outside to 5px inside.
      const side = (axis, at) => {
        const len = axis === 'x' ? b.w : b.h; let found = 0, n = 0;
        for (let t = len * 0.2; t <= len * 0.8; t += 0.5) {
          n++; let any = false;
          for (let d = -6; d <= 5; d += 0.5) {
            const x = axis === 'x' ? ox + t * s : (at === 'left' ? ox + d * s : ox + (b.w - d) * s - 1);
            const y = axis === 'y' ? oy + t * s : (at === 'top' ? oy + d * s : oy + (b.h - d) * s - 1);
            if (hit(x, y)) { any = true; break; }
          }
          if (any) found++;
        }
        return n ? found / n : 1;
      };
      const cov = { top: side('x', 'top'), bottom: side('x', 'bottom'), left: side('y', 'left'), right: side('y', 'right') };
      checked++;
      const weak = Object.entries(cov).filter(([, v]) => v < 0.9);
      if (weak.length) { fails++; console.log(`FAIL ${theme} · ${info.where} · "${info.name}": ring missing on ${weak.map(([k, v]) => k + ' (' + Math.round(v * 100) + '%)').join(', ')}`); }
    }
  }
  await browser.close();
  console.log(fails ? `${fails} focus rings broken (${checked} checked)` : `focus audit: ${checked} rings visible on all four sides`);
  process.exit(fails ? 1 : 0);
})();
