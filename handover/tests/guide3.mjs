// Study guide, Form detective, Recheck sheet: node guide3.mjs <html>
import { launch, newPage, check, results, T } from './lib.mjs';
import fs from 'fs';
const file = process.argv[2];
const b = await launch();
for (const scheme of ['light', 'dark']) {
  const p = await newPage(b, file, { scheme });
  const tag = s => '[' + scheme + '] ' + s;
  // data checks
  const fam = await T(p, (a, T) => T.FD_FAM.map((f, i) => [f.length, T.fdFamilies()[i].length]));
  check(tag('every family word found'), fam.every(([a, b]) => b >= a), fam);
  const opt = await T(p, (a, T) => { let bad = []; T.fdPool('all').forEach(w => { const o = T.fdOptions(w); if (o.opts.length !== 4 || new Set(o.opts).size !== 4 || o.opts.indexOf(o.right) < 0) bad.push(w.id); }); return { n: T.fdPool('all').length, bad }; });
  check(tag('form detective: 4 distinct options with the answer, for every verb'), opt.bad.length === 0 && opt.n > 250, opt);
  const cmdq = await T(p, (a, T) => T.fdOptions(T.BY['08.21']));
  check(tag('command You all has past They as a choice'), cmdq.right === 'Command · You all' && cmdq.opts.includes('Past · They'), cmdq);
  // Learn cards
  await p.click('#nav button[data-tab="learn"]');
  check(tag('Learn: guide + detective cards'), await p.$('[data-act="study"]') && await p.$('[data-act="fdopen"]'));
  check(tag('no recheck card before any ✓'), !(await p.$('.card [data-act="wsrecheck"]')));
  // guide
  await p.click('[data-act="study"]');
  const gt = await p.textContent('#app');
  check(tag('guide shows date and sections'), gt.includes('12 December 2026') && gt.includes('They all') && gt.includes('My plan, in order') && gt.includes('Lessons') && gt.includes('shall be requited'));
  check(tag('guide no sideways scroll'), await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
  check(tag('print button'), await p.$('[data-act="studyprint"]'));
  if (scheme === 'light') { await p.screenshot({ path: '/home/claude/work/g1.png' }); await p.emulateMedia({ media: 'print' }); await p.pdf({ path: '/home/claude/work/guide.pdf', format: 'A4', printBackground: true }).catch(() => {}); await p.emulateMedia({ media: 'screen' }); }
  // form detective
  await p.click('[data-act="fdopen"]');
  await p.click('[data-act="fdgo"][data-arg="all"]');
  let right = 0;
  for (let i = 0; i < 15; i++) {
    const r = await T(p, (a, T) => { const F = T.getV().fd; return F.q.opts.indexOf(F.q.right); });
    const pick = i % 3 === 0 ? (r + 1) % 4 : r; if (pick === r) right++;
    await p.click('[data-act="fdans"][data-arg="' + pick + '"]');
    if (i === 0) { const t = await p.textContent('#app'); check(tag('feedback: how to spot + book meaning'), t.includes('How to spot it') && t.includes('Book meaning') && t.includes('It is:')); if (scheme === 'light') await p.screenshot({ path: '/home/claude/work/g2.png', fullPage: true }); }
    await p.click('[data-act="fdnext"]');
  }
  const et = await p.textContent('#app');
  check(tag('end score'), et.includes(right + ' / 15'), right);
  check(tag('accuracy saved'), await T(p, (a, T) => Object.values(T.getS().fd.c).reduce((x, c) => x + c[1], 0) === 15));
  await p.click('[data-act="fdagain"]');
  check(tag('again with misses = 5'), await T(p, (a, T) => T.getV().fd.ids.length === 5));
  await p.click('[data-act="fdclose"]');
  // recheck: give 3 first-try words in the sheet
  await p.click('#nav button[data-tab="learn"]'); await p.click('[data-act="wsopen"]');
  for (let k = 0; k < 3; k++) { const w = await T(p, (a, T) => ({ id: T.W[a].id, en: T.W[a].en.split(' – ')[0].replace(/\(.*?\)/g, '').trim() }), k); await p.fill('[id="wsin-' + w.id + '"]', w.en); await p.press('[id="wsin-' + w.id + '"]', 'Enter'); }
  check(tag('3 first-try'), await T(p, (a, T) => T.wsFirstIds().length === 3));
  await p.click('[data-act="wsclose"]'); await p.click('.card [data-act="wsrecheck"]');
  check(tag('recheck sheet has 3 rows'), (await p.$$('#wspend .wsr')).length === 3 && (await p.textContent('#app')).includes('Recheck'));
  const id0 = await T(p, (a, T) => T.getS().wr.ids[0]);
  await p.fill('[id="wsin-' + id0 + '"]', 'zzz'); await p.press('[id="wsin-' + id0 + '"]', 'Enter');
  check(tag('recheck wrong recorded in wr only'), await T(p, (a, T) => T.getS().wr.w[T.getS().wr.ids[0]].a === 1 && T.getS().ws.w[T.getS().wr.ids[0]].f === 1));
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-act="wsreport"]')]);
  check(tag('recheck report name + rows'), dl.suggestedFilename().startsWith('mafaheem_recheck_round1') && fs.readFileSync(await dl.path(), 'utf8').trim().split('\r\n').length === 4);
  await p.reload(); await p.waitForSelector('#app .card');
  check(tag('recheck kept after reload'), await T(p, (a, T) => T.getS().wr.ids.length === 3 && T.getS().wr.w[T.getS().wr.ids[0]].a === 1));
  check(tag('backup round trip'), await T(p, (a, T) => { const c = T.cleanState(JSON.parse(JSON.stringify(T.getS())), true); return c && c.wr.ids.length === 3 && Object.keys(c.fd.c).length > 0; }));
  check(tag('bad wr / fd rejected'), await T(p, (a, T) => { const o = JSON.parse(JSON.stringify(T.getS())); o.wr = 3; const o2 = JSON.parse(JSON.stringify(T.getS())); o2.fd = []; return T.cleanState(o, true) === null && T.cleanState(o2, true) === null; }));
  check(tag('junk wr ids cleaned'), await T(p, (a, T) => { const o = JSON.parse(JSON.stringify(T.getS())); o.wr.ids = ['x', 5, T.W[0].id, T.W[0].id]; o.fd = { c: { past: [9, 3], zz: [1, 1] } }; const c = T.cleanState(o, true); return c.wr.ids.length === 1 && c.fd.c.past[0] === 3 && !c.fd.c.zz; }));
  check(tag('old backup without wr/fd'), await T(p, (a, T) => { const o = JSON.parse(JSON.stringify(T.getS())); delete o.wr; delete o.fd; const c = T.cleanState(o, true); return c && c.wr.ids.length === 0 && c.fd.c; }));
  // mistakes sheet includes recheck rows
  await p.click('#btnMore');
  const [d2] = await Promise.all([p.waitForEvent('download'), p.click('[data-act="sheet"]')]);
  check(tag('mistakes sheet has recheck rows'), fs.readFileSync(await d2.path(), 'utf8').includes('Recheck ✓ words (round 1)'));
  await p.click('[data-act="closemore"]');
  // Learn now shows recheck card; main sheet still 3 done
  await p.click('#nav button[data-tab="today"]'); await p.click('#nav button[data-tab="learn"]');
  check(tag('recheck card on Learn'), await p.$('.card [data-act="wsrecheck"]'));
  await p.click('[data-act="wsopen"]');
  check(tag('main sheet back to 789 rows'), (await p.$$('#wspend .wsr')).length === 789);
  check(tag('no console errors'), p.errors.length === 0, p.errors);
}
await b.close();
const f = results.filter(r => !r.ok).length; console.log(results.length - f + ' passed, ' + f + ' failed'); process.exit(f ? 1 : 0);
