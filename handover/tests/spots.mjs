import { launch, newPage, check, T, results } from './lib.mjs';
const b = await launch(); const p = await newPage(b, process.argv[2]);
// empty state
await p.click('[data-tab=test]'); let t = await p.evaluate(() => document.body.innerText);
check('empty: weak-spots card says to practise first, buttons disabled', /My weak spots/.test(t) && await p.$eval('[data-act=spots]', e => e.disabled), t.slice(0, 200));
// seed data like the real sheet
await p.evaluate(() => {
  const T = window.__T, S = T.getS(), now = Date.now();
  const mk = (id, m, e, s) => ({ t: now, id, l: 1, s, h: false, x: 'typed', m, e, o: [], r: [], n: ['believe (you: believed)'], g: [], ng: false, cp: '', src: 'verses' });
  S.mlog = [mk('B2L11V07', ['the', 'all', 'revealed'], ['sent'], 62), mk('B2L11V07', ['the'], ['sent'], 70), mk('B2L11V04', ['the', 'which'], [], 74), mk('B1L03V10', ['all'], [], 80), mk('B3L22V04', ['will'], [], 55), mk('B3L22V06', ['themselves'], [], 42), mk('B1L02V10', ['the'], [], 60)];
  S.vp = { B2L11V07: { n: 2, best: 70, last: '2026-12-05', w: 2, help: 0, hist: [62, 70], dates: [] }, B1L03V10: { n: 1, best: 95, last: '2026-12-05', w: 0, help: 0, hist: [95], dates: [] } };
  const ws = T.W.slice(10, 30); S.log = []; ws.forEach((w, i) => { for (let k = 0; k < 20 - i; k++) S.log.push({ t: now, id: w.id, qt: 'type', c: 'wrong', r: w.en }); });
  localStorage.setItem('mafaheem_trainer_v1', JSON.stringify(S)); T.render();
});
await p.click('[data-tab=test]'); t = await p.evaluate(() => document.body.innerText);
check('card shows counts from the data', /verse/.test(t) && /word/.test(t) && !(await p.$eval('[data-act=spots]', e => e.disabled)), t.slice(0, 260));
const it = await T(p, (a, T) => ({ q10: T.spotItems(10), q20: T.spotItems(20), sv: T.spotVerses(5), sw: T.spotWords(8), first: T.W.slice(10, 12).map(w => w.id) }));
check('quick 10 = 3 verses + 7 typed words, all weak ones first', it.q10.length === 10 && it.q10.filter(x => x.vid).length === 3 && it.q10.filter(x => x.qt === 'type').length === 7 && it.sw[0] === it.first[0], { n: it.q10.length, sv: it.sv, sw: it.sw.slice(0, 3) });
check('verses ranked by most slips; a verse last scored 95 is left out', it.sv[0] === 'B2L11V07' && it.sv.indexOf('B1L03V10') < 0 && it.sv.length === 5, it.sv);
check('20 = 5 verses + 15 words, no duplicates', it.q20.length === 20 && it.q20.filter(x => x.vid).length === 5 && new Set(it.q20.map(x => x.vid || x.id)).size === 20, it.q20.length);
// slips panel
await p.evaluate(() => window.__T.ACT.vone('B2L11V07')); await p.waitForTimeout(200);
await p.fill('textarea', 'my typed text'); await p.click('[data-act=vslips]'); await p.waitForTimeout(150);
const sl = await p.evaluate(() => ({ t: document.body.innerText, ta: document.querySelector('textarea').value }));
check('slips panel: left out the ×2, sent added ×2, best, tries; typed text kept', /Your past slips on this verse/.test(sl.t) && /the\s*×2/.test(sl.t) && /sent\s*×2/.test(sl.t) && /2 imperfect tries/.test(sl.t) && /best 70%/.test(sl.t) && sl.ta === 'my typed text', sl.t.slice(0, 500));
await p.click('[data-act=vslips]'); check('Hide works', !/Your past slips/.test(await p.evaluate(() => document.body.innerText)));
await p.evaluate(() => window.__T.ACT.vone('B1L01V01')); await p.waitForTimeout(200); await p.click('[data-act=vslips]');
check('no slips yet message', /No slips recorded for this verse yet/.test(await p.evaluate(() => document.body.innerText)));
// run the real session
await p.reload(); await p.waitForSelector('#app .card'); await p.click('[data-tab=test]'); await p.click('[data-act=spots][data-arg="10"]'); await p.waitForTimeout(300);
const click = async sel => { const e = await p.$(sel); if (e) { await e.click(); await p.waitForTimeout(50); return true; } return false; };
let g = 0, sawV = 0, sawSlipsBtn = false;
while (g++ < 120) {
  if (await p.$('textarea')) { sawV++; sawSlipsBtn = sawSlipsBtn || !!(await p.$('[data-act=vslips]')); await p.fill('textarea', 'x'); await click('[data-act=vcheck]'); await click('[data-act=vnext]'); continue; }
  const inp = await p.$('#app input[type=text], #app input:not([type])'); if (inp) { await inp.fill('x'); await click('[data-act=check]'); await click('[data-act=next]'); continue; }
  if (await click('[data-act=pickopt]')) { await click('[data-act=check]'); await click('[data-act=next]'); continue; }
  if (await click('[data-act=check]')) { await click('[data-act=next]'); continue; } if (await click('[data-act=next]')) continue; break;
}
const end = await p.evaluate(() => document.body.innerText);
check('weak-spot test ran to the end with 3 verses (with the slips button) and a result', sawV >= 1 && sawSlipsBtn && /right out of \d+ answers/.test(end), { sawV, end: end.slice(0, 120) });
check('no console errors', p.errors.length === 0, p.errors);
await b.close(); console.log(results.every(x => x.ok) ? 'ALL OK' : 'FAIL');
