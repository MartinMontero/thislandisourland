// Regenerates dist/js/data-results.js (the "Every winner" index) from data/results-2026/*.json.
// Each input file is one research group's records, written to the brief in
// research/results-brief-2026-12-21.md. The script checks the set is complete and safe to publish:
// 435 House seats, one record per race, every result sourced, and the site's banned name absent.
//
//   node scripts/build-results.mjs           # write dist/js/data-results.js
//   node scripts/build-results.mjs --check   # exit 1 if the file is out of date or a check fails
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'data', 'results-2026');
const outFile = path.join(root, 'dist', 'js', 'data-results.js');

// Standing editorial order: this name never appears on the site.
export const BANNED = [new RegExp(['don', 'alds'].join(''), 'i')];

export const STATES = {
  AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California', CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware',
  FL: 'Florida', GA: 'Georgia', HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa', KS: 'Kansas', KY: 'Kentucky',
  LA: 'Louisiana', ME: 'Maine', MD: 'Maryland', MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri',
  MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York',
  NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio', OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island',
  SC: 'South Carolina', SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont', VA: 'Virginia', WA: 'Washington',
  WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming', DC: 'District of Columbia', GU: 'Guam', VI: 'U.S. Virgin Islands',
  AS: 'American Samoa', MP: 'Northern Mariana Islands'
};

const OFFICE_ORDER = { governor: 0, senate: 1, house: 2, delegate: 3 };

export function load(dir = srcDir) {
  const records = [];
  const gaps = [];
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json') && !x.includes('partial')).sort()) {
    const g = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    for (const r of g.records) records.push(r);
    for (const x of g.gaps || []) gaps.push({ group: g.group, text: x });
  }
  return { records, gaps };
}

const clean = (s) => (s == null ? null : String(s).trim() || null);
const num = (x) => (typeof x === 'number' && isFinite(x) ? x : null);
const httpsOnly = (u) => (typeof u === 'string' && /^https:\/\/[^\s"'<>]+$/.test(u) ? u : null);

export function compact(r) {
  const sp = r.speech || {};
  const res = r.result || {};
  const speechKind = clean(sp.kind) || 'none found';
  return {
    id: r.id,
    o: r.office,
    st: r.state,
    d: r.district == null ? null : String(r.district),
    n: clean(r.winner),
    p: clean(r.party),
    inc: !!r.incumbent,
    ch: clean(r.change) || 'hold',
    nm: !!r.new_member,
    prev: clean(r.previous_holder),
    ru: clean(r.runner_up),
    r: {
      w: num(res.winner_pct), ru: num(res.runner_up_pct), wv: num(res.winner_votes), rv: num(res.runner_up_votes),
      s: ['certified', 'official'].includes(res.status) ? res.status : 'unofficial', a: clean(res.as_of), src: httpsOnly(res.source)
    },
    sc: clean(r.special_circumstances),
    sp: speechKind === 'none found' && !httpsOnly(sp.url) ? null : {
      k: speechKind, u: httpsOnly(sp.url), dt: clean(sp.date),
      q: sp.quote && httpsOnly(sp.quote_source) ? clean(sp.quote) : null, qs: httpsOnly(sp.quote_source)
    },
    pr: (r.proposals || []).filter((x) => x && clean(x.text) && httpsOnly(x.source)).map((x) => ({ t: clean(x.text), s: x.source })),
    th: (r.themes || []).filter(Boolean),
    fit: clean(r.fit),
    fi: (r.firsts || []).filter((x) => x && clean(x.text)).map((x) => ({ t: clean(x.text), s: httpsOnly(x.source) })),
    sx: !!r.searched,
    t: r.tier === 1 ? 1 : 2,
    prof: !!r.profiled_on_site,
    v: ['confirmed', 'reported'].includes(r.verification) ? r.verification : 'not_confirmed',
    src: [...new Set((r.sources || []).map(httpsOnly).filter(Boolean))],
    nt: clean(r.notes)
  };
}

export function check(records) {
  const problems = [];
  const ids = new Set();
  for (const r of records) {
    if (ids.has(r.id)) problems.push(`duplicate id ${r.id}`);
    ids.add(r.id);
    if (!STATES[r.st]) problems.push(`${r.id}: unknown state ${r.st}`);
    if (!r.n) problems.push(`${r.id}: no winner`);
    if (!r.r.src && !r.src.length) problems.push(`${r.id}: result has no source`);
    if (r.sp && r.sp.q && r.sp.q.split(/\s+/).length > 15) problems.push(`${r.id}: quote over 15 words`);
  }
  const house = records.filter((r) => r.o === 'house');
  if (house.length !== 435) problems.push(`expected 435 House records, found ${house.length}`);
  const text = JSON.stringify(records);
  for (const re of BANNED) if (re.test(text)) problems.push(`banned name found (${re})`);
  return problems;
}

export function summarize(records) {
  const tally = (o) => {
    const t = {};
    for (const r of records.filter((x) => x.o === o)) t[r.p] = (t[r.p] || 0) + 1;
    return t;
  };
  const flips = (o) => {
    const f = { toD: 0, toR: 0, other: 0 };
    for (const r of records.filter((x) => x.o === o)) {
      if (r.ch === 'flip-to-D') f.toD++; else if (r.ch === 'flip-to-R') f.toR++; else if (r.ch === 'other') f.other++;
    }
    return f;
  };
  return {
    house: { won: tally('house'), flips: flips('house') },
    senate: { won: tally('senate'), flips: flips('senate') },
    governor: { won: tally('governor'), flips: flips('governor') },
    newMembers: records.filter((r) => r.nm && (r.o === 'house' || r.o === 'senate')).length,
    withSpeech: records.filter((r) => r.sp).length,
    withProposals: records.filter((r) => r.pr.length).length,
    confirmed: records.filter((r) => r.v === 'confirmed').length,
    certified: records.filter((r) => r.r.s === 'certified').length
  };
}

export function build(dir = srcDir) {
  const { records } = load(dir);
  const out = records.map(compact).sort((a, b) =>
    STATES[a.st].localeCompare(STATES[b.st]) || OFFICE_ORDER[a.o] - OFFICE_ORDER[b.o] ||
    (parseInt(a.d, 10) || 0) - (parseInt(b.d, 10) || 0) || a.id.localeCompare(b.id));
  const problems = check(out);
  const payload = { checked: '2026-12-21', states: STATES, summary: summarize(out), records: out };
  const js = '/* Every 2026 winner: one record per race (governor, U.S. Senate, U.S. House, non-voting delegates).\n' +
    '   Generated by scripts/build-results.mjs from data/results-2026/*.json. Do not edit by hand.\n' +
    '   Loaded only when the "Every winner" section opens. */\n' +
    '(function (M) {\n  M.results = ' + JSON.stringify(payload) + ';\n})(window.MOSAIC);\n';
  return { js, problems, count: out.length };
}

function main() {
  const { js, problems, count } = build();
  if (problems.length) {
    console.error('Results data failed its checks:\n- ' + problems.join('\n- '));
    process.exit(1);
  }
  if (process.argv[2] === '--check') {
    const cur = fs.existsSync(outFile) ? fs.readFileSync(outFile, 'utf8') : '';
    if (cur !== js) { console.error('dist/js/data-results.js is out of date; run node scripts/build-results.mjs'); process.exit(1); }
    console.log('data-results.js is current (' + count + ' records)');
    return;
  }
  fs.writeFileSync(outFile, js);
  console.log('wrote dist/js/data-results.js with', count, 'records');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
