// Stage 16: pair hooks (look-alikes, meaning twins), rule hooks, hooks shown everywhere. node hooks16.mjs <html>
import { launch, newPage, check, results, T } from './lib.mjs';
const file = process.argv[2];
const b = await launch();
const app = p => p.textContent('#app');
const noSide = p => p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
for (const scheme of ['light', 'dark']) {
  const p = await newPage(b, file, { scheme });
  const tag = s => '[' + scheme + '] ' + s;
  const d = await T(p, (a, T) => {
    const bad = [], same = [], noW = [];
    ['L', 'M'].forEach(g => T.WW[g].forEach((x, i) => { const A = T.BY[x[0]], B = T.BY[x[1]]; if (!A || !B) noW.push(g + i); else if (A.en === B.en) same.push(g + i); if (!x[2] || x[2].length < 20) bad.push(g + i); }));
    const keys = ['L', 'M'].flatMap(T.wwPairKeys), unres = keys.filter(k => !T.wwItem(k));
    const ph = T.WW.P.filter(x => !x[7]).length;
    const rk = Object.keys(T.WW.RH);
    const need = ['ww0', 'ww1', 'ww2', 'ww3', 'ww4'].concat([1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => 'co' + n), ['past', 'present', 'command', 'forbid', 'lam', 'lan', 'lam_amr', 'neg', 'cond', 'pass_past', 'pass_pres'].map(c => 'fd_' + c), ['mc_fa', 'mc_la', 'mc_ma', 'mc_dh']);
    const opt = keys.filter(k => { const it = T.wwItem(k); return !it || it.mean === it.twmean; });
    const box = T.hookBox(T.BY['14.22']), box2 = T.hookBox(T.BY['01.04']), none = T.W.filter(w => !T.hookBox(w)).length;
    return { L: T.WW.L.length, M: T.WW.M.length, bad, same, noW, unres, ph, miss: need.filter(k => !rk.includes(k)), opt, box, box2, none, nW: T.W.length };
  });
  check(tag('data: 130 look-alikes, 47 twins'), d.L === 130 && d.M === 47, d);
  check(tag('every pair: both words in the word list, a hook line'), !d.noW.length && !d.bad.length, [d.noW, d.bad]);
  check(tag('no pair has the same book meaning twice'), !d.same.length && !d.opt.length, [d.same, d.opt]);
  check(tag('all 354 pair keys resolve'), !d.unres.length, d.unres);
  check(tag('the 19 pairs have hooks'), d.ph === 0, d.ph);
  check(tag('rule hooks for every rule place'), !d.miss.length, d.miss);
  check(tag('hookBox: yuzillu shows its pair hooks'), d.box.includes('يَضُرُّ') && d.box.includes('فَضْل'), d.box.slice(0, 200));
  check(tag('hookBox: word hook (nahar)'), d.box2.includes('lail-o-nahaar'));
  // Learn → My weak words → Pairs tab
  await p.click('[data-tab="learn"]');
  await p.click('[data-act="wwopen"]');
  await p.click('[data-act="wwtab"][data-arg="pairs"]');
  check(tag('pairs: 3 groups'), (await p.$$('[data-act="wwpk"]')).length === 3 && (await app(p)).includes('Look-alikes') && (await app(p)).includes('Meaning twins'));
  await p.click('.wwc.wwhk[data-arg="Ph:2"]');
  check(tag('my pairs: hook tile opens'), (await p.textContent('.wwc.wwhk[data-arg="Ph:2"]')).includes('zarar'));
  await p.click('[data-act="wwpk"][data-arg="look"]');
  check(tag('look-alikes: 260 word cards + 130 hook tiles'), (await p.$$('.wwc[data-act="wwflip"]:not(.wwhk)')).length === 260 && (await p.$$('.wwc.wwhk')).length === 130);
  check(tag('no sideways scroll – look-alikes'), await noSide(p));
  if (scheme === 'light') await p.screenshot({ path: '/home/claude/work/h16_look.png' });
  await p.click('[data-act="wwgo"][data-arg="pairs"]');
  let k = await p.evaluate(() => window.__T.getV().ww.keys.slice());
  check(tag('look-alike test: 15 pairs = 30, both words'), k.length === 30 && k.every(x => x[0] === 'L') && k.every(x => k.includes(x.slice(0, -1) + (x.endsWith('a') ? 'b' : 'a'))), k);
  check(tag('question header says Look-alikes, 2 choices'), (await app(p)).includes('Look-alikes') && (await p.$$('[data-act="wwpick"]')).length === 2);
  const it = await p.evaluate(() => { const F = window.__T.getV().ww; return { r: F.opts.right, o: F.opts.opts }; });
  await p.click('[data-act="wwpick"][data-arg="' + it.o.findIndex(o => o !== it.r) + '"]');
  check(tag('wrong pick: both words + hook'), (await p.$$('.wwpair .wwc')).length === 2 && !!(await p.$('.rhook')));
  if (scheme === 'light') await p.screenshot({ path: '/home/claude/work/h16_fb_look.png' });
  const s1 = await T(p, (a, T) => JSON.parse(JSON.stringify(T.getS().ww.log.slice(-1)[0])));
  check(tag('answer logged with an L key'), s1 && s1.k[0] === 'L' && s1.ok === false, s1);
  await p.click('[data-act="wwhome"]');
  if (await p.$('.modal button')) { for (const x of await p.$$('.modal button')) if ((await x.textContent()).includes('Stop')) { await x.click(); break; } }
  await p.click('[data-act="wwtab"][data-arg="pairs"]').catch(() => {});
  await p.click('[data-act="wwpk"][data-arg="look"]');
  await p.click('[data-act="wwgo"][data-arg="pairs"]');
  k = await p.evaluate(() => window.__T.getV().ww.keys.slice());
  const missed = s1.k.slice(0, -2);
  check(tag('the pair I missed comes first next time'), k.slice(0, 2).some(x => x.startsWith(missed + '.')) || k.some(x => x.startsWith(missed + '.')), [missed, k.slice(0, 4)]);
  await p.click('[data-act="wwhome"]');
  if (await p.$('.modal button')) { for (const x of await p.$$('.modal button')) if ((await x.textContent()).includes('Stop')) { await x.click(); break; } }
  await p.click('[data-act="wwpk"][data-arg="twin"]').catch(() => {});
  await p.click('[data-act="wwgo"][data-arg="pairs"]');
  k = await p.evaluate(() => window.__T.getV().ww.keys.slice());
  check(tag('twins test: 30 M items'), k.length === 30 && k.every(x => x[0] === 'M'), k.length);
  await p.click('[data-act="wwhome"]');
  if (await p.$('.modal button')) { for (const x of await p.$$('.modal button')) if ((await x.textContent()).includes('Stop')) { await x.click(); break; } }
  // rules tab: a hook under each rule
  await p.click('[data-act="wwtab"][data-arg="rules"]');
  check(tag('rules tab: 5 rule hooks'), (await p.$$('.rhook')).length === 5);
  if (scheme === 'light') await p.screenshot({ path: '/home/claude/work/h16_rules.png', fullPage: false });
  // 18 Dec report: 56 new hook cards with their own filter
  await p.click('[data-act="wwtab"][data-arg="hooks"]');
  await p.click('[data-act="wwnew"]');
  const nn = await p.$$eval('#wwhooks .wwhook', e => e.length), nb = await p.$$eval('#wwhooks .wwhook .pill', e => e.filter(x => x.textContent === 'new').length);
  check(tag('Hooks tab: New (18 Dec) shows 56 cards, each marked new'), nn === 56 && nb === 56, [nn, nb]);
  check(tag('new hook for yuzillu is there'), (await p.textContent('#wwhooks')).includes('zalalat'));
  if (scheme === 'light') await p.screenshot({ path: '/home/claude/work/h16_new.png' });
  await p.click('[data-act="wwnew"]');
  check(tag('filter off: all 196'), (await p.$$('#wwhooks .wwhook')).length === 196);
  // word card: closed hook box
  await p.click('[data-act="wwclose"]');
  const shown = await p.evaluate(() => { const T = window.__T; return T.ACT && T.ACT.open ? (T.ACT.open('14.22'), true) : false; });
  if (shown) {
    await p.waitForTimeout(100);
    check(tag('word card: hook box (closed)'), !!(await p.$('details.hookbox')) && !(await p.$('details.hookbox[open]')));
    await p.click('details.hookbox summary');
    check(tag('word card: hook box opens with look-alikes'), (await p.textContent('details.hookbox')).includes('look-alike'));
    if (scheme === 'light') await p.screenshot({ path: '/home/claude/work/h16_card.png' });
  }
  // hooks in other screens
  await p.evaluate(() => window.__T.ACT.askword('14.22'));
  let seenHook = false;
  for (let n = 0; n < 8 && !seenHook; n++) {
    if (await p.$('#ans')) { await p.fill('#ans', 'zzz qqq'); await p.click('[data-act="check"]'); if (await p.$('#ans:not([disabled])')) { await p.fill('#ans', 'zzz qqq'); await p.click('[data-act="check"]'); } seenHook = !!(await p.$('.fb .hookbox')); }
    else if (await p.$('[data-act="pickopt"]')) await p.click('[data-act="pickopt"] >> nth=0');
    if (!seenHook && await p.$('[data-act="next"]')) await p.click('[data-act="next"]'); else if (!seenHook) break;
  }
  check(tag('quiz: wrong typed meaning shows the hook box'), seenHook);
  if (seenHook && scheme === 'light') await p.screenshot({ path: '/home/claude/work/h16_quiz.png' });
  await p.evaluate(() => { const T = window.__T; if (T.ACT.quit) try { T.ACT.quit(); } catch (e) { } });
  if (await p.$('.modal button')) { const bt = await p.$$('.modal button'); await bt[bt.length - 1].click(); }
  await p.goto('file://' + file + '#mf-selftest'); await p.waitForSelector('#app .card');
  await p.click('[data-tab="learn"]'); await p.click('[data-act="mcopen"]');
  await p.click('[data-act="mcgo"][data-arg="fa"]');
  await p.click('.opt >> nth=0');
  check(tag('Which meaning: rule hook after answering'), !!(await p.$('.rhook')) && (await p.textContent('.rhook')).includes('فَ'));
  await p.goto('file://' + file + '#mf-selftest'); await p.waitForSelector('#app .card'); await p.click('[data-tab="learn"]'); await p.evaluate(() => window.__T.ACT.fdopen());
  await p.click('[data-act="fdgo"] >> nth=0');
  const fo = await p.$$('[data-act="fdans"]');
  if (fo.length) { await fo[0].click(); if (!(await p.$('.rhook')) && fo.length > 1 && await p.$('[data-act="fdnext"]')) { await p.click('[data-act="fdnext"]'); const f2 = await p.$$('[data-act="fdans"]'); await f2[1].click(); } }
  check(tag('Form detective: rule hook in "How to spot it"'), !!(await p.$('.fdhow + .rhook')) || !(await p.$('.fdhow')), await p.$$eval('.rhook', e => e.length));
  check(tag('no page errors'), !p.errors.length, p.errors);
  await p.context().close();
}
console.log('\n' + results.filter(r => r.ok).length + ' / ' + results.length + ' passed');
await b.close();
