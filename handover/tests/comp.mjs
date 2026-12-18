import { launch, check, T, results } from './lib.mjs';
const file = process.argv[2]; const browser = await launch();
const MOCK = () => {
  window.__spoken = [];
  const voices = [{ name: 'Maged', lang: 'ar-SA', voiceURI: 'maged' }];
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  const ss = { speaking: false, getVoices: () => voices, cancel() { ss._cur = null; }, speak(u) { window.__spoken.push({ t: u.text, r: u.rate, l: u.lang }); ss._cur = u; setTimeout(() => { if (ss._cur === u) { ss._cur = null; u.onend && u.onend({}); } }, 5); }, addEventListener() { } };
  Object.defineProperty(window, 'speechSynthesis', { value: ss, configurable: true });
  const st = window.setTimeout; window.setTimeout = (f, d, ...a) => st(f, d >= 300 ? d / 25 : d, ...a);
};
const NOSPEECH = () => { try { delete window.speechSynthesis; delete window.SpeechSynthesisUtterance; } catch (e) { } Object.defineProperty(window, 'speechSynthesis', { value: undefined, configurable: true }); };
const open = async (scheme = 'light', init = MOCK) => {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, colorScheme: scheme }); await ctx.addInitScript(init);
  const p = await ctx.newPage(); p.errors = []; p.on('pageerror', e => p.errors.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/fonts|TUNNEL/.test(m.text())) p.errors.push(m.text()); });
  await p.goto('file://' + file + '#mf-selftest'); await p.waitForSelector('#app .card'); return p;
};
const home = async p => { await p.click('[data-tab=verses]'); await p.click('[data-act=cpopenhome]'); await p.waitForSelector('[data-act=cpmix]'); };
const cur = p => T(p, (a, T) => { const VS = T.getVS(); const v = T.VBY[VS.ids[VS.i]]; return { id: v.id, ar: v.ar, ar_std: v.ar_std, en: v.en, book: v.book, ref: v.ref, phase: VS.phase, cp: VS.cp, n: VS.ids.length }; });

