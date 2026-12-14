// In-memory stand-in for js/api.js, swapped in by tests/preview.html via an import map.
// Role: ?as=anon|user|member|admin in the page URL, else localStorage 'mock-role', else anon.
import { ROOT } from '../js/lib/dom.js';
import { SCHEDULE_CSV_URL } from '../js/config.js';
import { parseScheduleCsv } from '../js/lib/schedule.js';

// ?real loads the posts scraped from 505.ca and the live schedule sheet instead of the sample posts and events.
const REAL = new URLSearchParams(location.search).has('real');

export const isConfigured = true;
export const SEASON = new Date().getFullYear();
export const normSail = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');

const ROLES = { anon: null, user: 'u1', member: 'u2', admin: 'u3' };
const role = () => { const r = new URLSearchParams(location.search).get('as') || localStorage.getItem('mock-role') || 'anon'; return r in ROLES ? r : 'anon'; };
const me = () => ROLES[role()];
const needUser = () => { if (!me()) throw new Error('Please sign in first.'); return me(); };

const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const svg = (a, b, t) => 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="800" height="500" fill="url(#g)"/><path d="M380 80 L380 360 L560 360 Z" fill="#fff" opacity=".85"/><path d="M360 120 L360 360 L240 360 Z" fill="#fff" opacity=".6"/><text x="30" y="470" font-size="40" fill="#fff" font-family="sans-serif">${t}</text></svg>`);
export const publicUrl = (bucket, path) => !path ? '' : /^(data:|http)/.test(path) ? path : path.startsWith('content/') || path.startsWith('assets/') ? ROOT + path : path;

const fleets = [
  { id: 1, slug: 'ontario', name: 'Ontario Fleet', region: 'Ontario', description: 'Lake Ontario and Georgian Bay. Weekly club racing and spring clinics.', captain_name: 'Jordan Ellery', contact_email: 'ontario@example.com' },
  { id: 2, slug: 'quebec', name: 'Quebec Fleet', region: 'Quebec', description: 'Saint Lawrence river racing.', captain_name: null, contact_email: null },
  { id: 3, slug: 'bc', name: 'BC / Pacific Fleet', region: 'British Columbia', description: 'Strong breeze and big tides.', captain_name: 'Casey Brandt', contact_email: 'bc@example.com' }
];
const profiles = [
  { id: 'u1', full_name: 'Riley Sandoval', is_admin: false, home_fleet_id: 1, birth_date: null, phone: null, email: 'riley@example.com' },
  { id: 'u2', full_name: 'Alex Marlowe', is_admin: false, home_fleet_id: 1, birth_date: '1990-04-02', phone: null, email: 'alex@example.com' },
  { id: 'u3', full_name: 'Jordan Ellery', is_admin: true, home_fleet_id: 1, birth_date: '1985-09-17', phone: null, email: 'jordan@example.com' },
  { id: 'u4', full_name: 'Casey Brandt', is_admin: false, home_fleet_id: 3, birth_date: '1992-01-01', phone: null, email: 'casey@example.com' }
];
const tiers = [
  { code: 'full', name: 'Full', description: 'Skippers and regular crew.', price_cents: 8500, sort: 1, stripe_payment_link: 'https://buy.stripe.com/test_full' },
  { code: 'crew', name: 'Crew', description: 'Crew-only members.', price_cents: 4500, sort: 2, stripe_payment_link: 'https://buy.stripe.com/test_crew?locale=en' },
  { code: 'youth', name: 'Youth', description: 'Under 25.', price_cents: 2500, sort: 3, stripe_payment_link: null }
];
let memberships = [{ id: 1, user_id: 'u2', tier: 'full', season: SEASON, paid_until: `${SEASON}-12-31`, amount_cents: 8500, source: 'stripe' }, { id: 2, user_id: 'u3', tier: 'full', season: SEASON, paid_until: `${SEASON}-12-31`, amount_cents: 8500, source: 'manual' }];
let events = [
  { id: 1, title: 'Frostbite Series Finale', starts_on: day(-40), ends_on: null, date_label: null, venue: 'Port Serenity YC', area: 'ON', region: 'ca', fleet_id: 1, tentative: false, note: null, url: null },
  { id: 2, title: 'Great Lakes Spring Open', starts_on: day(12), ends_on: day(13), date_label: null, venue: 'Port Serenity Yacht Club', area: 'Ontario', region: 'ca', fleet_id: 1, tentative: false, note: 'Notice of race to be posted.', url: 'https://example.com/nor' },
  { id: 3, title: 'North American Championship', starts_on: day(60), ends_on: day(64), date_label: null, venue: 'Lake Michigan', area: 'USA', region: 'na', fleet_id: null, tentative: true, note: null, url: null },
  { id: 4, title: 'Pacific Coast Champs', starts_on: day(75), ends_on: day(76), date_label: null, venue: 'Strait of Georgia', area: 'BC', region: 'ca', fleet_id: 3, tentative: false, note: null, url: null },
  { id: 5, title: 'World Championship', starts_on: day(200), ends_on: day(207), date_label: null, venue: 'To be confirmed', area: 'Europe', region: 'world', fleet_id: null, tentative: true, note: 'Venue and dates tentative.', url: null },
  { id: 6, title: 'Fall Series', starts_on: null, ends_on: null, date_label: 'Autumn', venue: 'Lac Saint-Pierre', area: 'QC', region: 'ca', fleet_id: 2, tentative: true, note: null, url: null }
];
const pic = (n, a, b) => svg(a, b, n);
const posts = [
  { id: 1, slug: 'light-air-heavy-smiles-ab12c', title: 'Light Air, Heavy Smiles at the Great Lakes Open', excerpt: 'Fourteen boats, three races on a fickle Saturday, and a thrilling final beat on Sunday.', body_md: `Fourteen boats lined up on Saturday under a hazy sky.\n\n## Day one\nEarly races rewarded **patience**. The left side paid off in race one.\n\n![Fleet at the start](${pic('start', '#0B1B2B', '#14C4C9')})\n\n## Thanks\n- Host club volunteers\n- The race committee\n\n<script>window.__xss=1</script><a href="javascript:window.__xss=1" onclick="window.__xss=1">bad link</a>`, cover_path: 'assets/hero-505ca.png', author_name: 'Alex Marlowe', published_at: new Date(Date.now() - 2 * 864e5).toISOString(), source_url: null },
  ...['Pacific Coast Champs: Big Breeze', 'Atlantic Fleet Spring Clinic', 'Quebec Season Recap', 'Rule Change Summary', 'Crew Wanted: Finding a Partner', 'Measurement Day Notes', 'Winter Dryland Sessions'].map((t, i) => ({ id: i + 2, slug: 'post-' + (i + 2), title: t, excerpt: 'A short summary of this post for the news list.', body_md: 'Body text.', cover_path: i % 2 ? '' : pic(t.slice(0, 12), '#122A40', '#0A7F86'), author_name: 'Class Committee', published_at: new Date(Date.now() - (i + 5) * 864e5).toISOString(), source_url: null }))
];
if (REAL) posts.splice(0, posts.length, ...(await (await fetch(ROOT + 'scripts/scrape/output/posts.json')).json()).map((p, i) => ({ id: i + 1, author_id: null, ...p })));
let boats = [
  { id: 1, sail_number: '9412', name: 'Blue Heron', builder: 'Rondar', year_built: 2012, hull_colour: 'White', notes: 'Two suits of sails.', created_by: 'u1' },
  { id: 2, sail_number: '9188', name: null, builder: 'Ovington', year_built: 2004, hull_colour: 'Yellow', notes: null, created_by: 'u2' },
  { id: 3, sail_number: '9420', name: 'Gull', builder: 'Parker', year_built: 1998, hull_colour: null, notes: null, created_by: 'u4' },
  { id: 4, sail_number: '8730', name: null, builder: 'Rondar', year_built: 2019, hull_colour: null, notes: null, created_by: 'u3' }
];
let owners = [{ boat_id: 1, user_id: 'u1' }, { boat_id: 2, user_id: 'u2' }, { boat_id: 3, user_id: 'u4' }, { boat_id: 4, user_id: 'u3' }];
let photos = [
  { id: 1, boat_id: 1, classified_id: 1, file_path: 'assets/hero-505ca.png', caption: 'On the water', uploaded_by: 'u1', created_at: day(-3) },
  { id: 2, boat_id: 1, classified_id: 1, file_path: pic('9412 deck', '#1B3A57', '#14C4C9'), caption: null, uploaded_by: 'u1', created_at: day(-4) },
  { id: 3, boat_id: 1, classified_id: null, file_path: pic('9412 hull', '#0B1B2B', '#0A7F86'), caption: 'Hull', uploaded_by: 'u1', created_at: day(-5) },
  { id: 4, boat_id: 2, classified_id: null, file_path: pic('9188', '#122A40', '#14C4C9'), caption: null, uploaded_by: 'u2', created_at: day(-6) },
  { id: 5, boat_id: 3, classified_id: 2, file_path: pic('9420', '#0A7F86', '#0B1B2B'), caption: null, uploaded_by: 'u4', created_at: day(-7) }
];
let certs = [
  { id: 1, boat_id: 1, file_path: 'assets/hero-505ca.png', issued_on: '2024-05-01', measurer: 'Pat Measurer', uploaded_by: 'u1', created_at: day(-100) },
  { id: 2, boat_id: 1, file_path: 'assets/hero-505ca.png', issued_on: '2019-05-01', measurer: null, uploaded_by: 'u1', created_at: day(-900) }
];
let classifieds = [
  { id: 1, boat_id: 1, seller_id: 'u1', title: 'Race-ready Rondar with two suits of sails', price_cents: 1450000, location: 'Port Serenity, ON', description: 'Well-kept hull with fresh rigging.\nOpen to offers.', contact_email: 'riley@example.com', contact_phone: '(555) 010-0142', status: 'active', created_at: day(-3) },
  { id: 2, boat_id: 3, seller_id: 'u4', title: 'Parker project boat', price_cents: 420000, location: 'Vancouver, BC', description: 'Needs work.', contact_email: 'casey@example.com', contact_phone: null, status: 'active', created_at: day(-8) },
  { id: 3, boat_id: 4, seller_id: 'u3', title: 'Old listing', price_cents: 900000, location: 'Halifax, NS', description: '', contact_email: 'j@example.com', contact_phone: null, status: 'sold', created_at: day(-30) }
];
let nid = 100;
const delay = () => new Promise(r => setTimeout(r, 15));
const prof = id => profiles.find(p => p.id === id);
const fleetOf = p => fleets.find(f => f.id === p?.home_fleet_id) || null;
const active = uid => memberships.some(m => m.user_id === uid && m.paid_until >= day(0));
const purl = p => publicUrl('', p.file_path);
const boatBy = id => boats.find(b => b.id === id);

