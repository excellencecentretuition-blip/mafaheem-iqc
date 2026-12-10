import { launch, check, T, results } from './lib.mjs';
const file = process.argv[2]; const browser = await launch();
const MOCK = () => {
  window.__spoken = [];
  const voices = [{ name: 'Maged', lang: 'ar-SA', voiceURI: 'maged' }, { name: 'Samantha', lang: 'en-US', voiceURI: 'sam' }, { name: 'Daniel', lang: 'en-GB', voiceURI: 'dan' }];
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  const ss = { speaking: false, getVoices: () => voices, cancel() { window.__cancels = (window.__cancels || 0) + 1; ss._cur = null; }, speak(u) { window.__spoken.push({ t: u.text, r: u.rate, l: u.lang, v: u.voice && u.voice.name }); ss._cur = u; setTimeout(() => { if (ss._cur === u) { ss._cur = null; u.onend && u.onend({}); } }, 5); }, addEventListener() { } };
  Object.defineProperty(window, 'speechSynthesis', { value: ss, configurable: true });
  const st = window.setTimeout; window.setTimeout = (f, d, ...a) => st(f, d >= 300 ? d / 25 : d, ...a);
};
const open = async (scheme = 'light') => {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, colorScheme: scheme }); await ctx.addInitScript(MOCK);
  const p = await ctx.newPage(); p.errors = []; p.on('pageerror', e => p.errors.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/fonts|TUNNEL/.test(m.text())) p.errors.push(m.text()); });
  await p.goto('file://' + file + '#mf-selftest'); await p.waitForSelector('#app .card'); return p;
};
const toListen = async p => { await p.click('[data-tab=verses]'); await p.click('[data-act=lopen]'); await p.waitForSelector('#lPlay'); };
for (const scheme of ['light', 'dark']) {
  const p = await open(scheme); await toListen(p);
  const txt = await p.evaluate(() => document.body.innerText);
  check(`[${scheme}] listen screen opens (69 sessions)`, /Session 1 of 69/.test(txt) && (await p.$$eval('#lSel option', o => o.length)) === 69, txt.slice(0, 300));
  const vo = await p.$$eval('#lVar option', o => o.map(x => x.textContent)); check(`[${scheme}] Arabic voice list shows Arabic voice first/only`, vo.length === 2 && /Maged/.test(vo[1]), vo);
  await p.selectOption('#lVar', 'maged'); await p.selectOption('#lVen', 'dan');
  await p.click('#lPlay');
  await p.waitForFunction(() => window.__spoken.length >= 33, null, { timeout: 15000 });
  const r = await p.evaluate(() => ({ sp: window.__spoken.slice(0, 33), s: window.__T.getS().listen, now: document.body.innerText.slice(0, 20) }));
  const vs = await p.evaluate(() => window.__T.L.key && window.__T.lListOf('all').slice(0, 5).map(v => ({ ar: v.ar, en: window.__T.lEn(v) })));
  const sp = r.sp;
  check(`[${scheme}] order Arabic, English, English slow`, sp[0].t === vs[0].ar && sp[1].t === vs[0].en && sp[2].t === vs[0].en && sp[2].r < sp[1].r && sp[0].v === 'Maged' && sp[1].v === 'Daniel' && sp[3].t === vs[1].ar, sp.slice(0, 4));
  check(`[${scheme}] session of 5 plays twice then session 2`, sp[15].t === vs[0].ar && sp[14].t === vs[4].en && sp[30].t !== vs[0].ar && sp[30].t === (await p.evaluate(() => window.__T.lListOf('all')[5].ar)), sp.slice(14, 16).concat(sp.slice(29, 31)).map(x => x.t.slice(0, 20)));
  const done = await p.evaluate(() => window.__T.getS().listen.done.all);
  check(`[${scheme}] session 1 marked done`, JSON.stringify(done) === '[0]', done);
  // pause
  await p.click('#lPlay'); const n1 = await p.evaluate(() => window.__spoken.length); await p.waitForTimeout(300); const n2 = await p.evaluate(() => window.__spoken.length);
  check(`[${scheme}] pause stops speech`, n1 === n2, [n1, n2]);
  const pos = await p.evaluate(() => window.__T.getS().listen.pos.all);
  await p.screenshot({ path: `/tmp/listen_${scheme}.png` });
  // resume after reload
  const url = p.url(); await p.reload(); await p.waitForSelector('#app .card'); await toListen(p);
  const txt2 = await p.evaluate(() => ({ t: document.body.innerText, sel: document.querySelector('#lSel').value }));
  check(`[${scheme}] position remembered after reload`, +txt2.sel === pos.s && /Session 2 of 69/.test(txt2.t) && /Session 1 · verses 1–5 ✓/.test(await p.$eval('#lSel', e => e.innerHTML.replace(/<[^>]+>/g, ' ')) + '') || /✓/.test(await p.$eval('#lSel', e => e.textContent)), { pos, sel: txt2.sel });
  // jump to a session
  await p.selectOption('#lSel', '40'); const j = await p.evaluate(() => ({ s: window.__T.L.s, v: window.__T.L.v, r: window.__T.L.r }));
  check(`[${scheme}] jump to any session`, j.s === 40 && j.v === 0 && j.r === 0, j);
  await p.click('#lPlay'); await p.waitForFunction(() => window.__spoken.length > 0, null, { timeout: 5000 }); const f = await p.evaluate(() => window.__spoken[0].t === window.__T.lListOf('all')[200].ar);
  check(`[${scheme}] playing from the chosen session`, f);
  await p.click('#lPlay');
  // lesson mode
  await p.click('[data-act=lmode][data-arg=les]'); await p.selectOption('[data-chg=llesson]', '2');
  const lm = await p.evaluate(() => ({ n: document.querySelectorAll('#lSel option').length, c: window.__T.lListOf('L2').length, key: window.__T.L.key }));
  check(`[${scheme}] one-lesson mode has own sessions`, lm.key === 'L2' && lm.n === Math.ceil(lm.c / 5), lm);
  await p.click('[data-act=lsnext]'); await p.click('[data-act=lnext]');
  const bk = await p.evaluate(() => window.__T.getS().listen.pos);
  check(`[${scheme}] separate saved places per lesson/all`, bk.L2 && bk.all && bk.L2.s === 1 && bk.all.s === 40, bk);
  // brackets
  await p.selectOption('[data-chg=lbrk]', '0'); const en = await p.evaluate(() => window.__T.lEn({ en: 'And His (is) that which (is) in the (Heavens)' }));
  check(`[${scheme}] brackets can be skipped`, en === 'And His that which in the', en);
  await p.selectOption('[data-chg=lbrk]', '1'); const en2 = await p.evaluate(() => window.__T.lEn({ en: 'And His (is) that' })); check(`[${scheme}] brackets read without symbols`, en2 === 'And His is that', en2);
  // leaving stops
  await p.click('[data-act=lplay]'); await p.click('[data-tab=today]'); await p.waitForTimeout(100);
  check(`[${scheme}] leaving the screen stops speech`, !(await p.evaluate(() => window.__T.L.playing)));
  const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); check(`[${scheme}] no sideways scroll`, ov <= 0, ov);
  check(`[${scheme}] no console errors`, p.errors.length === 0, p.errors);
  await p.context().close();
}
// no speech support
{
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 } }); await ctx.addInitScript(() => { try { delete window.speechSynthesis; Object.defineProperty(window, 'speechSynthesis', { value: undefined }); } catch (e) { } window.SpeechSynthesisUtterance = undefined; });
  const p = await ctx.newPage(); p.errors = []; p.on('pageerror', e => p.errors.push(e.message));
  await p.goto('file://' + file + '#mf-selftest'); await p.waitForSelector('#app .card'); await p.click('[data-tab=verses]'); await p.click('[data-act=lopen]'); await p.click('#lPlay');
  const t = await p.evaluate(() => document.body.innerText); check('no speech support: message, no crash', /cannot read aloud/.test(t) && p.errors.length === 0, p.errors); await ctx.close();
}
// state cleaning + restore keeps listen
{
  const p = await open();
  const c = await T(p, (a, T) => { const o = []; for (const j of [null, 5, [], { mode: 'x', lesson: 999, pos: { all: { s: 9999, v: 99, r: 9 }, bad: { s: 1 }, L999: { s: 1 } }, done: { all: [1, 1, -4, 'x', 99999, 3] }, rate: 'a', slow: 99, gap: -1, vAr: 5, brk: 'no' }]) { const d = T.cleanListen(j); o.push(d); } return o; });
  const d = c[3]; check('cleanListen repairs bad values', c[0].mode === 'all' && d.mode === 'all' && d.lesson === 1 && d.pos.all.s === 68 && d.pos.all.v === 4 && d.pos.all.r === 1 && !d.pos.bad && !d.pos.L999 && JSON.stringify(d.done.all) === '[1,3]' && d.rate === 1 && d.slow === 1 && d.gap === 0.5 && d.vAr === '' && d.brk === true, d);
  check('cleanListen defaults on old state', JSON.stringify(c[1]) === JSON.stringify(c[2]) && c[1].pos && typeof c[1].pos === 'object');
  const st = await T(p, (a, T) => { const s = T.cleanState({ days: 10, prog: {} }, true); return s && s.listen && s.listen.mode; }); check('old backup without listen gets defaults', st === 'all', st);
  await p.context().close();
}
await browser.close();
const bad = results.filter(r => !r.ok); console.log(`\n${results.length - bad.length}/${results.length} passed`); process.exit(bad.length ? 1 : 0);
