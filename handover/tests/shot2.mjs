import { launch, newPage } from './lib.mjs';
const b = await launch(); const p = await newPage(b, process.argv[2], { dsf: 2 });
await p.click('[data-tab=verses]'); await p.evaluate(() => window.__T.ACT.vlesson('1')); await p.waitForTimeout(300);
let g = 0; while (g++ < 12 && await p.$('textarea')) { await p.fill('textarea', 'x'); await p.click('[data-act=vcheck]'); await p.waitForTimeout(100); await p.click('[data-act=vnext]'); await p.waitForTimeout(100); }
await p.click('[data-vtick] >> nth=1'); await p.evaluate(() => window.scrollTo(0, 250)); await p.screenshot({ path: '/tmp/tick.png' }); await b.close();
