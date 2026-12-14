// Route x role sweep against tests/preview.html (mock API), plus the unconfigured index.html check.
// Usage: node run.mjs [--shots DIR]   (CHROME env var overrides the browser path)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const shotsDir = process.argv.includes('--shots') ? process.argv[process.argv.indexOf('--shots') + 1] : null;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.md': 'text/markdown', '.json': 'application/json' };

const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const ROLES = ['anon', 'user', 'member', 'admin'];
const ROUTES = ['home', 'schedule', 'news', 'post/light-air-heavy-smiles-ab12c', 'post/nope', 'write', 'classifieds', 'listing/1', 'listing/999', 'sell', 'registry', 'boat/9412', 'boat/0000', 'fleets', 'fleet/ontario', 'fleet/nope',
  'resources', 'resources/tuning', 'resources/improve', 'resources/tools', 'resources/suppliers', 'resources/rules', 'membership', 'account', 'login', 'signup', 'admin'];
const SHOTS = [['home', 'member'], ['schedule', 'admin'], ['news', 'member'], ['post/light-air-heavy-smiles-ab12c', 'member'], ['registry', 'user'], ['boat/9412', 'user'], ['classifieds', 'user'], ['listing/1', 'user'], ['sell', 'user'], ['fleet/ontario', 'member'], ['membership', 'user'], ['account', 'user'], ['admin', 'admin'], ['login', 'anon']];

const browser = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
let failures = 0, checks = 0;
const fail = m => { failures++; console.log('FAIL', m); };
const ok = (c, m) => { checks++; if (!c) fail(m); };

async function newPage(width = 1400) {
  const page = await browser.newPage();
  await page.setViewport({ width, height: 900 });
  const errs = [];
  page.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  page.on('pageerror', e => errs.push('pageerror: ' + e.message));
  page.on('requestfailed', r => { if (!/fonts\.g/.test(r.url())) errs.push('requestfailed: ' + r.url()); });
  page.on('response', r => { if (r.status() >= 400) errs.push(`http ${r.status()}: ${r.url()}`); });
  return { page, errs };
}
async function settle(page) {
  await page.waitForFunction(() => { const m = document.querySelector('#main'); return m && m.children.length && !m.querySelector('.loading'); }, { timeout: 15000 });
  await new Promise(r => setTimeout(r, 120));
}
async function go(page, role, route) {
  const url = `${base}/tests/preview.html?as=${role}#${route}`;
  await page.goto(url, { waitUntil: 'load' });
  if (route.includes('/') || true) { await page.evaluate(r => { location.hash = r; }, route); }
  await settle(page);
}

// 1. route sweep
for (const role of ROLES) {
  const { page, errs } = await newPage();
  for (const route of ROUTES) {
    errs.length = 0;
    try {
      await go(page, role, route);
      const hasErrBox = await page.$('#main .notice.err');
      const hasH1 = await page.$('#main h1, #main h2');
      ok(!hasErrBox, `[${role}] #${route}: error box rendered`);
      ok(hasH1, `[${role}] #${route}: no heading rendered`);
    } catch (e) { fail(`[${role}] #${route}: ${e.message}`); }
    ok(errs.length === 0, `[${role}] #${route}: console errors: ${errs.join(' | ')}`);
    ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `[${role}] #${route}: horizontal overflow at 1400`);
  }
  await page.close();
}
console.log(`sweep: ${ROLES.length} roles x ${ROUTES.length} routes done`);

// 2. mobile overflow + burger
{
  const { page, errs } = await newPage(390);
  for (const route of ['home', 'schedule', 'news', 'registry', 'boat/9412', 'classifieds', 'listing/1', 'sell', 'fleet/ontario', 'membership', 'account', 'admin', 'login']) {
    await go(page, 'admin', route);
    ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `[390] #${route}: horizontal overflow`);
  }
  await go(page, 'anon', 'home');
  ok(await page.$eval('#menu', e => getComputedStyle(e).display) === 'none', 'burger: menu hidden initially');
  await page.click('#burger');
  ok(await page.$eval('#menu', e => getComputedStyle(e).display) === 'flex', 'burger: menu opens');
  ok(errs.length === 0, 'mobile console errors: ' + errs.join(' | '));
  await page.close();
}

