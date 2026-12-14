// Scrapes 505.ca posts, images/PDFs, and the schedule sheet.
// Raw downloads go outside the repo (RAW_DIR); processed assets go to content/legacy.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';
import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';
import sharp from 'sharp';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const LEGACY = path.join(ROOT, 'content/legacy');
const OUT = path.join(HERE, 'output');
const RAW_DIR = process.env.RAW_DIR || '/home/luke/.claude/jobs/8cb71d88/tmp/scrape-raw';
const REF_EVENTS = process.env.REF_EVENTS || '/home/luke/.claude/jobs/8cb71d88/tmp/cal/events.js';
const BASE = 'https://505.ca';
const UA = 'Mozilla/5.0 (compatible; site-migration)';
const DELAY = 500;
const MAX_BYTES = 1.5 * 1024 * 1024;
const MAX_EDGE = 1600;
const SHEET_CSV = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQ4MDLZ-7aY7deOkLrSUaeDcNfd2O9zXhmQHDthFddgRFdSfcG_OuxXgmrXoBe9lQ/pub?gid=1030349571&single=true&output=csv';
const SITE_TZ = 'America/Toronto';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let lastReq = 0;
async function get(url, { binary = false } = {}) {
  const wait = lastReq + DELAY - Date.now();
  if (wait > 0) await sleep(wait);
  lastReq = Date.now();
  const res = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'follow' });
  if (!res.ok) return { status: res.status, body: null };
  return { status: res.status, body: binary ? Buffer.from(await res.arrayBuffer()) : await res.text() };
}

// ---------- posts ----------
async function listPostUrls() {
  const paginated = [];
  for (let page = 1; ; page++) {
    const url = page === 1 ? `${BASE}/` : `${BASE}/page/${page}/`;
    const { status, body } = await get(url);
    if (status !== 200) break;
    const $ = cheerio.load(body);
    const links = $('h2.entry-title a').map((_, a) => $(a).attr('href')).get();
    if (!links.length) break;
    paginated.push(...links);
    if (!$('.nav-previous a:contains("Older posts")').length) break;
  }
  const sm = await get(`${BASE}/wp-sitemap-posts-post-1.xml`);
  const sitemap = sm.body ? [...sm.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]) : [];
  const rest = await get(`${BASE}/wp-json/wp/v2/posts?per_page=100&page=1`);
  return { paginated: [...new Set(paginated)], sitemap, restStatus: rest.status };
}

function toIso(dateText, timeText) {
  const d = new Date(`${dateText} UTC`);
  const tm = /(\d+):(\d+)\s*(am|pm)/i.exec(timeText || '');
  let h = 0, mi = 0;
  if (tm) { h = (+tm[1] % 12) + (tm[3].toLowerCase() === 'pm' ? 12 : 0); mi = +tm[2]; }
  const guess = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), h, mi);
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: SITE_TZ, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(new Date(guess));
  const p = Object.fromEntries(parts.map((x) => [x.type, +x.value]));
  const asLocal = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
  return new Date(guess - (asLocal - guess)).toISOString();
}

