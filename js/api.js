// The only module that talks to Supabase. Pages import named functions from here.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm';
import { SUPABASE_URL, SUPABASE_ANON_KEY, SEASON, SCHEDULE_CSV_URL } from './config.js';
import { parseScheduleCsv } from './lib/schedule.js';
import { resizeImage } from './lib/image.js';
import { ROOT } from './lib/dom.js';

export const isConfigured = !!(SUPABASE_URL && SUPABASE_ANON_KEY);
export { SEASON };
const sb = isConfigured ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true } }) : null;

const ok = ({ data, error }) => { if (error) throw new Error(error.message); return data; };
const uuid = () => crypto.randomUUID();
const todayStr = () => new Date().toISOString().slice(0, 10);
export const normSail = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const slugify = s => String(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'post';
const uid = async () => { const { data } = await sb.auth.getUser(); if (!data.user) throw new Error('Please sign in first.'); return data.user.id; };

export function publicUrl(bucket, path) {
  if (!path) return '';
  if (path.startsWith('content/')) return ROOT + path;
  return sb.storage.from(bucket).getPublicUrl(path).data.publicUrl;
}

/* ---------- auth ---------- */
export async function getSession() { if (!sb) return null; const { data } = await sb.auth.getSession(); return data.session; }
export function onAuthChange(cb) { if (!sb) return () => {}; const { data } = sb.auth.onAuthStateChange((ev, s) => cb(ev, s)); return () => data.subscription.unsubscribe(); }
const here = () => location.origin + location.pathname;
export const signInWithGoogle = async () => ok(await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: here() } }));
export const signInWithEmail = async (email, password) => ok(await sb.auth.signInWithPassword({ email, password }));
export async function signUp(email, password, fullName, birthDate) {
  const d = ok(await sb.auth.signUp({ email, password, options: { data: { full_name: fullName, birth_date: birthDate }, emailRedirectTo: here() } }));
  return { needsConfirm: !d.session };
}
export const signOut = async () => ok(await sb.auth.signOut());
export const resetPassword = async email => ok(await sb.auth.resetPasswordForEmail(email, { redirectTo: here() }));
export const updatePassword = async password => ok(await sb.auth.updateUser({ password }));

/* ---------- profiles ---------- */
export async function getProfile(userId) {
  const p = ok(await sb.from('profiles').select('*, fleet:fleets!home_fleet_id(id,slug,name)').eq('id', userId).maybeSingle());
  const priv = ok(await sb.from('profile_private').select('birth_date,phone').eq('id', userId).maybeSingle());
  return p ? { ...p, birth_date: priv?.birth_date ?? null, phone: priv?.phone ?? null } : null;
}
export async function updateProfile(userId, { full_name, home_fleet_id, birth_date, phone }) {
  ok(await sb.from('profiles').update({ full_name, home_fleet_id: home_fleet_id || null }).eq('id', userId));
  ok(await sb.from('profile_private').upsert({ id: userId, birth_date: birth_date || null, ...(phone !== undefined ? { phone } : {}) }));
}

/* ---------- events (read live from the published Google Sheet) ---------- */
export async function listEvents() {
  const res = await fetch(SCHEDULE_CSV_URL, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`Schedule sheet returned HTTP ${res.status}.`);
  return parseScheduleCsv(await res.text());
}

