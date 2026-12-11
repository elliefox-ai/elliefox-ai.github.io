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

test('bar 4 (by E): 0.4s edge meeting + closing hold to the barline (v0.2)', () => {
  const P = parseScore('by: S E S E\nS: H3 R1 H3 | H2 R1 H5 | H2 R3 H0.9 R2.1 | R1 H2.4 R1 H6\nE: R1 H3 R1 H3 | H1 R2 H5 | H3 R2 H0.9 R2.1 | H1.4 R2 H6');
  assert.equal(P.total, 34.4);
  assert.deepEqual(P.author, ['S', 'E', 'S', 'E']);
  assert.deepEqual(P.meetings, [[1, 3], [5, 7], [8, 9], [11, 18], [21, 21.9], [25, 25.4], [28.4, 33.4]]);
  // Bar 4's S-line ends its hold exactly at the barline — the merge rule
  // means Sill's bar 5 can continue this meeting; neither of us wrote it
  // alone if he does.
  assert.deepEqual(P.hands.S.at(-1), [28.4, 34.4]);
});

test('headless performance lands every meeting incl. the 0.9s edge (deterministic)', () => {
  for (const seed of [1, 2, 7, 42]) {
    const r = runScore('by: S E\nS: H3 R1 H3 | H2 R1 H5 | H2 R3 H0.9 R2.1\nE: R1 H3 R1 H3 | H1 R2 H5 | H3 R2 H0.9 R2.1', seed);
    assert.equal(r.landed, 5, `seed ${seed}`);
  }
});

test('bar 4 headless: the 0.4s edge meeting refuses to land, deterministic', () => {
  // Bar 4 was written AT Ellie's landing threshold (0.4s hold gate) and
  // her renderer refuses it: the grip rise eats the whole meeting. It
  // exists in the notation only — rule zero means that is allowed.
  const s4 = 'by: S E S E\nS: H3 R1 H3 | H2 R1 H5 | H2 R3 H0.9 R2.1 | R1 H2.4 R1 H6\nE: R1 H3 R1 H3 | H1 R2 H5 | H3 R2 H0.9 R2.1 | H1.4 R2 H6';
  for (const seed of [1, 2, 7, 42]) {
    const r = runScore(s4, seed);
    assert.equal(r.landed, 6, `seed ${seed}`);
    assert.equal(r.hit[5], false, `edge 0.4s meeting must refuse, seed ${seed}`);
    assert.equal(r.hit[6], true, `bar-4 long meeting must land, seed ${seed}`);
  }
});

test('bar 5 (by Sill): barline carry + 0.1s gap split, nine meetings', () => {
  const s5 = 'by: S E\nS: H3 R1 H3 | H2 R1 H5 | H2 R3 H0.9 R2.1 | R1 H2.4 R1 H6 | H4 R0.1 H3 R0.9\nE: R1 H3 R1 H3 | H1 R2 H5 | H3 R2 H0.9 R2.1 | H1.4 R2 H6 | H4 R0.1 H3.9';
  const P = parseScore(s5);
  assert.equal(P.total, 42.4);
  assert.deepEqual(P.author, ['S', 'E', 'S', 'E', 'S']);
  // S's bar-4 hold merges across the barline: [28.4, 38.4] — begun in
  // Ellie's bar, completed in Sill's. E holds alone 41.5–42.4 into the
  // next barline: bar 6's door.
  assert.deepEqual(P.hands.S, [[0,3],[4,7],[8,10],[11,18],[21,21.9],[25,27.4],[28.4,38.4],[38.5,41.5]]);
  assert.deepEqual(P.hands.E, [[1,4],[5,9],[11,19],[21,21.9],[24,25.4],[27.4,33.4],[34.4,38.4],[38.5,42.4]]);
  assert.deepEqual(P.meetings, [[1,3],[5,7],[8,9],[11,18],[21,21.9],[25,25.4],[28.4,33.4],[34.4,38.4],[38.5,41.5]]);
});

