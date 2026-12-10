import { launch, newPage, check, T, results } from './lib.mjs';
const b = await launch(); let p = await newPage(b, process.argv[2]);
const ids = ['B1L01V01', 'B1L01V02', 'B1L01V03'];
await p.evaluate(ids => window.__T.ACT.vstart ? 0 : 0, ids);
// verse session with 3 wrong verses
await p.evaluate(ids => { window.__T.startV(ids, 'Test verses'); }, ids).catch(() => { });
let started = await p.$('textarea');
if (!started) { await p.click('[data-tab=verses]'); await p.evaluate(() => window.__T.ACT.vlesson('1')); await p.waitForTimeout(300); }
let g = 0; while (g++ < 12 && await p.$('textarea')) { await p.fill('textarea', 'x'); await p.click('[data-act=vcheck]'); await p.waitForTimeout(100); await p.click('[data-act=vnext]'); await p.waitForTimeout(100); }
const n = await p.$$eval('[data-vtick]', e => e.length); const all = await p.$$eval('[data-vtick]', e => e.every(x => x.checked));
check('end screen has a tick box per verse, all ticked at first', n >= 2 && all, { n, all });
const lbl0 = await p.$eval('#vtickBtn', e => e.textContent); check('button shows the count', new RegExp('selected \\(' + n + '\\)').test(lbl0), lbl0);
await p.click('[data-vtick]'); // first checkbox
await p.waitForTimeout(100);
const st1 = await p.evaluate(() => ({ c: [...document.querySelectorAll('[data-vtick]')].map(x => x.checked), t: document.querySelector('#vtickBtn').textContent, scroll: window.scrollY }));
check('ticking one box unticks it and updates the count', st1.c[0] === false && st1.c.slice(1).every(Boolean) && st1.t.includes('(' + (n - 1) + ')'), st1);
await p.click('#vtickAll'); await p.click('#vtickAll'); const st2 = await p.evaluate(() => [...document.querySelectorAll('[data-vtick]')].map(x => x.checked)); check('Untick all / Tick all', st2.every(x => !x) && (await p.$eval('#vtickBtn', e => e.disabled)), st2);
await p.click('#vtickAll'); await p.click('[data-vtick]'); await p.click('[data-vtick] >> nth=1');
const left = await p.evaluate(() => [...document.querySelectorAll('[data-vtick]')].map(x => x.checked));
const expected = left.map((c, i) => c ? i : -1).filter(i => i >= 0).length;
await p.click('#vtickBtn'); await p.waitForTimeout(300);
const vs = await p.evaluate(() => { const V = window.__T.getVS(); return V && { n: V.ids.length, title: V.title, ids: V.ids }; });
check('Practise selected starts a session with only the ticked verses', vs && vs.n === expected && vs.n >= 1 && vs.n < n && /again/i.test(vs.title), { vs, expected, n });
check('no console errors (verse session)', p.errors.length === 0, p.errors);
await p.context().close();
// test end screen
p = await newPage(b, process.argv[2]);
await p.evaluate(() => window.__T.ACT.mixed('10')); await p.waitForTimeout(300);
const click = async sel => { const e = await p.$(sel); if (e) { await e.click(); await p.waitForTimeout(60); return true; } return false; };
g = 0; while (g++ < 150) {
  if (await p.$('textarea')) { await p.fill('textarea', 'x'); await click('[data-act=vcheck]'); await click('[data-act=vnext]'); continue; }
  if (await click('[data-act=pickopt]')) { await click('[data-act=check]'); await click('[data-act=next]'); continue; }
  const inp = await p.$('#app input[type=text], #app input:not([type])'); if (inp) { await inp.fill('x'); await click('[data-act=check]'); await click('[data-act=next]'); continue; }
  if (await click('[data-act=check]')) { await click('[data-act=next]'); continue; } if (await click('[data-act=next]')) continue; break;
}
const nt = await p.$$eval('[data-vtick]', e => e.length);
check('test end screen also has tick boxes', nt >= 2, nt);
if (nt >= 2) {
  await p.click('[data-vtick]'); await p.click('#vtickBtn'); await p.waitForTimeout(300);
  const v2 = await p.evaluate(() => { const V = window.__T.getVS(); return V && V.ids.length; }); check('test: Practise selected opens the chosen verses only', v2 === nt - 1, { v2, nt });
}
check('no console errors (test)', p.errors.length === 0, p.errors);
await b.close(); console.log(results.every(x => x.ok) ? 'ALL OK' : 'FAIL');
