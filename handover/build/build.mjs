import fs from 'fs'; import zlib from 'zlib'; import crypto from 'crypto'; import vm from 'vm';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const esbuild = require('/opt/npm-tools/node_modules/esbuild');
const SRC = process.argv[2], OUT = process.argv[3];
const html = fs.readFileSync(SRC, 'utf8');
const grab = (re, what) => { const m = html.match(re); if (!m) throw new Error('missing ' + what); return m; };
const css = grab(/<style>([\s\S]*?)<\/style>/, 'css')[1];
const wd = grab(/<script id="wdata" type="application\/json">([\s\S]*?)<\/script>/, 'wdata')[1];
const vd = grab(/<script id="vdata" type="application\/json">([\s\S]*?)<\/script>/, 'vdata')[1];
const sm = html.match(/\n<script>\n([\s\S]*?)<\/script>\n<noscript>/); if (!sm) throw new Error('missing app script');
let js = sm[1];
const head = html.slice(0, html.indexOf('<style>'));
const bodyStart = html.indexOf('<body>'), bodyEnd = html.indexOf('<script id="wdata"');
const body = html.slice(bodyStart, bodyEnd);
// ---- data: drop notes that are only for the author ----
const W = JSON.parse(wd), V = JSON.parse(vd);
delete W.meta.name; delete W.meta.source; delete W.meta.date;
delete V.note; delete V.booknotes;
V.verses.forEach(v => { delete v.fixed; v.check = (v.check || []).filter(c => /^Book English says/.test(c)); if (!v.check.length) delete v.check; });
const wdS = JSON.stringify(W), vdS = JSON.stringify(V);
// ---- script ----
const a1 = "document.getElementById('wdata').textContent", a2 = "document.getElementById('vdata').textContent";
if (js.split(a1).length !== 2 || js.split(a2).length !== 2) throw new Error('data hooks not found');
js = js.replace(a1, '__wd').replace(a2, '__vd');
const wrapped = 'function __f(__wd,__vd){' + js + '\n}';
const mj = esbuild.transformSync(wrapped, { minify: true, target: ['es2018'], legalComments: 'none', charset: 'utf8' }).code.trim();
if (!mj.startsWith('function __f(')) throw new Error('script not kept');
const mc = esbuild.transformSync(css, { loader: 'css', minify: true, target: ['safari14'], legalComments: 'none' }).code;
// ---- pack: [css, js, wdata, vdata] -> deflate -> scramble -> base64 ----
const payload = Buffer.from(JSON.stringify([mc, mj, wdS, vdS]), 'utf8');
const comp = zlib.deflateRawSync(payload, { level: 9 });
const key = Array.from(crypto.randomBytes(16));
const sc = Buffer.alloc(comp.length); for (let i = 0; i < comp.length; i++) sc[i] = comp[i] ^ key[i % key.length] ^ ((i * 31) & 255);
const b64 = sc.toString('base64');
let loader = fs.readFileSync(new URL('./inflate_loader.js', import.meta.url), 'utf8').replace('__LEN__', String(payload.length)).replace('__KEY__', JSON.stringify(key)).replace('__PAYLOAD__', '@@P@@');
loader = esbuild.transformSync(loader, { minify: true, target: ['es2018'], legalComments: 'none' }).code.trim().replace('@@P@@', b64);
// ---- verify: run the real loader in a sandbox and compare ----
{
  let styleText = '', fn = null;
  const doc = { readyState: 'complete', createElement: () => ({}), head: { appendChild: e => { styleText = e.textContent; } }, addEventListener() {} };
  const ctx = { document: doc, atob: s => Buffer.from(s, 'base64').toString('binary'), TextDecoder, Uint8Array, Uint16Array, JSON, Function: function (...a) { const f = Function(...a); return () => (...r) => { fn = r; }; } };
  vm.createContext(ctx);
  try { vm.runInContext(loader, ctx); } catch (e) { throw new Error('loader failed in sandbox: ' + e.message); }
  if (styleText !== mc) throw new Error('css mismatch after decode');
  if (!fn || fn[0] !== wdS || fn[1] !== vdS) throw new Error('data mismatch after decode');
}
const out = head + '<script>' + loader + '</script>\n</head>\n' + body.replace(/^<body>/, '<body>') + '</body>\n</html>\n';
fs.writeFileSync(OUT, out);
console.log('built', OUT, out.length, 'bytes; js', mj.length, 'css', mc.length, 'data', wdS.length + vdS.length, 'payload b64', b64.length);
