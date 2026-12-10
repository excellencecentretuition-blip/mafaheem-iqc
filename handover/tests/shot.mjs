import { launch, newPage } from './lib.mjs';
const b = await launch();
for (const s of ['light','dark']) { const p = await newPage(b, process.argv[2], { scheme: s, dsf: 2 }); await p.screenshot({ path: `/tmp/today_${s}.png` }); await p.close(); }
await b.close();