/* auth */
export async function getSession() { await delay(); const id = me(); return id ? { user: { id, email: prof(id).email } } : null; }
export const onAuthChange = () => () => {};
export const signInWithGoogle = async () => {};
export const signInWithEmail = async () => { throw new Error('Mock API: use ?as=user|member|admin'); };
export const signUp = async () => ({ needsConfirm: true });
export const signOut = async () => { localStorage.setItem('mock-role', 'anon'); };
export const resetPassword = async () => {};
export const updatePassword = async () => {};

/* profile */
export async function getProfile(id) { await delay(); const p = prof(id); return p && { ...p, fleet: fleetOf(p) }; }
export async function updateProfile(id, v) { Object.assign(prof(id), { full_name: v.full_name, home_fleet_id: v.home_fleet_id ? +v.home_fleet_id : null, birth_date: v.birth_date || null }); }

/* events */
export async function listEvents() { if (REAL) return parseScheduleCsv(await (await fetch(SCHEDULE_CSV_URL, { cache: 'no-cache' })).text()); await delay(); return [...events].sort((a, b) => (a.starts_on || '9').localeCompare(b.starts_on || '9')).map(e => ({ ...e, fleet: fleets.find(f => f.id === e.fleet_id) || null })); }

/* posts */
const cover = p => ({ ...p, cover_url: publicUrl('', p.cover_path) });
export async function listPosts({ page = 1, pageSize = 6 } = {}) { await delay(); const s = [...posts].sort((a, b) => b.published_at.localeCompare(a.published_at)); return { items: s.slice((page - 1) * pageSize, page * pageSize).map(cover), total: s.length }; }
export async function getPost(slug) { await delay(); const p = posts.find(x => x.slug === slug); return p ? cover(p) : null; }
export async function createPost({ title, body, authorName }) { const u = needUser(); const p = { id: nid++, slug: `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-x${nid}`, title, excerpt: body.slice(0, 120), body_md: body, cover_path: '', author_name: authorName, author_id: u, published_at: new Date().toISOString() }; posts.unshift(p); return p; }

