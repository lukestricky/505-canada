// Checks local asset references and that the seed SQL executes in PGlite.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const posts = JSON.parse(await fs.readFile(new URL('./output/posts.json', import.meta.url)));
let bad = 0, refs = 0;
for (const p of posts) {
  for (const m of p.body_md.matchAll(/content\/legacy\/[^\s)"]+/g)) {
    refs++;
    try { await fs.access(path.join(ROOT, decodeURI(m[0]))); } catch { bad++; console.log('MISSING', p.slug, m[0]); }
  }
  if (/wp-content\/uploads/.test(p.body_md)) console.log('remote upload ref left in', p.slug);
}
console.log(`local refs ${refs}, missing ${bad}`);

const db = new PGlite();
await db.exec(`
create table posts (id bigint generated always as identity primary key, slug text unique, title text, excerpt text, body_md text, cover_path text, author_id uuid, author_name text, published_at timestamptz, source_url text, created_at timestamptz default now());
create table events (id bigint generated always as identity primary key, title text, starts_on date, ends_on date, date_label text, venue text, area text, region text check (region in ('ca','na','world')), fleet_id bigint, tentative bool default false, note text, url text);`);
const sql = await fs.readFile(path.join(ROOT, 'supabase/seed-scraped.sql'), 'utf8');
await db.exec(sql);
await db.exec(sql); // second run: posts idempotent
const p = await db.query('select count(*)::int n, min(published_at) a, max(published_at) b from posts');
const e = await db.query('select count(*)::int n from events');
console.log('posts', p.rows[0], 'events (after 2 runs)', e.rows[0]);
const body = await db.query("select slug from posts where body_md = ''");
console.log('empty bodies:', body.rows.map((r) => r.slug));
