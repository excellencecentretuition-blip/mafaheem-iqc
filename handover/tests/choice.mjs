// Which meaning here? (rule cards, drill, coach chip): node choice.mjs <html>
import { launch, newPage, check, results, T } from './lib.mjs';
const file = process.argv[2];
const b = await launch();
for (const scheme of ['light', 'dark']) {
  const p = await newPage(b, file, { scheme });
  const tag = s => '[' + scheme + '] ' + s;
  await p.click('[data-tab="learn"]');
  check(tag('Learn has the Which meaning card'), (await p.textContent('#app')).includes('Which meaning here?'));
  await p.click('[data-act="mcopen"]');
  let t = await p.textContent('#app');
  check(tag('start screen with 6 sets'), t.includes('Mixed 12') && t.includes('Rule cards') && (await p.$$('[data-act="mcgo"]')).length === 7, (await p.$$('[data-act="mcgo"]')).length);
  await p.click('[data-act="mcrules"]');
  t = await p.textContent('#app');
  check(tag('rule cards: all families and lesson habits'), ['فَ', 'لَا', 'مَا', 'ذٰلِكَ', 'Lesson habits', 'Not so in'].every(x => t.includes(x)));
  check(tag('no sideways scroll (360 px)'), await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
  if (scheme === 'light') await p.screenshot({ path: '/home/claude/work/mc_rules.png', fullPage: false });
  await p.click('[data-act="mchome"]');
  await p.click('[data-act="mcgo"][data-arg="fa"]');
  check(tag('question shows highlighted word and 2 options'), await p.$('mark.wsmk') && (await p.$$('.opt')).length === 2);
  if (scheme === 'light') await p.screenshot({ path: '/home/claude/work/mc_q.png' });
  // answer 12 questions: first wrong on purpose, then correct
  const itemsOf = () => T(p, (a, T) => ({ f: T.getS().mc.c }));
  let right = 0, asked = 0;
  for (let n = 0; n < 12; n++) {
    const txt = await p.textContent('#app');
    const vref = txt; // pick: option 0 for first, else click the right one by trying option 0 then reading result
    await p.click('.opt >> nth=0');
    const ok = !!(await p.$('.opt.right.wrong, .opt.wrong'))  ? false : true;
    asked++; if (ok) right++;
    check(tag('feedback after answer #' + (n + 1)), await p.$('[data-act="mcnext"]') && (await p.textContent('#app')).includes('The verse’s English') && (await p.$('.sgkey')));
    await p.click('[data-act="mcnext"]');
  }
  t = await p.textContent('#app');
  check(tag('end screen with score'), /\d+ \/ 12/.test(t) && t.includes('My accuracy'), t.slice(0, 120));
  const st = await T(p, (a, T) => JSON.parse(JSON.stringify(T.getS().mc)));
  check(tag('accuracy saved'), st.c.fa && st.c.fa[1] === 12 && st.c.fa[0] === right, st);
  check(tag('misses saved'), st.m.length === 12 - right, st.m);
  if (12 - right > 0) {
    check(tag('Again with my misses'), await p.$('[data-act="mcagain"]'));
    await p.click('[data-act="mcagain"]');
    check(tag('again set size = misses'), (await p.textContent('.pill')).trim() === '1 / ' + (12 - right));
    await p.click('[data-act="mcclose"]'); /* ‹ Back = one step back: the Which meaning start screen (Stage 20 B) */
    if (await p.$('[data-act="mcopen"]')) await p.click('[data-act="mcopen"]');
    check(tag('My misses set listed'), (await p.textContent('#app')).includes('My misses'));
  }
  // every family: first item starts and renders without errors
  for (const f of ['la', 'ma', 'dh', 'nz', 'il', 'all']) {
    if (await p.$('[data-act="mchome"]')) await p.click('[data-act="mchome"]');
    else if (!(await p.$('[data-act="mcgo"]'))) { if (await p.$('[data-act="mcclose"]')) await p.click('[data-act="mcclose"]'); if (await p.$('[data-act="mcopen"]')) await p.click('[data-act="mcopen"]'); }
    await p.click('[data-act="mcgo"][data-arg="' + f + '"]');
    check(tag('family ' + f + ' question renders'), await p.$('mark.wsmk') && (await p.$$('.opt')).length >= 2);
    await p.click('.opt >> nth=0'); await p.click('[data-act="mcnext"]');
  }
  // data checks
  const d = await T(p, (a, T) => {
    const it = T.MC_ITEMS, bad = [];
    it.forEach(x => { const v = T.VBY[x.v]; const toks = (v.ar_std || v.ar).split(/\s+/); if (!v || x.t >= toks.length || x.a >= x.o.length) bad.push(x.v + '#' + x.t); });
    const keys = new Set(it.map(x => x.v + '#' + x.t));
    return { n: it.length, bad, dup: it.length - keys.size };
  });
  check(tag('223 items, all point at a real word, no duplicates'), d.n === 223 && !d.bad.length && d.dup === 0, d);
  // coach chip
  const chip = await T(p, (a, T) => {
    const w = T.W.find(x => x.ar.replace(/[\u064B-\u0652\u0670]/g, '') === 'قال' && x.book === 1);
    if (!w) return { w: false }; const r = T.WSV.find(w), x = r.own.concat(r.other).find(z => z.v.id === 'B1L05V01');
    return { w: !!w, found: !!x, html: x ? T.mcChip(x.v, x.marks) : '' };
  });
  check(tag('coach chip for فَقَالَ says so'), chip.found && chip.html.includes('“So”') && chip.html.includes('Book 1'), chip);
  const chip2 = await T(p, (a, T) => T.mcChip(T.VBY['B1L01V06'], new Set([0])));
  check(tag('no chip where there is no item'), chip2 === '');
  // junk state repair
  const rep = await T(p, (a, T) => { const s = T.cleanState({ mc: { c: { fa: [99, 3], zz: [1, 1], la: 'x' }, m: ['B1L05V01#5', 'bad', 7, 'B9L01V01#1'] } }); return s.mc; });
  check(tag('cleanState repairs junk'), rep.c.fa && rep.c.fa[0] === 3 && rep.c.fa[1] === 3 && !rep.c.zz && !rep.c.la && rep.m.length === 1, rep);
  const rep2 = await T(p, (a, T) => T.cleanState({}).mc);
  check(tag('cleanState with nothing gives empty mc'), rep2.m.length === 0 && Object.keys(rep2.c).length === 0, rep2);
  // reload keeps accuracy
  await p.reload(); await p.waitForSelector('#app .card');
  const st2 = await T(p, (a, T) => JSON.parse(JSON.stringify(T.getS().mc.c)));
  check(tag('accuracy kept after reload'), st2.fa && (st2.fa[1] === 12 || st2.fa[1] === 13), st2);
  check(tag('no console errors'), p.errors.length === 0, p.errors);
  await p.context().close();
}
const bad = results.filter(r => !r.ok); console.log('\n' + results.length + ' checks, ' + bad.length + ' failed');
await b.close(); process.exit(bad.length ? 1 : 0);