/* boats */
export async function listBoats() { await delay(); return [...boats].sort((a, b) => a.sail_number.localeCompare(b.sail_number)); }
export async function searchBoats(prefix) { await delay(); const p = normSail(prefix); return p ? boats.filter(b => b.sail_number.startsWith(p)) : []; }
export async function recentPhotos(limit = 8) { await delay(); return [...photos].sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, limit).map(p => ({ ...p, sail_number: boatBy(p.boat_id).sail_number, url: purl(p) })); }
export async function getBoat(sail) {
  await delay();
  const b = boats.find(x => x.sail_number === normSail(sail));
  if (!b) return null;
  const os = owners.filter(o => o.boat_id === b.id).map(o => { const p = prof(o.user_id); return { id: p.id, full_name: p.full_name, fleet: fleetOf(p) }; });
  const cl = classifieds.find(c => c.boat_id === b.id && c.status === 'active');
  return { ...b, owners: os, photos: photos.filter(p => p.boat_id === b.id).map(p => ({ ...p, url: purl(p) })), certificates: certs.filter(c => c.boat_id === b.id).sort((x, y) => (y.issued_on || '').localeCompare(x.issued_on || '')).map(c => ({ ...c, url: purl(c) })), classified: cl ? { id: cl.id, title: cl.title, price_cents: cl.price_cents } : null };
}
export async function createBoat(v) { const u = needUser(); const b = { id: nid++, sail_number: normSail(v.sail_number), name: v.name || null, builder: v.builder || null, year_built: v.year_built || null, hull_colour: null, notes: null, created_by: u }; boats.push(b); owners.push({ boat_id: b.id, user_id: u }); return b; }
export async function updateBoat(id, v) { Object.assign(boatBy(id), v); return boatBy(id); }
export async function claimBoat(id) { const u = needUser(); if (owners.some(o => o.boat_id === id && o.user_id === u)) throw new Error('duplicate key'); owners.push({ boat_id: id, user_id: u }); }
export async function unclaimBoat(id) { const u = needUser(); owners = owners.filter(o => !(o.boat_id === id && o.user_id === u)); }
export async function myBoats() { await delay(); const u = needUser(); return owners.filter(o => o.user_id === u).map(o => boatBy(o.boat_id)); }
export async function claimOrCreateBoat(sail, details = {}) { const e = boats.find(b => b.sail_number === normSail(sail)); if (e) { await claimBoat(e.id).catch(() => {}); return { boat: e, created: false }; } return { boat: await createBoat({ ...details, sail_number: sail }), created: true }; }
export async function uploadBoatPhoto(boatId, file, { caption, classifiedId } = {}) { const p = { id: nid++, boat_id: boatId, classified_id: classifiedId || null, file_path: pic('new', '#14C4C9', '#0B1B2B'), caption: caption || null, uploaded_by: needUser(), created_at: day(0) }; photos.unshift(p); return p; }
export async function deleteBoatPhoto(p) { photos = photos.filter(x => x.id !== p.id); }
export async function uploadCertificate(boatId, file, { issuedOn, measurer } = {}) { if (file.size > 10 * 1024 * 1024) throw new Error('Certificate must be 10 MB or smaller.'); const c = { id: nid++, boat_id: boatId, file_path: 'assets/hero-505ca.png', issued_on: issuedOn || null, measurer: measurer || null, uploaded_by: needUser(), created_at: day(0) }; certs.push(c); return c; }
export async function deleteBoat(b) { if (role() !== 'admin') throw new Error('Only admins can delete boats.'); boats = boats.filter(x => x.id !== b.id); owners = owners.filter(o => o.boat_id !== b.id); photos = photos.filter(p => p.boat_id !== b.id); certs = certs.filter(c => c.boat_id !== b.id); classifieds = classifieds.filter(c => c.boat_id !== b.id); }
export async function deleteCertificate(c) { certs = certs.filter(x => x.id !== c.id); }

