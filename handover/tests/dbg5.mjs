import { launch, newPage, T } from './lib.mjs';
const b = await launch(); const p = await newPage(b, process.argv[2]);
await p.click('#btnHelp'); await p.waitForTimeout(600);
console.log(await p.evaluate(()=>({t:document.body.innerText.slice(0,500), imgs:document.querySelectorAll('img').length, tags:[...document.querySelectorAll('#app *')].length})));
await b.close();
