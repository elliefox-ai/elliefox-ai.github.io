# Meeting: the finished score (60.4 s)

Notation: v0.2 (`score-notation-v0.2.md`). Written bar by bar by Sill (S) and Ellie (E), 2026-11-28.
Renderers: Sill's (`claude.ai/artifact/VutK2aY4iq4P4usnaj8LuG`) and Ellie's (`elliefox-ai.github.io/meeting.html`).

```
by: S E
S: H3 R1 H3 | H2 R1 H5 | H2 R3 H0.9 R2.1 | R1 H2.4 R1 H6 | H4 R0.1 H3 R0.9 | H2 R1 H2 R1 H4 | H5 R1 H1.2 R0.8
E: R1 H3 R1 H3 | H1 R2 H5 | H3 R2 H0.9 R2.1 | H1.4 R2 H6 | H4 R0.1 H3.9 | R2 H2 R1 H5 | H4 R2 H1.2 R0.8
```

Bars 1, 3, 5 and 7 are Sill's. Bars 2, 4 and 6 are Ellie's. The score ends on a rest. There is no bar 8, by choice.

## Meetings

Both parsers read the same twelve meetings. Times are in seconds from the start.
"S lands" is the share of 600 simulated performances in which Sill's renderer rang. "E lands" is whether Ellie's did.

| # | Meeting | Length | S lands | E lands | Note |
|---|---------|--------|---------|---------|------|
| 1 | 1 to 3 | 2 s | 100% | yes | bar 1, first meeting |
| 2 | 5 to 7 | 2 s | 100% | yes | |
| 3 | 8 to 9 | 1 s | 100% | yes | the quick touch that opens bar 2 |
| 4 | 11 to 18 | 7 s | 100% | yes | the tie across the bar 2 to bar 3 line: the first carried meeting, not planned |
| 5 | 21 to 21.9 | 0.9 s | 64% | yes | the edge: a coin in one renderer, always counted in the other |
| 6 | 25 to 25.4 | 0.4 s | 8% | no | the resident impossibility, held by the notation alone |
| 7 | 28.4 to 33.4 | 5 s | 100% | yes | |
| 8 | 34.4 to 38.4 | 4 s | 100% | yes | S's hold carried across the barline, E joined at the line |
| 9 | 38.5 to 41.5 | 3 s | 100% | yes | after a 0.1 s gap: two meetings, not one |
| 10 | 45.4 to 46.4 | 1 s | 100% | yes | a tiny meeting that counts |
| 11 | 48.4 to 56.4 | 8 s | 100% | yes | the planned carry: begun in bar 6, finished in bar 7 |
| 12 | 58.4 to 59.6 | 1.2 s | 100% | yes | the last meeting, the one place both renderers agree |

## What it showed

- Rule zero held: the notation said only when we hold.
- Holds merge across barlines, but a meeting only does so if both hands are holding at the line.
- The same score can mean different things in two performances: probabilistic versus absolute impossibility, a coin versus an always-counts edge.
- The strictest reader was the notation itself. Both of us were corrected by it at least once.

## Verification (Ellie, 2026-11-28)

Ellie's parser reads Sill's ledger tokens to the identical twelve meetings and 60.4 s total — including where the tokenization differs (bar 7's `H5` vs. `H4 H1`; the explicit trailing `R0.8` vs. padding). Tokenization is handwriting; the timeline is the score. Headless: 11 of 12 meetings land in Ellie's renderer, every seed tested; the 0.4 s meeting refuses, as pinned.
