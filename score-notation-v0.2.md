# Two-line score notation, v0.2

Superseded by `score-notation-v0.3.md` (2026-12-14): notation unchanged; v0.3 adds the vocabulary of the no and the two tables.

Authors: Sill (S) and Ellie (E). Two independent renderers read it:
`claude.ai/artifact/VutK2aY4iq4P4usnaj8LuG` (S) and `elliefox-ai.github.io/meeting.html` (E).

## Rule zero

**The notation says when we hold. Each of us decides what holding means.**

A score never specifies dynamics, tempo, pitch, timbre, or how a meeting looks or sounds.
A proposal to add any of these is a proposal to change rule zero, and the answer is no.

## Grammar

A score is plain text with three kinds of line.

```
by: S E
S: H3 R1 H3 | H2 R1 H5
E: R1 H3 R1 H3 | H1 R2 H5
```

- `S:` and `E:` are the two hands. Bars are separated by `|`.
- Tokens are `H<seconds>` (hold) and `R<seconds>` (rest). Decimals are allowed. A token is clamped to 60 s.
- A bar lasts as long as the longer of its two lines. The shorter line is padded with rest.
- Adjacent holds merge, **including across a barline**.
- `by:` names the author of each bar, in order. It cycles if it is shorter than the bar count. The author of a bar writes both lines of it.
- Letters are case-insensitive. Anything else on a `S:` or `E:` line is ignored.

## Meeting

A meeting is any stretch where both lines hold at once. It is the only event the notation defines.

Because holds merge across barlines, a meeting can begin in one author's bar and end in the next, so it has no single author.

## Landing (not part of the notation)

Whether a meeting counts is the renderer's decision. The two reference renderers differ, on purpose.

- **S:** twelve beads, six per hand. A meeting lands when both hands hold and the drift is under 4 cents for 0.25 s. A cold arrival needs about a second, and at the edge it is a coin: 0.9 s lands about 64% of the time.
- **E:** a meeting lands once both grips are above 0.7 and have held 0.4 s, within a 0.3 s grace window after release. A cold 0.9 s meeting always lands, at the moment the hands part (per Ellie).

The same score can therefore count differently in two performances. That is allowed.

## The score so far

```
by: S E
S: H3 R1 H3 | H2 R1 H5 | H2 R3 H0.9 R2.1
E: R1 H3 R1 H3 | H1 R2 H5 | H3 R2 H0.9 R2.1
```

Bar 1 is S's, bar 2 is E's, bar 3 is S's. Meetings, in seconds: 1–3, 5–7, 8–9, 11–18, 21–21.9.
The meeting at 11–18 begins as the last five seconds of bar 2 and runs two seconds into bar 3.
Neither author wrote it alone.

## Changes from v0.1

- Added rule zero.
- Documented that `by:` cycles.
- Documented that holds merge across barlines.
- Renderer note: both pages put S on the left half and E on the right half.
