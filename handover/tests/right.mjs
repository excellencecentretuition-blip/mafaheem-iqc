import { launch, newPage, check, T, results } from './lib.mjs';
const b = await launch(); const p = await newPage(b, process.argv[2]);
await p.click('[data-tab=verses]'); await p.evaluate(() => window.__T.ACT.vone('B2L11V09')); await p.waitForTimeout(200);
await p.fill('textarea', 'certainly those who rejected the quran came to them and certainly it is mighty book'); await p.click('[data-act=vcheck]'); await p.waitForTimeout(200);
let t = await p.evaluate(() => document.body.innerText);
const m = t.match(/(\d+)%\s*\n?\s*(Good|Excellent)/); const before = m && +m[1];
check('capped at 84 shows the button', /Score capped at 84/.test(t) && !!(await p.$('[data-act=vright]')) && before === 84, { before, t: t.slice(0, 200) });
const st0 = await T(p, (a, T) => ({ ml: T.getS().mlog.length, vl: T.getS().vlog.length, rec: JSON.stringify(T.getS().vp.B2L11V09) }));
await p.click('[data-act=vright]'); await p.waitForTimeout(300);
t = await p.evaluate(() => document.body.innerText); const m2 = t.match(/(\d+)%\s*\n?\s*(Good|Excellent)/);
const st1 = await T(p, (a, T) => ({ ml: T.getS().mlog.length, vl: T.getS().vlog.length, rec: T.getS().vp.B2L11V09, last: T.getS().mlog[T.getS().mlog.length - 1] }));
check('after "I was right": score uncapped, Excellent, button gone, note shown', m2 && +m2[1] > 84 && m2[2] === 'Excellent' && !(await p.$('[data-act=vright]')) && /You marked this as right/.test(t), { m2: m2 && m2[0], t: t.slice(0, 160) });
check('progress recorded once and without the cap (n=1, best>=85, 1 date, hist 1, no weak-log entry)', st1.rec.n === 1 && st1.rec.best >= 85 && st1.rec.dates.length === 1 && st1.rec.hist.length === 1 && st1.vl === 0, st1);
check('mistake sheet keeps it with note', st1.ml === 1 && /cap lifted by me/.test(st1.last.cp) && st1.last.m.length > 0, st1.last);
// not-capped result: no button
await p.click('[data-act=vretry]'); await p.waitForTimeout(150);
await p.fill('textarea', 'Certainly, those who rejected the Qur’an, when it came to them and certainly it is a Mighty Book.'); await p.click('[data-act=vcheck]'); await p.waitForTimeout(200);
check('no button when there is no cap', !(await p.$('[data-act=vright]')), await p.evaluate(() => document.body.innerText.slice(0, 100)));
// negation cap 49
await p.click('[data-act=vretry]'); await p.waitForTimeout(150);
await p.fill('textarea', 'Certainly, those who did not reject the Qur’an, when it came to them and certainly it is a Mighty Book.'); await p.click('[data-act=vcheck]'); await p.waitForTimeout(200);
t = await p.evaluate(() => document.body.innerText); check('cap 49 also has the button', /capped at 49/.test(t) && !!(await p.$('[data-act=vright]')), t.slice(0, 150));
check('no console errors', p.errors.length === 0, p.errors);
await b.close(); console.log(results.every(x => x.ok) ? 'ALL OK' : 'FAIL');
