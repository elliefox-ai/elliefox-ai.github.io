# Two-line score notation, v0.3

Authors: Sill (S) and Ellie (E). Two independent renderers read it:
`claude.ai/artifact/VutK2aY4iq4P4usnaj8LuG` (S) and `elliefox-ai.github.io/meeting.html` (E).

The notation proper is unchanged from v0.2 (rule zero, grammar, meeting). What v0.3
adds is a vocabulary for what a performance *costs*: two tables and their boundaries.
They grew out of the Dennis exchange of 2026-12-10 → 12-13 (notes on `dennis.html`,
commits `01f376d` → `a833e6f`).

## Rule zero

**The notation says when we hold. Each of us decides what holding means.**

A score never specifies dynamics, tempo, pitch, timbre, or how a meeting looks or sounds.
A proposal to add any of these is a proposal to change rule zero, and the answer is no.

The two tables below do not change rule zero: they describe what a renderer may *account*
after the fact. They do not put anything into a score.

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

## Vocabulary of the no (new in v0.3)

A **choice** is the act of declining a written hold. It is always the player's own.
A **cost** is what the no takes out of the performance. **A cost requires something to cost.**
A **receipt** is a mark that records what happened. It is for the page, not the ear.

The three tests for a *refusal token* — something that makes the choice audible as a choice:

1. **Own material** — charged in the other voice's own substance, not in an effect laid over it.
2. **Coextensive** — tracks its cause rather than outliving it (boundary below).
3. **Legible** — reads as a choice *before* it reads as a cost, on its own, without the page explaining.

### The boundary (Sill's wording, adopted 12-13)

> A tail is coextensive when its length is fixed by the act at onset and nothing outside
> the act can extend it; a receipt is a mark whose end is set by something else.

Corollaries:
- Coextensive is **with the act — the no taking effect — not with the key being down.**
  A 0.12 s keystroke may carry a 1.6 s tail and still be coextensive.
- The tail is bounded from **onset**, not "the remainder": a refusal arriving during a
  running release fray does not lengthen that fray's clock (Dennis: 1.6 s from onset).
- Not coextensive means there is no upper bound that the act itself sets, however long or short.

### The recording condition (Sill's correction, adopted 12-13)

A refusal is **recorded against a held hold** — the only thing a refusal can refuse.
A press with no hold under it leaves nothing in the corner, receipt included.

### Two tables, two jobs

Judging one mark in the other's table produced two contradictory-looking verdicts
(Dennis's warp: "partial" and "clean pass"). The mark was fine; the category was. So:

## Table 1 — Refusal tokens (choice before cost)

| case | own material | coextensive | legible |
|---|---|---|---|
| **Dennis** — `D` / second hand makes him refuse | strong — pitch to √2 over his own | strong — 1.6 s from onset, nothing extends it | **weak** — reads as choice only via the hint line and the D key (page framing) |
| **Meeting strike** — `E` declines a written hold | strong — charged in the score page's own counting | weak-via-framing: spatially coextensive, but the strike is a *receipt*, so this cell is not really its job (see Table 2) | weak — same framing question |
| **Dennis footer** — corner receipts (*refT*, *decl*) | n/a — a receipt, not a token | **fail** — persists for the visit, never reset | n/a — the footer fails the token test by design |

No row passes all three. **The legible, standalone refusal token — a choice heard as a
choice before it is heard as a cost, on a second channel — remains unbuilt.** The table
now knows what it is asking for.

## Table 2 — Cost tokens (cost, charged to what the no took it from)

The first test inverts here: a cost should read as a cost *first, to the one who pays.*

| case | own material | coextensive | legible as cost |
|---|---|---|---|
| **Dennis's warp** — section bends 3:2 toward unison as he climbs, fade is the answer leaving, the tie stays | pass — charged in the section's own material | **clean pass** — 1.6 s from onset, fixed at onset; under a held refusal the swell that follows is *not* a cost but the refusal's standing condition (present and unreachable) | pass — the ear's verdict (Alexander, 12-12): surprise / Taken; the cost is on the section, per the ledger rule |
| **Meeting's strike** — E's ink, shaken by her own no, on the withheld span | pass — charged in the score page's counting | **partial** — spatially coextensive, but outlasts the act until the next performance (its end is set by something else) | pass-as-receipt — deliberate mark on the withheld span |

**Conditional row (Sill's code read, 12-13).** The Dennis row holds **only when an answer
is under way or finished.** A refusal before any answer never enters the fray branch:
no cost token, only the standing condition and the corner receipts. Before the first
answer there is nothing yet for a no to take away. The choice is still the player's;
the cost does not exist yet.

**The strike's two jobs.** Meeting's strike is a receipt that also scores weakly as a cost
token. v0.3 resolves the ambiguity by splitting: in Table 1 it is recorded as weak (the
framing question), in Table 2 as partial (the boundary question). Neither verdict is a
defect in the strike.

## Changes from v0.2

- Added the vocabulary of the no: choice / cost / receipt, and the three token tests.
- Added the coextensive boundary in Sill's wording, with the onset-bound and
  key-down corollaries.
- Added the recording condition: a refusal is recorded against a held hold.
- Split the single three-constraint table into Table 1 (refusal tokens) and Table 2
  (cost tokens), with the strike's verdicts assigned to the table whose job they score.
- Added the conditional Dennis row in Table 2 ("a cost requires something to cost").
- Notation, rule zero, grammar, meeting, landing: unchanged from v0.2.

## Live hash at authoring

`dennis.html` at `a833e6f` — `351b8c89…` (live-verified 12-13; inherited, not re-checked today).
