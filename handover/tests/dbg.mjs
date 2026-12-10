import { launch, newPage, T } from './lib.mjs';
const b = await launch();
const ctx = await b.newContext({viewport:{width:360,height:740}}); const p = await ctx.newPage();
p.on('requestfailed', r => console.log('REQFAIL', r.url().slice(0,120)));
await p.goto('file://'+process.argv[2]+'#mf-selftest'); await p.waitForTimeout(1500);
const r = await p.evaluate(() => { const T=window.__T, f=[]; for (const w of T.W){ const nb=w.en.replace(/[()]/g,''); if (T.judgeTyped(w,nb)!=='ok') f.push([w.id,w.en,nb,T.judgeTyped(w,nb)]);} return f; });
console.log(JSON.stringify(r,null,0)); await b.close();
