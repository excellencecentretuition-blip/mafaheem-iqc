// Word → verse matching tests (Stage 20, batch A): node match.mjs <built or source html>
import { launch, newPage, check, results } from './lib.mjs';
const file = process.argv[2];
const b = await launch();
for (const scheme of ['light', 'dark']) {
  const p = await newPage(b, file, { scheme });
  const tag = s => '[' + scheme + '] ' + s;
  await p.evaluate(() => { const T = window.__T; window.WSV = T.WSV; window.BY = T.BY; window.W = T.W; window.wsShowVerses = T.wsShowVerses; });
  const n = async id => p.evaluate(id => { const r = WSV.find(BY[id]); return r.own.length + r.other.length; }, id);
  // the 7 words that used to match wrong verses
  check(tag('جِئْتُكُمْ بِ no longer matches every …كُمْ word (1 verse)'), (await n('16.15')) === 1, await n('16.15'));
  check(tag('أَلْوَان (Colors) is not the article ال + وان'), (await n('01.09')) === 1, await n('01.09'));
  check(tag('إِيَّاهُ is not found inside آيَاتِهِ'), (await n('23.01')) === 1, await n('23.01'));
  const bad = await p.evaluate(() => { const o = []; [['01.07', 'لِلَّتِي'], ['02.01', 'الَّتِي'], ['14.16', 'فَلَن'], ['20.05', 'فِيمَا']].forEach(([id, t]) => { const r = WSV.find(BY[id]); r.own.concat(r.other).forEach(h => { if ([...h.marks].some(i => h.raw[i] === t)) o.push(id + ':' + t); }); }); return o; });
  check(tag('no more الله→لِلَّتِي, إِلٰه→الَّتِي, تَجِد→فَلَن, أَلِيم→فِيمَا'), bad.length === 0, bad);
  // good matches kept
  const keep = await p.evaluate(() => ({ allah: WSV.find(BY['01.07']).own.length + WSV.find(BY['01.07']).other.length, alladhi: WSV.find(BY['03.16']).other.length + WSV.find(BY['03.16']).own.length, allati: WSV.find(BY['11.08']).other.length + WSV.find(BY['11.08']).own.length }));
  check(tag('Allah, الَّذِي, اَلَّتی keep their verses (167 / 104 / 3)'), keep.allah === 167 && keep.alladhi === 104 && keep.allati === 3, keep);
  // kinds: every match has exactly one of 3 kinds, joined letters known
  const kinds = await p.evaluate(() => { const k = { same: 0, join: 0, other: 0, bad: 0, unk: 0 }; W.forEach(w => { const r = WSV.find(w); r.own.concat(r.other).forEach(h => { if (k[h.kind] == null || h.kind === 'bad') k.bad++; else k[h.kind]++; if (h.kind !== 'other' && [...h.marks].some(i => !h.ext.get(i))) k.unk++; }); }); return k; });
  check(tag('every match is same / join / other (none else, none unknown)'), kinds.bad === 0 && kinds.unk === 0 && kinds.same + kinds.join + kinds.other > 4000, kinds);
  check(tag('joined-letters matches are now the larger group (were unlabelled)'), kinds.join > 2000 && kinds.other < 400, kinds);
  // order: same, then join, then other
  const ordered = await p.evaluate(() => W.every(w => { const r = WSV.find(w), rk = { same: 0, join: 1, other: 2 }; return [r.own, r.other].every(a => a.every((h, i) => i === 0 || rk[a[i - 1].kind] <= rk[h.kind])); }));
  check(tag('verses listed: same word, then joined letters, then other form'), ordered);
  // panel: أَرْض shows labels + dimmed joined letters
  const id = '01.06';
  await p.evaluate(id => wsShowVerses(id, true), id);
  const pan = await p.evaluate(() => { const m = document.getElementById('wsmodal'); return { cards: m.querySelectorAll('.wsvx').length, kinds: [...m.querySelectorAll('.wsvx')].map(c => (c.querySelector('.wskind') || {}).className || 'NONE'), dim: m.querySelectorAll('mark.wsmk .wsx').length, legend: /Dimmed letters/.test(m.textContent) }; });
  check(tag('panel: every verse card has a kind label'), pan.cards > 0 && pan.kinds.every(k => /wskind (same|join|other)/.test(k)), pan.kinds.slice(0, 4));
  check(tag('panel: joined letters (وَال …) are dimmed inside the mark'), pan.dim > 0, pan);
  check(tag('panel: legend line shown'), pan.legend);
  const dimTxt = await p.evaluate(() => [...document.querySelectorAll('#wsmodal mark.wsmk')].map(m => m.textContent.normalize('NFC')).slice(0, 3));
  check(tag('dimming keeps the whole word (mark text unchanged)'), dimTxt.every(t => t.length > 2), dimTxt);
  // all occurrences marked (verse with the word twice)
  const twice = await p.evaluate(() => { let best = null; W.slice(0, 120).forEach(w => { const r = WSV.find(w); r.own.concat(r.other).forEach(h => { if (h.marks.size > 1 && !best) best = { id: w.id, n: h.marks.size, toks: [...h.marks].map(i => h.raw[i]) }; }); }); return best; });
  check(tag('a word standing twice in one verse is marked both times'), twice && twice.n >= 2, twice);
  // same root hint only when sure
  const nr = await p.evaluate(() => W.filter(w => { const r = WSV.find(w); return !r.own.length && !r.other.length && WSV.near(w).length; }).map(w => w.id));
  check(tag('same-root hint only for sure cases (يَظْلِمُونَ → ظَالِمُونَ)'), nr.includes('29.30') && nr.length <= 6, nr);
  await p.evaluate(() => wsShowVerses('29.30', true));
  const hint = await p.evaluate(() => { const m = document.getElementById('wsmodal'); return { txt: m.textContent, kind: (m.querySelector('.wskind') || {}).className }; });
  check(tag('no-verse word shows the root card with its label'), /not in the verses/.test(hint.txt) && /same root, different word/.test(hint.txt) && /wskind root/.test(hint.kind), hint.kind);
  await p.evaluate(() => wsShowVerses('30.16', true));
  const none = await p.evaluate(() => document.getElementById('wsmodal').textContent);
  check(tag('a word with no verse and no root hint keeps the plain message'), /not in the verses of the books/.test(none) && !/same root/.test(none));
  check(tag('no page errors'), p.errors.length === 0, p.errors);
  await p.context().close();
}
const f = results.filter(r => !r.ok).length; console.log(results.length + ' checks, ' + f + ' failed'); await b.close(); process.exit(f ? 1 : 0);
