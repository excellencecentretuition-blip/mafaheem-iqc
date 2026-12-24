/* Stage 20 C: the verse → list-words table used by the day plan.
   For every verse, through the app's own WSV.find: which list words it uses (for each verse token, the covering word
   from the earliest lesson; only words of the verse's own lesson or an earlier one count as "needed"), and which tokens
   no list word covers.
     node audit/plan.mjs <Mafaheem_Trainer_source.html>          → report + /home/claude/audit/vw.json
     node audit/plan.mjs <Mafaheem_Trainer_source.html> --write  → also writes "vw" and "vx" into the source file's vdata
   Run it again with --write whenever the word list or the matching (WSV) changes. */
import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs'; import path from 'path';
const file = path.resolve(process.argv[2]), write = process.argv.includes('--write');
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--disable-gpu'] });
const p = await (await b.newContext({ viewport: { width: 360, height: 740 } })).newPage();
await p.goto('file://' + file + '#mf-selftest'); await p.waitForSelector('#app .card', { timeout: 20000 });
const r = await p.evaluate(() => {
  const t0 = performance.now();
  const RANK = { same: 0, join: 1, other: 2 };
  const byV = {}; VERSES.forEach(v => { byV[v.id] = { raw: null, best: {}, all: [] }; });
  W.forEach(w => { const f = WSV.find(w); f.own.concat(f.other).forEach(x => { const e = byV[x.v.id]; e.raw = x.raw; e.all.push({ id: w.id, kind: x.kind, at: [...x.marks] });
    x.marks.forEach(i => { const k = [w.lesson, RANK[x.kind], w.id]; const o = e.best[i]; if (!o || k[0] < o[0] || (k[0] === o[0] && (k[1] < o[1] || (k[1] === o[1] && k[2] < o[2])))) e.best[i] = k; }); }); });
  const ms = performance.now() - t0;
  const toks = s => String(s).split(/[\s۝ۖ-ۜ۞۩()\[\]«»0-9٠-٩۰-۹،؛.,:!?…]+/).filter(Boolean);
  const out = VERSES.map(v => { const e = byV[v.id]; const raw = e.raw || toks(vArabic(v));
    const need = [...new Set(Object.values(e.best).filter(k => k[0] <= v.lesson).map(k => k[2]))].sort();
    const later = [...new Set(Object.values(e.best).filter(k => k[0] > v.lesson).map(k => k[2]))].sort();
    const un = raw.map((t, i) => e.best[i] ? null : [i, t, WSV.nrm(t)]).filter(Boolean);
    return { id: v.id, lesson: v.lesson, book: v.book, n: raw.length, need, later, un, all: e.all, en: v.en }; });
  return { out, ms };
});
await b.close();
fs.mkdirSync('/home/claude/audit', { recursive: true });
fs.writeFileSync('/home/claude/audit/vw.json', JSON.stringify(r.out));
/* tokens that are only grammar (particle + pronoun, لقد, أفلا …) or a list word with a prefix the matcher does not know: not "beyond the list" */
const GRAMMAR = new Set('لهم لكم به انا بما ولقد بها افلا انك لما لقد لمن فيما لنا ومما مما ومنك انهما بي بكم عما كمن افمن ولكل وباليوم افغير ربك حقا يهد ظالمون الصادقون افتءمنون انءمن افنجعل'.split(' '));
const beyond = r.out.filter(v => v.un.some(u => !GRAMMAR.has(u[2]))).map(v => v.id);
const full = r.out.filter(v => !v.un.length).length;
console.log('verses', r.out.length, '· every token covered by a list word:', full, '· needing a later-lesson word (ignored by the plan):', r.out.filter(v => v.later.length).map(v => v.id + ':' + v.later.join('+')).join(' '));
console.log('beyond the list (opening letters):', beyond.join(' '), '· WSV.find on all words took', Math.round(r.ms), 'ms');
const unc = {}; r.out.forEach(v => v.un.forEach(u => { unc[u[2]] = (unc[u[2]] || 0) + 1; }));
console.log('uncovered tokens:', Object.entries(unc).sort((a, b) => b[1] - a[1]).map(x => x[1] + ' ' + x[0]).join(' | '));
if (write) {
  let html = fs.readFileSync(file, 'utf8');
  const m = html.match(/(<script id="vdata" type="application\/json">)([\s\S]*?)(<\/script>)/); if (!m) throw new Error('vdata not found');
  const VD = JSON.parse(m[2]);
  const vw = {}; r.out.forEach(v => { vw[v.id] = v.need; });
  const nd = { note: VD.note, booknotes: VD.booknotes, lessons: VD.lessons, vw, vx: beyond, verses: VD.verses }; /* key order kept, vw / vx before the verses */
  Object.keys(VD).forEach(k => { if (!(k in nd)) nd[k] = VD[k]; });
  const same = JSON.stringify(Object.assign({}, nd, { vw: undefined, vx: undefined })) === JSON.stringify(Object.assign({}, VD, { vw: undefined, vx: undefined }));
  if (!same) throw new Error('vdata would change beyond vw / vx – not written');
  html = html.slice(0, m.index) + m[1] + JSON.stringify(nd) + m[3] + html.slice(m.index + m[0].length);
  fs.writeFileSync(file, html);
  console.log('written: vw for', Object.keys(vw).length, 'verses,', Object.values(vw).reduce((a, x) => a + x.length, 0), 'word links; vx', beyond.length);
}
