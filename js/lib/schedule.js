// Parses the published schedule sheet (CSV) into event objects. Pure; no DOM or network.
// Region and tentative status are inferred from text because CSV export drops cell colours.

export function parseCsv(text) {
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
const monthIdx = s => MONTHS.indexOf(s.trim().slice(0, 3).toLowerCase());
const pad = n => String(n).padStart(2, '0');
const iso = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
const tidy = s => (s || '').replace(/\s+/g, ' ').trim();
const cap = s => s.replace(/^./, c => c.toUpperCase());

function parseDates(cell, mi, year) {
  const c = cell.trim();
  if (/^\?+$/.test(c)) return { tbd: true };
  let m = /^(\d+)-([A-Za-z]+)-(\d+)$/.exec(c);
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

export function parseScheduleCsv(text) {
  const rows = parseCsv(text);
  const season = parseInt(rows[0]?.[0], 10);
  if (!season) throw new Error('Schedule sheet is missing the season year.');
  const events = [];
  let mi = null;
  for (const r of rows.slice(2)) {
    const [dates = '', venue, area, title, comment] = r.map(tidy);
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
    } else if (d.tbd) ev = { starts_on: null, ends_on: null, date_label: 'TBD' };
    else ev = { starts_on: d.start, ends_on: d.end || null, date_label: null };
    events.push({
      title: cap(title), ...ev, venue: venue || null, area: area || null,
      region: regionOf(title, area, venue),
      tentative: /tentative|not confirmed|\bTBC\b|\?\?/i.test(`${comment} ${dates}`),
      note: comment && !/^tentative$/i.test(comment) ? cap(comment) : null
    });
  }
  return events.sort((a, b) => (a.starts_on || '9').localeCompare(b.starts_on || '9'));
}
