// In-app user guide with browser audio (Stage 19 / Release 2): node guide4.mjs <built or source html> [<source html for the wording check>]
import { launch, check, T, results } from './lib.mjs';
import fs from 'fs';
const file = process.argv[2], srcFile = process.argv[3]; const browser = await launch();
const MOCK = () => {
  window.__spoken = [];
  const voices = [{ name: 'Maged', lang: 'ar-SA', voiceURI: 'maged' }, { name: 'Samantha', lang: 'en-US', voiceURI: 'sam' }, { name: 'Daniel', lang: 'en-GB', voiceURI: 'dan' }];
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  const ss = { speaking: false, getVoices: () => voices, cancel() { window.__cancels = (window.__cancels || 0) + 1; ss._cur = null; }, speak(u) { window.__spoken.push({ t: u.text, r: u.rate, l: u.lang, v: u.voice && u.voice.name }); ss._cur = u; setTimeout(() => { if (ss._cur === u) { ss._cur = null; u.onend && u.onend({}); } }, window.__delay || 5); }, addEventListener() { } };
  Object.defineProperty(window, 'speechSynthesis', { value: ss, configurable: true });
  const st = window.setTimeout; window.setTimeout = (f, d, ...a) => st(f, d >= 300 ? d / 25 : d, ...a);
};
const NOSPEECH = () => { delete window.SpeechSynthesisUtterance; Object.defineProperty(window, 'speechSynthesis', { value: undefined, configurable: true }); };
const open = async (scheme = 'light', init = MOCK) => {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, colorScheme: scheme }); await ctx.addInitScript(init);
  const p = await ctx.newPage(); p.errors = []; p.on('pageerror', e => p.errors.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/fonts|TUNNEL/.test(m.text())) p.errors.push(m.text()); });
  await p.goto('file://' + file + '#mf-selftest'); await p.waitForSelector('#app .card'); return p;
};
const units = p => p.evaluate(() => window.__T.gdUnits().map(u => u.text));
const spoken = p => p.evaluate(() => window.__spoken.map(x => x.t));
const ga = p => p.evaluate(() => { const g = window.__T.GA; return { playing: g.playing, paused: g.paused, fin: g.fin, k: g.k, end: g.end, mode: g.mode }; });
const settle = async p => { let a = -1, b = await p.evaluate(() => scrollY); while (a !== b) { a = b; await p.waitForTimeout(150); b = await p.evaluate(() => scrollY); } };
const quiet = async p => { const n1 = await p.evaluate(() => window.__spoken.length); await p.waitForTimeout(250); return n1 === await p.evaluate(() => window.__spoken.length); };
for (const scheme of ['light', 'dark']) {
  const tag = s => `[${scheme}] ${s}`;
  let p = await open(scheme);
  // ---------- opening ----------
  await p.click('#btnHelp'); await p.waitForSelector('.gd .gd-sec');
  const nSec = await p.$$eval('.gd .gd-sec', e => e.length), info = await p.evaluate(() => ({ secs: window.__T.GD_SECS.length, imgs: document.querySelectorAll('.gd img').length, phone: document.querySelectorAll('.gd-phone,.gd-flow,.gd-node').length, items: document.querySelectorAll('.gd-it').length, units: window.__T.gdUnits().length, txt: document.querySelector('.gd').innerText, hero: document.querySelector('.gd-chips').innerText }));
  check(tag('guide opens from the ? button, one card per part'), nSec === info.secs && nSec >= 19, [nSec, info.secs]);
  check(tag('no pictures any more (old picture guide gone)'), info.imgs === 0 && info.phone === 0, info);
  check(tag('every part has 3+ items; units = parts + items'), await p.evaluate(() => window.__T.GD_SECS.every(s => s.items.length >= 3 && s.intro && s.t) && window.__T.gdUnits().length === window.__T.GD_SECS.length + window.__T.GD_SECS.reduce((a, s) => a + s.items.length, 0)));
  check(tag('counts are filled in (792 words, 343 verses), no {W} left'), /792 words/.test(info.hero) && /343 verses/.test(info.hero) && !/[{}]/.test(info.txt) && /792 words/.test(info.txt) && /343 verses/.test(info.txt), info.hero);
  const un = await units(p);
  check(tag('spoken text: no Arabic, no tags, no emoji, no symbols, sensible length'), un.every(t => t.length > 15 && t.length < 650 && !/[\u0600-\u06FF]/.test(t) && !/[<>{}]/.test(t) && !/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}✓✗→›‹☰]/u.test(t)), un.filter(t => t.length > 650 || /[\u0600-\u06FF<>{}]/.test(t)).slice(0, 3));
  check(tag('spoken text starts "Part 1. Welcome."'), /^Part 1\. Welcome\./.test(un[0]) && /^Part 2\. Today/.test(un[await p.evaluate(() => window.__T.GD_SECS[0].items.length) + 1]), un.slice(0, 2));
  check(tag('no personal wording (names, dates of reports, other apps)'), !/Adeel|Gemini|14 Dec|18 Dec|round1|pbuh/i.test(info.txt + un.join(' ')));
  // the app's own words that the guide uses really exist in the app (source file)
  if (srcFile) {
    const src = fs.readFileSync(srcFile, 'utf8');
    const words = ['Start my study', 'Continue my study', 'Word sheet', 'Form detective', 'Which meaning here?', 'Hooks and pairs', 'Recheck my', 'Save backup', 'Restore backup', 'Reset all', 'Save mistakes sheet', 'Practise weak words', "I think I\\'m right", 'Competition mode', 'Listen mode', 'Verse sheet', 'My weak spots', 'Try again', 'I was right', 'Word help', 'Quick 10', 'Mixed 10', 'Redo whole lesson', 'My traps', 'Exam check', 'Name the form first', 'Practise Not yet', 'New round', 'Save report', 'Show English', 'Answers I accepted', 'Ask me about this word', 'Practise my weak verses', 'Respeak', 'My past slips on this verse', 'Common mix-ups', 'Look-alikes', 'Meaning twins', 'Rule cards', 'My misses', 'Skip this form'];
    const miss = words.filter(w => !src.includes(w) && !src.includes(w.replace(/\\/g, ''))); check(tag('wording: every button/card name used in the guide exists in the app'), miss.length === 0, miss);
  }
  // ---------- Today card opens it too; back works ----------
  await p.click('[data-act=gback]'); await p.waitForSelector('#nav button');
  check(tag('Back closes the guide and returns to Today'), await p.evaluate(() => !window.__T.getV().guide && !document.querySelector('.gd') && window.__T.getV().tab === 'today'));
  const card = await p.textContent('#app'); check(tag('Today card says full guide'), /How to use this app/.test(card) && /read or listen/.test(card));
  await p.click('[data-act=guide]'); await p.waitForSelector('.gd');
  check(tag('Today card opens the guide'), await p.evaluate(() => window.__T.getV().guide === true));
  // ---------- layout at 360 px ----------
  const lay = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth, row: (() => { const r = document.querySelector('.gd-pb-row'); return r.scrollWidth <= r.clientWidth + 1; })() }));
  check(tag('360 px: no sideways scroll, player row fits'), lay.sw <= lay.iw + 1 && lay.row, lay);
  await p.screenshot({ path: `/tmp/guide_${scheme}_top.png` });
  await p.evaluate(() => window.scrollTo(0, 1500)); await p.waitForTimeout(150);
  const st = await p.evaluate(() => { const pl = document.querySelector('#gdPlayer').getBoundingClientRect(), hd = document.querySelector('header.top').getBoundingClientRect(); return { pt: pl.top, hb: hd.bottom }; });
  check(tag('player stays on screen under the header when scrolling'), st.pt >= st.hb - 2 && st.pt < st.hb + 12, st);
  await p.evaluate(() => window.scrollTo(0, 0));
  // TOC jump
  await p.click('#gdToc summary'); await p.click('.gd-tc >> nth=6'); await settle(p);
  check(tag('contents folds after a jump'), await p.evaluate(() => !document.getElementById('gdToc').open));
  const jt = await p.evaluate(() => document.getElementById('gd-s6').getBoundingClientRect().top);
  check(tag('contents button scrolls to its part (below the player)'), jt > 100 && jt < 260, jt);
  await p.evaluate(() => window.scrollTo(0, 0));
  // ---------- audio: play the whole guide ----------
  check(tag('before play: label Play, nothing highlighted'), (await p.textContent('#gdPlay')) === '▶ Play' && (await p.$$('.gd-cur')).length === 0);
  await p.evaluate(() => { window.__delay = 120; }); await p.click('#gdPlay');
  await p.waitForFunction(() => window.__spoken.length >= 8, null, { timeout: 8000 });
  let sp = await spoken(p), r0 = await p.evaluate(() => window.__spoken.slice(0, 3));
  check(tag('plays the units in order, from Part 1'), sp.slice(0, 8).every((t, i) => t === un[i]), sp.slice(0, 3));
  check(tag('English voice language and normal speed'), r0.every(x => x.l === 'en-US' && x.r === 1), r0);
  check(tag('one unit highlighted, its id matches the playing unit'), await p.evaluate(() => { const c = document.querySelectorAll('.gd-cur'); return c.length === 1 && c[0].id === 'gd-u' + window.__T.GA.k; }));
  // pause
  await p.click('#gdPlay'); await p.waitForTimeout(60);
  const g1 = await ga(p); const lbl = await p.textContent('#gdPlay');
  check(tag('pause: label Resume, still highlighted, stops speaking'), g1.paused && !g1.playing && lbl === '▶ Resume' && await quiet(p) && (await p.$$('.gd-cur')).length === 1 && /Paused/.test(await p.textContent('#gdNow')), [g1, lbl]);
  const nBefore = (await spoken(p)).length; await p.click('#gdPlay'); await p.waitForFunction(n => window.__spoken.length > n, nBefore, { timeout: 4000 });
  sp = await spoken(p); check(tag('resume: the same sentence is read again'), sp[nBefore] === un[g1.k], [sp[nBefore], un[g1.k]]);
  // next / previous sentence and part while playing
  let k0 = (await ga(p)).k; await p.click('[data-act=gnext]'); await p.waitForTimeout(80);
  let n = (await spoken(p)); const lastSp = n[n.length - 1];
  check(tag('next sentence jumps ahead (playing)'), n.includes(un[k0 + 1]) && (await ga(p)).k >= k0 + 1, [k0, (await ga(p)).k]);
  await p.click('[data-act=gsnext]'); await p.waitForTimeout(80);
  const g2 = await ga(p), sec2 = await p.evaluate(k => window.__T.gdUnits()[k].s, g2.k);
  check(tag('next part starts at the part heading'), await p.evaluate(k => window.__T.gdUnits()[k].i === -1, g2.k) || sec2 >= 1, g2);
  await p.click('[data-act=gsprev]'); await p.waitForTimeout(80);
  const g3 = await ga(p); check(tag('previous part goes back to a part heading'), await p.evaluate(k => window.__T.gdUnits()[k].i === -1, g3.k) && g3.k <= g2.k, [g2.k, g3.k]);
  await p.click('[data-act=gprev]'); await p.waitForTimeout(60); check(tag('previous sentence never goes below 0'), (await ga(p)).k >= 0);
  // stop
  await p.click('[data-act=gstop]'); await p.waitForTimeout(60);
  const g4 = await ga(p); check(tag('stop: all reset, label Play, nothing highlighted'), !g4.playing && !g4.paused && g4.k === -1 && (await p.textContent('#gdPlay')) === '▶ Play' && (await p.$$('.gd-cur')).length === 0 && await quiet(p), g4);
  // play whole guide until the end
  await p.evaluate(() => { window.__spoken.length = 0; window.__delay = 5; }); await p.click('#gdPlay');
  await p.waitForFunction(() => window.__T.GA.fin === true, null, { timeout: 30000 });
  sp = await spoken(p); check(tag('whole guide: every unit read once, in order, then "Finished"'), sp.length === un.length && sp.every((t, i) => t === un[i]) && /Finished/.test(await p.textContent('#gdNow')) && (await p.textContent('#gdPlay')) === '▶ Play', [sp.length, un.length]);
  await p.evaluate(() => window.scrollTo(0, 0));
  // ---------- one part only ----------
  await p.evaluate(() => { window.__spoken.length = 0; });
  await p.click('[data-act=glisten][data-arg="3"]'); const rg = await p.evaluate(() => window.__T.gdUnits().reduce((a, u, k) => u.s === 3 ? a.concat(k) : a, []));
  await p.waitForFunction(n => window.__spoken.length >= n, rg.length, { timeout: 8000 }); await p.waitForTimeout(250);
  sp = await spoken(p);
  check(tag('Listen to this part: only that part is read, then it stops'), sp.length === rg.length && sp.every((t, i) => t === un[rg[i]]) && !(await ga(p)).playing, [sp.length, rg.length]);
  await p.evaluate(() => { window.__spoken.length = 0; window.__delay = 250; });
  await p.click('[data-act=glisten][data-arg="5"]'); await p.waitForTimeout(60);
  check(tag('while a part plays its button says Stop this part'), /Stop this part/.test(await p.textContent('[data-act=glisten][data-arg="5"]')));
  await p.click('[data-act=glisten][data-arg="5"]'); await p.waitForTimeout(60);
  check(tag('pressing it again stops'), (await ga(p)).k === -1 && await quiet(p) && /Listen to this part/.test(await p.textContent('[data-act=glisten][data-arg="5"]')));
  // read from a sentence
  await p.evaluate(() => { window.__spoken.length = 0; window.__delay = 250; }); const kk = 20;
  await p.click(`[data-act=gfrom][data-arg="${kk}"]`); await p.waitForFunction(() => window.__spoken.length >= 3, null, { timeout: 5000 });
  sp = await spoken(p); check(tag('"read from here" starts at that sentence and goes on'), sp[0] === un[kk] && sp[1] === un[kk + 1] && sp[2] === un[kk + 2], sp.slice(0, 2));
  // ---------- speed and voice ----------
  await p.click('#gdGear'); check(tag('voice and speed open inside the sticky player'), await p.evaluate(() => !document.getElementById('gdSet').hidden && document.getElementById('gdPlayer').contains(document.getElementById('gdSet')) && document.getElementById('gdGear').getAttribute('aria-expanded') === 'true')); await p.selectOption('#gSpeed', '1.25'); await p.waitForTimeout(100);
  let rr = await p.evaluate(() => ({ rate: window.__T.getS().listen.gRate, last: window.__spoken[window.__spoken.length - 1].r }));
  check(tag('speed: saved, and the running guide restarts at the new speed'), rr.rate === 1.25 && rr.last === 1.25, rr);
  await p.selectOption('#gVen', 'dan'); await p.waitForTimeout(100);
  rr = await p.evaluate(() => ({ v: window.__T.getS().listen.vEn, last: window.__spoken[window.__spoken.length - 1] }));
  check(tag('voice: saved as the English voice, used at once'), rr.v === 'dan' && rr.last.v === 'Daniel' && rr.last.l === 'en-GB', rr);
  const opts = await p.$$eval('#gVen option', o => o.map(x => x.textContent)); check(tag('voice list = English voices (+ Automatic)'), opts.length === 3 && /Automatic/.test(opts[0]) && !opts.some(x => /Maged/.test(x)), opts);
  // ---------- stops when leaving ----------
  await p.evaluate(() => { window.__spoken.length = 0; }); await p.click('#gdPlay'); await p.waitForTimeout(40);
  await p.click('[data-act=gback]'); await p.waitForTimeout(60);
  check(tag('Back while playing: voice stops'), (await ga(p)).k === -1 && await quiet(p));
  await p.click('#btnHelp'); await p.click('#gdPlay'); await p.waitForTimeout(40); await p.click('#nav button[data-tab="learn"]'); await p.waitForTimeout(60);
  check(tag('changing tab while playing: voice stops, guide closed'), (await ga(p)).k === -1 && await quiet(p) && await p.evaluate(() => !window.__T.getV().guide && window.__T.getV().tab === 'learn'));
  await p.click('#btnHelp'); await p.click('#gdPlay'); await p.waitForTimeout(40); await p.click('#btnMore'); await p.waitForTimeout(60);
  check(tag('opening Settings while playing: voice stops'), (await ga(p)).k === -1 && await quiet(p));
  await p.click('[data-act=closemore]');
  // hidden page pauses
  await p.click('#btnHelp'); await p.click('#gdPlay'); await p.waitForTimeout(40);
  await p.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
  await p.waitForTimeout(60); const gh = await ga(p); check(tag('page hidden: the guide pauses and keeps its place'), gh.paused && !gh.playing && gh.k >= 0 && await quiet(p), gh);
  await p.evaluate(() => { Object.defineProperty(document, 'hidden', { value: false, configurable: true }); }); await p.click('[data-act=gstop]');
  // ---------- go buttons ----------
  const goes = await p.evaluate(() => window.__T.GD_SECS.map((s, i) => s.go ? { i, a: s.go[0] + '|' + s.go[1] } : null).filter(Boolean));
  const want = { 'today|': v => v.tab === 'today' && !v.guide, 'learn|': v => v.tab === 'learn', 'learn|wsopen': v => v.sheet === true, 'learn|coach': v => v.coach, 'learn|fdopen': v => !!v.fd, 'learn|mcopen': v => !!v.mc, 'learn|wwopen': v => !!v.ww, 'drills|': v => v.tab === 'drills', 'test|': v => v.tab === 'test', 'verses|': v => v.tab === 'verses' && !v.vsheet && !v.listen && !v.comp, 'verses|vsopen': v => v.vsheet === true, 'verses|lopen': v => v.listen === true, 'verses|cpopenhome': v => v.comp === true, 'mist|': v => v.tab === 'mist', 'more|': v => v.more === true };
  let badGo = [];
  for (const g of goes) {
    await p.evaluate(() => { window.__T.ACT.gback && 0; }); const v0 = await p.evaluate(() => window.__T.getV().guide); if (!v0) { await p.click('#btnHelp'); await p.waitForSelector('.gd'); }
    await p.click(`[data-act=ggo][data-arg="${g.a}"]`); await p.waitForTimeout(120);
    const v = await p.evaluate(() => JSON.parse(JSON.stringify(window.__T.getV())));
    if (!want[g.a] || !want[g.a](v) || v.guide) badGo.push([g.a, v.tab, v.guide]);
    if (v.coach) { await p.evaluate(() => window.__T.ACT.coexit && window.__T.ACT.coexit()); }
    await p.evaluate(() => { const T = window.__T; if (T.getV().more) T.ACT.closemore(); });
  }
  check(tag('every "open" button of the guide opens the right screen (' + goes.length + ')'), badGo.length === 0 && goes.length >= 14, badGo);
  check(tag('no errors on the page'), p.errors.length === 0, p.errors);
  await p.context().close();
  // ---------- saved speed in backup / old backups ----------
  p = await open(scheme);
  const clean = await p.evaluate(() => { const T = window.__T, o = JSON.parse(JSON.stringify(T.getS())); o.listen.gRate = 1.25; const a = T.cleanState(JSON.parse(JSON.stringify(o)), true).listen.gRate; o.listen.gRate = 99; const b = T.cleanState(JSON.parse(JSON.stringify(o)), true).listen.gRate; o.listen.gRate = 'x'; const c = T.cleanState(JSON.parse(JSON.stringify(o)), true).listen.gRate; delete o.listen.gRate; const d = T.cleanState(JSON.parse(JSON.stringify(o)), true).listen.gRate; return [a, b, c, d]; });
  check(tag('guide speed: kept in backup, bad values repaired, old backups get 1'), JSON.stringify(clean) === '[1.25,1.5,1,1]', clean);
  await p.click('#btnHelp'); await p.click('#gdGear'); await p.selectOption('#gSpeed', '0.9'); await p.reload(); await p.waitForSelector('#app .card'); await p.click('#btnHelp'); 
  check(tag('speed remembered after reload'), (await p.$eval('#gSpeed', e => e.value)) === '0.9' && await p.evaluate(() => window.__T.getS().listen.gRate === 0.9));
  await p.context().close();
  // ---------- browser without speech ----------
  p = await open(scheme, NOSPEECH);
  await p.click('#btnHelp'); await p.waitForSelector('.gd .gd-sec');
  check(tag('no speech support: guide still readable, warning shown'), (await p.$$('.gd-sec')).length >= 19 && /cannot read aloud/.test(await p.textContent('#gdPlayer')));
  await p.click('#gdPlay'); await p.waitForTimeout(100);
  check(tag('no speech support: Play only shows a message, nothing breaks'), (await ga(p)).k === -1 && /cannot read aloud/.test(await p.evaluate(() => document.body.innerText)) && p.errors.length === 0, p.errors);
  await p.click('[data-act=glisten][data-arg="2"]'); await p.click('[data-act=gfrom][data-arg="5"]'); await p.click('[data-act=gnext]'); await p.click('[data-act=gstop]');
  check(tag('no speech support: all the other buttons are safe'), p.errors.length === 0, p.errors);
  await p.context().close();
}
const bad = results.filter(r => !r.ok); console.log(`\n${results.length - bad.length}/${results.length} passed`); await browser.close(); process.exit(bad.length ? 1 : 0);
