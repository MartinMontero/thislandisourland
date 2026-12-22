import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { build, compact, check } from '../scripts/build-results.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('the results index passes its checks and matches the published file', () => {
  const { js, problems, count } = build();
  assert.deepEqual(problems, []);
  assert.equal(count >= 506, true);
  assert.equal(fs.readFileSync(path.join(root, 'dist/js/data-results.js'), 'utf8'), js, 'run node scripts/build-results.mjs');
});

test('the published index has 435 House seats, one record per race, and the final chamber totals', () => {
  const ctx = { window: { MOSAIC: {} } };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(root, 'dist/js/data-results.js'), 'utf8'), ctx);
  const R = ctx.window.MOSAIC.results;
  const house = R.records.filter((r) => r.o === 'house');
  assert.equal(house.length, 435);
  assert.equal(new Set(R.records.map((r) => r.id)).size, R.records.length);
  assert.equal(R.summary.house.won.D, 260);
  assert.equal(R.summary.house.won.R, 175);
  assert.equal(R.records.filter((r) => r.o === 'senate').length, 35);
  assert.equal(R.records.filter((r) => r.o === 'governor').length, 36);
});

test('the banned name is caught anywhere in a record', () => {
  const r = compact({ id: 'house-xx-01', office: 'house', state: 'FL', district: '1', winner: 'A Person', party: 'R',
    result: { source: 'https://example.org/r' }, notes: 'Previously held by ' + ['Don', 'alds'].join('') });
  const problems = check([r]);
  assert.ok(problems.some((p) => p.startsWith('banned name')));
});

test('quotes over 15 words and unsourced results are rejected', () => {
  const r = compact({ id: 'senate-xx', office: 'senate', state: 'TX', winner: 'A Person', party: 'D', result: {},
    speech: { kind: 'video', url: 'https://example.org/v', quote: 'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen', quote_source: 'https://example.org/v' } });
  const problems = check([r]);
  assert.ok(problems.some((p) => p.includes('quote over 15 words')));
  assert.ok(problems.some((p) => p.includes('no source')));
});

test('non-https links are dropped from records', () => {
  const r = compact({ id: 'house-xx-02', office: 'house', state: 'TX', district: '2', winner: 'A', party: 'D',
    result: { source: 'javascript:alert(1)' }, sources: ['http://example.org', 'https://example.org/ok'] });
  assert.equal(r.r.src, null);
  assert.deepEqual(r.src, ['https://example.org/ok']);
});
