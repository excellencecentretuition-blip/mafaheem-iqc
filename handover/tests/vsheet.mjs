import { launch, check, T, results, newPage } from './lib.mjs';
const file = process.argv[2]; const browser = await launch();
const open = async scheme => newPage(browser, file, { scheme });
const txt = p => p.evaluate(() => document.body.innerText);
const sheet = async p => { await p.click('[data-tab=verses]'); await p.click('[data-act=vsopen]'); await p.waitForSelector('.vsr'); };

for (const scheme of ['light', 'dark']) {
  const p = await open(scheme);
  // ---- cleanliness ----
  await p.click('[data-tab=learn]'); let t = await txt(p);
  check(`[${scheme}] Learn: no study guide, no "My weak words", no dates`, !/study guide/i.test(t) && !/My weak words/.test(t) && !/1[248] Dec/.test(t) && /Hooks and pairs/.test(t), t.slice(0, 400));
  check(`[${scheme}] no "study" action left`, await p.evaluate(() => !document.querySelector('[data-act=study]')));
  await p.click('[data-act=wwopen]'); await p.waitForSelector('.wwtabs'); t = await txt(p);
  check(`[${scheme}] Hooks and pairs: 3 tabs, no Book word, no 14 Dec / 209 / New (18 Dec)`, /Form rules/.test(t) && /Pairs/.test(t) && /Hooks/.test(t) && !/Book word/.test(t) && !/14 Dec|209 weak|18 Dec/.test(t) && /mixed \(22\)/.test(t), t.slice(0, 500));
  const mixN = await T(p, (a, T) => T.wwTestKeys('mix').length);
  check(`[${scheme}] mixed test has 22 items and none from the book part`, mixN === 22 && await T(p, (a, T) => T.wwTestKeys('mix').every(k => k[0] !== 'B')), mixN);
  await p.click('[data-act=wwtab][data-arg=pairs]'); t = await txt(p);
  check(`[${scheme}] pairs: "Common mix-ups", not "My pairs"`, /Common mix-ups/.test(t) && !/My pairs/.test(t));
  await p.click('[data-act=wwtab][data-arg=hooks]'); t = await txt(p);
  check(`[${scheme}] hooks tab: no "new" filter or pill`, !/New \(18 Dec\)/.test(t) && !(await p.$('[data-act=wwnew]')));
  await p.click('[data-act=wwclose]'); await p.click('[data-act=wsopen]'); await p.waitForSelector('.wsr'); t = await txt(p);
  check(`[${scheme}] Word sheet links to Hooks and pairs, not the study guide`, /Hooks and pairs/.test(t) && !/study guide/i.test(t));

  // ---- verse sheet ----
  await p.click('[data-tab=verses]'); t = await txt(p);
  check(`[${scheme}] Verses tab has the Verse sheet card first`, /Verse sheet/.test(t) && t.indexOf('Verse sheet') < t.indexOf('Listen mode'));
  await p.click('[data-act=vsopen]'); await p.waitForSelector('.vsr');
  const n = await p.$$eval('.vsr', r => r.length), nl = await p.$$eval('.vsles', r => r.length);
  check(`[${scheme}] 343 rows in 32 lesson groups`, n === 343 && nl === 32, { n, nl });
  t = await txt(p);
  check(`[${scheme}] lesson header has title and short line`, /Lesson 1\n/.test(t) && /Allah's Signs/.test(t) && /verses · Surah/.test(t), t.slice(0, 600));
  const line = await T(p, (a, T) => T.vsLessonLine(9));
  check(`[${scheme}] short line counts verses and surahs`, /^10 verses · Surahs \d+(, \d+)*$/.test(line), line);
  const first = await T(p, (a, T) => T.VERSES[0]);
  const enVis = await p.$eval('#vsen-' + first.id, e => !e.classList.contains('hide'));
  check(`[${scheme}] English hidden at first`, !enVis && !t.includes(first.en));
  await p.click('[data-act=vsen][data-arg="' + first.id + '"]'); t = await txt(p);
  check(`[${scheme}] Show English reveals the book's English and counts it`, t.includes(first.en) && await T(p, (a, T) => T.getS().vs.w[a].e === 1, first.id));
  await p.click('[data-act=vsen][data-arg="' + first.id + '"]');
  check(`[${scheme}] Hide English again`, !(await txt(p)).includes(first.en));
  await p.click('[data-act=vsknow][data-arg="' + first.id + '"]');
  let st = await T(p, (a, T) => ({ k: T.getS().vs.w[a].k, s: T.vsStatsAll() }), first.id);
  check(`[${scheme}] I know ticks (1 of 343)`, st.k === 1 && st.s.know === 1 && st.s.open === 342, st);
  check(`[${scheme}] row shows the tick`, await p.$eval('#vsr-' + first.id, e => e.classList.contains('know') && /I know/.test(e.innerText)));
  await p.click('[data-act=vsknow][data-arg="' + first.id + '"]');
  st = await T(p, (a, T) => T.getS().vs.w[a].k, first.id);
  check(`[${scheme}] pressing again removes the tick`, st === 0);
  const second = await T(p, (a, T) => T.VERSES[1]);
  await p.click('[data-act=vsno][data-arg="' + second.id + '"]');
  st = await T(p, (a, T) => T.getS().vs.w[a].k, second.id);
  check(`[${scheme}] Not yet ticks`, st === 2);
  const vp = await T(p, (a, T) => JSON.stringify(T.getS().vp));
  check(`[${scheme}] ticks do not touch verse scores`, vp === '{}');
  // persists after reload
  await p.reload(); await p.waitForSelector('#app .card');
  st = await T(p, (a, T) => T.getS().vs.w[a].k, second.id);
  check(`[${scheme}] tick kept after reload`, st === 2);
  // filters
  await sheet(p);
  await p.click('[data-act=vsfilt][data-arg=no]');
  let rows = await p.$$eval('.vsr', r => r.map(x => x.id));
  check(`[${scheme}] filter Not yet shows only that verse`, rows.length === 1 && rows[0] === 'vsr-' + second.id, rows);
  await p.click('[data-act=vsknow][data-arg="' + second.id + '"]');
  rows = await p.$$eval('.vsr', r => r.length);
  check(`[${scheme}] a tick under a filter moves the row out`, rows === 0 && /No verses match/.test(await txt(p)), rows);
  await p.click('[data-act=vsfilt][data-arg=know]');
  rows = await p.$$eval('.vsr', r => r.length);
  check(`[${scheme}] filter I know shows 1`, rows === 1);
  await p.click('[data-act=vsfilt][data-arg=all]');
  await p.selectOption('select[data-chg=vsscope]', 'B2');
  rows = await p.$$eval('.vsr', r => r.length);
  check(`[${scheme}] Book 2 scope = 100 verses`, rows === 100, rows);
  await p.selectOption('select[data-chg=vsscope]', 'L21');
  rows = await p.$$eval('.vsr', r => r.length);
  check(`[${scheme}] Lesson 21 scope`, rows === (await T(p, (a, T) => T.VERSES.filter(v => v.lesson === 21).length)), rows);
  await p.selectOption('select[data-chg=vsscope]', 'all');
  // fold a lesson
  await p.click('[data-act=vsfold][data-arg="1"]');
  check(`[${scheme}] lesson folds`, await p.$eval('#vsl-1', e => !e.querySelector('.vsr')));
  await p.click('[data-act=vsfold][data-arg="1"]');
  check(`[${scheme}] lesson unfolds`, await p.$eval('#vsl-1', e => e.querySelectorAll('.vsr').length === 10));
  // show all / hide all
  await p.click('[data-act=vsshowall]');
  check(`[${scheme}] Show all English`, await p.$$eval('.vsen', r => r.every(e => !e.classList.contains('hide'))));
  await p.click('[data-act=vshideall]');
  check(`[${scheme}] Hide all English`, await p.$$eval('.vsen', r => r.every(e => e.classList.contains('hide'))));
  // practise from the sheet and come back
  await p.click('[data-act=vone][data-arg="' + first.id + '"]');
  check(`[${scheme}] Practise opens the verse`, !!(await T(p, (a, T) => T.getVS())) && /Verse 1/.test(await txt(p)));
  await p.click('[data-act=vquit]'); await p.waitForSelector('.modal'); await p.click('.modal [data-x=yes]');
  await p.waitForSelector('.vsr');
  check(`[${scheme}] quitting the verse returns to the sheet`, (await txt(p)).includes('Verse sheet') && !(await T(p, (a, T) => T.getVS())));
  // "Not yet" practice starts a verse session of those verses
  await p.click('[data-act=vsno][data-arg="' + second.id + '"]'); await p.click('[data-act=vsno][data-arg="' + first.id + '"]');
  await p.click('[data-act=vspractise]');
  const ids = await T(p, (a, T) => T.getVS().ids.slice().sort());
  check(`[${scheme}] Practise "Not yet" = the 2 ticked verses`, JSON.stringify(ids) === JSON.stringify([first.id, second.id].sort()), ids);
  await p.click('[data-act=vquit]'); await p.waitForSelector('.modal'); await p.click('.modal [data-x=yes]'); await p.waitForSelector('.vsr');
  await p.click('[data-act=vsknow][data-arg="' + first.id + '"]'); await p.click('[data-act=vsknow][data-arg="' + second.id + '"]');
  // report
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-act=vsreport]')]);
  const path = await dl.path(); const csv = (await import('fs')).readFileSync(path, 'utf8');
  const lines = csv.replace(/^\ufeff/, '').split('\r\n').filter(Boolean);
  check(`[${scheme}] report: header + 343 rows, has the tick`, /verse_sheet_round1/.test(dl.suggestedFilename()) && lines.length === 344 && /"I know"/.test(csv) && lines[0].startsWith('no,verse_id'), { n: lines.length, f: dl.suggestedFilename() });
  // new round
  await p.click('[data-act=vsround]'); await p.waitForSelector('.modal'); await p.click('.modal [data-x=yes]');
  st = await T(p, (a, T) => ({ r: T.getS().vs.r, w: Object.keys(T.getS().vs.w).length, h: T.getS().vs.hist }));
  check(`[${scheme}] new round clears ticks and keeps the totals`, st.r === 2 && st.w === 0 && st.h.length === 1 && st.h[0].know === 2, st);
  // cleaner
  const cl = await T(p, (a, T) => { const r = T.cleanVs({ r: 'x', w: { nope: { k: 1 }, [T.VERSES[3].id]: { k: 9, t: -1, e: 'a' }, [T.VERSES[4].id]: { k: 2, t: 5, e: 3 } }, log: [{ id: 'zz', k: 1 }, { id: T.VERSES[4].id, k: 2, t: 1 }, { id: T.VERSES[4].id, k: 'q' }], hist: 'no' }); return JSON.stringify([r.r, r.w, r.log.length, r.hist]); });
  check(`[${scheme}] cleanVs repairs bad data`, cl === JSON.stringify([1, { [await T(p, (a, T) => T.VERSES[3].id)]: { k: 0, t: 0, e: 0 }, [await T(p, (a, T) => T.VERSES[4].id)]: { k: 2, t: 5, e: 3 } }, 1, []]), cl);
  const def = await T(p, (a, T) => !!T.defaults().vs && !!T.cleanState({}).vs);
  check(`[${scheme}] defaults and cleanState carry vs`, def);
  // layout
  await sheet(p);
  const ov = await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
  check(`[${scheme}] no sideways scroll on the sheet`, ov);
  await p.screenshot({ path: `/tmp/vsheet_${scheme}.png`, fullPage: false });
  check(`[${scheme}] no console or page errors`, !p.errors.length, p.errors);
  await p.context().close();
}
await browser.close();
const bad = results.filter(r => !r.ok).length; console.log(`\n${results.length - bad}/${results.length} passed`); process.exit(bad ? 1 : 0);
