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

test('default score (bar 2 by Ellie): four meetings, padded bars', () => {
  const P = parseScore('by: S E\nS: H3 R1 H3 | H2 R1 H5\nE: R1 H3 R1 H3 | H1 R2 H5');
  assert.equal(P.total, 16);
  assert.deepEqual(P.author, ['S', 'E']);
  assert.deepEqual(P.hands.S, [[0, 3], [4, 7], [8, 10], [11, 16]]);
  // E's bar-1 tail hold merges with bar-2's H1 across the bar boundary
  assert.deepEqual(P.hands.E, [[1, 4], [5, 9], [11, 16]]);
  assert.deepEqual(P.meetings, [[1, 3], [5, 7], [8, 9], [11, 16]]);
});

test('headless performance lands every meeting', () => {
  const r = runScore('by: S E\nS: H3 R1 H3 | H2 R1 H5\nE: R1 H3 R1 H3 | H1 R2 H5');
  assert.equal(r.landed, 4);
});

test('adjacent holds merge; non-score lines ignored; by cycles', () => {
  const P = parseScore('by: E\nS: H3 H2\nE: H4\nhello world');
  assert.deepEqual(P.hands.S, [[0, 5]]);
  assert.deepEqual(P.hands.E, [[0, 4]]);
  assert.equal(P.bars.length, 1);
  assert.deepEqual(P.author, ['E']);
});
