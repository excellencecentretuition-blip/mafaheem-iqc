// Day plan tests (Stage 20, batch C: 3 to 90 days, every day completes a verse): node plan.mjs <built or source html>
import { launch, newPage, check, results, T } from './lib.mjs';
const file = process.argv[2];
const b = await launch();
for (const scheme of ['light', 'dark']) {
  const p = await newPage(b, file, { scheme });
  const tag = s => '[' + scheme + '] ' + s;
  // ---- data ----
  const data = await T(p, (a, T) => ({ vw: Object.keys(T.VW).length, links: Object.values(T.VW).reduce((s, x) => s + x.length, 0), allIds: Object.values(T.VW).every(x => x.every(id => T.BY[id])), own: T.VERSES.every(v => (T.VW[v.id] || []).every(id => T.BY[id].lesson <= v.lesson)), vx: [...T.VX], order: T.PLAN_ORDER.length, uniq: new Set(T.PLAN_ORDER).size, lessonOrder: T.PLAN_ORDER.every((id, i) => i === 0 || T.BY[T.PLAN_ORDER[i - 1]].lesson <= T.BY[id].lesson) }));
  check(tag('VW: every verse has its list words (343 verses, ~3,000 links, all ids real, own or earlier lesson)'), data.vw === 343 && data.links > 2500 && data.allIds && data.own, data);
  check(tag('VX: the 4 opening-letter verses'), data.vx.length === 4 && data.vx.includes('B1L09V05') && data.vx.includes('B1L10V01'), data.vx);
  check(tag('PLAN_ORDER: all 792 words once, lesson order kept'), data.order === 792 && data.uniq === 792 && data.lessonOrder, data);
  // ---- every n from 3 to 90 ----
  const all = await T(p, (a, T) => {
    const out = [], N = T.W.length;
    for (let n = 3; n <= 90; n++) {
      const t0 = performance.now(), pl = T.planBuild(n), ms = performance.now() - t0;
      const sizes = pl.days.map(d => d.ids.length), vs = pl.days.map(d => d.vids.length), avg = N / n;
      const words = new Set(); pl.days.forEach(d => d.ids.forEach(id => words.add(id)));
      const verses = new Set(); pl.days.forEach(d => d.vids.forEach(id => verses.add(id)));
      const okNeed = T.VERSES.every(v => (T.VW[v.id] || []).every(id => pl.wd[id] <= pl.vd[v.id]) && pl.vd[v.id] >= Math.min(...T.W.filter(w => w.lesson === v.lesson).map(w => pl.wd[w.id])));
      const inLessonOrder = pl.days.every((d, k) => k === 0 || T.BY[pl.days[k - 1].ids[pl.days[k - 1].ids.length - 1]].lesson <= T.BY[d.ids[0]].lesson);
      out.push({ n, days: pl.days.length, ms, words: words.size, verses: verses.size, vsum: vs.reduce((a, b) => a + b, 0), min: Math.min(...sizes), max: Math.max(...sizes), noVerse: vs.filter(x => x === 0).length, okNeed, inLessonOrder, dev: Math.max(...sizes.map(s => Math.abs(s - avg))) / avg, segs: pl.days.every(d => d.segs.length > 0 && d.segs.every(s => s.i >= 1 && s.i <= s.k)) });
    }
    return out;
  });
  check(tag('3…90 days: every plan has n days, all 792 words and all 343 verses, each once'), all.every(x => x.days === x.n && x.words === 792 && x.verses === 343 && x.vsum === 343), all.filter(x => !(x.days === x.n && x.words === 792 && x.verses === 343 && x.vsum === 343)).slice(0, 3));
  check(tag('3…90 days: no day without a complete verse'), all.every(x => x.noVerse === 0), all.filter(x => x.noVerse).map(x => [x.n, x.noVerse]));
  check(tag('3…90 days: a verse is never before its words or before its lesson starts'), all.every(x => x.okNeed), all.filter(x => !x.okNeed).map(x => x.n));
  check(tag('3…90 days: days follow the lesson order; every day has lesson parts'), all.every(x => x.inLessonOrder && x.segs), all.filter(x => !(x.inLessonOrder && x.segs)).map(x => x.n));
  check(tag('3…90 days: day sizes within about ±30 % of the average (90 days: 8–11 words)'), all.every(x => x.dev <= 0.31) && all[87].min >= 8 && all[87].max <= 11, [all[87], Math.max(...all.map(x => x.dev))]);
  check(tag('3…90 days: each plan is built in well under a second'), all.every(x => x.ms < 400), all.filter(x => x.ms >= 150).map(x => [x.n, Math.round(x.ms)]));
  // ---- 10 days = the old whole-lesson split ----
  const ten = await T(p, (a, T) => { const pl = T.planBuild(10); const m = []; for (let l = 1; l <= 32; l++) m.push(Math.min(...T.W.filter(w => w.lesson === l).map(w => pl.wd[w.id]))); const whole = pl.days.every(d => d.segs.every(s => s.k === 1)); return { m, whole }; });
  check(tag('10 days: whole lessons, the same split as before (1-3, 4-6, 7-10, 11-14, 15-18, 19-21, 22-25, 26-27, 28-29, 30-32)'), ten.whole && ten.m.join() === '1,1,1,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,6,6,6,7,7,7,7,8,8,9,9,10,10,10', ten);
  // ---- labels ----
  const lab = await T(p, (a, T) => { const S = T.getS(); const out = {}; S.days = 10; T.setS(S); out.d10 = [T.dayLessons(1), T.dayLessons(3)]; S.days = 90; T.setS(S); out.d90 = [T.dayLessons(1), T.dayLessons(2), T.dayLessons(5)]; out.anyPart = Array.from({ length: 90 }, (_, i) => T.dayLessons(i + 1)).some(s => /part \d+ of \d+/.test(s)); S.days = 10; T.setS(S); return out; });
  check(tag('labels: "Lessons 1–3", "Lessons 7–10" at 10 days; "Lesson 1 (part 1 of 4)" style at 90'), lab.d10[0] === 'Lessons 1–3' && lab.d10[1] === 'Lessons 7–10' && /^Lesson 1 \(part 1 of \d\)$/.test(lab.d90[0]) && lab.anyPart, lab);
  // ---- state: 3…90 accepted, 91 / 99 not ----
  const st = await T(p, (a, T) => ({ ok90: T.cleanState({ days: 90, day: 90, prog: {} }, true) && T.cleanState({ days: 90, day: 90, prog: {} }, true).days, bad91: T.cleanState({ days: 91, prog: {} }, true), bad99: T.cleanState({ days: 99, prog: {} }, true), loose: T.cleanState({ days: 120, prog: {} }, false).days }));
  check(tag('cleanState: 90 days accepted, 91 / 99 refused in strict mode, out of range clamped otherwise'), st.ok90 === 90 && st.bad91 === null && st.bad99 === null && st.loose === 90, st);
  // ---- Settings UI ----
  await p.click('#btnMore'); await p.waitForSelector('[data-act="ndaysto"]');
  const chips = await p.evaluate(() => [...document.querySelectorAll('[data-act="ndaysto"]')].map(b => b.textContent));
  check(tag('Settings: quick choices 10 · 20 · 30 · 45 · 60 · 90 days'), chips.join() === '10 days,20 days,30 days,45 days,60 days,90 days', chips);
  await p.click('[data-act="ndaysto"][data-arg="90"]'); await p.waitForTimeout(150);
  const s90 = await T(p, (a, T) => { const S = T.getS(); return { days: S.days, day: S.day, pl: T.getPL().n, line: (document.querySelector('.card .small.muted') || {}).textContent || '', on: (document.querySelector('[data-act="ndaysto"].on') || {}).textContent, plusOff: document.querySelector('[data-act="ndays"][data-arg="1"]').disabled, sd: Object.keys(S.sd).length }; });
  check(tag('Settings: "90 days" sets 90, plan rebuilt, + button off, line says words and verses a day'), s90.days === 90 && s90.pl === 90 && s90.on === '90 days' && s90.plusOff && /90 days · 8–1[01] new words and \d+(–\d+)? verses a day/.test(s90.line) && /every day completes at least one verse/.test(s90.line), s90);
  await p.click('[data-act="ndays"][data-arg="-1"]'); await p.waitForTimeout(100);
  const s89 = await T(p, (a, T) => T.getS().days);
  check(tag('Settings: − makes 89'), s89 === 89, s89);
  await p.click('[data-act="ndaysto"][data-arg="10"]'); await p.waitForTimeout(100);
  const s10 = await T(p, (a, T) => ({ days: T.getS().days, line: (document.querySelector('.card .small.muted') || {}).textContent || '' }));
  check(tag('Settings: back to 10 days; line has no "spread over" note (whole lessons)'), s10.days === 10 && /^10 days · 58–93 new words/.test(s10.line) && !/spread over/.test(s10.line), s10);
  await p.click('[data-act="ndaysto"][data-arg="60"]'); await p.waitForTimeout(100);
  const s60 = await T(p, (a, T) => (document.querySelector('.card .small.muted') || {}).textContent || '');
  check(tag('Settings: at 60 days the line says a long lesson is spread over days'), /spread over 2 or more days/.test(s60), s60);
  // ---- Today at 90 days ----
  await p.click('[data-act="ndaysto"][data-arg="90"]'); await p.waitForTimeout(100);
  await p.click('[data-act="closemore"]'); await p.waitForTimeout(150);
  const today = await T(p, (a, T) => { const S = T.getS(); const txt = document.querySelector('#app .card').textContent; const st = T.stepStatus(S.day); const ids = T.dayVerseIds(S.day); return { txt, n: st.verses.n, ids: ids.length, na: st.verses.na, words: T.dayWords(S.day).length, sub: document.getElementById('sub').textContent }; });
  check(tag('Today (day 1 of 90): header says Day 1 of 90, lesson part, new words and verses'), /Day 1/.test(today.txt) && /of 90/.test(today.txt) && /Lesson 1 \(part 1 of \d\)/.test(today.txt) && /\d+ new words · \d+ verses?/.test(today.txt) && today.words >= 8 && today.words <= 11, today.txt.slice(0, 160));
  check(tag('Today (day 1 of 90): step 4 has at least one verse to check'), today.n >= 1 && today.ids >= 1 && !today.na && /Day 1 of 90/.test(today.sub), today);
  // walk every day of the 90: at least one verse each, the day's verses complete with that day's words
  const walk = await T(p, (a, T) => { const bad = []; let sum = 0; for (let d = 1; d <= 90; d++) { const st = T.stepStatus(d); sum += st.verses.n; if (st.verses.n < 1 || st.verses.na) bad.push(d); } return { bad, sum }; });
  check(tag('Today: all 90 days have verses, 343 in all'), walk.bad.length === 0 && walk.sum === 343, walk);
  // review list only from earlier days; mixed test verses only from days up to today
  const rv = await T(p, (a, T) => { const S = T.getS(); S.day = 3; T.setS(S); const pl = T.getPL(); const bad = []; let nv = 0, nbad = 0; for (let k = 0; k < 10; k++) { const it = T.mixedItems(20, null); it.forEach(x => { if (x.vid) { nv++; if (pl.vd[x.vid] > 3) nbad++; } else if (pl.wd[x.id] > 3) bad.push(x.id); }); } S.day = 1; T.setS(S); return { bad: bad.slice(0, 3), nv, nbad }; });
  check(tag('mixed test on day 3 of 90: words and verses only from days 1–3'), rv.bad.length === 0 && rv.nv > 0 && rv.nbad === 0, rv);
  const rl = await T(p, (a, T) => { const S = T.getS(); S.day = 4; S.plan = {}; T.setS(S); const pl = T.getPL(); const sd = T.stepStatus(4); const rev = S.plan[4].rev; const bad = rev.filter(id => pl.wd[id] >= 4); S.day = 1; S.plan = {}; T.setS(S); return { n: rev.length, bad, left: sd.review.left }; });
  check(tag('review on day 4 of 90: earlier days\' words only'), rl.n > 0 && rl.bad.length === 0 && rl.left === rl.n, rl);
  // day session: Learn deck shows the day's words in plan order
  const deck = await T(p, (a, T) => { const S = T.getS(); S.day = 1; T.setS(S); T.render(); document.querySelector('[data-act="learn"]').click(); const ar = document.querySelector('.ar.xl'); return { first: ar ? ar.textContent.replace(/\s+/g, '') : '', want: T.dayWords(1)[0].ar.replace(/\s+/g, '') }; });
  check(tag('Learn step opens with the first word of the day'), deck.first && deck.first === deck.want, deck);
  // ---- only what is learnt: meaning questions on learnt words; drills only after practice ----
  const fair = await T(p, (a, T) => { const S = T.getS(); S.days = 90; S.day = 1; S.qs = {}; T.setS(S); const pl = T.getPL(); const kinds = {}; let late = 0;
    for (let k = 0; k < 40; k++) T.mixedItems(20, null).forEach(x => { if (x.vid) { if (pl.vd[x.vid] > 1) late++; return; } kinds[x.qt] = (kinds[x.qt] || 0) + 1; if (pl.wd[x.id] > 1) late++; });
    const meaningOnly = Object.keys(kinds).every(q => T.MEANING_QTS.includes(q));
    S.qs = { pkind: { n: 10, w: 4 }, who: { n: 30, w: 12 } }; T.setS(S); const k1 = {}; for (let k = 0; k < 60; k++) T.mixedItems(20, null).forEach(x => { if (!x.vid) k1[x.qt] = 1; });
    const weakOut = Object.keys(k1).every(q => T.MEANING_QTS.includes(q));
    S.qs = { pkind: { n: 10, w: 3 } }; T.setS(S); const k2 = {}; for (let k = 0; k < 60; k++) T.mixedItems(20, null).forEach(x => { if (!x.vid) k2[x.qt] = (k2[x.qt] || 0) + 1; });
    const allK = {}; for (let k = 0; k < 20; k++) T.mixedItems(30, T.W).forEach(x => { if (!x.vid) allK[x.qt] = 1; });
    S.qs = {}; T.setS(S);
    return { kinds, late, meaningOnly, weakOut, pkindAfter: !!k2.pkind, onlyPkindExtra: Object.keys(k2).every(q => T.MEANING_QTS.includes(q) || q === 'pkind'), allKinds: Object.keys(allK).length };
  });
  check(tag('day 1 of 90 mixed test: only learnt words and complete verses, meaning questions only (no pronoun / verb drills)'), fair.late === 0 && fair.meaningOnly && Object.keys(fair.kinds).length >= 2, fair);
  check(tag('a drill joins the plan test only at 10+ answers with 70 %+ right (6/10 and 18/30 stay out; 7/10 joins)'), fair.weakOut && fair.pkindAfter && fair.onlyPkindExtra, fair);
  check(tag('the "all 792 words" test still asks every kind'), fair.allKinds > 6, fair);
  // ---- verse screen: opening letters note ----
  const vx = await T(p, (a, T) => { T.render(); const S = T.getS(); S.day = 1; T.setS(S); T.ACT.vone ? null : null; return null; });
  await p.evaluate(() => { window.__T.render(); });
  const note = await T(p, (a, T) => { const vs = { ids: ['B1L09V05'], i: 0, title: 't', phase: 'ask', help: false, text: '', res: null, scores: [], fn: false, done: [] }; T.ACT.vone('B1L09V05'); const t = document.querySelector('#app').textContent; T.ACT.vquit && T.ACT.vquit(); return { has: /opening letters of this verse are not in the word lists/.test(t), ar: /الر/.test(t) }; });
  check(tag('verse B1L09V05 (الر) shows the opening-letters note'), note.has && note.ar, note);
  await p.evaluate(() => { const T = window.__T; const S = T.getS(); S.days = 10; S.day = 1; T.setS(S); });
  check(tag('no console errors'), p.errors.length === 0, p.errors.slice(0, 3));
  await p.context().close();
}
await b.close();
const fails = results.filter(r => !r.ok).length;
console.log(`\n${results.length - fails} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