const stripSize = (u) => u.replace(/-\d+x\d+(\.[a-z]+)$/i, '$1');
const isUpload = (u) => /^https?:\/\/(www\.)?505\.ca\/wp-content\/uploads\//i.test(u);
const isImgUrl = (u) => /\.(jpe?g|png|gif|webp)(\?|$)/i.test(u);
const isDocUrl = (u) => /\.(pdf|docx?|xlsx?|pptx?)(\?|$)/i.test(u);
const abs = (u) => { try { return new URL(u, BASE).href.replace(/#.*$/, ''); } catch { return null; } };

function srcsetBest(srcset) {
  return (srcset || '').split(',').map((s) => s.trim().split(/\s+/)).filter((x) => x[0])
    .sort((a, b) => parseInt(b[1] || '0') - parseInt(a[1] || '0')).map((x) => x[0]);
}

async function fetchAsset(url) {
  const rawPath = path.join(RAW_DIR, 'files', url.replace(/^https?:\/\//, '').replace(/[^A-Za-z0-9._/-]/g, '_'));
  try { return await fs.readFile(rawPath); } catch {}
  const { status, body } = await get(url, { binary: true });
  if (status !== 200) return null;
  await fs.mkdir(path.dirname(rawPath), { recursive: true });
  await fs.writeFile(rawPath, body);
  return body;
}

async function saveImage(buf, destDir, name) {
  await fs.mkdir(destDir, { recursive: true });
  const ext = path.extname(name).toLowerCase();
  if (buf.length > MAX_BYTES && ext !== '.gif') {
    const out = name.replace(/\.[^.]+$/, '') + '.jpg';
    const data = await sharp(buf).rotate().resize({ width: MAX_EDGE, height: MAX_EDGE, fit: 'inside', withoutEnlargement: true })
      .flatten({ background: '#ffffff' }).jpeg({ quality: 82 }).toBuffer();
    await fs.writeFile(path.join(destDir, out), data);
    return out;
  }
  await fs.writeFile(path.join(destDir, name), buf);
  return name;
}

const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced', emDelimiter: '_' });
td.use(gfm);
td.addRule('iframe', { filter: 'iframe', replacement: (_, n) => { const s = n.getAttribute('src'); return s ? `\n\n[${s}](${s})\n\n` : ''; } });

async function scrapePost(url) {
  const { status, body } = await get(url);
  if (status !== 200) throw new Error(`${url} -> ${status}`);
  const slug = new URL(url).pathname.split('/').filter(Boolean).pop();
  await fs.mkdir(path.join(RAW_DIR, 'posts'), { recursive: true });
  await fs.writeFile(path.join(RAW_DIR, 'posts', `${slug}.html`), body);
  const $ = cheerio.load(body);
  const art = $('div.hentry, div.post').first();
  const title = art.find('.entry-title').first().text().trim() || $('title').text().trim();
  const dateText = art.find('.entry-date').first().text().trim();
  const timeText = art.find('.entry-meta a[rel=bookmark]').first().attr('title');
  const author = art.find('.author.vcard a, .author a').first().text().trim() || null;
  const canonical = $('link[rel=canonical]').attr('href') || url;
  const $c = art.find('.entry-content').first();
  $c.find('script, style, .sharedaddy, .wpcnt').remove();

  const destDir = path.join(LEGACY, slug);
  const used = new Set();
  const missing = [];
  const uniqueName = (n) => { let out = n, i = 1; while (used.has(out)) out = n.replace(/(\.[^.]+)?$/, `-${i++}$1`); used.add(out); return out; };
  const done = new Map();

  async function localize(candidates) {
    for (const c of candidates) {
      if (done.has(c)) return done.get(c);
      const buf = await fetchAsset(c);
      if (!buf) continue;
      const base = decodeURIComponent(path.basename(new URL(c).pathname)).replace(/[^A-Za-z0-9._-]/g, '_');
      const isImg = isImgUrl(c);
      const finalName = isImg ? await saveImage(buf, destDir, uniqueName(base)) : (await fs.mkdir(destDir, { recursive: true }), await fs.writeFile(path.join(destDir, uniqueName(base)), buf), [...used].pop());
      if (isImg && !used.has(finalName)) used.add(finalName);
      const rel = `content/legacy/${slug}/${finalName}`;
      done.set(c, rel);
      return rel;
    }
    return null;
  }

  // images (unwrap links to full-size originals)
  for (const img of $c.find('img').toArray()) {
    const $i = $(img);
    const parentA = $i.parent('a');
    const cands = [];
    const ah = parentA.length ? abs(parentA.attr('href') || '') : null;
    if (ah && isUpload(ah) && isImgUrl(ah)) cands.push(ah);
    const src = abs($i.attr('data-orig-file') || $i.attr('data-large-file') || $i.attr('src') || '');
    if (src) { cands.push(stripSize(src)); }
    cands.push(...srcsetBest($i.attr('srcset')).map(abs).filter(Boolean));
    if (src) cands.push(src);
    const uniq = [...new Set(cands.filter((c) => c && isUpload(c)))];
    const rel = uniq.length ? await localize(uniq) : null;
    if (rel) {
      $i.attr('src', rel).removeAttr('srcset').removeAttr('sizes').removeAttr('width').removeAttr('height');
      if (parentA.length && ah && isImgUrl(ah) && isUpload(ah)) parentA.replaceWith($i);
    } else if (uniq.length || (src && isUpload(src))) {
      missing.push(src);
    }
  }
  // documents on 505.ca
  for (const a of $c.find('a[href]').toArray()) {
    const href = abs($(a).attr('href'));
    if (href && isUpload(href) && isDocUrl(href)) {
      const rel = await localize([href]);
      if (rel) $(a).attr('href', rel); else missing.push(href);
    }
  }

  const contentHtml = $c.html() || '';
  const markdown = td.turndown(contentHtml).replace(/\n{3,}/g, '\n\n').trim();
  const plain = cheerio.load(`<div>${contentHtml}</div>`)('div').text().replace(/\s+/g, ' ').trim();
  let excerpt = plain.slice(0, 200);
  if (plain.length > 200) excerpt = excerpt.replace(/\s+\S*$/, '') + '…';
  const cover = (/!\[[^\]]*\]\(([^)\s]+)/.exec(markdown) || [])[1] || null;

  return {
    slug, title, published_at: toIso(dateText, timeText), author_name: author, source_url: canonical,
    excerpt, cover_path: cover && cover.startsWith('content/legacy/') ? cover : null, body_md: markdown, missing,
  };
}

// ---------- events ----------
function parseCsv(text) {
  const rows = []; let row = [], cur = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true;
    else if (ch === ',') { row.push(cur); cur = ''; }
    else if (ch === '\n') { row.push(cur.replace(/\r$/, '')); rows.push(row); row = []; cur = ''; }
    else cur += ch;
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  return rows;
}
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const monthIdx = (s) => MONTHS.indexOf(s.trim().slice(0, 3).toLowerCase());
const pad = (n) => String(n).padStart(2, '0');
const iso = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
const tidy = (s) => (s || '').replace(/\s+/g, ' ').trim();
const cap = (s) => s.replace(/^./, (c) => c.toUpperCase());

function parseDates(cell, mi, year) {
  const c = cell.trim();
  if (/^\?+$/.test(c)) return { tbd: true };
  let m = /^(\d+)-([A-Za-z]+)-(\d+)$/.exec(c);          // 28-Mar-01 : crosses into named month
  if (m) { const em = monthIdx(m[2]); return { start: iso(year, mi, +m[1]), end: iso(year + (em < mi ? 1 : 0), em, +m[3]) }; }
  m = /^(\d+)\s*(?:-|to|&)\s*(\d+)$/.exec(c);
  if (m) return { start: iso(year, mi, +m[1]), end: iso(year, mi, +m[2]) };
  m = /^(\d+)$/.exec(c);
  if (m) return { start: iso(year, mi, +m[1]) };
  return null;
}

function regionOf(title, area, venue) {
  if (/world championship|pre-worlds/i.test(title)) return 'world';
  return /canada|, ON\b|, QC\b|ontario|british columbia|alberta|quebec/i.test(`${area} ${venue}`) ? 'ca' : 'na';
}

async function scrapeEvents() {
  const { body } = await get(SHEET_CSV);
  await fs.writeFile(path.join(RAW_DIR, 'schedule.csv'), body);
  const rows = parseCsv(body);
  const season = parseInt(rows[0][0], 10);
  const events = [];
  let mi = null;
  for (const r of rows.slice(2)) {
    const [dates, venue, area, title, comment] = r.map(tidy);
    if (!dates && !title) continue;
    if (!title && monthIdx(dates) >= 0) { mi = monthIdx(dates); continue; }
    if (!title) continue;
    if (mi === null) mi = /^[A-Za-z]+$/.test(dates) && monthIdx(dates) >= 0 ? monthIdx(dates) : null;
    if (mi === null) continue;
    const y = mi === 11 ? season - 1 : season;
    const d = parseDates(dates, mi, y);
    let ev;
    if (!d) {
      if (/^[A-Za-z]+$/.test(dates) && monthIdx(dates) >= 0) ev = { starts_on: iso(y, monthIdx(dates), 1), ends_on: null, date_label: cap(dates) };
      else continue;
    } else if (d.tbd) {
      const last = new Date(Date.UTC(y, mi + 1, 0)).getUTCDate();
      ev = { starts_on: iso(y, mi, last), ends_on: null, date_label: 'TBD' };
    } else ev = { starts_on: d.start, ends_on: d.end || null, date_label: null };
    const tentative = /tentative|not confirmed|\?\?/i.test(`${comment} ${dates}`);
    events.push({
      title: cap(title), ...ev, venue: venue || null, area: area || null,
      region: regionOf(title, area, venue), tentative,
      note: comment && !/^tentative$/i.test(comment) ? cap(comment) : null, url: null,
    });
  }
  events.sort((a, b) => a.starts_on.localeCompare(b.starts_on));
  return events;
}

async function compareWithReference(events) {
  let ref;
  try {
    const src = await fs.readFile(REF_EVENTS, 'utf8');
    ref = new Function('window', `${src}; return window.EVENTS;`)({});
  } catch { return ['reference file unreadable']; }
  const diffs = [];
  const used = new Set();
  const nameKey = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  for (const e of events) {
    const i = ref.findIndex((r, k) => !used.has(k) && r.start === e.starts_on && (nameKey(r.name).includes(nameKey(e.title).slice(0, 5)) || nameKey(e.title).includes(nameKey(r.name).slice(0, 5)) || ref.filter((x) => x.start === e.starts_on).length === 1));
    if (i < 0) { diffs.push(`only in scrape: ${e.starts_on} ${e.title}`); continue; }
    used.add(i);
    const r = ref[i];
    const f = [];
    if (nameKey(r.name) !== nameKey(e.title)) f.push(`title "${r.name}" vs "${e.title}"`);
    if ((r.end || null) !== e.ends_on) f.push(`end ${r.end || null} vs ${e.ends_on}`);
    if (r.region !== e.region) f.push(`region ${r.region} vs ${e.region}`);
    if (!!r.tentative !== e.tentative) f.push(`tentative ${!!r.tentative} vs ${e.tentative}`);
    if ((r.dateLabel || null) !== e.date_label) f.push(`label ${r.dateLabel || null} vs ${e.date_label}`);
    if (nameKey(r.venue || '') !== nameKey(e.venue || '')) f.push(`venue "${r.venue}" vs "${e.venue}"`);
    if (f.length) diffs.push(`${e.starts_on} ${e.title}: ${f.join('; ')}`);
  }
  ref.forEach((r, k) => { if (!used.has(k)) diffs.push(`only in reference: ${r.start} ${r.name}`); });
  return diffs;
}

// ---------- SQL ----------
function dq(s, tag) {
  if (s == null) return 'null';
  let t = tag;
  while (s.includes(`$${t}$`)) t += 'x';
  return `$${t}$${s}$${t}$`;
}
const bool = (b) => (b ? 'true' : 'false');

function buildSql(events, posts) {
  const out = ['-- Generated by scripts/scrape/scrape.mjs. Do not edit by hand.', ''];
  out.push('insert into events (title, starts_on, ends_on, date_label, venue, area, region, tentative, note, url) values');
  out.push(events.map((e) => `  (${dq(e.title, 'q')}, '${e.starts_on}', ${e.ends_on ? `'${e.ends_on}'` : 'null'}, ${dq(e.date_label, 'q')}, ${dq(e.venue, 'q')}, ${dq(e.area, 'q')}, '${e.region}', ${bool(e.tentative)}, ${dq(e.note, 'q')}, ${dq(e.url, 'q')})`).join(',\n') + ';');
  out.push('');
  for (const p of posts) {
    out.push('insert into posts (slug, title, excerpt, body_md, cover_path, author_id, author_name, published_at, source_url) values');
    out.push(`  (${dq(p.slug, 'q')}, ${dq(p.title, 'q')}, ${dq(p.excerpt, 'q')}, ${dq(p.body_md, 'md')}, ${dq(p.cover_path, 'q')}, null, ${dq(p.author_name, 'q')}, '${p.published_at}', ${dq(p.source_url, 'q')})`);
    out.push('  on conflict (slug) do nothing;');
    out.push('');
  }
  return out.join('\n');
}

// ---------- main ----------
await fs.mkdir(RAW_DIR, { recursive: true });
await fs.mkdir(OUT, { recursive: true });
const { paginated, sitemap, restStatus } = await listPostUrls();
const norm = (u) => u.replace(/\/?$/, '/');
const sitemapSet = new Set(sitemap.map(norm));
const pagSet = new Set(paginated.map(norm));
const onlySitemap = [...sitemapSet].filter((u) => !pagSet.has(u));
const onlyPag = [...pagSet].filter((u) => !sitemapSet.has(u));
console.log(`pagination: ${paginated.length}, sitemap: ${sitemap.length}, REST status: ${restStatus}`);
if (onlySitemap.length) console.log('only in sitemap:', onlySitemap);
if (onlyPag.length) console.log('only in pagination:', onlyPag);

const allUrls = [...new Set([...paginated, ...sitemap].map(norm))];
const posts = [];
for (const u of allUrls) {
  try { const p = await scrapePost(u); posts.push(p); console.log('post', p.slug, p.published_at, `missing:${p.missing.length}`); }
  catch (e) { console.error('FAILED', u, e.message); }
}
posts.sort((a, b) => b.published_at.localeCompare(a.published_at));
const events = await scrapeEvents();
const diffs = await compareWithReference(events);

await fs.writeFile(path.join(OUT, 'posts.json'), JSON.stringify(posts, null, 2) + '\n');
await fs.writeFile(path.join(OUT, 'events.json'), JSON.stringify(events, null, 2) + '\n');
await fs.writeFile(path.join(ROOT, 'supabase/seed-scraped.sql'), buildSql(events, posts) + '\n');
await fs.writeFile(path.join(OUT, 'report.json'), JSON.stringify({ paginated: paginated.length, sitemap: sitemap.length, restStatus, onlySitemap, onlyPag, eventDiffs: diffs }, null, 2) + '\n');
console.log(`posts ${posts.length}, events ${events.length}`);
console.log('event diffs vs reference:\n' + diffs.join('\n'));
