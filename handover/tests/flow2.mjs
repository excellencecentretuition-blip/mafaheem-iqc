import { launch, newPage, check, T, results } from './lib.mjs';
import fs from 'fs';
const file = process.argv[2]; const browser = await launch();
const okErr = (p, m) => { const e = p.errors.filter(x => !/fonts|ERR_TUNNEL/.test(x)); check(m + ' (no console errors)', e.length === 0, e); };
for (const scheme of ['light', 'dark']) {
  const p = await newPage(browser, file, { scheme });
  // PhD rules
  const ph = await T(p, (a, T) => {
    const w = T.W[0], id = w.id, o = {}; const S = T.getS(); S.prog = {};
    const q = qt => ({ id, qt, rightLabel: 'x' });
    T.rec(id).td = ['2026-01-01', '2026-01-02'];
    T.record(q('mc'), true); o.mcNo = !T.isPhD(id);
    T.record(q('type'), true); o.typeYes = T.isPhD(id);
    T.record(q('type'), false); o.wrongRemoves = !T.isPhD(id) && T.rec(id).td.length === 0;
    const v = T.VERSES[0]; S.vp = {}; const x = T.vrec(v.id); x.dates = ['2026-01-01', '2026-01-02'];
    T.vRecord(v, { total: 90, missing: [] }, true); o.helpNo = T.vrec(v.id).dates.length === 2;
    T.vRecord(v, { total: 90, missing: [] }, false); o.three = T.vrec(v.id).dates.length === 3 && T.vPhd(v.id);
    T.vRecord(v, { total: 80, missing: [] }, false); o.lowRemoves = T.vrec(v.id).dates.length === 0;
    return o;
  });
  check(`[${scheme}] PhD rules (words typed 3 days; verses 85+ no help 3 days)`, Object.values(ph).every(Boolean), ph);
  await p.evaluate(() => { window.__T.setS(window.__T.defaults ? window.__T.defaults() : window.__T.getS()); window.__T.render(); });
  // Day verse session via UI
  await p.evaluate(() => window.__T.ACT.vday());
  await p.waitForTimeout(300);
  const dv = await p.evaluate(() => ({ ta: !!document.querySelector('textarea'), t: document.body.innerText.slice(0, 200) }));
  check(`[${scheme}] day verse session opens`, dv.ta, dv);
  // complete all verses in it by typing the book sentence
  let g = 0; while (g++ < 15 && await p.$('textarea')) {
    const en = await p.evaluate(() => { const V = window.__T.getVS(); const id = V.cur || (V.ids && V.ids[V.i]) || V.id; const o = V.v || V.verse; return (o && o.en) || window.__T.VBY[id].en; });
    await p.fill('textarea', en); const c = await p.$('[data-act=vcheck]'); if (!c) break; await c.click(); await p.waitForTimeout(100);
    const n = await p.$('[data-act=vnext]'); if (n) { await n.click(); await p.waitForTimeout(100); }
  }
  const end = await p.evaluate(() => document.body.innerText);
  check(`[${scheme}] day verse end screen text`, /Day \d+ verses: \d+ Excellent of \d+/.test(end), end.slice(0, 300));
  await p.evaluate(() => { window.__T.ACT.back && window.__T.ACT.back(); });
  // guide
  await p.evaluate(() => window.__T.render());
  await p.evaluate(() => { window.__T.ACT.vquit && 0; const b = document.querySelector('[data-tab=today]'); b && b.click(); }); await p.waitForTimeout(300); await p.click('#btnHelp'); await p.waitForTimeout(600); const gOpen = await p.evaluate(() => document.body.innerText.length + '|' + document.querySelectorAll('.gd .gd-sec').length + '|' + document.querySelectorAll('.gd img').length);
  check(`[${scheme}] guide opens (text parts, no pictures)`, +String(gOpen).split('|')[1] >= 19 && +String(gOpen).split('|')[2] === 0, gOpen);
  await p.screenshot({ path: `/tmp/shot_${scheme}_guide.png` });
  okErr(p, `[${scheme}] day verses and guide`);
  await p.context().close();
}
// restore flow
{
  const p = await newPage(browser, file);
  await T(p, (a, T) => { const S = T.getS(); S.day = 4; T.rec(T.W[0].id).c = 2; });
  const mk = (name, obj) => { fs.writeFileSync('/tmp/' + name, typeof obj === 'string' ? obj : JSON.stringify(obj)); return '/tmp/' + name; };
  const good = mk('good.json', { app: 'mafaheem-trainer', S: { days: 12, day: 5, theme: 'dark', vlevel: 2, prog: { '01.01': { c: 3, days: ['2026-01-01'], types: ['type'], n: 5, wr: 0, w: 0, last: '2026-01-01', td: ['2026-01-01', '2026-01-02', '2026-01-03'] }, bogus: { c: 1 } }, vp: {}, vp2: { B1L01V01: { n: 2, best: 90, last: '2026-01-01', w: 0, help: 0, hist: [90, 90], dates: ['2026-01-01', '2026-01-02', '2026-01-03'] } }, vp3: {} } });
  const old = mk('old.json', { app: 'mafaheem-trainer', S: { days: 10, day: 2, prog: { '01.01': { c: 2, days: [], types: [], n: 2, wr: 0, w: 0, last: null } }, vp: { B1L01V01: { n: 1, best: 88, last: null, w: 0, help: 0, hist: [88] } } } });
  const empty = mk('empty.json', ''); const dmg = mk('dmg.json', '{"app":"mafaheem-trainer","S":{'); const wrong = mk('wrong.json', { app: 'other', S: {} }); const badr = mk('badr.json', { app: 'mafaheem-trainer', S: { days: 99, prog: {} } });
  const body = () => p.evaluate(() => document.body.innerText);
  await p.evaluate(() => document.querySelector('#btnMore').click()); await p.waitForTimeout(300);
  const hasBtn = '#restoreFile';
  for (const [name, f, valid] of [['damaged', dmg, false], ['empty', empty, false], ['wrong app', wrong, false], ['out-of-range days', badr, false]]) {
    const before = await T(p, (a, T) => JSON.stringify(T.getS().prog).length);
    await p.setInputFiles(hasBtn, f); await p.waitForTimeout(500);
    const t = await body(); const after = await T(p, (a, T) => JSON.stringify(T.getS().prog).length);
    check(`restore ${name} file: not a valid backup, nothing changed`, /not a valid backup/i.test(t) && before === after, t.slice(0, 200));
  }
  await p.setInputFiles(hasBtn, good); await p.waitForTimeout(500);
  const ask = await p.evaluate(() => ({ t: document.body.innerText, b: [...document.querySelectorAll('button')].map(b => b.textContent.trim()) }));
  check('restore asks before replacing', /Replace your current progress/.test(ask.t) && ask.b.includes('Restore'), ask);
  const cancel = 'Cancel'; 
  if (cancel) { await p.click(`button:has-text("${cancel}")`); await p.waitForTimeout(300); const d = await T(p, (a, T) => T.getS().day); check('cancel keeps current progress', d === 4, d); }
  await p.setInputFiles(hasBtn, good); await p.waitForTimeout(400); await p.click('button:has-text("Restore")'); await p.waitForTimeout(500);
  const gs = await T(p, (a, T) => { const S = T.getS(); return { days: S.days, day: S.day, theme: S.theme, vl: S.vlevel, bogus: !!S.prog.bogus, td: S.prog['01.01'].td.length, vd: S.vp2.B1L01V01.dates.length }; });
  check('restore good backup applied and cleaned', gs.days === 12 && gs.day === 5 && gs.vl === 2 && !gs.bogus && gs.td === 3 && gs.vd === 3, gs);
  await p.setInputFiles(hasBtn, old); await p.waitForTimeout(400); await p.click('button:has-text("Restore")'); await p.waitForTimeout(500);
  const os = await T(p, (a, T) => { const S = T.getS(); return { td: S.prog['01.01'].td, vp2: S.vp2, vp3: S.vp3, d: S.vp.B1L01V01.dates, ph: T.isPhD(S.prog['01.01']) }; });
  check('restore old backup (no td/dates/vp2/vp3) gets defaults, not PhD', Array.isArray(os.td) && os.td.length === 0 && Array.isArray(os.d) && os.d.length === 0 && !os.ph && typeof os.vp2 === 'object', os);
  // Reset
  await p.evaluate(() => { const b = document.querySelector('[data-act=reset]'); b && b.click(); }); await p.waitForTimeout(300);
  const rb = await p.$$eval('button', bs => bs.map(b => b.textContent.trim())); const rbtn = rb.find(x => /^(reset|yes|erase|delete)/i.test(x) && x !== 'Reset');
  const clk = await p.evaluate(() => [...document.querySelectorAll('.modal button')].map(b => b.textContent.trim()));
  if (clk.length) await p.click('.modal [data-x=yes]');
  await p.waitForTimeout(500);
  const rs = await T(p, (a, T) => ({ n: Object.keys(T.getS().prog).length, d: T.getS().day }));
  check('reset clears progress', rs.n === 0 && rs.d === 1, { rs, clk, rb: rb.slice(0, 12) });
  okErr(p, 'restore/reset');
  await p.context().close();
}
await browser.close();
const bad = results.filter(r => !r.ok); console.log(`\n${results.length - bad.length}/${results.length} passed`); process.exit(bad.length ? 1 : 0);
