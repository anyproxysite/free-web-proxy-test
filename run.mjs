// Free web proxy test: open the same sites through each public web proxy,
// wait, screenshot, and record what the tab showed.
//
// Usage: node run.mjs [proxy ...]        (default: all proxies)
// Output: results/<YYYY-MM>/<proxy>-<site>.png and results/<YYYY-MM>/raw.json
//         (OUT_DIR=results/<name> to write a dated re-run elsewhere)
//
// Verdicts in raw.json are a first pass from page text only. Every row is
// checked by a person against its screenshot before the README table is
// written (see METHOD.md).
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PATCHRIGHT || 'patchright');

const WAIT_MS = Number(process.env.WAIT_MS || 40000);
const month = new Date().toISOString().slice(0, 7);
const outDir = process.env.OUT_DIR || path.join('results', month);
fs.mkdirSync(outDir, { recursive: true });

// `expect`: text that appears on the real page once it has loaded.
export const SITES = [
  { id: 'stackoverflow', url: 'https://stackoverflow.com/questions', expect: /Newest Questions|Questions|Stack Overflow/i, cf: true },
  { id: 'leetcode', url: 'https://leetcode.com/problemset/', expect: /Problems|LeetCode/i, cf: true },
  { id: 'infinitecraft', url: 'https://neal.fun/infinite-craft/', expect: /Infinite Craft/i, cf: true },
  { id: 'nixoswiki', url: 'https://nixos.wiki/', expect: /NixOS Wiki/i, cf: true },
  { id: '4chan', url: 'https://www.4chan.org/', expect: /4chan/i, cf: true },
  { id: 'wikipedia', url: 'https://en.wikipedia.org/wiki/Proxy_server', expect: /Proxy server/i, cf: false },
  { id: 'bbc', url: 'https://www.bbc.com/news', expect: /BBC News/i, cf: false },
  { id: 'reddit', url: 'https://www.reddit.com/r/technology/', expect: /technology/i, cf: false },
  { id: 'youtube', url: 'https://www.youtube.com/watch?v=jNQXAC9IVRw', expect: /Me at the zoo/i, cf: false },
  { id: 'chatgpt', url: 'https://chatgpt.com/', expect: /ChatGPT/i, cf: true },
];

// Each proxy: its home page, and how to hand it a URL.
// `direct(url)` = proxy accepts the target in its own URL; otherwise we type
// into the first visible text box on its home page and press Enter.
export const PROXIES = {
  anyproxy: { home: 'https://anyproxy.site/' },
  croxyproxy: { home: 'https://www.croxyproxy.com/' },
  blockaway: { home: 'https://www.blockaway.net/' },
  proxyium: { home: 'https://proxyium.com/' },
  '4everproxy': { home: 'https://www.4everproxy.com/' },
  proxysite: { home: 'https://www.proxysite.com/' },
  hideme: { home: 'https://hide.me/en/proxy' },
};

const FAIL = /Unable to connect|Just a moment|Checking if the site connection is secure|Performing security verification|Sorry, you have been blocked|Access denied|403 Forbidden|error: 403|server returned an error|Attention Required/i;

async function frameText(page) {
  const out = [];
  for (const f of page.frames()) {
    try {
      const t = await f.evaluate(() => (document.title || '') + '\n' + (document.body ? document.body.innerText.slice(0, 1500) : ''));
      out.push(t);
    } catch { /* cross-origin or detached */ }
  }
  return out.join('\n---\n');
}

async function submitViaForm(page, home, url) {
  await page.goto(home, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForTimeout(3000);
  // Dismiss sign-up nudges / cookie banners the same way for every proxy.
  for (const label of [/^Maybe later$/i, /^No thanks$/i, /^Reject all$/i, /^Decline$/i]) {
    const b = page.getByRole('button', { name: label }).or(page.getByText(label)).first();
    if (await b.isVisible().catch(() => false)) await b.click().catch(() => {});
  }
  await page.keyboard.press('Escape').catch(() => {});
  const box = page.locator('input[type=text]:visible, input[type=url]:visible, input[type=search]:visible, input:not([type]):visible').first();
  await box.click({ timeout: 10000 });
  await box.fill(url);
  await box.press('Enter');
}

async function runProxy(name) {
  const p = PROXIES[name];
  const ctx = await chromium.launchPersistentContext(path.join('.profiles', name), {
    headless: false, viewport: { width: 1280, height: 800 },
  });
  const rows = [];
  for (const s of SITES) {
    const page = await ctx.newPage();
    const row = { proxy: name, site: s.id, url: s.url, at: new Date().toISOString() };
    try {
      if (p.direct) await page.goto(p.direct(s.url), { waitUntil: 'domcontentloaded', timeout: 45000 });
      else await submitViaForm(page, p.home, s.url);
      await page.waitForTimeout(WAIT_MS);
      const text = await frameText(page);
      row.finalUrl = page.url();
      row.snippet = text.slice(0, 600);
      row.auto = FAIL.test(text) ? 'fail' : s.expect.test(text) ? 'loads' : 'unclear';
    } catch (e) {
      row.auto = 'error';
      row.error = String(e.message || e).split('\n')[0];
    }
    try { await page.screenshot({ path: path.join(outDir, `${name}-${s.id}.png`) }); } catch {}
    rows.push(row);
    console.log(name, s.id, row.auto, row.error || '');
    await page.close();
  }
  await ctx.close();
  return rows;
}

const names = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(PROXIES);
const all = (await Promise.all(names.map(runProxy))).flat();
const rawPath = path.join(outDir, 'raw.json');
const prev = fs.existsSync(rawPath) ? JSON.parse(fs.readFileSync(rawPath, 'utf8')) : [];
const keep = prev.filter((r) => !names.includes(r.proxy));
fs.writeFileSync(rawPath, JSON.stringify([...keep, ...all], null, 2));
console.log('wrote', rawPath, all.length, 'rows');