/* classifieds */
const cl = c => ({ ...c, boat: boatBy(c.boat_id), seller: (({ id, full_name }) => ({ id, full_name }))(prof(c.seller_id)) });
export async function listClassifieds({ filters = {}, limit } = {}) {
  await delay();
  let r = classifieds.filter(c => c.status === 'active').map(cl);
  if (filters.minPrice) r = r.filter(c => c.price_cents >= filters.minPrice * 100);
  if (filters.maxPrice) r = r.filter(c => c.price_cents <= filters.maxPrice * 100);
  if (filters.location) r = r.filter(c => (c.location || '').toLowerCase().includes(filters.location.toLowerCase()));
  if (filters.builder) r = r.filter(c => (c.boat.builder || '').toLowerCase().includes(filters.builder.toLowerCase()));
  r = r.map(c => { const ps = photos.filter(p => p.boat_id === c.boat_id); const p = ps.find(x => x.classified_id === c.id) || ps[0]; return { ...c, cover_url: p ? purl(p) : '' }; });
  return limit ? r.slice(0, limit) : r;
}
export async function getClassified(id) {
  await delay();
  const c = classifieds.find(x => x.id === +id);
  if (!c) return null;
  let ps = photos.filter(p => p.classified_id === c.id);
  if (!ps.length) ps = photos.filter(p => p.boat_id === c.boat_id);
  return { ...cl(c), photos: ps.map(p => ({ ...p, url: purl(p) })) };
}
export async function createClassified({ boatId, title, priceCents, location, description, contactEmail, contactPhone }) { const c = { id: nid++, boat_id: boatId, seller_id: needUser(), title, price_cents: priceCents, location, description, contact_email: contactEmail, contact_phone: contactPhone, status: 'active', created_at: day(0) }; classifieds.unshift(c); return c; }
export async function updateClassified(id, patch) { Object.assign(classifieds.find(c => c.id === +id), patch); }