for (const scheme of ['light', 'dark']) {
  const p = await open(scheme); await home(p);
  let txt = await p.evaluate(() => document.body.innerText);
  check(`[${scheme}] competition home opens`, /Competition mode/.test(txt) && /Mixed/.test(txt) && /Book by book/.test(txt) && /Time limit/.test(txt), txt.slice(0, 200));
  await p.screenshot({ path: `/tmp/comp_home_${scheme}.png`, fullPage: true });
  // mixed: Book 1 only, 5
  await p.click('[data-act=cpbooks][data-arg="2"]'); await p.click('[data-act=cpbooks][data-arg="3"]'); await p.click('[data-act=cpsize][data-arg="5"]');
  const set = await T(p, (a, T) => ({ b: T.getS().cp.books, s: T.getS().cp.size }));
  check(`[${scheme}] books and size saved`, JSON.stringify(set) === '{"b":[1],"s":5}', set);
  await p.click('[data-act=cpmix]'); await p.waitForSelector('#cpStat');
  let c = await cur(p);
  const ids = await T(p, (a, T) => T.getVS().ids.map(id => T.VBY[id].book));
  check(`[${scheme}] mixed = 5 verses, all Book 1`, ids.length === 5 && ids.every(b => b === 1), ids);
  txt = await p.evaluate(() => document.body.innerText);
  const arW = (c.ar_std || c.ar).split(/\s+/).filter(w => w.length > 2)[0];
  check(`[${scheme}] nothing shown: no Arabic, no reference`, !txt.includes(arW) && !txt.includes(c.ref) && !/Word help|footnote/i.test(txt), { arW, txt: txt.slice(0, 300) });
  await p.waitForFunction(() => window.__T.getVS().cp.t0 > 0, null, { timeout: 8000 });
  let sp = await p.evaluate(() => window.__spoken.map(x => x.t));
  check(`[${scheme}] spoken twice, then timer starts`, sp.length === 2 && sp[0] === sp[1] && sp[0] === (c.ar_std || c.ar), sp);
  // typing during speech is allowed (textarea present and focused)
  const foc = await p.evaluate(() => document.activeElement && document.activeElement.id);
  check(`[${scheme}] answer box focused`, foc === 'vans', foc);
  await p.click('[data-act=cprespeak]'); await p.waitForFunction(() => window.__spoken.length === 3);
  await p.waitForTimeout(1200);
  const st = await T(p, (a, T) => ({ rp: T.getVS().cp.rp, t0: T.getVS().cp.t0 }));
  const clock = await p.$eval('#cpStat', e => e.innerText);
  check(`[${scheme}] respeak counted, timer keeps running`, st.rp === 1 && st.t0 > 0 && /0:0[1-9]/.test(clock) && /Extra replays: 1/.test(clock), { st, clock });
  await p.fill('#vans', c.en); await p.click('[data-act=cpcheck]'); await p.waitForSelector('.cptime');
  txt = await p.evaluate(() => document.body.innerText);
  const r1 = await T(p, (a, T) => ({ cp: T.getS().cp.p[1][a], vp: T.getS().vp[a] || null, ml: T.getS().mlog.length }), c.id);
  check(`[${scheme}] check: 100%, time shown, Arabic shown, no Try again`, /100%/.test(txt) && /Time:/.test(txt) && txt.includes(arW) && !(await p.$('[data-act=vretry]')), txt.slice(0, 300));
  check(`[${scheme}] stored apart from normal verse scores`, r1.cp && r1.cp.n === 1 && r1.cp.best === 100 && r1.cp.ex === 1 && r1.cp.bt != null && r1.cp.h[0].rp === 1 && r1.cp.h[0].x === c.en && r1.vp === null, r1);
  await p.click('#vnextBtn'); await p.waitForSelector('#cpStat');
  c = await cur(p);
  // skip
  await p.click('[data-act=cpskip]'); await p.waitForSelector('.cptime');
  txt = await p.evaluate(() => document.body.innerText);
  const r2 = await T(p, (a, T) => T.getS().cp.p[1][a], c.id);
  check(`[${scheme}] skip = 0%, recorded as skipped, book answer shown`, /Skipped/.test(txt) && /0%/.test(txt) && r2.h[0].k === 'skip' && r2.h[0].s === 0 && r2.best === null && r2.w === 2, r2);
  await p.click('#vnextBtn'); await p.waitForSelector('#cpStat');
  // time limit: set to 1 s on this verse
  await T(p, (a, T) => { T.getVS().cp.lim = 1; });
  await p.waitForSelector('.cptime', { timeout: 10000 });
  txt = await p.evaluate(() => document.body.innerText);
  check(`[${scheme}] time limit reached with nothing written = 0%`, /Time limit reached – nothing written/.test(txt), txt.slice(0, 200));
  await p.click('#vnextBtn'); await p.waitForSelector('#cpStat');
  c = await cur(p);
  await T(p, (a, T) => { T.getVS().cp.lim = 2; }); await p.fill('#vans', c.en.split(' ').slice(0, 3).join(' '));
  await p.waitForSelector('.cptime', { timeout: 10000 });
  txt = await p.evaluate(() => document.body.innerText);
  const r3 = await T(p, (a, T) => T.getS().cp.p[1][a], c.id);
  check(`[${scheme}] time limit with text = text is checked`, /your answer was checked/.test(txt) && r3.h[0].k === 'up' && r3.h[0].s > 0, r3 && r3.h);
  await p.click('#vnextBtn'); await p.waitForSelector('#cpStat');
  c = await cur(p);
  await p.waitForFunction(() => window.__T.getVS().cp.t0 > 0);
  await p.fill('#vans', c.en); await p.click('[data-act=cpcheck]'); await p.waitForSelector('.cptime');
  await p.click('#vnextBtn'); await p.waitForSelector('text=Verse by verse');
  txt = await p.evaluate(() => document.body.innerText);
  check(`[${scheme}] end screen: average, time, verse list`, /average time/i.test(txt) && /extra replays/i.test(txt) && (txt.match(/B1 L/g) || []).length === 5 && /skipped/.test(txt) && /New mixed session/.test(txt), txt.slice(0, 400));
  await p.screenshot({ path: `/tmp/comp_end_${scheme}.png`, fullPage: true });
  await p.click('[data-act=vend]'); await p.waitForSelector('[data-act=cpmix]');
  check(`[${scheme}] Done returns to competition home`, /Competition mode/.test(await p.evaluate(() => document.body.innerText)));
  // I know: seed lesson 1 with ex 3
  await T(p, (a, T) => { const s = T.getS(); T.VERSES.filter(v => v.lesson === 1).slice(0, 2).forEach(v => { s.cp.p[1][v.id] = { n: 3, best: 90, bt: 20, w: 0, ex: 3, h: [{ d: Date.now(), s: 90, t: 20, rp: 0, x: 'my answer here', k: 'ok' }] }; }); });
  await p.click('[data-act=cplesson][data-arg="1"]'); await p.waitForSelector('#cpStat');
  const nL = await T(p, (a, T) => ({ n: T.getVS().ids.length, all: T.VERSES.filter(v => v.lesson === 1).length, order: T.getVS().ids.join() === T.VERSES.filter(v => v.lesson === 1).map(v => v.id).join() }));
  check(`[${scheme}] lesson session = all verses of the lesson in order`, nL.n === nL.all && nL.order, nL);
  check(`[${scheme}] I know shown on a verse scored 85%+ 3 times`, !!(await p.$('[data-act=cpknow]')));
  await p.click('[data-act=cpknow]'); await p.waitForSelector('#cpStat');
  const k = await T(p, (a, T) => ({ i: T.getVS().i, d: T.getVS().done[0], sp: window.__spoken.length }));
  check(`[${scheme}] I know skips with no score`, k.i === 1 && k.d.k === 'know', k);
  await p.click('[data-act=cpknow]'); await p.waitForSelector('#cpStat');
  check(`[${scheme}] I know not shown on a new verse`, !(await p.$('[data-act=cpknow]')));
  await p.click('[data-act=vquit]'); await p.click('.modal .btn.pri, [data-act=cfok]').catch(() => { });
  await p.waitForTimeout(200);
  const after = await T(p, (a, T) => !!T.getVS());
  if (after) { const b = await p.$$eval('button', bs => bs.map(x => x.textContent)); check(`[${scheme}] quit`, false, b.slice(-5)); }
  else check(`[${scheme}] quit stops the session`, true);
  // history list
  if (!(await p.$('[data-act=cpmix]'))) await home(p);
  const v1 = await T(p, () => window.__T.VERSES[0].id);
  await p.click(`[data-act=cpopen][data-arg="${v1}"]`);
  txt = await p.evaluate(() => document.body.innerText);
  check(`[${scheme}] verse list shows tries and answers`, /my answer here/.test(txt) && /3 tries/.test(txt) && /best ⏱ 0:20/.test(txt), txt.slice(txt.indexOf('Book by book'), txt.indexOf('Book by book') + 400));
  await p.screenshot({ path: `/tmp/comp_list_${scheme}.png`, fullPage: true });
  // settings
  await p.selectOption('[data-chg=cplim]', '45');
  check(`[${scheme}] time limit setting saved`, (await T(p, (a, T) => T.getS().cp.lim)) === 45);
  // reload keeps data
  await p.reload(); await p.waitForSelector('#app .card');
  const kept = await T(p, (a, T) => ({ lim: T.getS().cp.lim, n: Object.keys(T.getS().cp.p[1]).length }));
  check(`[${scheme}] saved after reload`, kept.lim === 45 && kept.n >= 5, kept);
  // tab change while speaking stops speech
  await home(p); await p.click('[data-act=cpmix]'); await p.waitForSelector('#cpStat');
  await p.click('[data-act=vquit]'); await p.waitForTimeout(100);
  check(`[${scheme}] no page errors`, p.errors.length === 0, p.errors);
  await p.context().close();
}
// cleaning
{
  const p = await open('light');
  const r = await T(p, (a, T) => {
    const d = T.cleanCp(null), bad = T.cleanCp({ books: [9], size: 7, lim: 33, p: { 1: { nope: { n: 1 }, [T.VERSES[0].id]: { n: 'x', best: 500, h: [{ s: 50, k: 'weird', x: 5 }] } } } });
    const st = T.cleanState({ prog: {}, cp: 5 }, true), old = T.cleanState({ prog: {} }, true);
    return { d, bad, st, oldcp: old && old.cp };
  });
  check('cleanCp defaults', JSON.stringify(r.d.books) === '[1,2,3]' && r.d.size === 10 && r.d.lim === 0, r.d);
  const bv = r.bad.p[1][Object.keys(r.bad.p[1])[0]];
  check('cleanCp repairs bad values', JSON.stringify(r.bad.books) === '[1,2,3]' && r.bad.size === 10 && r.bad.lim === 0 && Object.keys(r.bad.p[1]).length === 1 && bv.best === 100 && bv.n === 0 && bv.h[0].k === 'ok' && bv.h[0].x === '', r.bad);
  check('restore: bad cp rejected, old backup gets empty cp', r.st === null && r.oldcp && r.oldcp.size === 10, r);
  await p.context().close();
}
// browser that cannot speak
{
  const p = await open('light', NOSPEECH); await home(p);
  check('no-speech note on home', /cannot read aloud/.test(await p.evaluate(() => document.body.innerText)));
  await p.click('[data-act=cpmix]'); await p.waitForSelector('#cpStat');
  const t0 = await T(p, (a, T) => T.getVS().cp.t0);
  check('no speech: timer starts at once', t0 > 0, t0);
  check('no-speech: no page errors', p.errors.length === 0, p.errors);
  await p.context().close();
}
await browser.close();
const f = results.filter(r => !r.ok).length; console.log(`\n${results.length - f}/${results.length} passed`); process.exit(f ? 1 : 0);
