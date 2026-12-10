import { launch, newPage, check, T, results } from './lib.mjs';
import fs from 'fs';
const file = process.argv[2]; const browser = await launch();
const page = await newPage(browser, file);
// caps
const c = await T(page, (a, T) => {
  const out = { neg: [], miss: [], reord: [], book: 0, n: 0 };
  const vs = T.VERSES.filter((v, i) => i % 7 === 0);
  for (const v of vs) for (const l of [1, 2, 3]) {
    const J = T.VLEVELS[l].judge; const words = v.en.split(' ');
    out.n++;
    const hasNeg = /\b(not|no|never|nor)\b/i.test(v.en);
    if (!hasNeg) { const t = [words[0], 'not', ...words.slice(1)].join(' '); const r = J(v, t); if (r.total > 49) out.neg.push([v.id, l, r.total]); }
    else if (words.some(x => /^(not|no)$/i.test(x))) { const t = words.filter(x => !/^(not|no)$/i.test(x)).join(' '); const r = J(v, t); if (r.total > 49) out.neg.push(['rm', v.id, l, r.total]); }
    let depth = 0, idx = -1; words.forEach((x, i) => { const o = (x.match(/\(/g) || []).length, c = (x.match(/\)/g) || []).length; const inb = depth > 0 || o > 0; depth += o - c; if (idx < 0 && i > 1 && !inb && x.length > 4 && !/^(and|the|from|who|which|that|those|towards|upon|with|into|before|after|about)$/i.test(x) && !/[,\/]/.test(x)) idx = i; });
    if (idx > 0 && !hasNeg) { const t = words.filter((x, i) => i !== idx).join(' '); const r = J(v, t); if (!hasNeg && r.total > 84) out.miss.push([v.id, l, r.total]); }
  }
  for (const v of vs.slice(0, 40)) { const w = v.en.split(' '); if (w.length > 6) { const t = [w[3], w[4], ...w.slice(0, 3), ...w.slice(5)].join(' '); const r = T.VLEVELS[1].judge(v, t); if (r.total > 84 && !/\b(not|no)\b/i.test(v.en)) out.reord.push([v.id, r.total]); } }
  return { ...out, neg: out.neg.slice(0, 5), nneg: out.neg.length, nmiss: out.miss.length, miss: out.miss.slice(0, 5), reord: out.reord.slice(0, 5) };
});
check('cap 49: not/no added or missing', c.nneg === 0, c);
check('cap 84: a missing word never Excellent', c.nmiss === 0, c.miss);
check('cap 84: L1 reorder never Excellent', c.reord.length === 0, c.reord);
const reason = await T(page, (a, T) => { const v = T.VERSES[5]; const w = v.en.split(' '); const r = T.VLEVELS[1].judge(v, [w[0], 'not', ...w.slice(1)].join(' ')); return r.cap; });
check('cap carries a one-line reason', reason && reason.max === 49 && reason.why && String(reason.why).length > 5, reason);
// connectors/brackets left out do not block Excellent
const soft = await T(page, (a, T) => { let n = 0, bad = []; for (const v of T.VERSES.slice(0, 120)) { const t = v.en.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim(); for (const l of [1, 2, 3]) { const r = T.VLEVELS[l].judge(v, t); n++; if (r.total >= 85 && r.cap) bad.push([v.id, l]); } } return { n, bad: bad.slice(0, 3) }; });
check('brackets left out score without a cap block', soft.bad.length === 0, soft);
// cleanState: damaged / old / ranges
const cs = await T(page, (a, T) => {
  const o = [];
  const junk = [{}, { days: 'a' }, { days: 99, day: -4, vlevel: 9, theme: 'pink', prog: [], vp: 3, vp2: { 'zz': { n: 1 } } }, { prog: { '01.01': { td: 'x', right: 'a' }, nope: { n: 1 } }, vp: { v1: 5 } }];
  for (const j of junk) { let s; try { s = T.cleanState(j, false); } catch (e) { o.push(['threw', JSON.stringify(j), String(e)]); continue; }
    if (!(s.days >= 3 && s.days <= 32)) o.push(['days', s.days]); if (!(s.day >= 1 && s.day <= s.days)) o.push(['day', s.day]); if (![1, 2, 3].includes(s.vlevel)) o.push(['vlevel', s.vlevel]); if (!['auto', 'light', 'dark'].includes(s.theme)) o.push(['theme', s.theme]);
    if (typeof s.prog !== 'object' || Array.isArray(s.prog)) o.push(['prog']); for (const k in s.prog) if (!T.BY[k]) o.push(['unknown word kept', k]); for (const k of ['vp', 'vp2', 'vp3']) for (const id in s[k]) if (!T.VBY[id]) o.push(['unknown verse', id]); }
  const strict = [null, 5, 'x', [], { days: 'a' }, { days: 99 }]; let rejected = 0; for (const j of strict) { try { if (T.cleanState(j, true) === null) rejected++; } catch (e) { } }
  return { o, rejected, total: strict.length };
});
check('cleanState repairs ranges/types, drops unknown ids', cs.o.length === 0, cs.o);
check('strict mode rejects broken files', cs.rejected >= 5, cs);
await page.context().close();

// damaged localStorage at start-up
for (const bad of ['{not json', '[]', '{"days":"abc","prog":5,"vp":null}', '"x"']) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 } }); await ctx.addInitScript(b => { try { localStorage.setItem('mafaheem_trainer_v1', b); } catch (e) { } }, bad);
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + file + '#mf-selftest'); await p.waitForTimeout(800);
  const ok = await p.evaluate(() => !!document.querySelector('#app .card'));
  check('damaged localStorage ' + bad.slice(0, 14) + ' still starts', ok && errs.length === 0, errs);
  await ctx.close();
}
// emergency page + reset + reload
{
  const p = await newPage(browser, file);
  await T(p, (a, T) => { T.emergency(new Error('x')); });
  const t = await p.evaluate(() => ({ txt: document.body.innerText, re: !!document.querySelector('[data-act=emreload]'), rs: !!document.querySelector('[data-act=emreset]') }));
  check('emergency page has Reload and Reset', t.re && t.rs && /went wrong/i.test(t.txt), t);
  await p.evaluate(() => { localStorage.setItem('mafaheem_trainer_v1', JSON.stringify({ days: 10, day: 4 })); });
  await p.click('[data-act=emreset]'); await p.waitForTimeout(600);
  const after = await p.evaluate(() => ({ ls: localStorage.getItem('mafaheem_trainer_v1'), card: !!document.querySelector('#app .card'), body: document.body.innerText.slice(0, 200) }));
  check('emergency Reset restarts the app', after.card, after);
  await p.context().close();
}
// broken render -> emergency automatically
{
  const p = await newPage(browser, file);
  await T(p, (a, T) => { const S = T.getS(); S.day = 'oops'; S.days = null; S.prog = null; T.render(); });
  const t = await p.evaluate(() => document.body.innerText.slice(0, 200));
  check('a failing screen shows emergency page, not blank', t.length > 20, t);
  await p.context().close();
}
await browser.close();
const bad = results.filter(r => !r.ok); console.log(`\n${results.length - bad.length}/${results.length} passed`); process.exit(bad.length ? 1 : 0);