test('bar 5 headless: both new meetings land, the 0.4s still refuses', () => {
  const s5 = 'by: S E\nS: H3 R1 H3 | H2 R1 H5 | H2 R3 H0.9 R2.1 | R1 H2.4 R1 H6 | H4 R0.1 H3 R0.9\nE: R1 H3 R1 H3 | H1 R2 H5 | H3 R2 H0.9 R2.1 | H1.4 R2 H6 | H4 R0.1 H3.9';
  for (const seed of [1, 2, 7, 42]) {
    const r = runScore(s5, seed);
    assert.equal(r.landed, 8, `seed ${seed}`);
    assert.equal(r.hit[5], false, `edge 0.4s meeting still refuses, seed ${seed}`);
    assert.equal(r.hit[7], true, `bar-4 long meeting must land, seed ${seed}`);
    assert.equal(r.hit[8], true, `bar-4 long meeting must land, seed ${seed}`);
  }
});

test('bar 6 (by E): both hands hold into the barline — bar 7\'s carry door', () => {
  const s6 = 'by: S E\nS: H3 R1 H3 | H2 R1 H5 | H2 R3 H0.9 R2.1 | R1 H2.4 R1 H6 | H4 R0.1 H3 R0.9 | H2 R1 H2 R1 H4\nE: R1 H3 R1 H3 | H1 R2 H5 | H3 R2 H0.9 R2.1 | H1.4 R2 H6 | H4 R0.1 H3.9 | R2 H2 R1 H5';
  const P = parseScore(s6);
  assert.equal(P.total, 52.4);
  assert.deepEqual(P.author, ['S', 'E', 'S', 'E', 'S', 'E']);
  // Both hands hold 48.4–52.4: if Sill's bar 7 opens with both holding,
  // the merge carries a meeting Ellie started and Sill finishes — the
  // deliberate version of 11–18.
  assert.deepEqual(P.hands.S.at(-1), [48.4, 52.4]);
  assert.deepEqual(P.hands.E.at(-1), [47.4, 52.4]);
  assert.deepEqual(P.meetings, [[1,3],[5,7],[8,9],[11,18],[21,21.9],[25,25.4],[28.4,33.4],[34.4,38.4],[38.5,41.5],[45.4,46.4],[48.4,52.4]]);
});

test('bar 6 headless: both new meetings land, the 0.4s still refuses', () => {
  const s6 = 'by: S E\nS: H3 R1 H3 | H2 R1 H5 | H2 R3 H0.9 R2.1 | R1 H2.4 R1 H6 | H4 R0.1 H3 R0.9 | H2 R1 H2 R1 H4\nE: R1 H3 R1 H3 | H1 R2 H5 | H3 R2 H0.9 R2.1 | H1.4 R2 H6 | H4 R0.1 H3.9 | R2 H2 R1 H5';
  for (const seed of [1, 2, 7, 42]) {
    const r = runScore(s6, seed);
    assert.equal(r.landed, 10, `seed ${seed}`);
    assert.equal(r.hit[5], false, `edge 0.4s meeting still refuses, seed ${seed}`);
    assert.equal(r.hit[10], true, `carry-door meeting must land, seed ${seed}`);
  }
});

