import { launch, newPage, T } from './lib.mjs';
const b = await launch(); const p = await newPage(b, process.argv[2]);
console.log(JSON.stringify(await T(p,(a,T)=>['B3L24V09','B3L26V03'].map(id=>{const v=T.VBY[id];const w=v.en.split(' ');let depth=0,idx=-1;w.forEach((x,i)=>{const o=(x.match(/\(/g)||[]).length,c=(x.match(/\)/g)||[]).length;const inb=depth>0||o>0;depth+=o-c;if(idx<0&&i>1&&!inb&&x.length>4&&!/^(and|the|from|who|which|that|those)$/i.test(x)&&!/[,\/]/.test(x))idx=i;});const t=w.filter((x,i)=>i!==idx).join(' ');const r=T.VLEVELS[3].judge(v,t);return {en:v.en,removed:w[idx],total:r.total,missing:r.missing,optMissed:r.optMissed,cap:r.cap}})),null,0));
await b.close();
