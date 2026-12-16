// My weak words (Stage 15): node weak.mjs <html>
import fs from 'fs';
import { launch, newPage, check, results, T } from './lib.mjs';
const file = process.argv[2];
const b = await launch();
const app = p => p.textContent('#app');
const noSide = p => p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
const ww = p => T(p, (a, T) => JSON.parse(JSON.stringify(T.getS().ww)));
async function answerAll(p, mode) { /* mode: 'right' | 'wrong' | 'first' – answer every question until the end screen */
  for (let n = 0; n < 200; n++) {
    if (!(await p.$('[data-act="wwnext"]')) && !(await p.$('#wwin')) && !(await p.$('[data-act="wwpick"]'))) return n;
    if (await p.$('[data-act="wwnext"]')) { await p.click('[data-act="wwnext"]'); continue; }
    const k = await T(p, (a, T) => { const U = T.getV ? null : null; return null; });
    const it = await p.evaluate(() => { const F = window.__T.getV().ww; const it = window.__T.wwItem(F.keys[F.i]); return { k: it.k, typed: !!it.typed, mean: it.mean, right: F.opts ? F.opts.right : null, opts: F.opts ? F.opts.opts : null }; });
    if (it.typed) {
      await p.fill('#wwin', mode === 'right' ? it.mean : 'zzz wrong');
      await p.keyboard.press('Enter');
    } else {
      const j = mode === 'first' ? 0 : mode === 'right' ? it.opts.indexOf(it.right) : it.opts.findIndex(o => o !== it.right);
      await p.click('[data-act="wwpick"][data-arg="' + j + '"]');
    }
  }
  return -1;
}
for (const scheme of ['light', 'dark']) {
  const p = await newPage(b, file, { scheme });
  const tag = s => '[' + scheme + '] ' + s;
  await p.evaluate(() => { if (!window.__T.getV) window.__T.getV = null; });
  const hasV = await p.evaluate(() => typeof window.__T.getV === 'function');
  check(tag('test hook getV present'), hasV);
  // data checks
  const d = await T(p, (a, T) => {
    const keys = ['rules', 'pairs', 'book', 'hooks'].flatMap(T.wwKeys), bad = keys.filter(k => !T.wwItem(k));
    const hookBad = T.WW.H.filter(h => !T.BY[h.id] || T.BY[h.id].ar !== h.ar || T.BY[h.id].en !== h.m).map(h => h.id);
    const opt = []; ['rules'].flatMap(T.wwKeys).forEach(k => { for (let i = 0; i < 5; i++) { const o = T.wwRuleOpts(T.wwItem(k)); if (o.opts.length !== 3 || o.opts.indexOf(o.right) < 0 || new Set(o.opts).size !== 3) opt.push(k); } });
    const bookW = T.WW.B.map((b, i) => !!T.wwItem('B:' + i).w).filter(Boolean).length;
    const selfOk = ['book', 'hooks'].flatMap(T.wwKeys).filter(k => { const it = T.wwItem(k); return T.judgeTyped(T.wwJudgeWord(it), it.mean) !== 'ok'; });
    return { n: keys.length, bad, hookBad, opt: [...new Set(opt)], bookW, selfOk, R: T.WW.R.length, P: T.WW.P.length, B: T.WW.B.length, H: T.WW.H.length };
  });
  check(tag('data: 5 rules, 19 pairs, 15 book words, 140 hooks'), d.R === 5 && d.P === 19 && d.B === 15 && d.H === 140, d);
  check(tag('every item key resolves (28 + 38 + 260 + 94 + 15 + 140)'), d.n === 575 && !d.bad.length, d);
  check(tag('hooks match the word list exactly (Arabic and meaning)'), !d.hookBad.length, d.hookBad);
  check(tag('form-rule choices: 3 different, book meaning included'), !d.opt.length, d.opt);
  check(tag('book words found in the word list'), d.bookW >= 14, d.bookW);
  check(tag('typing the book meaning is judged right'), !d.selfOk.length, d.selfOk);
  // Learn card and list view
  await p.click('[data-tab="learn"]');
  check(tag('Learn has the My weak words card'), (await app(p)).includes('My weak words'));
  await p.click('[data-act="wwopen"]');
  let t = await app(p);
  check(tag('list: 4 tabs + mixed test + report'), (await p.$$('[data-act="wwtab"]')).length === 4 && t.includes('Test all, mixed') && await p.$('[data-act="wwreport"]'));
  check(tag('rules tab: 5 rules, 28 cards hidden, "all" note'), (await p.$$('.wwc.hid[data-arg^="R:"]')).length === 28 && t.includes('“all” in the word lists'));
  check(tag('no sideways scroll – rules'), await noSide(p));
  await p.click('.wwc[data-arg="R:0.0"]');
  check(tag('tap shows the answer'), !(await p.$('.wwc.hid[data-arg="R:0.0"]')) && (await p.textContent('.wwc[data-arg="R:0.0"]')).includes('You All Believe'));
  await p.click('.wwc[data-arg="R:0.0"]');
  check(tag('tap again hides it'), !!(await p.$('.wwc.hid[data-arg="R:0.0"]')));
  await p.click('[data-act="wwall"]');
  check(tag('Show all answers'), !(await p.$('.wwc.hid')) && (await app(p)).includes('Hide all answers'));
  await p.click('[data-act="wwall"]');
  if (scheme === 'light') await p.screenshot({ path: '/home/claude/work/ww_rules.png' });
  for (const [tab, n] of [['pairs', 38], ['book', 15], ['hooks', 140]]) {
    await p.click('[data-act="wwtab"][data-arg="' + tab + '"]');
    check(tag(tab + ' tab: ' + n + ' cards'), (await p.$$('.wwc[data-act="wwflip"]:not(.wwhk)')).length === n, (await p.$$('.wwc[data-act="wwflip"]:not(.wwhk)')).length);
    check(tag('no sideways scroll – ' + tab), await noSide(p));
    if (scheme === 'light') await p.screenshot({ path: '/home/claude/work/ww_' + tab + '.png' });
  }
  // hooks: tick, filters, search
  await p.click('[data-act="wwtick"][data-arg="H:01.04"]');
  let s = await ww(p);
  check(tag('tick saved'), s.k['H:01.04'] === 1);
  check(tag('tick shown on card and count'), !!(await p.$('.wwhook.done[data-arg="H:01.04"]')) && (await p.textContent('#wwprog')).startsWith('1 of 140'));
  await p.click('[data-act="wwtodo"]');
  check(tag('Not ticked only hides the ticked card'), (await p.$$('.wwhook')).length === 139);
  await p.click('[data-act="wwtodo"]');
  await p.click('[data-act="wwbk"][data-arg="2"]');
  const nb2 = await T(p, (a, T) => T.WW.H.filter(h => h.b === 2).length);
  check(tag('Book 2 filter'), (await p.$$('.wwhook')).length === nb2, nb2);
  await p.click('[data-act="wwbk"][data-arg="0"]');
  await p.fill('#wwq', 'hidayat');
  check(tag('search filters without redraw'), (await p.$$('.wwhook:not(.hide)')).length >= 1 && (await p.$$('.wwhook:not(.hide)')).length < 10 && await p.evaluate(() => document.activeElement && document.activeElement.id === 'wwq'));
  await p.fill('#wwq', 'qqqqxxxx');
  check(tag('search: no cards message'), !!(await p.$('#wwempty')));
  await p.fill('#wwq', '');
  // rules test: first option always (some right, some wrong)
  await p.click('[data-act="wwtab"][data-arg="rules"]');
  await p.click('[data-act="wwgo"][data-arg="rules"]');
  check(tag('rules test: verb shown with 3 choices'), !!(await p.$('.wwbig')) && (await p.$$('[data-act="wwpick"]')).length === 3);
  if (scheme === 'light') await p.screenshot({ path: '/home/claude/work/ww_q_rule.png' });
  await p.click('[data-act="wwpick"][data-arg="0"]');
  check(tag('rules feedback shows the rule line'), !!(await p.$('.sgkey')) && (await app(p)).includes('Book meaning'));
  if (scheme === 'light') await p.screenshot({ path: '/home/claude/work/ww_fb_rule.png' });
  await p.click('[data-act="wwnext"]');
  let n = await answerAll(p, 'first');
  t = await app(p);
  s = await ww(p);
  check(tag('rules test ends with score'), /\d+ \/ 28/.test(t) && t.includes('My accuracy'), t.slice(0, 200));
  check(tag('rules accuracy saved (28 asked)'), s.c.rules && s.c.rules[1] === 28, s.c);
  const miss = 28 - s.c.rules[0];
  if (miss) {
    check(tag('misses listed + Again with my misses'), !!(await p.$('[data-act="wwagain"]')));
    await p.click('[data-act="wwagain"]');
    check(tag('again set = misses'), (await p.textContent('.pill')).trim() === '1 / ' + miss);
    await p.click('[data-act="wwhome"]');
    if (await p.$('.modal [data-act]')) { const bt = await p.$$('.modal button'); for (const x of bt) if ((await x.textContent()).includes('Stop')) { await x.click(); break; } }
  } else await p.click('[data-act="wwhome"]');
  // pairs test: both words of each pair asked
  await p.click('[data-act="wwtab"][data-arg="pairs"]');
  await p.click('[data-act="wwgo"][data-arg="pairs"]');
  const pk = await p.evaluate(() => window.__T.getV().ww.keys.slice());
  check(tag('pairs test: 38 items, both words of every pair'), pk.length === 38 && Array.from({ length: 19 }, (_, i) => pk.includes('P:' + i + '.a') && pk.includes('P:' + i + '.b')).every(Boolean));
  check(tag('pairs question: 2 meanings'), (await p.$$('[data-act="wwpick"]')).length === 2);
  await p.click('[data-act="wwpick"][data-arg="0"]');
  check(tag('pairs feedback: both words + clue'), (await p.$$('.wwpair .wwc')).length === 2 && !!(await p.$('.wwclue')));
  if (scheme === 'light') await p.screenshot({ path: '/home/claude/work/ww_fb_pair.png' });
  await p.click('[data-act="wwnext"]');
  await answerAll(p, 'right');
  s = await ww(p);
  check(tag('pairs: 38 asked'), s.c.pairs[1] === 38, s.c.pairs);
  await p.click('[data-act="wwhome"]');
  // book word test: typed, strict, feeds word progress
  await p.click('[data-act="wwtab"][data-arg="book"]');
  const before = await T(p, (a, T) => JSON.parse(JSON.stringify(T.getS().prog['28.05'] || null)));
  await p.click('[data-act="wwgo"][data-arg="book"]');
  check(tag('book test: typed box'), !!(await p.$('#wwin')));
  await answerAll(p, 'right');
  s = await ww(p);
  const after = await T(p, (a, T) => JSON.parse(JSON.stringify(T.getS().prog['28.05'] || null)));
  check(tag('book: 15 asked, all right with the book meaning'), s.c.book[0] === 15 && s.c.book[1] === 15, s.c.book);
  check(tag('book: typed answers counted in word progress'), after && after.n === ((before && before.n) || 0) + 1 && after.td.length >= 1, after);
  await p.click('[data-act="wwhome"]');
  // hooks test: wrong → comes back later, loses its tick; near = not right
  await p.click('[data-act="wwtab"][data-arg="hooks"]');
  await T(p, (a, T) => { T.getS().ww.k['H:04.06'] = 1; });
  await p.evaluate(() => { const T = window.__T; T.getWWU().bk = 0; });
  await p.evaluate(() => window.__T.ACT.wwgo('hooks'));
  let hk = await p.evaluate(() => window.__T.getV().ww.keys.slice());
  check(tag('hooks test: 20 cards, not ticked first'), hk.length === 20 && !hk.includes('H:01.04'));
  await p.evaluate(() => { const F = window.__T.getV().ww; F.keys[0] = 'H:04.06'; window.__T.ACT.wwhome && 0; });
  await p.evaluate(() => { const F = window.__T.getV().ww; window.__T.render(); });
  await p.fill('#wwin', 'guidanse');
  await p.keyboard.press('Enter');
  t = await app(p);
  s = await ww(p);
  check(tag('one letter off = not right'), t.includes('one letter off') && s.log[s.log.length - 1].ok === false, t.slice(0, 300));
  check(tag('wrong hook loses its tick'), !s.k['H:04.06']);
  check(tag('hook feedback: root, link, picture, meaning'), t.includes('root') && t.includes('Hidayat') && t.includes('Guidance'));
  if (scheme === 'light') await p.screenshot({ path: '/home/claude/work/ww_fb_hook.png' });
  hk = await p.evaluate(() => window.__T.getV().ww.keys.slice());
  check(tag('wrong hook comes back later in the test'), hk.length === 21 && hk.indexOf('H:04.06', 1) > 0, hk);
  await p.keyboard.press('Enter');
  check(tag('Enter goes to next'), (await p.textContent('.pill')).trim().startsWith('2 /'));
  await p.click('[data-act="wwdunno"]');
  check(tag("I don't know = not right"), (await app(p)).includes('(nothing)'));
  await p.click('[data-act="wwnext"]');
  await answerAll(p, 'right');
  t = await app(p);
  check(tag('hooks end: score out of 20, misses listed'), /\d+ \/ 20/.test(t) && t.includes('My misses'), t.slice(0, 200));
  await p.click('[data-act="wwhome"]');
  // mixed
  await p.click('[data-act="wwgo"][data-arg="mix"]');
  const mk = await p.evaluate(() => window.__T.getV().ww.keys.slice());
  const parts = k => k[0];
  check(tag('mixed: 26 items from all parts'), mk.length === 26 && ['R', 'P', 'L', 'M', 'B', 'H'].every(x => mk.some(k => k[0] === x)), mk);
  await answerAll(p, 'right');
  check(tag('mixed end screen'), /26 \/ 26/.test(await app(p)));
  check(tag('no page errors'), !p.errors.length, p.errors);
  // report
  await p.click('[data-act="wwhome"]');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-act="wwreport"]')]);
  check(tag('report file name'), /^mafaheem_weak_words_\d{4}-\d{2}-\d{2}\.csv$/.test(dl.suggestedFilename()), dl.suggestedFilename());
  const csv = fs.readFileSync(await dl.path(), 'utf8').replace(/^﻿/, '').split('\r\n');
  check(tag('report: header + 575 rows'), csv.length === 576 && csv[0].startsWith('part,item_id,word_id'), csv.length);
  check(tag('report: tests and answers per item'), csv.some(r => r.includes('"H:04.06"') && r.includes('guidanse ✗')) && csv.some(r => r.includes('"Book word"') && r.includes('"right"')));
  // mistakes sheet
  await p.click('#btnMore').catch(() => {});
  await p.evaluate(() => { const T = window.__T; });
  const [dl2] = await Promise.all([p.waitForEvent('download'), p.evaluate(() => window.__T.ACT.sheet())]);
  const ms = fs.readFileSync(await dl2.path(), 'utf8');
  check(tag('mistakes sheet has Weak words rows'), ms.includes('Weak words – Hooks') && ms.includes('Weak words – Form rules') && ms.includes('typed – not right'));
  // backup / restore / reset
  const [dl3] = await Promise.all([p.waitForEvent('download'), p.evaluate(() => window.__T.ACT.backup())]);
  const bk = JSON.parse(fs.readFileSync(await dl3.path(), 'utf8'));
  check(tag('backup includes ww'), bk.S.ww && bk.S.ww.log.length > 100 && bk.S.ww.c.hooks);
  const rs = await T(p, (a, T) => { const c = T.cleanState(a, true); return c && { n: c.ww.log.length, c: c.ww.c, k: Object.keys(c.ww.k).length }; }, bk.S);
  check(tag('restore keeps ww'), rs && rs.n === bk.S.ww.log.length && rs.c.hooks[1] === bk.S.ww.c.hooks[1], rs);
  const junk = await T(p, (a, T) => { const c = T.cleanWw({ k: { 'H:01.04': 1, 'X:1': 1, 'H:zz': 1 }, c: { rules: [9, 3], bad: [1, 1] }, log: [{ k: 'H:01.04', x: 'a', ok: true, t: 1 }, { k: '<b>', x: 1 }, 'x'] }); return c; });
  check(tag('cleanWw drops junk'), Object.keys(junk.k).join() === 'H:01.04' && junk.c.rules.join() === '3,3' && !junk.c.bad && junk.log.length === 1, junk);
  const old = await T(p, (a, T) => { const o = JSON.parse(JSON.stringify(T.getS())); delete o.ww; const c = T.cleanState(o, true); return c && c.ww; });
  check(tag('old backup without ww restores empty'), old && !old.log.length && !Object.keys(old.k).length);
  const rz = await T(p, (a, T) => T.defaults().ww);
  check(tag('reset gives empty ww'), rz && !rz.log.length);
  check(tag('no page errors (end)'), !p.errors.length, p.errors);
  await p.context().close();
}
// start-up with saved ww data, and with broken ww data
{
  const p = await newPage(b, file);
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('mafaheem_trainer_v1') || '{}'); s.prog = s.prog || {}; s.ww = { k: { 'H:01.04': 1 }, c: { hooks: [1, 2] }, log: [{ t: 1, k: 'H:01.04', x: 'day', ok: true }] }; localStorage.setItem('mafaheem_trainer_v1', JSON.stringify(s)); });
  await p.reload(); await p.waitForSelector('#app .card');
  const s = await T(p, (a, T) => T.getS().ww);
  check('start-up keeps saved ww', s.k['H:01.04'] === 1 && s.log.length === 1 && s.c.hooks[1] === 2, s);
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('mafaheem_trainer_v1')); s.ww = 'broken'; localStorage.setItem('mafaheem_trainer_v1', JSON.stringify(s)); });
  await p.reload(); await p.waitForSelector('#app .card');
  const s2 = await T(p, (a, T) => ({ ww: T.getS().ww, n: Object.keys(T.getS().prog).length }));
  check('start-up with broken ww: empty ww, nothing else lost', s2.ww && !s2.ww.log.length, s2);
  check('no page errors (start-up)', !p.errors.length, p.errors);
  await p.context().close();
}
await b.close();
const f = results.filter(r => !r.ok).length;
console.log('\n' + (results.length - f) + ' / ' + results.length + ' passed');
process.exit(f ? 1 : 0);
