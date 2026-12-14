import { PGlite } from "@electric-sql/pglite";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const db = new PGlite();

const A = "00000000-0000-0000-0000-00000000000a";
const B = "00000000-0000-0000-0000-00000000000b";
const C = "00000000-0000-0000-0000-00000000000c";

await db.exec(`
  create role anon nologin;
  create role authenticated nologin;
  create role service_role nologin bypassrls;
  create schema auth;
  create table auth.users (id uuid primary key, email text, raw_user_meta_data jsonb);
  create function auth.uid() returns uuid language sql stable as
    $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
  grant usage on schema auth to anon, authenticated, service_role;
  grant execute on function auth.uid() to anon, authenticated, service_role;
  create schema storage;
  create table storage.buckets (id text primary key, name text, public bool,
    file_size_limit bigint, allowed_mime_types text[]);
  create table storage.objects (id uuid default gen_random_uuid(), bucket_id text,
    name text, owner uuid, owner_id text);
  alter table storage.objects enable row level security;
  create function storage.foldername(name text) returns text[] language sql immutable as
    $$ select (string_to_array(name, '/'))[1:greatest(array_length(string_to_array(name, '/'), 1) - 1, 0)] $$;
  grant usage on schema storage to anon, authenticated, service_role;
  grant select, insert, delete on storage.objects to authenticated;
  grant select on storage.buckets to anon, authenticated;
`);
const migrations = readdirSync(join(root, "supabase/migrations")).filter(f => f.endsWith(".sql")).sort()
  .map(f => readFileSync(join(root, "supabase/migrations", f), "utf8"));
for (const m of migrations) await db.exec(m);
await db.exec(readFileSync(join(root, "supabase/seed.sql"), "utf8"));

const seedSql = readFileSync(join(root, "supabase/seed.sql"), "utf8");
const seedCounts = async () =>
  JSON.stringify((await db.query(`select
    (select count(*) from fleets)::int f, (select count(*) from membership_tiers)::int t,
    (select count(*) from posts)::int p`)).rows[0]);