/* ---------- posts ---------- */
const withCover = p => ({ ...p, cover_url: publicUrl('post-images', p.cover_path) });
export async function listPosts({ page = 1, pageSize = 6 } = {}) {
  const { data, error, count } = await sb.from('posts').select('id,slug,title,excerpt,cover_path,author_name,published_at', { count: 'exact' }).order('published_at', { ascending: false }).range((page - 1) * pageSize, page * pageSize - 1);
  if (error) throw new Error(error.message);
  return { items: data.map(withCover), total: count ?? data.length };
}
export async function getPost(slug) { const p = ok(await sb.from('posts').select('*').eq('slug', slug).maybeSingle()); return p && withCover(p); }
export async function createPost({ title, body, coverFile, authorName }) {
  const id = await uid();
  let cover_path = null;
  if (coverFile) { cover_path = `${id}/${uuid()}.jpg`; ok(await sb.storage.from('post-images').upload(cover_path, await resizeImage(coverFile), { contentType: 'image/jpeg' })); }
  const slug = `${slugify(title)}-${uuid().slice(0, 5)}`;
  const excerpt = body.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/[#*_>`\[\]()]/g, '').replace(/\s+/g, ' ').trim().slice(0, 180);
  return ok(await sb.from('posts').insert({ slug, title, excerpt, body_md: body, cover_path, author_id: id, author_name: authorName, published_at: new Date().toISOString() }).select().single());
}

/* ---------- boats ---------- */
const BOAT_COLS = 'id,sail_number,name,builder,year_built,hull_colour,notes';
export async function listBoats() { return ok(await sb.from('boats').select(BOAT_COLS).order('sail_number')); }
export async function searchBoats(prefix) {
  const p = normSail(prefix);
  if (!p) return [];
  return ok(await sb.from('boats').select(BOAT_COLS).ilike('sail_number', p + '%').order('sail_number').limit(30));
}
export async function recentPhotos(limit = 8) {
  const rows = ok(await sb.from('boat_photos').select('id,file_path,caption,boat:boats(sail_number)').order('created_at', { ascending: false }).limit(limit));
  return rows.map(r => ({ ...r, sail_number: r.boat?.sail_number, url: publicUrl('boat-photos', r.file_path) }));
}
export async function getBoat(sail) {
  const b = ok(await sb.from('boats').select('*').eq('sail_number', normSail(sail)).maybeSingle());
  if (!b) return null;
  const [owners, photos, certs, cls] = await Promise.all([
    sb.from('boat_owners').select('profile:profiles(id,full_name,fleet:fleets!home_fleet_id(slug,name))').eq('boat_id', b.id),
    sb.from('boat_photos').select('*').eq('boat_id', b.id).order('created_at', { ascending: false }),
    sb.from('certificates').select('*').eq('boat_id', b.id).order('issued_on', { ascending: false, nullsFirst: false }).order('created_at', { ascending: false }),
    sb.from('classifieds').select('id,title,price_cents').eq('boat_id', b.id).eq('status', 'active').limit(1)
  ]);
  return {
    ...b,
    owners: ok(owners).map(o => o.profile).filter(Boolean),
    photos: ok(photos).map(p => ({ ...p, url: publicUrl('boat-photos', p.file_path) })),
    certificates: ok(certs).map(c => ({ ...c, url: publicUrl('certificates', c.file_path) })),
    classified: ok(cls)[0] || null
  };
}
export async function createBoat({ sail_number, name, builder, year_built, hull_colour, notes }) {
  const id = await uid();
  return ok(await sb.from('boats').insert({ sail_number: normSail(sail_number), name: name || null, builder: builder || null, year_built: year_built || null, hull_colour: hull_colour || null, notes: notes || null, created_by: id }).select().single());
}
export async function updateBoat(id, { name, builder, year_built, hull_colour, notes }) {
  return ok(await sb.from('boats').update({ name: name || null, builder: builder || null, year_built: year_built || null, hull_colour: hull_colour || null, notes: notes || null }).eq('id', id).select().single());
}
export async function claimBoat(boatId) { ok(await sb.from('boat_owners').insert({ boat_id: boatId, user_id: await uid() })); }
export async function unclaimBoat(boatId) { ok(await sb.from('boat_owners').delete().eq('boat_id', boatId).eq('user_id', await uid())); }
export async function myBoats() {
  const rows = ok(await sb.from('boat_owners').select('boat:boats(' + BOAT_COLS + ')').eq('user_id', await uid()));
  return rows.map(r => r.boat).filter(Boolean);
}
// Claims an existing boat, or creates it (the insert trigger adds the creator as owner).
export async function claimOrCreateBoat(sail, details = {}) {
  const existing = await getBoat(sail);
  if (existing) { await claimBoat(existing.id).catch(e => { if (!/duplicate/i.test(e.message)) throw e; }); return { boat: existing, created: false }; }
  return { boat: await createBoat({ ...details, sail_number: sail }), created: true };
}
export async function uploadBoatPhoto(boatId, file, { caption, classifiedId } = {}) {
  const path = `${boatId}/${uuid()}.jpg`;
  ok(await sb.storage.from('boat-photos').upload(path, await resizeImage(file), { contentType: 'image/jpeg' }));
  return ok(await sb.from('boat_photos').insert({ boat_id: boatId, classified_id: classifiedId || null, file_path: path, caption: caption || null, uploaded_by: await uid() }).select().single());
}
export async function deleteBoatPhoto(photo) {
  await sb.storage.from('boat-photos').remove([photo.file_path]);
  ok(await sb.from('boat_photos').delete().eq('id', photo.id));
}
const CERT_TYPES = { 'application/pdf': 'pdf', 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
export async function uploadCertificate(boatId, file, { issuedOn, measurer } = {}) {
  const ext = CERT_TYPES[file.type];
  if (!ext) throw new Error('Certificate must be a PDF, JPG or PNG.');
  if (file.size > 10 * 1024 * 1024) throw new Error('Certificate must be 10 MB or smaller.');
  const path = `${boatId}/${uuid()}.${ext}`;
  ok(await sb.storage.from('certificates').upload(path, file, { contentType: file.type }));
  return ok(await sb.from('certificates').insert({ boat_id: boatId, file_path: path, issued_on: issuedOn || null, measurer: measurer || null, uploaded_by: await uid() }).select().single());
}
// Admin only. Owners, certificates, photos and listings cascade in the database; their files are removed here.
export async function deleteBoat(boat) {
  const files = (b, list) => list.length ? sb.storage.from(b).remove(list.map(x => x.file_path)) : null;
  await Promise.all([files('boat-photos', boat.photos), files('certificates', boat.certificates)]);
  if (!ok(await sb.from('boats').delete().eq('id', boat.id).select('id')).length) throw new Error('Only admins can delete boats.');
}
export async function deleteCertificate(cert) {
  await sb.storage.from('certificates').remove([cert.file_path]);
  ok(await sb.from('certificates').delete().eq('id', cert.id));
}

/* ---------- classifieds ---------- */
export async function listClassifieds({ filters = {}, limit } = {}) {
  let q = sb.from('classifieds').select('*, boat:boats!inner(sail_number,name,builder,year_built)').eq('status', 'active').order('created_at', { ascending: false });
  if (filters.minPrice) q = q.gte('price_cents', Math.round(filters.minPrice * 100));
  if (filters.maxPrice) q = q.lte('price_cents', Math.round(filters.maxPrice * 100));
  if (filters.location) q = q.ilike('location', `%${filters.location.replace(/[%,]/g, '')}%`);
  if (filters.builder) q = q.ilike('boat.builder', `%${filters.builder.replace(/[%,]/g, '')}%`);
  if (limit) q = q.limit(limit);
  const rows = ok(await q);
  if (!rows.length) return [];
  const photos = ok(await sb.from('boat_photos').select('boat_id,classified_id,file_path').in('boat_id', rows.map(r => r.boat_id)).order('created_at', { ascending: false }));
  return rows.map(r => {
    const mine = photos.filter(p => p.boat_id === r.boat_id);
    const pick = mine.find(p => p.classified_id === r.id) || mine[0];
    return { ...r, cover_url: pick ? publicUrl('boat-photos', pick.file_path) : '' };
  });
}
export async function getClassified(id) {
  const c = ok(await sb.from('classifieds').select('*, boat:boats(*), seller:profiles!seller_id(id,full_name)').eq('id', id).maybeSingle());
  if (!c) return null;
  let ph = ok(await sb.from('boat_photos').select('*').eq('classified_id', c.id).order('created_at'));
  if (!ph.length) ph = ok(await sb.from('boat_photos').select('*').eq('boat_id', c.boat_id).order('created_at', { ascending: false }));
  return { ...c, photos: ph.map(p => ({ ...p, url: publicUrl('boat-photos', p.file_path) })) };
}
export async function createClassified({ boatId, title, priceCents, location, description, contactEmail, contactPhone }) {
  return ok(await sb.from('classifieds').insert({ boat_id: boatId, seller_id: await uid(), title, price_cents: priceCents, location, description, contact_email: contactEmail || null, contact_phone: contactPhone || null }).select().single());
}
export async function updateClassified(id, patch) { return ok(await sb.from('classifieds').update({ ...patch, updated_at: new Date().toISOString() }).eq('id', id).select().single()); }

/* ---------- fleets ---------- */
export async function listFleets() { return ok(await sb.from('fleets').select('*').order('name')); }
export async function getFleet(slug) { return ok(await sb.from('fleets').select('*').eq('slug', slug).maybeSingle()); }
export async function fleetBoats(fleetId) {
  const ps = ok(await sb.from('profiles').select('id').eq('home_fleet_id', fleetId));
  if (!ps.length) return [];
  const rows = ok(await sb.from('boat_owners').select('boat:boats(sail_number,name,builder)').in('user_id', ps.map(p => p.id)));
  const seen = new Map(rows.map(r => r.boat).filter(Boolean).map(b => [b.sail_number, b]));
  return [...seen.values()].sort((a, b) => a.sail_number.localeCompare(b.sail_number, undefined, { numeric: true }));
}
export async function fleetMembers(fleetId) { return ok(await sb.rpc('fleet_members', { fleet_id: fleetId })); }

/* ---------- membership ---------- */
export async function setAdmin(userId, isAdmin) {
  const rows = ok(await sb.from('profiles').update({ is_admin: isAdmin }).eq('id', userId).select('id,is_admin'));
  if (rows?.[0]?.is_admin !== isAdmin) throw new Error('Could not change admin access.');
}
export async function listTiers() { return ok(await sb.from('membership_tiers').select('*').order('sort')); }
export async function myMemberships() { return ok(await sb.from('memberships').select('*').eq('user_id', await uid()).order('season', { ascending: false })); }
export async function isMember(userId) {
  const rows = ok(await sb.from('memberships').select('paid_until').eq('user_id', userId).gte('paid_until', todayStr()).limit(1));
  return rows.length > 0;
}

/* ---------- admin ---------- */
export async function listAllMembers() {
  const rows = ok(await sb.from('profiles').select('id,full_name,is_admin,fleet:fleets!home_fleet_id(name),memberships(tier,season,paid_until)').order('full_name'));
  return rows.map(r => {
    const latest = [...(r.memberships || [])].sort((a, b) => (b.paid_until || '').localeCompare(a.paid_until || ''))[0];
    return { id: r.id, full_name: r.full_name, is_admin: !!r.is_admin, fleet: r.fleet?.name || '', tier: latest?.tier || '', season: latest?.season || null, paid_until: latest?.paid_until || null, active: !!latest && latest.paid_until >= todayStr() };
  });
}
export async function recordManualPayment({ userId, tier, season, amountCents }) {
  return ok(await sb.from('memberships').insert({ user_id: userId, tier, season, paid_until: `${season}-12-31`, amount_cents: amountCents ?? null, source: 'manual' }).select().single());
}
