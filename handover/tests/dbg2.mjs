import { launch, T } from './lib.mjs';
const b = await launch(); const p = await (await b.newContext()).newPage();
await p.goto('file://'+process.argv[2]+'#mf-selftest'); await p.waitForTimeout(1500);
console.log(JSON.stringify(await p.evaluate(() => { const T=window.__T, f=[]; for (const w of T.W){ for (const g of [w.en.replace(/[()]/g,' ').replace(/\s+/g,' ').trim(), w.en.replace(/\([^)]*\)/g,'').replace(/\s+/g,' ').trim()]) if (g && T.judgeTyped(w,g)!=='ok') f.push([w.id,g,T.judgeTyped(w,g)]);} return f; })));
await b.close();
