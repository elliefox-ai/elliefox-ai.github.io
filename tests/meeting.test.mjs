// Meeting page: parser and headless landing logic, verified against the
// grammar Sill defined (v0.1) and Answer-family behavior. The page script
// is extracted and run in node; window stays undefined so only the pure
// section executes.
import { readFileSync } from 'fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../meeting.html', import.meta.url), 'utf8');
const src = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const mod = { exports: {} };
new Function('window', 'module', 'exports', src)(undefined, mod, mod.exports);
const { parseScore, runScore } = mod.exports;

test('Sill bar 1: two meetings, author S', () => {
  const P = parseScore('by: S\nS: H3 R1 H3\nE: R1 H3 R1 H3');
  assert.deepEqual(P.meetings, [[1, 3], [5, 7]]);
  assert.deepEqual(P.author, ['S']);
  assert.equal(P.total, 8);
});

test('three-bar score (bar 3 by Sill): tie across barline + 0.9s edge meeting', () => {
  const P = parseScore('by: S E\nS: H3 R1 H3 | H2 R1 H5 | H2 R3 H0.9 R2.1\nE: R1 H3 R1 H3 | H1 R2 H5 | H3 R2 H0.9 R2.1');
  assert.equal(P.total, 24);
  assert.deepEqual(P.author, ['S', 'E', 'S']);
  // E's bar-2 five-second hold ties into bar 3: merged [11,19]; S into [11,18].
  assert.deepEqual(P.hands.S, [[0, 3], [4, 7], [8, 10], [11, 18], [21, 21.9]]);
  assert.deepEqual(P.hands.E, [[1, 4], [5, 9], [11, 19], [21, 21.9]]);
  // The seven-second meeting neither author wrote alone, then the edge meeting.
  assert.deepEqual(P.meetings, [[1, 3], [5, 7], [8, 9], [11, 18], [21, 21.9]]);
});

test('headless performance lands every meeting incl. the 0.9s edge (deterministic)', () => {
  for (const seed of [1, 2, 7, 42]) {
    const r = runScore('by: S E\nS: H3 R1 H3 | H2 R1 H5 | H2 R3 H0.9 R2.1\nE: R1 H3 R1 H3 | H1 R2 H5 | H3 R2 H0.9 R2.1', seed);
    assert.equal(r.landed, 5, `seed ${seed}`);
  }
});

test('adjacent holds merge; non-score lines ignored; by cycles', () => {
  const P = parseScore('by: E\nS: H3 H2\nE: H4\nhello world');
  assert.deepEqual(P.hands.S, [[0, 5]]);
  assert.deepEqual(P.hands.E, [[0, 4]]);
  assert.equal(P.bars.length, 1);
  assert.deepEqual(P.author, ['E']);
});
