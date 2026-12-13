// Unit check for js/lib/schedule.js against a saved copy of the real sheet CSV.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { parseScheduleCsv, parseCsv } from '../../js/lib/schedule.js';

const csv = fs.readFileSync(fileURLToPath(new URL('../fixtures/schedule.csv', import.meta.url)), 'utf8');
const ev = parseScheduleCsv(csv);
const by = t => ev.find(e => e.title.includes(t));

const expected = parseCsv(csv).slice(2).filter(r => r[3] && r[3].trim()).length;
assert.equal(ev.length, expected, 'one event per sheet row with an event name');

const party = by('Christmas Party');
assert.equal(party.date_label, 'December');
assert.equal(party.starts_on, '2025-12-01');

const manning = by('Manning');
assert.equal(manning.starts_on, '2026-02-28');
assert.equal(manning.ends_on, '2026-03-01');

assert.equal(by('World Championship').region, 'world');
assert.equal(by('Canadian Championship').region, 'ca');
assert.equal(by('Florida Midwinters').region, 'na');
assert.equal(by('Florida Midwinters').venue, 'Clearwater Community Sailing Center, Clearwater Beach, Florida');
assert.equal(by('Race Week').tentative, true);
assert.equal(by('Gorge').tentative, true);
const tbd = by('University Team');
assert.equal(tbd.starts_on, null);
assert.equal(tbd.date_label, 'TBD');
assert.equal(tbd.tentative, true);
assert.equal(by('Wickford').ends_on, '2026-06-07');

assert.deepEqual(parseCsv('a,"b,c","d ""e""\nf"\n'), [['a', 'b,c', 'd "e"\nf']]);
console.log(`schedule-parse: ${ev.length} events ok`);
