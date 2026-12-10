// Word sheet tests: node sheet2.mjs <built or source html>
import { launch, newPage, check, results, T } from './lib.mjs';
const file = process.argv[2];
const b = await launch();
for (const scheme of ['light', 'dark']) {
  const p = await newPage(b, file, { scheme });
  const tag = s => '[' + scheme + '] ' + s;
  // open from Learn
  await p.click('#nav button[data-tab="learn"]');
  check(tag('Learn shows sheet card'), await p.$('[data-act="wsopen"]'));
  await p.click('[data-act="wsopen"]');
  check(tag('sheet opens with 792 rows'), (await p.$$('#wspend .wsr')).length === 792, (await p.$$('#wspend .wsr')).length);
  // right typed answer
  const w1 = await T(p, (a, T) => ({ id: T.W[0].id, en: T.W[0].en }));
  await p.fill('[id="wsin-' + w1.id + '"]', 'sign'); await p.press('[id="wsin-' + w1.id + '"]', 'Enter');
  let st = await T(p, (a, T) => T.getS().ws.w[T.W[0].id]);
  check(tag('typed right → done + first tick'), st && st.d === 1 && st.f === 1 && st.h === 't', st);
  check(tag('row left the pending list'), !(await p.$('[id="wsr-' + w1.id + '"]')));
  check(tag('focus moved to next row'), await p.evaluate(id => document.activeElement && document.activeElement.dataset.id === id, (await T(p, (a, T) => T.W[1].id))));
  check(tag('typed right counts in word progress'), await T(p, (a, T) => T.getS().prog[T.W[0].id].td.length === 1));
  // wrong typed answer
  const id2 = await T(p, (a, T) => T.W[1].id);
  await p.fill('[id="wsin-' + id2 + '"]', 'banana'); await p.click('[data-act="wscheck"][data-arg="' + id2 + '"]');
  st = await T(p, (a, T) => T.getS().ws.w[T.W[1].id]);
  check(tag('wrong → 1 try counted, not done'), st.a === 1 && !st.d, st);
  check(tag('wrong shows book meaning, box empty'), (await p.textContent('[id="wsr-' + id2 + '"] .wsfb')).includes('Signs') && (await p.inputValue('[id="wsin-' + id2 + '"]')) === '');
  await p.click('[id="wsr-' + id2 + '"] [data-act="wsconf"]');
  st = await T(p, (a, T) => T.getS().ws.w[T.W[1].id]);
  check(tag('confusion after wrong: c=1, a stays 1'), st.c === 1 && st.a === 1, st);
  await p.click('[data-act="wshide"]');
  check(tag('hide closes feedback'), !(await p.$('[id="wsr-' + id2 + '"] .wsfb')));
  // later right → no tick, 2 tries
  await p.fill('[id="wsin-' + id2 + '"]', 'signs'); await p.press('[id="wsin-' + id2 + '"]', 'Enter');
  st = await T(p, (a, T) => T.getS().ws.w[T.W[1].id]);
  check(tag('right later → done, no tick'), st.d === 1 && st.f === 0 && st.a === 1, st);
  // I know → correct
  const id3 = await T(p, (a, T) => T.W[2].id);
  await p.fill('[id="wsin-' + id3 + '"]', 'dust?'); await p.click('[data-act="wsknow"][data-arg="' + id3 + '"]');
  const fbt = await p.textContent('[id="wsr-' + id3 + '"] .wsfb');
  check(tag('I know shows book + typed'), fbt.includes('Dust') && fbt.includes('dust?'), fbt);
  await p.click('[data-act="wsyes"]');
  st = await T(p, (a, T) => T.getS().ws.w[T.W[2].id]);
  check(tag('I was correct → done, tick, by I know'), st.d === 1 && st.f === 1 && st.h === 'k', st);
  // I know → wrong
  const id4 = await T(p, (a, T) => T.W[3].id);
  await p.click('[data-act="wsknow"][data-arg="' + id4 + '"]'); await p.click('[data-act="wsno"]');
  st = await T(p, (a, T) => T.getS().ws.w[T.W[3].id]);
  check(tag('I was wrong → a=1, blank'), st.a === 1 && !st.d && !(await p.$('[id="wsr-' + id4 + '"] .wsfb')), st);
  // I know → confusion
  await p.click('[data-act="wsknow"][data-arg="' + id4 + '"]'); await p.click('[id="wsr-' + id4 + '"] [data-act="wsconf"]');
  st = await T(p, (a, T) => T.getS().ws.w[T.W[3].id]);
  check(tag('confusion in I know → a=2, c=1, blank'), st.a === 2 && st.c === 1 && !(await p.$('[id="wsr-' + id4 + '"] .wsfb')), st);
  // typed text in other rows survives an action
  const id6 = await T(p, (a, T) => T.W[6].id), id7 = await T(p, (a, T) => T.W[7].id);
  await p.fill('[id="wsin-' + id7 + '"]', 'keep me');
  await p.fill('[id="wsin-' + id6 + '"]', 'zzz'); await p.press('[id="wsin-' + id6 + '"]', 'Enter');
  check(tag('other row text kept'), (await p.inputValue('[id="wsin-' + id7 + '"]')) === 'keep me');
  // verse panel
  const id5 = await T(p, (a, T) => T.W[4].id);
  await p.click('[data-act="wsverse"][data-arg="' + id5 + '"]');
  check(tag('verse panel opens with a marked word'), await p.$('#wsmodal mark.wsmk'));
  check(tag('English hidden at first'), await p.$eval('#wsmodal .wsven', e => e.classList.contains('hide')));
  await p.click('#wsmodal [data-act="wsen"]');
  check(tag('Show English works'), !(await p.$eval('#wsmodal .wsven', e => e.classList.contains('hide'))));
  await p.click('#wsmodal [data-act="wsmclose"]');
  await p.fill('[id="wsin-' + id5 + '"]', await T(p, (a, T) => T.W[4].en.split(' – ')[0])); await p.press('[id="wsin-' + id5 + '"]', 'Enter');
  st = await T(p, (a, T) => T.getS().ws.w[T.W[4].id]);
  check(tag('verse seen then right → no tick'), st.d === 1 && st.f === 0 && st.v === 1 && st.a === 0, st);
  // no-verse word
  const nov = await T(p, (a, T) => T.W.find(w => { const r = T.WSV.find(w); return !r.own.length && !r.other.length; }).id);
  await p.click('[data-act="wsverse"][data-arg="' + nov + '"]');
  check(tag('no-verse word explains'), (await p.textContent('#wsmodal')).includes('not in the verses'));
  await p.click('#wsmodal [data-act="wsmclose"]');
  // dashboard
  const s = await T(p, (a, T) => T.wsStats());
  check(tag('stats'), s.done === 4 && s.first === 2 && s.conf === 2, s);
  check(tag('dash text'), (await p.textContent('#wsdash')).includes('4 / 792'));
  // done group
  await p.click('[data-act="wsdone"]');
  check(tag('done group lists 4'), (await p.$$('#wsdonebox .wsr')).length === 4);
  check(tag('first tick shown'), (await p.$$('#wsdonebox .wstick')).length === 2);
  // filters
  await p.click('[data-act="wsfilt"][data-arg="conf"]');
  check(tag('confusion filter'), (await p.$$('#wspend .wsr')).length === 1 && (await p.$$('#wsdonebox .wsr')).length === 1);
  await p.click('[data-act="wsfilt"][data-arg="weak"]');
  check(tag('weak filter (3+ tries)'), (await p.$$('#wspend .wsr')).length === 1);
  await p.click('[data-act="wsfilt"][data-arg="all"]');
  await p.selectOption('select[data-chg="wsscope"]', 'L2');
  check(tag('lesson scope'), (await p.$$('#wspend .wsr')).length === (await T(p, (a, T) => T.W.filter(w => w.lesson === 2).length)));
  await p.selectOption('select[data-chg="wsscope"]', 'all');
  // persistence + backup validation
  await p.reload(); await p.waitForSelector('#app .card');
  check(tag('saved after reload'), await T(p, (a, T) => T.wsStats().done === 4));
  check(tag('cleanState keeps ws'), await T(p, (a, T) => { const c = T.cleanState(JSON.parse(JSON.stringify(T.getS())), true); return c && c.ws.w[T.W[0].id].f === 1 && c.ws.log.length >= 8; }));
  check(tag('bad ws rejected in strict restore'), await T(p, (a, T) => { const o = JSON.parse(JSON.stringify(T.getS())); o.ws = 5; return T.cleanState(o, true) === null; }));
  check(tag('old backup without ws restores'), await T(p, (a, T) => { const o = JSON.parse(JSON.stringify(T.getS())); delete o.ws; const c = T.cleanState(o, true); return c && c.ws.r === 1 && !Object.keys(c.ws.w).length; }));
  check(tag('junk ws fields repaired'), await T(p, (a, T) => { const o = JSON.parse(JSON.stringify(T.getS())); o.ws = { r: -3, w: { 'nope': { d: 1 }, [T.W[9].id]: { a: 'x', d: 0, f: 1 } }, log: [{ id: 'zz', k: 'ok' }, 7], hist: [{ r: 1, res: { [T.W[0].id]: [2, 1, 0], bad: [1] } }] }; const c = T.cleanState(o, true); return c.ws.r === 1 && !c.ws.w.nope && c.ws.w[T.W[9].id].f === 0 && c.ws.log.length === 0 && c.ws.hist[0].res[T.W[0].id][0] === 2 && !c.ws.hist[0].res.bad; }));
  // reports
  await p.click('#nav button[data-tab="learn"]'); await p.click('[data-act="wsopen"]');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-act="wsreport"]')]);
  const txt = await (await import('fs')).promises.readFile(await dl.path(), 'utf8');
  const lines = txt.trim().split(/\r\n/);
  check(tag('report has 792 rows + head'), lines.length === 793, lines.length);
  check(tag('report has confusion note + typed'), txt.includes('banana') && txt.includes('dust?'));
  await p.click('#btnMore');
  const [dl2] = await Promise.all([p.waitForEvent('download'), p.click('[data-act="sheet"]')]);
  const t2 = await (await import('fs')).promises.readFile(await dl2.path(), 'utf8');
  check(tag('mistakes sheet has word sheet rows'), t2.includes('Word sheet (round 1)') && t2.includes('I have confusion'));
  await p.click('[data-act="closemore"]');
  // new round
  await p.click('#nav button[data-tab="learn"]'); await p.click('[data-act="wsopen"]');
  await p.click('[data-act="wsround"]'); await p.click('.modal [data-x="yes"]');
  st = await T(p, (a, T) => ({ r: T.getS().ws.r, n: Object.keys(T.getS().ws.w).length, h: T.getS().ws.hist.length }));
  check(tag('new round blanks sheet, keeps history'), st.r === 2 && st.n === 0 && st.h === 1, st);
  const [dl3] = await Promise.all([p.waitForEvent('download'), p.click('[data-act="wsreport"]')]);
  const t3 = await (await import('fs')).promises.readFile(await dl3.path(), 'utf8');
  check(tag('report round 2 has round1 columns'), t3.split('\r\n')[0].includes('round1_tries'));
  // complete a round (fast: mark all done in state) → completion card
  await T(p, (a, T) => { const S = T.getS(); T.W.forEach(w => { S.ws.w[w.id] = { a: 0, d: 1, f: 1, h: 't', v: 0, c: 0, t: 1 }; }); T.render(); });
  check(tag('completion card'), (await p.textContent('#app')).includes('Round 2 complete'));
  // weak practice starts a session
  await T(p, (a, T) => { const S = T.getS(); S.ws.w[T.W[5].id].a = 3; T.render(); });
  await p.click('[data-act="wsweak"]');
  check(tag('weak practice session'), (await p.textContent('#app')).includes('What does it mean'));
  await T(p, (a, T) => T.ACT.endses());
  // sideways scroll + errors
  check(tag('no sideways scroll'), await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
  // tab switch clears sheet
  await p.click('#nav button[data-tab="today"]'); await p.click('#nav button[data-tab="learn"]');
  check(tag('leaving resets to Learn list'), !!(await p.$('[data-act="wsopen"]')));
  if (scheme === 'light') { await p.click('[data-act="wsopen"]'); await p.screenshot({ path: '/home/claude/work/sheet_light.png' }); }
  check(tag('no console errors'), p.errors.length === 0, p.errors);
}
// matcher coverage
{
  const p = await newPage(b, file);
  const cov = await T(p, (a, T) => { let any = 0, own = 0; T.W.forEach(w => { const r = T.WSV.find(w); if (r.own.length) own++; if (r.own.length || r.other.length) any++; }); return { any, own }; });
  check('matcher: ≥730 words have a verse', cov.any >= 730, cov);
  console.log('coverage', cov);
}
await b.close();
const f = results.filter(r => !r.ok).length; console.log(results.length - f + ' passed, ' + f + ' failed'); process.exit(f ? 1 : 0);
