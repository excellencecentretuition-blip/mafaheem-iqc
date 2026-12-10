import { launch, newPage, T } from './lib.mjs';
const b = await launch(); const p = await newPage(b, process.argv[2]);
console.log(JSON.stringify(await T(p,(a,T)=>{const v=T.VBY['B2L11V09']; const out={en:v.en}; for(const l of [1,2,3]){const r=T.VLEVELS[l].judge(v,'certainly those who rejected with quran that which came to them and certainly it is the mighty book'); const o={}; for(const k in r){ if(['marks','U','um','c'].includes(k)) continue; const x=r[k]; o[k]=Array.isArray(x)?x.slice(0,4):(typeof x==='object'?JSON.stringify(x).slice(0,150):x);} out['L'+l]=o;} return out;}),null,0));
await b.close();