/* fleets */
export async function listFleets() { await delay(); return fleets; }
export async function getFleet(slug) { await delay(); return fleets.find(f => f.slug === slug) || null; }
export async function fleetBoats(fid) { await delay(); const ids = profiles.filter(p => p.home_fleet_id === fid).map(p => p.id); return [...new Set(owners.filter(o => ids.includes(o.user_id)).map(o => o.boat_id))].map(boatBy).sort((a, b) => a.sail_number.localeCompare(b.sail_number)); }
export async function fleetMembers(fid) { await delay(); const u = me(); if (!u || !(active(u) || prof(u).is_admin)) return []; return profiles.filter(p => p.home_fleet_id === fid).map(p => ({ full_name: p.full_name, boats: owners.filter(o => o.user_id === p.id).map(o => boatBy(o.boat_id).sail_number), is_member: active(p.id) })); }

/* membership */
export async function listTiers() { await delay(); return tiers; }
export async function myMemberships() { await delay(); return memberships.filter(m => m.user_id === needUser()); }
export async function isMember(id) { return active(id); }

/* admin */
export async function listAllMembers() { await delay(); return profiles.map(p => { const m = memberships.filter(x => x.user_id === p.id).sort((a, b) => b.paid_until.localeCompare(a.paid_until))[0]; return { id: p.id, full_name: p.full_name, is_admin: !!p.is_admin, fleet: fleetOf(p)?.name || '', tier: m?.tier || '', season: m?.season || null, paid_until: m?.paid_until || null, active: !!m && m.paid_until >= day(0) }; }); }
export async function setAdmin(userId, isAdmin) { await delay(); if (!prof(needUser()).is_admin) throw new Error('Not allowed'); prof(userId).is_admin = isAdmin; }
export async function recordManualPayment({ userId, tier, season, amountCents }) { memberships.push({ id: nid++, user_id: userId, tier, season, paid_until: `${season}-12-31`, amount_cents: amountCents, source: 'manual' }); }