// 3. interactions
{
  const { page, errs } = await newPage();
  // sanitised markdown
  await go(page, 'anon', 'post/light-air-heavy-smiles-ab12c');
  ok(await page.evaluate(() => !window.__xss && !document.querySelector('.md script') && !document.querySelector('.md [onclick]') && !document.querySelector('.md a[href^=javascript]')), 'markdown not sanitised');
  ok(await page.$('.md img'), 'markdown image rendered');
  // registry search
  await go(page, 'anon', 'registry');
  await page.type('#r-q', '94');
  await page.waitForSelector('.sail-list a');
  ok((await page.$$eval('.sail-list a', a => a.map(x => x.textContent))).some(t => t.includes('9412')), 'registry prefix search');
  // classifieds filter
  await go(page, 'anon', 'classifieds');
  ok((await page.$$('#grid .card')).length === 2, 'classifieds shows 2 active');
  await page.type('#f-b', 'parker'); await page.click('#ff button[type=submit]');
  await page.waitForFunction(() => document.querySelectorAll('#grid .card').length === 1);
  // contact visible, mailto
  await go(page, 'anon', 'listing/1');
  ok(await page.$('a[href^="mailto:"]') && await page.$('a[href^="tel:"]'), 'listing contact links');
  await go(page, 'admin', 'schedule');
  ok(await page.$('#past'), 'show past button');
  // admin toggle
  await go(page, 'admin', 'admin');
  ok((await page.$$('[data-admin][data-to="on"]:not([disabled])')).length >= 1, 'admin sees Make admin buttons');
  ok(await page.$('[data-admin][disabled]'), 'own admin button disabled');
  await page.click('[data-admin][data-to="on"]:not([disabled])');
  await page.waitForSelector('.dlg');
  await page.click('.dlg [data-ok]');
  await page.waitForFunction(() => document.querySelectorAll('[data-to="off"]').length >= 2);
  await go(page, 'member', 'admin');
  ok(!(await page.$('[data-admin]')) && (await page.$eval('#main', e => e.textContent)).includes('for association admins'), 'member does not reach admin toggle');
  // admin deletes a boat
  await go(page, 'user', 'boat/9412');
  ok(!(await page.$('#delboat')), 'non-admin sees no Delete boat button');
  await go(page, 'admin', 'boat/9188');
  await page.click('#delboat');
  await page.waitForSelector('.dlg');
  await page.click('.dlg [data-ok]');
  await page.waitForFunction(() => location.hash === '#registry' && document.querySelector('.sail-list'));
  ok(!(await page.$eval('#main', e => e.textContent)).includes('#9188'), 'deleted boat is gone from the registry');
  // anon cannot see admin controls
  ok(!(await page.$('.admin a[href*="google"]')), 'no edit button while SCHEDULE_EDIT_URL is empty');
  await go(page, 'anon', 'schedule');
  ok(!(await page.$('.admin')), 'anon sees no admin bar');
  // fleet members gating
  await go(page, 'user', 'fleet/ontario');
  ok((await page.$eval('#main', e => e.textContent)).includes('visible to paid-up members'), 'fleet member gating (user)');
  await go(page, 'member', 'fleet/ontario');
  ok((await page.$$('#main table tbody tr')).length >= 1, 'fleet members shown to member');
  // membership link
  await go(page, 'user', 'membership');
  const hrefs = await page.$$eval('a[href*="stripe.com"]', a => a.map(x => x.href));
  ok(hrefs.length === 2 && hrefs.every(h => h.includes('client_reference_id=u1') && h.includes('prefilled_email=riley%40example.com')), 'stripe links: ' + hrefs.join(','));
  ok(await page.$('button[disabled]'), 'payment coming soon button');
  // sell flow with new sail number
  await go(page, 'user', 'sell');
  await page.select('#s-boat', ''); await page.type('#s-sail', '5555'); await page.type('#s-title', 'My new listing'); await page.type('#s-price', '1000');
  await page.click('#sf button[type=submit]');
  await page.waitForFunction(() => location.hash.startsWith('#listing/'));
  await settle(page);
  ok((await page.$eval('#main', e => e.textContent)).includes('5555'), 'new listing shows sail');
  // boat page: owner tools only for owner
  await go(page, 'user', 'boat/9412'); ok(await page.$('#pf') && await page.$('#cf'), 'owner upload forms');
  await go(page, 'member', 'boat/9412'); ok(!(await page.$('#pf')) && await page.$('#claim'), 'non-owner sees claim only');
  // write preview
  await go(page, 'member', 'write');
  await page.type('#w-body', '## Hello\n**bold**');
  await page.waitForFunction(() => document.querySelector('#w-prev h2'));
  ok(errs.length === 0, 'interaction console errors: ' + errs.join(' | '));
  await page.close();
}

// 4. unconfigured real index.html
{
  const { page, errs } = await newPage();
  await page.goto(`${base}/index.html`, { waitUntil: 'load' });
  await page.waitForSelector('#main .next');
  ok(await page.$('#main .card.next h3'), 'home next-event card renders without Supabase');
  await page.evaluate(() => { location.hash = 'schedule'; });
  await page.waitForSelector('#main .tl .ev');
  ok(!(await page.$('#main .notice')), 'schedule shows no not-connected notice');
  await page.evaluate(() => { location.hash = 'news'; });
  await page.waitForSelector('#main .notice');
  ok((await page.$eval('#main', e => e.textContent)).includes('Site not connected to Supabase yet'), 'not-connected notice');
  await page.evaluate(() => { location.hash = 'resources/tuning'; });
  await page.waitForSelector('#main .md h1');
  ok(errs.length === 0, 'unconfigured console errors: ' + errs.join(' | '));
  await page.close();
}

// 5. screenshots
if (shotsDir) {
  fs.mkdirSync(shotsDir, { recursive: true });
  for (const width of [1400, 390]) {
    const { page } = await newPage(width);
    for (const [route, role] of SHOTS) {
      await go(page, role, route);
      await page.screenshot({ path: path.join(shotsDir, `${route.split('/')[0]}-${width}.png`), fullPage: true });
    }
    await page.close();
  }
  console.log('screenshots in', shotsDir);
}

await browser.close();
server.close();
console.log(`${checks} checks, ${failures} failures`);
process.exit(failures ? 1 : 0);
