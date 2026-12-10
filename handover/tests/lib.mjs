import { createRequire } from 'module';
const require = createRequire(import.meta.url);
export const { chromium } = require('/opt/npm-tools/node_modules/playwright');
export const results = []; 
export function check(name, ok, info) { results.push({ name, ok: !!ok, info }); console.log((ok ? 'PASS ' : 'FAIL ') + name + (info !== undefined && !ok ? '  -> ' + JSON.stringify(info).slice(0, 400) : '')); }
export async function launch() { return chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--disable-gpu'] }); }
export async function newPage(browser, file, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, colorScheme: opts.scheme || 'light', acceptDownloads: true, deviceScaleFactor: opts.dsf || 1 });
  const page = await ctx.newPage(); page.errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/fonts.googleapis|ERR_TUNNEL/.test(m.text())) page.errors.push('console: ' + m.text()); });
  page.on('pageerror', e => page.errors.push('pageerror: ' + e.message));
  await page.goto('file://' + file + '#mf-selftest'); await page.waitForSelector('#app .card', { timeout: 15000 });
  return page;
}
export const T = (page, fn, arg) => page.evaluate(new Function('arg', 'const T = window.__T; return (' + fn + ')(arg, T);'), arg);
