import { launch, newPage, check, T, results } from './lib.mjs';
import fs from 'fs';
const file = process.argv[2]; const b = await launch(); const p = await newPage(b, file);
// no mistakes yet
await p.click('#btnMore'); await p.click('[data-act=sheet]'); await p.waitForTimeout(300);
check('empty: says nothing recorded, no crash', /No mistakes recorded/.test(await p.evaluate(() => document.body.innerText)) && p.errors.length === 0, p.errors);
// make real mistakes through the app code
await p.evaluate(() => { const T = window.__T, w = T.W[3]; T.record({ id: w.id, qt: 'type', rightLabel: w.en }, false, 'x', 'wrong, "quoted"\nnewline'); T.record({ id: w.id, qt: 'pick', rightLabel: w.en }, false, 'k', 'another'); });
// verse through UI: typed wrong text at level 1
await p.click('[data-tab=verses]'); await p.evaluate(() => window.__T.ACT.vone('B2L11V09')); await p.waitForTimeout(300);
await p.fill('textarea', 'certainly those who rejected with quran that which came to them and certainly it is the mighty book'); await p.click('[data-act=vcheck]'); await p.waitForTimeout(200);
await p.click('[data-act=vnext]').catch(() => { });
// perfect answer must not be logged
const before = await T(p, (a, T) => T.getS().mlog.length);
await p.evaluate(() => window.__T.ACT.vone('B1L01V01')); await p.waitForTimeout(200); await p.fill('textarea', 'In the Name (of) Allah, All Beneficent, All Merciful'); await p.click('[data-act=vcheck]'); await p.waitForTimeout(200);
const after = await T(p, (a, T) => T.getS().mlog.length);
check('verse mistake recorded, perfect try not recorded', before === 1 && after === 1, { before, after });
const e = await T(p, (a, T) => T.getS().mlog[0]); check('entry has typed text, missing, extra', e.x.startsWith('certainly those') && e.m.indexOf('when') >= 0 && e.e.indexOf('with') >= 0 && e.id === 'B2L11V09', e);
await p.reload(); await p.waitForSelector('#app .card'); await p.click('#btnMore');
const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-act=sheet]')]);
const path = '/tmp/mist.csv'; await dl.saveAs(path); const raw = fs.readFileSync(path, 'utf8');
const lines = raw.replace(/^﻿/, '').split('\r\n');
check('csv: BOM, header, rows for words and verse', raw.charCodeAt(0) === 0xfeff && lines[0].startsWith('date_time,kind') && lines.length === 4 && /"Word"/.test(lines[1]) && /"Verse"/.test(lines[3]) && /certainly those who rejected/.test(lines[3]) && /when/.test(lines[3]), lines.map(x => x.slice(0, 160)));
check('csv: quotes escaped, newline flattened, file name', /wrong, ""quoted"" newline/.test(lines[1]) && /mafaheem_mistakes_\d{4}-\d\d-\d\d\.csv/.test(dl.suggestedFilename()), [lines[1].slice(0, 300), dl.suggestedFilename()]);
// cleaning
const c = await T(p, (a, T) => { const s = T.cleanState({ days: 10, mlog: [{ id: 'B1L01V01', l: 9, s: 500, x: 5, m: 'a', e: [1, 'z'], t: 'x' }, { id: 'zzz' }, 7], prog: {} }, true); return s.mlog; });
check('mlog cleaned (bad ids dropped, ranges fixed)', c.length === 1 && c[0].l === 3 && c[0].s === 100 && c[0].x === '' && c[0].m.length === 0 && c[0].e.length === 1, c);
const old = await T(p, (a, T) => T.cleanState({ days: 10, prog: {} }, true).mlog); check('old backup gets empty mlog', Array.isArray(old) && old.length === 0, old);
check('no console errors', p.errors.length === 0, p.errors);
await b.close(); console.log(results.every(x => x.ok) ? 'ALL OK' : 'FAIL');