let pass = 0, fail = 0;
function report(name, ok, detail = "") {
  if (ok) pass++; else fail++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${ok ? "" : "  " + detail}`);
}

// Run sql as role/user. Returns {rows} or {error}.
async function as(role, uid, sql, params = []) {
  await db.query("select set_config('request.jwt.claim.sub', $1, false)", [uid ?? ""]);
  await db.exec(`set role ${role}`);
  try {
    const r = await db.query(sql, params);
    return { rows: r.rows, count: r.affectedRows ?? r.rows.length };
  } catch (e) {
    return { error: e.message };
  } finally {
    await db.exec("reset role");
  }
}
const su = async (sql, params = []) => (await db.query(sql, params)).rows;
const denied = (r) => !!r.error || r.count === 0;
const check = (name, ok, detail) => report(name, !!ok, detail);

// --- signup trigger
await su(`insert into auth.users values ($1,'a@x.ca','{"full_name":"Alice A","birth_date":"1990-05-06"}')`, [A]);
await su(`insert into auth.users values ($1,'b@x.ca','{"name":"Bob B","birth_date":"not-a-date"}')`, [B]);
await su(`insert into auth.users values ($1,'c@x.ca','{}')`, [C]);
{
  const p = await su(`select p.full_name, pp.birth_date::text bd from profiles p join profile_private pp using (id) where id=$1`, [A]);
  check("signup trigger creates profile + profile_private with birth_date",
    p[0]?.full_name === "Alice A" && p[0]?.bd === "1990-05-06", JSON.stringify(p));
  const q = await su(`select p.full_name, pp.birth_date from profiles p join profile_private pp using (id) where id=$1`, [B]);
  check("signup trigger falls back to name and tolerates invalid birth_date",
    q[0]?.full_name === "Bob B" && q[0]?.birth_date === null, JSON.stringify(q));
}

// --- boats
{
  const r = await as("authenticated", A, `insert into boats (sail_number, name) values ('  us-8 123 ', 'Test') returning id, sail_number`);
  check("insert boat normalises sail number", r.rows?.[0]?.sail_number === "US8123", JSON.stringify(r));
  var boatId = r.rows?.[0]?.id;
  const o = await su(`select user_id from boat_owners where boat_id=$1`, [boatId]);
  check("creator auto-added to boat_owners", o.length === 1 && o[0].user_id === A, JSON.stringify(o));
  const dup = await as("authenticated", B, `insert into boats (sail_number) values ('US 8-123')`);
  check("duplicate sail number rejected after normalisation", !!dup.error);
  const bad = await as("authenticated", B, `insert into boats (sail_number) values ('a/b')`);
  check("sail number with symbols rejected", !!bad.error);
  const spoof = await as("authenticated", B, `insert into boats (sail_number, created_by) values ('GBR1', $1)`, [A]);
  check("cannot create boat attributed to another user", !!spoof.error);
}

// --- B vs A's boat
{
  await as("authenticated", B, `update boats set name='Hacked' where id=$1`, [boatId]);
  const n = await su(`select name from boats where id=$1`, [boatId]);
  check("B cannot update A's boat", n[0].name === "Test", JSON.stringify(n));
  const c = await as("authenticated", B, `insert into certificates (boat_id, file_path, uploaded_by) values ($1,'x/y.pdf',$2)`, [boatId, B]);
  check("B cannot insert certificate for A's boat", !!c.error);
  const ph = await as("authenticated", B, `insert into boat_photos (boat_id, file_path, uploaded_by) values ($1,'x/y.jpg',$2)`, [boatId, B]);
  check("B cannot insert boat_photo for A's boat", !!ph.error);
  const co = await as("authenticated", B, `insert into boat_owners (boat_id, user_id) values ($1,$2)`, [boatId, B]);
  check("B can add himself as co-owner", !co.error, co.error);
  const spoof = await as("authenticated", B, `insert into boat_owners (boat_id, user_id) values ($1,$2)`, [boatId, C]);
  check("B cannot add someone else as owner", !!spoof.error);
  await as("authenticated", B, `update boats set name='Renamed' where id=$1`, [boatId]);
  const n2 = await su(`select name from boats where id=$1`, [boatId]);
  check("co-owner B can update boat", n2[0].name === "Renamed", JSON.stringify(n2));
  const c2 = await as("authenticated", B, `insert into certificates (boat_id, file_path, uploaded_by) values ($1,$2,$3)`, [boatId, `${boatId}/c.pdf`, B]);
  check("co-owner B can insert certificate", !c2.error, c2.error);
  const p2 = await as("authenticated", B, `insert into boat_photos (boat_id, file_path, uploaded_by) values ($1,$2,$3)`, [boatId, `${boatId}/p.jpg`, B]);
  check("co-owner B can insert boat_photo", !p2.error, p2.error);
  const del = await as("authenticated", B, `delete from boats where id=$1`, [boatId]);
  check("non-admin cannot delete boat", denied(del));
}

// --- anon
{
  for (const t of ["boats", "certificates", "boat_photos", "posts", "fleets", "membership_tiers"]) {
    const r = await as("anon", null, `select count(*)::int n from ${t}`);
    check(`anon can select ${t}`, !r.error, r.error);
  }
  const ins = [
    ["boats", `insert into boats (sail_number) values ('ANON1')`],
    ["certificates", `insert into certificates (boat_id, file_path) values (${boatId},'a')`],
    ["boat_photos", `insert into boat_photos (boat_id, file_path) values (${boatId},'a')`],
    ["posts", `insert into posts (slug, title) values ('s','t')`],
    ["boat_owners", `insert into boat_owners (boat_id, user_id) values (${boatId}, '${C}')`],
  ];
  for (const [t, s] of ins) {
    const r = await as("anon", null, s);
    check(`anon cannot insert into ${t}`, !!r.error, "insert succeeded");
  }
  const pp = await as("anon", null, `select * from profile_private`);
  check("anon cannot read profile_private", denied(pp), JSON.stringify(pp));
}

// --- profile_private / is_admin
{
  const r = await as("authenticated", A, `select id from profile_private`);
  check("user reads only own profile_private", r.rows?.length === 1 && r.rows[0].id === A, JSON.stringify(r));
  const adm = await as("authenticated", A, `update profiles set is_admin=true where id=$1 returning is_admin`, [A]);
  const v = await su(`select is_admin from profiles where id=$1`, [A]);
  check("user cannot set own is_admin=true", v[0].is_admin === false, JSON.stringify([adm, v]));
  const nm = await as("authenticated", A, `update profiles set full_name='Alice Z' where id=$1 returning full_name`, [A]);
  check("user can update own profile name", nm.rows?.[0]?.full_name === "Alice Z", JSON.stringify(nm));
  await as("authenticated", B, `update profiles set full_name='Mallory' where id=$1`, [A]);
  const v2 = await su(`select full_name from profiles where id=$1`, [A]);
  check("user cannot update another profile", v2[0].full_name === "Alice Z");
  const t = await as("authenticated", A, `update membership_tiers set price_cents=1`);
  check("non-admin cannot update tiers", denied(t));
}

// --- posts / membership
{
  const ins = (uid) => as("authenticated", uid, `insert into posts (slug, title, author_id) values ($1,'T',$2)`, ["p-" + uid.slice(-1), uid]);
  const r1 = await ins(A);
  check("non-member cannot insert posts", !!r1.error);
  await su(`insert into memberships (user_id, tier, season, paid_until, source) values ($1,'full',2020,'2020-12-31','manual')`, [A]);
  const r1b = await ins(A);
  check("expired membership cannot insert posts", !!r1b.error);
  await su(`insert into memberships (user_id, tier, season, paid_until, source) values ($1,'full',2099,'2099-12-31','manual')`, [A]);
  const r2 = await ins(A);
  check("member can insert posts", !r2.error, r2.error);
  const spoof = await as("authenticated", A, `insert into posts (slug, title, author_id) values ('spoof','T',$1)`, [B]);
  check("member cannot post as someone else", !!spoof.error);
  const own = await as("authenticated", A, `select count(*)::int n from memberships`);
  const other = await as("authenticated", B, `select count(*)::int n from memberships`);
  check("memberships visible only to self", own.rows?.[0]?.n === 2 && other.rows?.[0]?.n === 0, JSON.stringify([own, other]));
  const selfpay = await as("authenticated", B, `insert into memberships (user_id, tier, season, paid_until) values ($1,'full',2099,'2099-12-31')`, [B]);
  check("user cannot grant themselves membership", !!selfpay.error);
}

// --- fleet_members
{
  const f = (await su(`select id from fleets where slug='ottawa'`))[0].id;
  await su(`update profiles set home_fleet_id=$1 where id in ($2,$3)`, [f, A, B]);
  const m = await as("authenticated", A, `select * from fleet_members($1)`, [f]);
  check("fleet_members returns rows for member", m.rows?.length === 2, JSON.stringify(m));
  const row = m.rows?.find((x) => x.full_name === "Alice Z");
  check("fleet_members includes boats and is_member", row?.is_member === true && row.boats.includes("US8123"), JSON.stringify(row));
  const nm = await as("authenticated", B, `select * from fleet_members($1)`, [f]);
  check("fleet_members empty for non-member", nm.rows?.length === 0, JSON.stringify(nm));
  const an = await as("anon", null, `select * from fleet_members($1)`, [f]);
  check("fleet_members empty for anon", an.rows?.length === 0, JSON.stringify(an));
  await su(`update profiles set is_admin=true where id=$1`, [C]);
  const ad = await as("authenticated", C, `select * from fleet_members($1)`, [f]);
  check("fleet_members returns rows for admin", ad.rows?.length === 2, JSON.stringify(ad));
  const promote = await as("authenticated", C, `update profiles set is_admin=true where id=$1 returning is_admin`, [B]);
  check("admin can promote another user", promote.rows?.[0]?.is_admin === true, JSON.stringify(promote));
  await su(`update profiles set is_admin=false where id=$1`, [B]);
  const demote = await as("authenticated", C, `update profiles set is_admin=false where id=$1 returning is_admin`, [B]);
  check("admin can change another user's is_admin both ways", demote.rows?.[0]?.is_admin === false, JSON.stringify(demote));
  await as("authenticated", A, `update profiles set is_admin=true where id=$1`, [B]);
  const other = await su(`select is_admin from profiles where id=$1`, [B]);
  check("non-admin cannot promote another user", other[0].is_admin === false, JSON.stringify(other));
}

// --- classifieds
{
  const ins = await as("authenticated", A, `insert into classifieds (boat_id, seller_id, title, status) values ($1,$2,'For sale','active') returning id`, [boatId, A]);
  check("owner can create classified", !ins.error, ins.error);
  const id = ins.rows?.[0]?.id;
  const nonOwner = await as("authenticated", C, `insert into classifieds (boat_id, seller_id, title) values ($1,$2,'x')`, [boatId, C]);
  check("non-owner cannot create classified", !!nonOwner.error);
  const anon1 = await as("anon", null, `select id from classifieds where id=$1`, [id]);
  check("anon sees active classified", anon1.rows?.length === 1);
  await as("authenticated", A, `update classifieds set status='withdrawn' where id=$1`, [id]);
  const anon2 = await as("anon", null, `select id from classifieds where id=$1`, [id]);
  check("withdrawn classified hidden from anon", anon2.rows?.length === 0, JSON.stringify(anon2));
  const seller = await as("authenticated", A, `select id from classifieds where id=$1`, [id]);
  check("withdrawn classified visible to seller", seller.rows?.length === 1);
  const other = await as("authenticated", B, `select id from classifieds where id=$1`, [id]);
  check("withdrawn classified hidden from other user", other.rows?.length === 0);
  const admin = await as("authenticated", C, `select id from classifieds where id=$1`, [id]);
  check("withdrawn classified visible to admin", admin.rows?.length === 1);
}

// --- storage
{
  const obj = (uid, bucket, name) =>
    as("authenticated", uid, `insert into storage.objects (bucket_id, name, owner, owner_id) values ($1,$2,$3::uuid,$4)`, [bucket, name, uid, uid]);
  const ok = await obj(A, "boat-photos", `${boatId}/abc.jpg`);
  check("storage: boat owner can insert boat-photos object", !ok.error, ok.error);
  const okc = await obj(A, "certificates", `${boatId}/abc.pdf`);
  check("storage: boat owner can insert certificates object", !okc.error, okc.error);
  const no = await obj(C, "boat-photos", `${boatId}/abc.jpg`);
  check("storage: non-owner denied on boat-photos", !!no.error);
  const junk = await obj(A, "boat-photos", `notanumber/abc.jpg`);
  check("storage: non-numeric folder denied", !!junk.error);
  const root = await obj(A, "boat-photos", `abc.jpg`);
  check("storage: object without folder denied", !!root.error);
  const post = await obj(A, "post-images", `${A}/x.jpg`);
  check("storage: member can insert own post-images folder", !post.error, post.error);
  const postOther = await obj(A, "post-images", `${B}/x.jpg`);
  check("storage: member denied another user's post-images folder", !!postOther.error);
  const postNm = await obj(B, "post-images", `${B}/x.jpg`);
  check("storage: non-member denied post-images", !!postNm.error);
  const other = await as("authenticated", B, `delete from storage.objects where bucket_id='boat-photos'`);
  check("storage: non-owner cannot delete object", denied(other));
  const own = await as("authenticated", A, `delete from storage.objects where bucket_id='boat-photos'`);
  check("storage: owner can delete object", !own.error && own.count === 1, JSON.stringify(own));
  const bk = await su(`select id, public, file_size_limit from storage.buckets order by id`);
  check("storage buckets created public", bk.length === 3 && bk.every((b) => b.public), JSON.stringify(bk));
}

// --- seed
{
  const before = await seedCounts();
  await db.exec(seedSql);
  check("re-applying seed leaves row counts unchanged", before === (await seedCounts()), before + " vs " + (await seedCounts()));

  const f = await su(`select count(*)::int n from fleets`);
  const t = await su(`select count(*)::int n from membership_tiers`);
  check("seed loaded fleets and tiers", f[0].n === 6 && t[0].n === 4);
  const names = (await su(`select name from fleets order by slug`)).map(r => r.name).join("|");
  check("fleets match 505.ca", names === "Alberta|Etobicoke|Kingston|Ottawa (Fleet 4)|Toronto (Fleet 14)|Vancouver (Fleet 1)", names);

  // Upgrading a database that still has the old fleets moves Pacific members to Vancouver.
  await su(`insert into fleets (slug, name) values ('pacific', 'Pacific'), ('quebec', 'Québec')`);
  const pid = (await su(`select id from profiles limit 1`))[0].id;
  await su(`update profiles set home_fleet_id = (select id from fleets where slug = 'pacific') where id = $1`, [pid]);
  await db.exec(migrations.at(-1));
  const after = (await su(`select f.slug from profiles p join fleets f on f.id = p.home_fleet_id where p.id = $1`, [pid]))[0]?.slug;
  const left = (await su(`select count(*)::int n from fleets where slug in ('pacific', 'quebec')`))[0].n;
  check("fleet migration moves Pacific members to Vancouver and drops old fleets", after === "vancouver" && left === 0, `${after} ${left}`);
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