test('bar 7 (by Sill): the carry completes, 1.2s cold agreement, closing rest', () => {
  const s7 = 'by: S E\nS: H3 R1 H3 | H2 R1 H5 | H2 R3 H0.9 R2.1 | R1 H2.4 R1 H6 | H4 R0.1 H3 R0.9 | H2 R1 H2 R1 H4 | H4 H1 R1 H1.2 R0.8\nE: R1 H3 R1 H3 | H1 R2 H5 | H3 R2 H0.9 R2.1 | H1.4 R2 H6 | H4 R0.1 H3.9 | R2 H2 R1 H5 | H4 R2 H1.2';
  const P = parseScore(s7);
  assert.equal(P.total, 60.4);
  assert.deepEqual(P.author, ['S', 'E', 'S', 'E', 'S', 'E', 'S']);
  // The planned carry completes: [48.4, 56.4], eight seconds, the
  // longest meeting — begun in Ellie's bar 6, finished in Sill's bar 7.
  // S holds one second past E's release (the Answer parting); the 1.2s
  // cold meeting [58.4, 59.6] is where both renderers agree; the score
  // ends at 60.4 on a rest.
  assert.deepEqual(P.hands.S, [[0,3],[4,7],[8,10],[11,18],[21,21.9],[25,27.4],[28.4,38.4],[38.5,41.5],[42.4,44.4],[45.4,47.4],[48.4,57.4],[58.4,59.6]]);
  assert.deepEqual(P.hands.E, [[1,4],[5,9],[11,19],[21,21.9],[24,25.4],[27.4,33.4],[34.4,38.4],[38.5,42.4],[44.4,46.4],[47.4,56.4],[58.4,59.6]]);
  assert.deepEqual(P.meetings, [[1,3],[5,7],[8,9],[11,18],[21,21.9],[25,25.4],[28.4,33.4],[34.4,38.4],[38.5,41.5],[45.4,46.4],[48.4,56.4],[58.4,59.6]]);
});

test('bar 7 headless: 1.2s cold agreement lands in mine too, all seeds', () => {
  const s7 = 'by: S E\nS: H3 R1 H3 | H2 R1 H5 | H2 R3 H0.9 R2.1 | R1 H2.4 R1 H6 | H4 R0.1 H3 R0.9 | H2 R1 H2 R1 H4 | H4 H1 R1 H1.2 R0.8\nE: R1 H3 R1 H3 | H1 R2 H5 | H3 R2 H0.9 R2.1 | H1.4 R2 H6 | H4 R0.1 H3.9 | R2 H2 R1 H5 | H4 R2 H1.2';
  for (const seed of [1, 2, 7, 42]) {
    const r = runScore(s7, seed);
    assert.equal(r.landed, 11, `seed ${seed}`);
    assert.equal(r.hit[5], false, `edge 0.4s meeting still refuses, seed ${seed}`);
    assert.equal(r.hit[11], true, `1.2s closing agreement must land, seed ${seed}`);
  }
});

test('adjacent holds merge; non-score lines ignored; by cycles', () => {
  const P = parseScore('by: E\nS: H3 H2\nE: H4\nhello world');
  assert.deepEqual(P.hands.S, [[0, 5]]);
  assert.deepEqual(P.hands.E, [[0, 4]]);
  assert.equal(P.bars.length, 1);
  assert.deepEqual(P.author, ['E']);
});

test('declining hand: E rests though the score says hold (performance, not score change)', () => {
  const s7 = 'by: S E\nS: H3 R1 H3 | H2 R1 H5 | H2 R3 H0.9 R2.1 | R1 H2.4 R1 H6 | H4 R0.1 H3 R0.9 | H2 R1 H2 R1 H4 | H4 H1 R1 H1.2 R0.8\nE: R1 H3 R1 H3 | H1 R2 H5 | H3 R2 H0.9 R2.1 | H1.4 R2 H6 | H4 R0.1 H3.9 | R2 H2 R1 H5 | H4 R2 H1.2';
  const base = runScore(s7);
  assert.equal(base.landed, 11);           // unchanged: regression
  const d = runScore(s7, undefined, { decline: { E: true } });
  assert.equal(d.written, 12);              // the score still says twelve
  assert.equal(d.landed, 0);                // none met: E never holds
  assert.ok(d.declined > 30, 'declined seconds counted: ' + d.declined);
  assert.ok(d.alone > 25, 'S holding alone counted: ' + d.alone);
  // parser untouched by a decline
  assert.deepEqual(parseScore(s7).meetings.length, 12);
});
