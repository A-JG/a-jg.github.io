// Regression test: scrolling must work after a reload, with every input, on every page.
// Serve the site (python3 -m http.server 8765), then:
//   npm i -D playwright-core   (or have it on NODE_PATH)
//   CHROME_PATH=/path/to/chrome node tests/reload-scroll.test.js [baseUrl]
const { chromium } = require('playwright-core');
const BASE = (process.argv[2] || 'http://127.0.0.1:8765/').replace(/\/?$/, '/');
const PAGES = ['', 'work/actual-factual.html', 'work/first-mate.html', 'work/spec-driven-verification.html'];
const results = [];
const check = (name, ok, info) => results.push({ name, ok: !!ok, info });

async function nonPassiveWheel(p) {
  const cdp = await p.context().newCDPSession(p);
  const out = [];
  for (const expr of ['window', 'document', 'document.documentElement', 'document.body']) {
    const { result } = await cdp.send('Runtime.evaluate', { expression: expr });
    const { listeners } = await cdp.send('DOMDebugger.getEventListeners', { objectId: result.objectId });
    listeners.filter(l => /^(wheel|mousewheel|touchmove|scroll)$/.test(l.type) && !l.passive).forEach(l => out.push(expr + ':' + l.type));
  }
  await cdp.detach();
  return out;
}
// Finger swipe via CDP touch events (dy > 0 moves the finger up, so the page scrolls down).
async function swipe(p, dy) {
  const cdp = await p.context().newCDPSession(p);
  const y0 = dy > 0 ? 650 : 200;
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 195, y: y0 }] });
  for (let i = 1; i <= 10; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 195, y: y0 - (dy * i) / 10 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await cdp.detach();
}
const Y = p => p.evaluate(() => Math.round(scrollY));
const settle = p => p.waitForTimeout(700);

(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  for (const W of [1280, 390]) {
    for (const path of PAGES) {
      const mobile = W < 600;
      const ctx = await b.newContext({ viewport: { width: W, height: mobile ? 844 : 800 }, isMobile: mobile, hasTouch: mobile });
      const p = await ctx.newPage();
      const errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
      const T = `[${W}] /${path} `;
      await p.goto(BASE + path, { waitUntil: 'networkidle' });
      const max = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
      if (max < 300) { check(T + 'page is tall enough to test', false, max); await ctx.close(); continue; }
      check(T + 'no non-passive wheel/touchmove/scroll listeners', (await nonPassiveWheel(p)).length === 0, await nonPassiveWheel(p));
      check(T + 'html and body can scroll', await p.evaluate(() => !['hidden', 'clip'].includes(getComputedStyle(document.documentElement).overflowY) && !['hidden', 'clip'].includes(getComputedStyle(document.body).overflowY)));

      // Scroll to the middle, reload, and check every input still moves the page.
      const mid = Math.round(max / 2);
      await p.evaluate(m => window.scrollTo(0, m), mid); await settle(p);
      await p.reload({ waitUntil: 'networkidle' }); await settle(p);
      const r0 = await Y(p);
      check(T + 'reload keeps you down the page', r0 > mid * 0.5, { mid, r0 });
      await p.mouse.move(W / 2, 300);
      if (!mobile) {
        await p.mouse.wheel(0, 400); await settle(p); const r1 = await Y(p);
        check(T + 'wheel down works after reload', r1 > r0 + 100, { r0, r1 });
        await p.mouse.wheel(0, -400); await settle(p); const r2 = await Y(p);
        check(T + 'wheel up works after reload', r2 < r1 - 100, { r1, r2 });
        await p.mouse.click(4, 200).catch(() => {});
        for (const key of ['PageDown', 'ArrowDown', 'Space', 'End', 'Home']) {
          const before = await Y(p); await p.keyboard.press(key); await settle(p); const after = await Y(p);
          const ok = key === 'Home' ? after === 0 : key === 'End' ? after >= max - 2 : after > before;
          check(T + `${key} works after reload`, ok, { before, after });
        }
      } else {
        await swipe(p, 400);
        await settle(p); const r1 = await Y(p);
        check(T + 'touch swipe up scrolls down after reload', r1 > r0 + 150, { r0, r1 });
        await swipe(p, -400);
        await settle(p); const r2 = await Y(p);
        check(T + 'touch swipe down scrolls up after reload', r2 < r1 - 150, { r1, r2 });
      }

      // Reload at the top and scroll at once.
      await p.evaluate(() => window.scrollTo(0, 0));
      await p.reload({ waitUntil: 'domcontentloaded' });
      if (!mobile) { await p.mouse.move(W / 2, 300); await p.mouse.wheel(0, 500); }
      else { await p.waitForTimeout(150); await swipe(p, 400); }
      await settle(p);
      check(T + 'scrolling right after a fresh reload works', (await Y(p)) > 150, await Y(p));

      // In-page jump links still work.
      const jump = await p.$('[data-jump]:not([data-jump="#top"])');
      if (jump && await jump.isVisible()) {
        await p.evaluate(() => window.scrollTo(0, 0)); await settle(p);
        await jump.click(); await p.waitForTimeout(1200);
        check(T + 'jump link scrolls', (await Y(p)) > 100, await Y(p));
      }
      check(T + 'no console errors', errs.length === 0, errs);
      await ctx.close();
    }
  }
  await b.close();
  const pass = results.filter(r => r.ok).length;
  for (const r of results) console.log((r.ok ? 'PASS ' : 'FAIL ') + r.name + (r.ok ? '' : '  →  ' + JSON.stringify(r.info)));
  console.log(`\n${pass}/${results.length} checks pass`);
  process.exit(pass === results.length ? 0 : 1);
})();
