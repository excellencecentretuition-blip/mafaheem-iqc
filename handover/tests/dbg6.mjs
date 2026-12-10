import { launch, newPage, T } from './lib.mjs';
const b = await launch(); const p = await newPage(b, process.argv[2]);
console.log(await T(p,(a,T)=>{const s=JSON.stringify([T.W,T.VERSES]);const m=s.match(/.{60}Claude.{60}/g)||[];return {n:m.length, s:m.slice(0,3)}}));
console.log(await T(p,(a,T)=>{const s=JSON.stringify([T.W,T.VERSES]);return ['Adeel','not from the book','check the page'].map(k=>[k,(s.match(new RegExp(k,'g'))||[]).length])}));
await b.close();
