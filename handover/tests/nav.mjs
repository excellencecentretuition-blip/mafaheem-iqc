// Navigation tests (Stage 20, batch B): node nav.mjs <built or source html>
// Phone Back (history.back) and in-app "‹ Back" return to the same screen, scroll and filter.
import { launch, newPage, check, results } from './lib.mjs';
const file = process.argv[2];
const b = await launch();
const wait = ms => new Promise(r => setTimeout(r, ms));
for (const scheme of ['light', 'dark']) {
  const p = await newPage(b, file, { scheme });
  const tag = s => '[' + scheme + '] ' + s;
  const key = () => p.evaluate(() => window.__T.navKey());
  const depth = () => p.evaluate(() => window.__T.getNav().st.length);
  const act = async (a, arg) => { const sel = '[data-act="' + a + '"]' + (arg != null ? '[data-arg="' + arg + '"]' : ''); await p.locator(sel).first().click(); await wait(120); };
  const tab = async t => { await p.locator('#nav button[data-tab="' + t + '"]').click(); await wait(120); };
  const back = async () => { await p.evaluate(() => history.back()); await wait(250); };
  const sy = () => p.evaluate(() => Math.round(window.scrollY));
  const scrollTo = async y => { await p.evaluate(y => window.scrollTo(0, y), y); await wait(80); };
  const near = (a, b) => Math.abs(a - b) <= 40;

  check(tag('start: Today, nothing to go back to'), (await key()) === 'today' && (await depth()) === 0, await key());
  // 1. tab and back
  await tab('learn');
  check(tag('Learn tab adds one step'), (await key()) === 'learn' && (await depth()) === 1);
  await back();
  check(tag('phone Back from Learn → Today'), (await key()) === 'today' && (await depth()) === 0, await key());
  // 2. root: Back does not leave the app
  await back();
  const toast = await p.evaluate(() => (document.querySelector('.toast') || {}).textContent || '');
  check(tag('at the first screen Back asks for a second Back (app not left)'), /Press Back again/.test(toast) && (await key()) === 'today' && p.url().includes('#mf-selftest'), toast);
  await wait(2700);
  // 3. Learn list: lesson filter + scroll kept after a word card (phone Back and ‹ Back)
  await tab('learn');
  await p.selectOption('select[data-chg="lesson"]', '5'); await wait(120);
  const items = await p.locator('[data-act="open"]').count();
  await scrollTo(900); const y0 = await sy();
  const openNth = async n => { await p.locator('[data-act="open"]').nth(n).evaluate(el => el.click()); await wait(150); };
  await openNth(Math.min(12, items - 1));
  const k1 = await key();
  check(tag('word card opens (one more step)'), /^w:/.test(k1) && (await sy()) < 50, k1);
  await back();
  check(tag('phone Back → Learn list, same lesson, same scroll'), (await key()) === 'learn' && (await p.evaluate(() => document.querySelector('select[data-chg="lesson"]').value)) === '5' && near(await sy(), y0), { k: await key(), y: await sy(), y0 });
  await openNth(Math.min(12, items - 1));
  // a same-root chip inside the card = a second word
  const chips = await p.locator('.card [data-act="open"]').count();
  if (chips) { await p.locator('.card [data-act="open"]').first().click(); await wait(150); }
  await act('back');
  if (chips) { check(tag('‹ Back on a word reached from a word → the first word'), (await key()) === k1, await key()); await act('back'); }
  check(tag('‹ Back → Learn list, same scroll'), (await key()) === 'learn' && near(await sy(), y0), { k: await key(), y: await sy(), y0 });
  // 4. Word sheet: verse box closes with Back, scroll kept; Hooks jump and back
  await act('wsopen');
  await scrollTo(1500); const y1 = await sy();
  await p.locator('[data-act="wsverse"]').nth(20).evaluate(el => el.click()); await wait(150);
  check(tag('verse box opens on the Word sheet'), await p.locator('#wsmodal').count() === 1);
  await back();
  check(tag('phone Back closes the verse box only (sheet and scroll stay)'), await p.locator('#wsmodal').count() === 0 && (await key()) === 'sheet:ws' && near(await sy(), y1), { k: await key(), y: await sy(), y1 });
  await p.locator('[data-act="wwopen"]').first().evaluate(el => el.click()); await wait(150);
  check(tag('Hooks and pairs opened from the sheet'), (await key()) === 'ww');
  await act('wwtab', 'hooks'); await act('wwgo', 'hooks');
  check(tag('a hook test is one more step'), /^ww#/.test(await key()), await key());
  await back();
  check(tag('phone Back in a started test does nothing yet (no answer given)'), (await key()) === 'ww', await key());
  await back();
  check(tag('phone Back → Word sheet, same scroll'), (await key()) === 'sheet:ws' && near(await sy(), y1), { k: await key(), y: await sy(), y1 });
  await act('wsclose');
  check(tag('‹ Back on the sheet → Learn list'), (await key()) === 'learn');
  // 5. guide "open" buttons come back to the guide at the same place
  await p.click('#btnHelp'); await wait(150);
  check(tag('guide opens'), (await key()) === 'guide');
  const gbtn = p.locator('[data-act="ggo"][data-arg^="learn|wsopen"]');
  await gbtn.scrollIntoViewIfNeeded(); await wait(80); const y2 = await sy();
  await gbtn.click(); await wait(150);
  check(tag('guide → Word sheet'), (await key()) === 'sheet:ws');
  await act('wsclose');
  check(tag('‹ Back on the sheet → back to the guide, same place'), (await key()) === 'guide' && near(await sy(), y2), { k: await key(), y: await sy(), y2 });
  const gbtn2 = p.locator('[data-act="ggo"][data-arg^="verses|cpopenhome"]');
  if (await gbtn2.count()) { await gbtn2.scrollIntoViewIfNeeded(); await wait(80); const y3 = await sy(); await gbtn2.click(); await wait(150); check(tag('guide → Competition'), (await key()) === 'comp'); await back(); check(tag('phone Back → guide, same place'), (await key()) === 'guide' && near(await sy(), y3), { y: await sy(), y3 }); }
  await act('gback');
  check(tag('‹ Back on the guide → where it was opened (Learn)'), (await key()) === 'learn', await key());
  // 6. session: Back asks first; Cancel keeps it; Stop returns
  await tab('today');
  await act('quiz');
  const ks = await key();
  check(tag('quiz session is one step'), /^S#/.test(ks), ks);
  await back();
  check(tag('phone Back in a session asks "Stop this session?"'), /Stop this session/.test(await p.locator('.modal').textContent().catch(() => '')));
  await p.locator('.modal [data-x="no"]').click(); await wait(120);
  check(tag('Cancel keeps the session'), (await key()) === ks);
  await back();
  await p.locator('.modal [data-x="yes"]').click(); await wait(200);
  check(tag('Stop → back to Today'), (await key()) === 'today' && (await depth()) === 0, { k: await key(), d: await depth() });
  // 7. Verse sheet → practise → stop → same sheet, same scroll; Listen and Competition
  await tab('verses');
  await act('vsopen');
  await scrollTo(2200); const y4 = await sy();
  await p.locator('[data-act="vone"]').nth(30).evaluate(el => el.click()); await wait(150);
  const kv = await key();
  if (/^VS#/.test(kv)) {
    await back(); await p.locator('.modal [data-x="yes"]').click(); await wait(200);
    check(tag('verse practice from the sheet → Back + Stop → the sheet, same scroll'), (await key()) === 'vsheet' && near(await sy(), y4), { k: await key(), y: await sy(), y4 });
  } else check(tag('verse practise button found on the sheet'), false, kv);
  await act('vsclose');
  check(tag('‹ Back on the Verse sheet → Verses'), (await key()) === 'verses');
  await act('lopen'); check(tag('Listen opens'), (await key()) === 'listen');
  await back(); check(tag('phone Back from Listen → Verses'), (await key()) === 'verses');
  await act('cpopenhome'); check(tag('Competition opens'), (await key()) === 'comp');
  await act('cpback'); check(tag('‹ Back from Competition → Verses'), (await key()) === 'verses');
  // 8. Form coach: menu → back → coach → back → where it came from
  await tab('today');
  await act('coach');
  check(tag('Continue my study opens the coach'), /^coach/.test(await key()), await key());
  await back();
  check(tag('phone Back from the coach → Today (nav bar shown again)'), (await key()) === 'today' && await p.evaluate(() => !document.body.classList.contains('coachon') && !document.getElementById('nav').classList.contains('hide')), await key());
  // 9. More screen and the header buttons
  await p.click('#btnMore'); await wait(120);
  check(tag('More opens'), (await key()) === 'more');
  await back(); check(tag('phone Back from More → Today'), (await key()) === 'today');
  // 10. history stays in step: back to the first screen after many steps
  await tab('learn'); await act('fdopen'); await act('fdclose'); await act('mcopen'); await act('mcrules'); await back(); await back();
  check(tag('Form detective / Which meaning: each Back one step'), (await key()) === 'learn', await key());
  await back();
  check(tag('… and Today at the end, nothing left'), (await key()) === 'today' && (await depth()) === 0, { k: await key(), d: await depth() });
  // 11. verse session → word from the feedback table → phone Back → the same verse feedback
  await tab('verses'); await act('vlesson');
  const kv2 = await key();
  await p.fill('#vans', 'In the name of'); await act('vcheck'); await wait(100);
  await scrollTo(400); const y5 = await sy();
  const wl = p.locator('.vtable [data-act="open"]');
  if (await wl.count()) {
    await wl.first().evaluate(el => el.click()); await wait(150);
    check(tag('word from the verse word help opens'), /^w:/.test(await key()), await key());
    await back();
    check(tag('phone Back → the same verse, same feedback and scroll'), (await key()) === kv2 && (await p.locator('.vtable').count()) > 0 && near(await sy(), y5), { k: await key(), y: await sy(), y5 });
  } else check(tag('verse feedback has word links'), false);
  await back(); await p.locator('.modal [data-x="yes"]').click(); await wait(200);
  check(tag('Back + Stop → Verses tab'), (await key()) === 'verses', await key());
  // 12. a finished test is not a step to go back to
  await tab('learn'); await act('fdopen'); const d0 = await depth();
  await act('fdgo', 'all');
  for (let i = 0; i < 25 && await p.locator('[data-act="fdans"]').count(); i++) { await p.locator('[data-act="fdans"]').first().evaluate(el => el.click()); await wait(40); await p.locator('[data-act="fdnext"]').first().evaluate(el => el.click()); await wait(40); }
  await wait(150);
  check(tag('Form detective set finished'), /^fd#/.test(await key()) && (await p.locator('[data-act="fdans"]').count()) === 0, await key());
  await act('fdhome');
  check(tag('"home" after a finished set = back to the start screen (no extra step)'), (await key()) === 'fd' && (await depth()) === d0, { k: await key(), d: await depth(), d0 });
  await back();
  check(tag('phone Back → Learn (the finished set is skipped)'), (await key()) === 'learn', await key());
  await back();
  check(tag('no console errors'), p.errors.length === 0, p.errors);
  await p.context().close();
}
await b.close();
const f = results.filter(r => !r.ok).length; console.log(results.length - f + ' passed, ' + f + ' failed'); process.exit(f ? 1 : 0);
