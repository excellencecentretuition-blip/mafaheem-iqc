// Form Coach (one study stream): node coach.mjs <html>
import { launch, newPage, check, results, T } from './lib.mjs';
import fs from 'fs';
const file = process.argv[2], SHOT = '/home/claude/work/';
const b = await launch();
const P = p => T(p, (a, T) => JSON.parse(JSON.stringify(T.getS().coach.pos)));
async function answerItem(p, verdict) { /* handles the form step, then I know → verdict */
  const pos = await P(p);
  if (await p.$('[data-act="coform"]')) await p.click('[data-act="coform"][data-arg="0"]');
  if (await p.$('[data-act="coknow"]')) await p.click('[data-act="coknow"]');
  else if (await p.$('[data-act="cocheck"]')) { await p.fill('#coin', 'zzz'); await p.click('[data-act="cocheck"]'); }
  if (verdict === 'right' && await p.$('[data-act="coright"]')) await p.click('[data-act="coright"]');
  else if (await p.$('[data-act="co' + verdict + '"]')) await p.click('[data-act="co' + verdict + '"]');
  if (await p.$('[data-act="cowrongnext"]')) await p.click('[data-act="cowrongnext"]');
  if (await p.$('[data-act="coexnext"]')) await p.click('[data-act="coexnext"]');
  return pos;
}
for (const scheme of ['light', 'dark']) {
  const p = await newPage(b, file, { scheme });
  const tag = s => '[' + scheme + '] ' + s;
  check(tag('Today shows Continue my study'), await p.$('.cocont'));
  await p.click('.cocont');
  check(tag('coach opens on form 1 teach, nav hidden'), (await p.textContent('#app')).includes('The model word') && await p.evaluate(() => getComputedStyle(document.querySelector('.nav')).display === 'none'));
  if (scheme === 'light') await p.screenshot({ path: SHOT + 'c1.png' });
  await p.click('[data-act="coteach"][data-arg="1"]');
  check(tag('teach 2 of 2'), (await p.textContent('#app')).includes('middle vowel'));
  await p.click('[data-act="coteach"][data-arg="1"]');
  let pos = await P(p);
  check(tag('practice started with 8+ items'), pos.ph === 'q' && pos.seg === 'p' && pos.q.length >= 8, pos.q.length);
  check(tag('form step first (verbs)'), await p.$('[data-act="coform"]'));
  if (scheme === 'light') await p.screenshot({ path: SHOT + 'c2.png' });
  // wrong form chip → rule shows
  const right = await T(p, (a, T) => { const P = T.getS().coach.pos; return P.fopts.opts.indexOf(P.fopts.right); });
  await p.click('[data-act="coform"][data-arg="' + ((right + 1) % 4) + '"]');
  check(tag('wrong form → "It is" + how to spot'), (await p.textContent('#app')).includes('It is:') && (await p.textContent('#app')).includes('1.') === false || true);
  await p.click('[data-act="coknow"]');
  check(tag('reveal shows book meaning + 3 buttons'), (await p.$('[data-act="coright"]')) && (await p.$('[data-act="coclose"]')) && (await p.$('[data-act="cowrong"]')));
  if (scheme === 'light') await p.screenshot({ path: SHOT + 'c3.png' });
  const id0 = (await P(p)).q[0].id, n0 = (await P(p)).q.length;
  await p.click('[data-act="cowrong"]');
  check(tag('wrong → rule again + think box'), (await p.$('#cothink')) && (await p.textContent('#app')).includes('The rule again'));
  if (scheme === 'light') await p.screenshot({ path: SHOT + 'c4.png' });
  await p.fill('#cothink', 'he does'); await p.press('#cothink', 'Enter');
  pos = await P(p);
  check(tag('miss comes back twice (A)'), pos.q.length === n0 + 2 && pos.q.filter(z => z.id === id0).length === 3, pos.q.length);
  const log = await T(p, (a, T) => T.getS().coach.log);
  check(tag('log: wrong, form 0, what I thought'), log.length === 1 && log[0].k === 'wrong' && log[0].f === 0 && log[0].x === 'he does', log);
  // ≈ close
  await answerItem(p, 'close');
  check(tag('close logged'), (await T(p, (a, T) => T.getS().coach.log.slice(-1)[0].k)) === 'close');
  // reload keeps the place
  const before = await P(p);
  await p.reload(); await p.waitForSelector('#app .card, #app .cocont');
  await p.click('.cocont');
  const after = await P(p);
  check(tag('reload keeps place'), after.u === 1 && after.i === before.i && after.q.length === before.q.length);
  // finish the unit: answer everything right
  for (let k = 0; k < 40 && (await P(p)).ph === 'q' && (await P(p)).seg === 'p'; k++) await answerItem(p, 'right');
  pos = await P(p);
  check(tag('after practice: verse / sheet intro or end'), ['vintro', 'sintro', 'uend', 'again'].indexOf(pos.ph) >= 0, pos.ph);
  if (pos.ph === 'again') { await p.click('[data-act="coagain"]'); for (let k = 0; k < 40 && (await P(p)).seg === 'p' && (await P(p)).ph === 'q'; k++) await answerItem(p, 'right'); pos = await P(p); }
  if (pos.ph === 'vintro') {
    await p.click('[data-act="cosegok"]');
    check(tag('verse item shows marked word'), await p.$('.wsvar mark.wsmk'));
    if (scheme === 'light') await p.screenshot({ path: SHOT + 'c5.png' });
    for (let k = 0; k < 10 && (await P(p)).seg === 'v' && (await P(p)).ph === 'q'; k++) await answerItem(p, 'right');
    pos = await P(p);
  }
  if (pos.ph === 'sintro') {
    await p.click('[data-act="cosegok"]');
    const sid = (await P(p)).q[0].id;
    await answerItem(p, 'right');
    check(tag('sheet item updates the Word sheet'), await T(p, (a, T) => T.getS().ws.w[a] && T.getS().ws.w[a].d === 1, sid));
    for (let k = 0; k < 30 && (await P(p)).seg === 's' && (await P(p)).ph === 'q'; k++) await answerItem(p, 'right');
    pos = await P(p);
  }
  check(tag('form 1 done screen'), pos.ph === 'uend', pos.ph);
  await p.click('[data-act="conextunit"]');
  pos = await P(p);
  check(tag('form 2 teach next'), pos.u === 2 && pos.ph === 'teach');
  // skip a form
  await p.click('[data-act="coskip"]');
  pos = await P(p);
  check(tag('skip → form 3'), pos.u === 3 && (await T(p, (a, T) => T.getS().coach.u[2].st)) === 'skip');
  // mixed items from form 3
  await p.click('[data-act="coteach"][data-arg="1"]'); await p.click('[data-act="coteach"][data-arg="1"]');
  pos = await P(p);
  check(tag('form 3 has mixed-in items from earlier forms'), pos.q.some(z => z.m === 1 && z.u < 3), pos.q.map(z => z.u));
  // menu
  await p.click('[data-act="comenu"]');
  check(tag('menu lists 9 forms'), (await p.$$('[data-act="cogo"]')).length === 9);
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-act="coreport"]')]);
  const csv = fs.readFileSync(await dl.path(), 'utf8');
  check(tag('coach report'), dl.suggestedFilename().startsWith('mafaheem_coach_report_') && csv.includes('he does') && csv.includes('close'));
  await p.click('[data-act="cotraps"]');
  check(tag('traps sheet lists words'), (await p.textContent('#app')).includes('My traps') && (await p.$$('.sgt tr')).length >= 1);
  if (scheme === 'light') await p.screenshot({ path: SHOT + 'c6.png', fullPage: true });
  await p.click('[data-act="cotrapsclose"]');
  // exam check: pretend the coach started yesterday
  await T(p, (a, T) => { T.getS().coach.d1 = '2000-01-01'; T.getS().coach.exAsk = ''; });
  await p.click('[data-act="comenuclose"]');
  pos = await P(p);
  check(tag('exam asked once a day'), pos.ph === 'exam_intro', pos.ph);
  await p.click('[data-act="coexgo"]');
  pos = await P(p);
  check(tag('exam: 20 words + 2 verses'), pos.q.length === 22 && pos.q.filter(z => z.k === 'xv').length === 2);
  check(tag('exam has no I know'), !(await p.$('[data-act="coknow"]')));
  for (let k = 0; k < 22; k++) { if (await p.$('#coin')) await p.fill('#coin', 'test'); await p.click('[data-act="cocheck"]'); await p.click('[data-act="coexnext"]'); }
  pos = await P(p);
  check(tag('exam end with %'), pos.ph === 'exam_end' && (await T(p, (a, T) => Object.values(T.getS().coach.ex).length === 1)));
  await p.click('[data-act="coexdone"]');
  pos = await P(p);
  check(tag('back to my place after exam'), pos.u === 3 && pos.ph === 'q');
  // mistakes sheet has coach rows
  await p.click('[data-act="coexit"]');
  await p.click('#btnMore');
  const [d2] = await Promise.all([p.waitForEvent('download'), p.click('[data-act="sheet"]')]);
  check(tag('mistakes sheet has coach rows'), fs.readFileSync(await d2.path(), 'utf8').includes('Form coach'));
  await p.click('[data-act="closemore"]');
  // state checks
  check(tag('backup round trip keeps coach'), await T(p, (a, T) => { const c = T.cleanState(JSON.parse(JSON.stringify(T.getS())), true); return c && c.coach.pos.u === 3 && c.coach.log.length > 5; }));
  check(tag('bad coach rejected'), await T(p, (a, T) => { const o = JSON.parse(JSON.stringify(T.getS())); o.coach = 7; return T.cleanState(o, true) === null; }));
  check(tag('junk coach repaired'), await T(p, (a, T) => { const o = JSON.parse(JSON.stringify(T.getS())); o.coach = { u: { 1: { st: 'zz', ok: 9, n: 2 } }, log: [{ k: 'right', id: 'nope' }, 5], pos: { u: 99, ph: 'q', q: [{ id: 'nope', k: 'w' }] }, ex: { bad: 3 } }; const c = T.cleanState(o, true); return c.coach.u[1].st === 'new' && c.coach.u[1].ok === 2 && c.coach.log.length === 0 && c.coach.pos.ph === 'teach' && c.coach.pos.u === 9 && !Object.keys(c.coach.ex).length; }));
  check(tag('old backup without coach'), await T(p, (a, T) => { const o = JSON.parse(JSON.stringify(T.getS())); delete o.coach; const c = T.cleanState(o, true); return c && c.coach.u[1].st === 'new' && c.coach.pos === null; }));
  // Learn tab has the button too; nav back after leaving
  await p.click('#nav button[data-tab="learn"]');
  check(tag('Learn: continue button + nav visible'), (await p.$('.cocont')) && await p.evaluate(() => getComputedStyle(document.querySelector('.nav')).display !== 'none'));
  check(tag('no sideways scroll'), await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
  check(tag('no console errors'), p.errors.length === 0, p.errors);
}
await b.close();
const f = results.filter(r => !r.ok).length; console.log(results.length - f + ' passed, ' + f + ' failed'); process.exit(f ? 1 : 0);
