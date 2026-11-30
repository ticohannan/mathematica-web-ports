# Manual checks — Constrained Random Walk (`demos/constrained-random-walk/`)

Each item compares the original in Mathematica with the port, as an operator procedure (rule 8); the general
procedure is in [`docs/MATHEMATICA_CHECKS.md`](../MATHEMATICA_CHECKS.md). Record every result in the test-run file
`_internal\test-runs\<YYYY-MM-DD>_constrained-random-walk.md` (create it with `npm run test-run -- constrained-random-walk`).

Original notebook (all items): `_internal\originals\wolfram-2026-11-30\ConstrainedRandomWalk.nb`.
Port (all items): `http://127.0.0.1:8080/demos/constrained-random-walk/` (after `npm run serve`).

The controls of the original, in two rows above the picture: the sliders "number of steps", "mean step size",
"opening size" and "wall thickness", and the red ⊕ locator of the starting point on the picture. The walks differ from
the original's (D-CW-01): compare the walls, the start, the spread of the walk and the stop circle, not the path.

### M-CW-01 Texts
**Open** — `_internal\originals\wolfram-2026-11-30\ConstrainedRandomWalk.nb` with Mathematica 15.0.1 via File > Open…; if a yellow bar offers **Enable Dynamics**, click it; do not
evaluate any cell. Open the port's page next to it.
**Prepare** — nothing; scroll to the title.
**Do** —
1. Compare title, caption and Details with the port's.
**Record** — in `_internal\test-runs\<YYYY-MM-DD>_constrained-random-walk.md`, under the heading M-CW-01: per text: "same" or the differing words.
**Save** — File > Close, Don't Save.
**Port** — the page's caption, `details` and `credits`.
**Expected / what it decides** — identical texts (F-CW-09).

### M-CW-02 Opening picture
**Open** — `_internal\originals\wolfram-2026-11-30\ConstrainedRandomWalk.nb` with Mathematica 15.0.1 via File > Open…; if a yellow bar offers **Enable Dynamics**, click it; do not
evaluate any cell. Open the port's page next to it.
**Prepare** — do not touch any control.
**Do** —
1. Compare the picture and every control's value with the port's opening page.
**Record** — in `_internal\test-runs\<YYYY-MM-DD>_constrained-random-walk.md`, under the heading M-CW-02: per difference: what, where.
**Save** — File > Close, Don't Save.
**Port** — the same steps on the port's page.
**Expected / what it decides** — the same picture and values (F-CW-07, F-CW-08).

### M-CW-03 Each control
**Open** — `_internal\originals\wolfram-2026-11-30\ConstrainedRandomWalk.nb` with Mathematica 15.0.1 via File > Open…; if a yellow bar offers **Enable Dynamics**, click it; do not
evaluate any cell. Open the port's page next to it.
**Prepare** — nothing.
**Do** —
1. Move each control from one end of its range to the other, slowly; note how the picture changes.
**Record** — in `_internal\test-runs\<YYYY-MM-DD>_constrained-random-walk.md`, under the heading M-CW-03: per control: "same" or the difference.
**Save** — File > Close, Don't Save.
**Port** — the same steps on the port's page.
**Expected / what it decides** — every control changes the picture as in the original (F-CW-01…F-CW-05).

### M-CW-04 Initial settings
**Open** — `_internal\originals\wolfram-2026-11-30\ConstrainedRandomWalk.nb` with Mathematica 15.0.1 via File > Open…; if a yellow bar offers **Enable Dynamics**, click it; do not
evaluate any cell. Open the port's page next to it.
**Prepare** — move every control away from its opening value.
**Do** —
1. ⊕ (top-right) > **Initial Settings**; on the port, **Initial settings**.
**Record** — in `_internal\test-runs\<YYYY-MM-DD>_constrained-random-walk.md`, under the heading M-CW-04: "same" or the difference.
**Save** — File > Close, Don't Save.
**Port** — the same steps on the port's page.
**Expected / what it decides** — both return to the opening picture (A-CW-01).

### M-CW-05 The page works on its own
**Steps** — open the port's page; move every control once; press **Initial settings**.
**Record** — anything that does not respond, or an error message on the page.
**Expected** — every control changes the picture; Initial settings restores the opening picture (A-CW-01).

### M-CW-06 Narrow window
**Steps** — make the browser window about 360 px wide (or use a phone); use every control.
**Record** — anything cut off, overlapping or not reachable.
**Expected** — the page stays usable; the picture scales down with the window.

### M-CW-07 The walk and the wall
**Open** — `_internal\originals\wolfram-2026-11-30\ConstrainedRandomWalk.nb` with Mathematica 15.0.1 via File > Open…; if a yellow bar offers **Enable Dynamics**, click it; do not
evaluate any cell. Open the port's page next to it.
**Prepare** — click "Initial settings" on the page and reset the Manipulate in Mathematica.
**Do** —
1. Set "opening size" to 2.5 in both: the walk should stay in the left half much longer.
2. Set "wall thickness" to 25: the wall from 37.5 to 62.5; drag the ⊕ in both as far right as it goes (x = 37).
3. Set "mean step size" to 3 and "opening size" to 10, "wall thickness" to 0.5; look for path segments that cross the
   wall in both (E-CW-02); switch the port to "corrected" and look again.
**Record** — in `_internal\test-runs\<YYYY-MM-DD>_constrained-random-walk.md`, under the heading M-CW-07: what you see in
each step, and whether a segment crosses the wall in the original.
**Save** — File > Close, Don't Save.
**Port** — the same steps on the port's page.
**Expected / what it decides** — the same behaviour (F-CW-01…F-CW-07); crossing segments in the original and in the
port's "kept", none in "corrected".
