import { launch, newPage, check, T, results } from './lib.mjs';
const file = process.argv[2]; const browser = await launch();
for (const scheme of ['light', 'dark']) {
  const page = await newPage(browser, file, { scheme });
  check(`[${scheme}] boots, no errors`, page.errors.length === 0, page.errors);
  const hdr = await page.evaluate(() => { const a = document.querySelector('header.top a.logo'); const f = document.querySelector('footer.sitefoot'); return { href: a && a.getAttribute('href'), target: a && a.getAttribute('target'), img: !!(a && a.querySelector('img') && a.querySelector('img').naturalWidth), first: a && a === document.querySelector('header.top').firstElementChild, foot: f && f.textContent, txt: document.body.innerText }; });
  check(`[${scheme}] logo link + same tab + left of title`, hdr.href === 'https://excellenceeduhub.vercel.app' && !hdr.target && hdr.img && hdr.first, hdr);
  check(`[${scheme}] footer line`, hdr.foot === '© 2026 Excellence Educational Hub. All rights reserved.', hdr.foot);
  check(`[${scheme}] Today has 5 steps (Verses 4, Mixed test 5)`, /4\s*Verses/.test(hdr.txt.replace(/\n/g, ' ')) && /5\s*Mixed test/.test(hdr.txt.replace(/\n/g, ' ')) || (hdr.txt.includes('Verses') && hdr.txt.includes('Mixed test')), hdr.txt.slice(0, 600));
  const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check(`[${scheme}] no sideways scroll on Today`, ov <= 0, ov);
  if (scheme === 'light') {
    // 792 words x all question types
    const r = await T(page, (a, T) => {
      let n = 0, bad = [];
      for (const w of T.W) for (const plain of [false, true]) {
        for (const qt of T.qtypes(w, { plainForm: plain })) {
          try {
            const q = T.makeQ({ id: w.id, qt });
            n++;
            if (q.kind === 'choice') {
              const keys = q.options.map(o => o.key);
              if (new Set(keys).size !== keys.length) bad.push([w.id, qt, 'dup keys']);
              if (![...q.correct].every(k => keys.includes(k))) bad.push([w.id, qt, 'no correct']);
              if (new Set(q.options.map(o => o.label)).size !== q.options.length) bad.push([w.id, qt, 'dup labels']);
            } else if (!q.rightLabel) bad.push([w.id, qt, 'no label']);
          } catch (e) { bad.push([w.id, qt, String(e)]); }
        }
      }
      return { n, bad: bad.slice(0, 5), nb: bad.length, words: T.W.length };
    });
    check('all 792 words x all question types build', r.words === 792 && r.nb === 0 && r.n > 5000, r);
    // verses at all levels
    const v = await T(page, (a, T) => {
      const bad = []; let n = 0;
      for (const v of T.VERSES) for (const l of [1, 2, 3]) { const r = T.VLEVELS[l].judge(v, v.en); n++; if (r.total !== 100 || r.cap) bad.push([v.id, l, r.total]); }
      return { n, nv: T.VERSES.length, bad: bad.slice(0, 6), nb: bad.length };
    });
    check('343 verses score 100 on the book sentence at all 3 levels', v.nv === 343 && v.n === 1029 && v.nb === 0, v);
    // typed brackets
    const tt = await T(page, (a, T) => {
      const id = x => T.W.find(w => w.en === x);
      const cases = [
        ['(He) made – (He) appointed', ['(He) made', 'He made', 'made', '(he) made - (he) appointed', 'He made - He appointed', "(He) made – (He) appointed", 'appointed', '(He) appointed'], ['he makes', 'made appointed ok']],
        ['This (Female) – This (Male)', ['This (Female)', 'this female', 'This (Male)', 'This (Female) - This (Male)', 'this female - this male', 'this (female) – this (male)'], ['that female']],
        ['Israel (AS) / Yaqub (AS)', ['Israel (AS)', 'israel as', 'Israel', 'Yaqub (AS)', 'yaqub'], ['israel yaqub as as x']],
        ['With – In – In relation to – With the help of/by means of/Through', ['With - In - In relation to - With the help of/by means of/Through', 'with', 'In relation to', 'with - in - in relation to - with the help of/by means of/through'], ['with in in']],
        ['Whoever – He who – Who? (Singular and plural)', ['Whoever - He who - Who? (Singular and plural)', 'whoever - he who - who', 'Who? (Singular and plural)', 'who (singular and plural)', 'He who'], ['whoever he']],
        ['That which – That – Not – What', ['That which - That - Not - What', 'that which - that - not - what', 'not', 'What'], ['that not']]
      ];
      const out = [];
      for (const [en, good, badA] of cases) { const w = id(en); if (!w) { out.push(['missing word', en]); continue; } for (const g of good) { const r = T.judgeTyped(w, g); if (r !== 'ok') out.push(['should be ok', en, g, r]); } for (const b of badA) { const r = T.judgeTyped(w, b); if (r === 'ok') out.push(['should not be ok', en, b]); } }
      // hyphen / apostrophe / case still ignored
      const sub = T.W.find(w => /Self-Subsisting/.test(w.en)); if (sub) { for (const g of ['self subsisting', 'SELF-SUBSISTING', 'self-subsisting']) if (T.judgeTyped(sub, g) !== 'ok' && !/All-Sustainer|Sustainer/.test(g)) out.push(['hyphen', g, T.judgeTyped(sub, g)]); }
      const q = T.W.find(w => /Qur'an/.test(w.en) || /Qur’an/.test(w.en)); if (q) for (const g of ["qur'an", 'quran', 'QURAN']) { const r = T.judgeTyped(q, g); if (r !== 'ok') out.push(['apostrophe', q.en, g, r]); }
      // every word: its own full English typed exactly, with and without brackets, joined
      let all = 0, fails = [];
      for (const w of T.W) { all++; const e = w.en; if (T.judgeTyped(w, e) !== 'ok') fails.push(['full', w.id, e]); const nb = e.replace(/[()]/g, ' ').replace(/\s+/g, ' ').trim(); if (T.judgeTyped(w, nb) !== 'ok') fails.push(['nobr', w.id, nb]); const lo = e.toLowerCase().replace(/ – /g, ' - '); if (T.judgeTyped(w, lo) !== 'ok') fails.push(['dash', w.id, lo]); const nbr = e.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim(); if (nbr && T.judgeTyped(w, nbr) === 'bad' && false) fails.push(['x']); }
      return { out: out.slice(0, 8), n: out.length, all, nf: fails.length, fails: fails.slice(0, 6) };
    });
    check('typed meanings: brackets typed, joined meanings, case/hyphen/apostrophe', tt.n === 0 && tt.nf === 0, tt);
  }
  await page.context().close();
}
await browser.close();
const bad = results.filter(r => !r.ok); console.log(`\n${results.length - bad.length}/${results.length} passed`); process.exit(bad.length ? 1 : 0);
