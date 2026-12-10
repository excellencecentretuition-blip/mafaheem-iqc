import { launch, newPage, T } from './lib.mjs';
const b = await launch(); const p = await newPage(b, process.argv[2]);
console.log(JSON.stringify(await T(p,(a,T)=>['B2L18V06','B1L03V09','B1L01V08','B1L03V02'].map(id=>{const v=T.VBY[id];return {id,en:v.en,ar:v.ar&&v.ar.slice(0,0), lv:v.lv&&Object.keys(v)}})),null,1));
await b.close();
