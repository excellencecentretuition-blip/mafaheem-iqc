import { launch, newPage, check, T, results } from './lib.mjs';
import fs from 'fs';
const file = process.argv[2]; const browser = await launch();
async function ok(p, m) { const e = p.errors.filter(x => !/fonts|ERR_TUNNEL/.test(x)); check(m + ' (no console errors)', e.length === 0, e); }
// Day plan + mixed test with verses
{
  const p = await newPage(browser, file);
  const r = await T(p, (a, T) => {
    const S = T.getS(); const out = [];
    for (let d = 1; d <= S.days; d++) { S.day = d; const ids = T.dayVerseIds(d); const st = T.stepStatus(d); out.push([d, ids.length, Object.keys(st).join(',')]); }
    S.day = 1; return { days: S.days, out: out.slice(0, 4), hasVerses: out.some(o => o[1] > 0), keys: out[0][2] };
  });
  check('step status has verses key', /verses/.test(r.keys), r);
  for (const n of [10, 20, 30]) {
    const m = await T(p, (n, T) => { const S = T.getS(); S.day = S.days; const bad = []; let nv = 0; for (let k = 0; k < 20; k++) { const it = T.mixedItems(n, null); const v = it.filter(x => x.vid).length; nv = v; if (it.length !== n) bad.push(['len', it.length]); if (new Set(it.map(x => x.vid || x.id)).size !== it.length) bad.push('dup'); } return { nv, bad }; }, n);
    check(`mixed test ${n} has ${n <= 10 ? 2 : n <= 20 ? 3 : 4} verses`, m.nv === (n <= 10 ? 2 : n <= 20 ? 3 : 4) && m.bad.length === 0, m);
  }
  // run a real mixed test through the UI
  await p.evaluate(() => { window.__T.ACT.mixed('10'); });
  await p.waitForTimeout(300);
  let guard = 0, sawVerse = false, ended = false;
  const click = async sel => { const e = await p.$(sel); if (e) { await e.click(); await p.waitForTimeout(60); return true; } return false; };
  while (guard++ < 120) {
    if (await p.$('textarea')) {
      sawVerse = true;
      const en = await p.evaluate(() => { const V = window.__T.getVS(); const id = V && (V.cur || (V.ids && V.ids[V.i]) || V.id); const o = V && (V.v || V.verse); return (o && o.en) || (id && window.__T.VBY[id] && window.__T.VBY[id].en) || ''; });
      await p.fill('textarea', en || 'test');
      if (!(await click('[data-act=vcheck]'))) break;
      await click('[data-act=vnext]'); continue;
    }
    if (await click('[data-act=pickopt]')) { await click('[data-act=check]'); await click('[data-act=next]'); continue; }
    const inp = await p.$('#app input[type=text], #app input:not([type])');
    if (inp) { await inp.fill('x'); await click('[data-act=check]'); await click('[data-act=next]'); continue; }
    if (await click('[data-act=check]')) { await click('[data-act=next]'); continue; }
    if (await click('[data-act=next]')) continue;
    ended = true; break;
  }
  const txt = await p.evaluate(() => document.body.innerText);
  check('mixed test ran with an embedded verse and finished', sawVerse && ended, { sawVerse, ended, guard, txt: txt.slice(0, 300) });
  await ok(p, 'mixed test');
  await p.context().close();
}
await browser.close();
const bad = results.filter(r => !r.ok); console.log(`\n${results.length - bad.length}/${results.length} passed`); process.exit(bad.length ? 1 : 0);
