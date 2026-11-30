# Design document: Graham Scan to Find the Convex Hull of a Set of Points in 2D

| | |
|---|---|
| Code version: | 0.1.45 |
| Document revision | 2 (2026-10-25) |
| Status | describes the app as implemented; changes go through Proposed changes (§8) |
| Original | Wolfram Demonstrations Project, "Graham Scan to Find the Convex Hull of a Set of Points in 2D", contributed by Aaron T. Becker, Yitong Lu and Daniel Biediger, published 2020-11-25 (CC BY-NC-SA 3.0). <https://demonstrations.wolfram.com/GrahamScanToFindTheConvexHullOfASetOfPointsIn2D/> Source as text: [`docs/original-source/graham-scan.txt`](../../docs/original-source/graham-scan.txt); snapshots `docs/original-snapshots/graham-scan-1…5.png`; saved states `tests/golden/graham-scan.original-states.json` |
| Port files | `model.js` (the Manipulate body: start point, sort, scan, picture as Graphics data; pure), `main.js` (the Manipulate on `shared/manipulate.js`), `index.html` |

## 1. Purpose and background

The Demonstration shows the steps of the Graham scan, an algorithm that finds the convex hull of a finite set of points
in 2D in O(n log n): the lowest point is the start; the other points are sorted by polar angle around it (without
trigonometry, by −run/rise); a stack of hull points is extended point by point, and points are popped while the turn
to the next point is a right turn. A step slider walks through the sorted points; the points can be dragged and a
button makes new random points.

## 2. Scope

In scope: the original's controls, picture and behaviour, with its 20 saved points as the opening state. Out of scope:
anything the original does not do; port additions are the A- features.

## 3. Users and use cases

- UC-GS-01: a student steps through the scan and sees which edges are dropped and why.
- UC-GS-02: a student drags points (e.g. into the hull or onto a line with the start) and watches the hull change.
- UC-GS-03: a teacher makes new point sets of a chosen size for an exercise (reproducible with `?seed=N`).

## 4. Features

| ID | Feature | Reason | Since | Verified by |
|----|----|----|----|----|
| F-GS-01 | Locator list `{{Allpts, …}, {-1, -1}, {1, 1}, ControlType -> Locator, Appearance -> None}`: every point is draggable inside [−1, 1]², drawn only as the picture's points | the original's locators | v0.1.23 | e2e "dragging a point with the mouse moves it"; e2e "loads without errors" |
| F-GS-02 | Slider "step" `{{iMax, 1, "step"}, 1, Length[Allpts] - 1, 1, ImageSize -> 120, Appearance -> "Labeled"}`; its maximum follows the number of points; the body clamps iMax to it (`If[iMax > Length[pts], iMax = Length[pts]]`) | the original's step slider | v0.1.23 | e2e "the step slider adds one sorted point per step"; unit "the step is clamped" |
| F-GS-03 | Heading "number of points" and slider *n* `{{n, 20, Style["n", Italic]}, 2, 200, 1, Appearance -> "Labeled"}` | the size of the next point set | v0.1.23 | e2e "has the controls of the original" |
| F-GS-04 | Button "generate *n* new points": `Allpts = RandomReal[{-1, 1}, {n, 2}]` — the number of locators changes with it | a new problem | v0.1.23 | e2e "generate n new points" |
| F-GS-05 | Start point: `First@MaximalBy[MinimalBy[Allpts, Last], First]` (lowest, rightmost of ties), removed from the list and moved down by 0.001; the others ordered by `Ordering` of (x₀ − x)/(y − y₀) (−∞ for equal y) | the scan's first step, as the original | v0.1.23 | unit "start: the lowest point" |
| F-GS-06 | The scan: stack {start, first sorted point}; for steps 2…iMax, pop while `isLeftTurn[stack[[-2]], stack[[-1]], p] < 0` (½ Det of the 3 × 3 matrix), recording the popped edges of the current step; push p | the algorithm | v0.1.23 | unit "step by step"; unit "snapshot" |
| F-GS-07 | The picture: dropped edges dashed red; the stack thick blue (all but the last point) with its last edge dashed; one ray per step from the start in `Hue[(i - 1)/(1.1 Length[pts])]`; points `PointSize[Medium]`; the start point red; `PlotRange -> 1.05 {{-1, 1}, {-1, 1}}`, `ImageSize -> 440` | the original's drawing | v0.1.23 | unit "the picture"; e2e "loads without errors"; M-GS-02 |
| F-GS-08 | At the last step the start point is pushed again, closing the hull | the original's end of the scan | v0.1.23 | unit "step by step"; e2e "the step slider adds one sorted point per step" |
| F-GS-09 | Opening state: the 20 points stored in the notebook, step 1, *n* = 20 | the published state | v0.1.23 | unit "the opening state"; M-GS-02 |
| F-GS-10 | Caption and Details text (from the Demonstration) | the original's explanation | v0.1.23 | M-GS-01 |
| A-GS-01 | "Initial settings" button restores the opening state (also the 20 locators) | Manipulate's Initial Settings | v0.1.23 | e2e "Initial settings restores the opening state" |
| A-GS-02 | Test and automation hook `window.__demo` (getState, setState, view, graphics, moveLocator, worldToClient, setRng) | automated tests | v0.1.23 | e2e "the step slider adds one sorted point per step" |
| A-GS-03 | Start-up notice when the browser cannot run the page (DEC-22) | no empty page | v0.1.23 | e2e "start-up notice when" |
| A-GS-04 | Breadcrumb link to all demos | navigation | v0.1.23 | inventory |
| A-GS-05 | Credits footer (authors, title, source, licence, adaptation notice) | required by the licence (CC BY-NC-SA 3.0 §4) | v0.1.23 | e2e "attribution on" |
| A-GS-06 | This app can be bundled and served alone (§6.1) | rule 7 | v0.1.23 | e2e "bundle: graham-scan runs from its own folder" |
| A-GS-07 | `?seed=N` in the address makes "generate *n* new points" reproducible (seeded random source) | repeatable examples and tests | v0.1.23 | e2e "generate n new points" |
| A-GS-08 | Arrow keys move a focused point (port addition of the Manipulate layer) | keyboard access | v0.1.23 | M-GS-05 |
| A-GS-09 | Landing-page thumbnail `thumbnail.webp`: the picture at the initial settings, made by `tools/make-thumbnails.mjs`; the card's picture links to this app | requested 2026-11-05 | v0.1.32 | e2e "every card on the landing page has a thumbnail that loads" |

## 5. UI inventory

Every interactive element of the page, identified by its `data-testid` (or that of the nearest ancestor); `*`
matches any text. Checked by the browser test "every control on … is specified in its design document".

| data-testid | Feature |
|----|----|
| `locator-Allpts-*` | F-GS-01, A-GS-08 |
| `slider-iMax` | F-GS-02 |
| `value-iMax` | F-GS-02 |
| `plus-iMax` | F-GS-02 |
| `play-iMax` | F-GS-02 |
| `stepback-iMax` | F-GS-02 |
| `stepfwd-iMax` | F-GS-02 |
| `slider-n` | F-GS-03 |
| `value-n` | F-GS-03 |
| `plus-n` | F-GS-03 |
| `play-n` | F-GS-03 |
| `stepback-n` | F-GS-03 |
| `stepfwd-n` | F-GS-03 |
| `button-generate` | F-GS-04 |
| `reset` | A-GS-01 |
| `crumbs` | A-GS-04 |
| `details` | F-GS-10 |
| `credits` | A-GS-05 |

## 6. Design

- `model.js`: `initialState()` (the notebook's 20 points) and `evaluate(state)` → `{ state, view, graphics }`: the
  body as written in the original, with `shared/wl.js` (`MinimalBy`, `MaximalBy`, `Ordering`, `Most`) and
  `shared/graphics.js` (`Hue`, `Dashed`, `Thick`). The body's assignment to iMax is returned in `state`. `view` reports
  the start point, the order, the stack, the dropped edges and the clamped step for the tests.
- `main.js`: one `Manipulate({…})` — the original's control specs (the step slider's maximum a function of the state,
  the button a `Button(…)` that writes `Allpts` with the page's random source).
- Locators: one per point; when the button changes the number of points, the layer adds or removes locators (v0.1.23).

### 6.1 Building and deploying this app alone

Rule 7 of docs/DESIGN_PROCESS.md: this one app can be taken out of the repository and hosted anywhere.

- Command, in the repository folder: `npm run bundle -- graham-scan` → `dist/graham-scan/`.
- Contents (generated with `node tools/bundle-app.mjs graham-scan --update-docs`):

<!-- bundle-contents:begin (generated by `npm run bundle -- --update-docs`; do not edit by hand) -->
| Area | Files | Files loaded by the page |
|---|---|---|
| the app (`demos/graham-scan/`) | 3 | `index.html`, `main.js`, `model.js` |
| `shared/` | 17 | `clock.js`, `graphics-extras.js`, `graphics.js`, `manipulate.js`, `mma-colors.js`, `mma-exact.js`, `mma-extra.js`, `mma.js`, `random.js`, `requirements.js`, `style.css`, `svg-frame.js`, `svg-plot.js`, `ui-extra.js`, `ui-interval.js`, `ui.js`, `wl.js` |
| added by the bundler | 7 | `index.html`, `README.md`, `.nojekyll`, `LICENSE.md`, `LICENSES/CC-BY-NC-SA-3.0.txt`, `LICENSES/MIT.txt`, `demos/graham-scan/DESIGN.md` |
<!-- bundle-contents:end -->

- Checked by e2e "bundle: graham-scan runs from its own folder" (A-GS-06).

## 7. Deviations (D), quirks kept (Q), known issues (K) and notes (N)

- D-GS-01: the heading "number of points" is drawn as the layer's control heading (bold), the original's `Row` is
  plain text.
- D-GS-02: new random points come from the page's random source, not Mathematica's `RandomReal` stream; the opening
  points are the notebook's own.
- Q-GS-01: only the edges dropped in the current (last) step are shown (`droppedLines = {}` at every step), as in
  the original.
- Q-GS-02: the start point is drawn 0.001 below the point it came from (the original's nudge), and the stack keeps
  points collinear with an edge (`isLeftTurn < 0` pops only right turns).
- N-GS-01: the finished hull equals an independent convex hull (`shared/geometry.js` `ConvexHull`) at all five
  snapshot settings (unit "snapshot").

## 8. Proposed changes

Proposals for this app are tracked separately.

## 9. Revision history

| Doc rev. | Code version | Date | Change |
|----------|--------------|------|--------|
| 1 | v0.1.22 | 2026-10-25 | generated by `tools/new-app.mjs` (example model and controls) |
| 2 | v0.1.23 | 2026-10-25 | the port: the original's controls, scan and picture in simple mode; opening state from the notebook |
| 3 | v0.1.24 | 2026-10-26 | version number; the shared code gained a clock for bodies that read the time, Locator variables that change between one point and a list, sector disks and Opacity on points and text (v0.1.24); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.23) |
| 4 | v0.1.25 | 2026-10-26 | version number; the shared code gained one page clock (`shared/clock.js`: slider animations and app animations read it, tests fix it), tolerant `Equal`/`Unequal` in `shared/wl.js` and exact slider texts from saved states (v0.1.25); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.24) |
| 5 | v0.1.26 | 2026-10-27 | version number; the shared code gained region and density plots (`RegionPlot`, two-parameter `ParametricPlot`, `DensityPlot`), `BSplineCurve`, decorated insets, textures on polygons, `settleInterval` for bodies that pause between evaluations, typeset control headings and fixes found by the seven new ports (v0.1.26); no change to this app's code, behaviour or picture (DOM parity with v0.1.25, except that a `Line` with no points is now an empty group instead of an empty polyline: nothing is drawn either way) |
| 6 | v0.1.27 | 2026-10-28 | version number; the shared code gained spans with a step, a cyclic `Riffle`, `EvenQ`/`OddQ`, `ArcCos`/`ArcSin`, `DeleteCases`, `ToString` and `StringForm` (`shared/wl.js`), legend labels that are pictures and Mathematica's `Placed[…, {pos, align}]` form, `Automatic` in PlotStyle lists, `Fraction` labels, 3D `Line` with several polylines, and View3D's `Epilog` and `SphericalRegion: false` (v0.1.27); no change to this app's code, behaviour or picture (DOM parity with v0.1.26) |
| 7 | v0.1.28 | 2026-10-29 | version number; the shared slider gained the option `pauseWhenHidden` (off by default) plays and steps a stored value outside its range from the position shown, and stops a playing animation when the slider is disabled (it went on) (v0.1.28); no change to this app's code, behaviour or picture (DOM parity with v0.1.27) |
| 8 | v0.1.29 | 2026-11-01 | version number (v0.1.29: motion-planning fixes F-12 and F-08 only, no shared code changed); no change to this app's code, behaviour or picture (DOM parity with v0.1.28) |
| 9 | v0.1.30 | 2026-11-01 | version number (v0.1.30: the shared slider gained the opt-in option `fullPanel`, used by motion planning only); no change to this app's code, behaviour or picture |
| 10 | v0.1.31 | 2026-11-02 | version number (v0.1.31: a new app, line-parameterization from a lecture notebook; the shared `Rotate` turns a centred Text about its position, `tools/new-app.mjs` gained `--source`); no change to this app's code, behaviour or picture |
| 11 | v0.1.32 | 2026-11-05 | A-GS-09: landing-page thumbnail (`tools/make-thumbnails.mjs`); no change to this app's code, behaviour or picture |
| 12 | v0.1.33 | 2026-11-06 | version number (v0.1.33: four new apps; opt-in shared additions S-1 … S-7, unused by this app, and the locators of a Locator list made after the first evaluation); no change to this app's code, behaviour or picture |
| 13 | v0.1.34 | 2026-11-10 | version number (v0.1.34: the switch "errors of the original: kept \| corrected" for the apps with code-level findings in §11, `shared/errata.js`); no change to this app's code, behaviour or picture |
| 14 | v0.1.35 | 2026-11-11 | version number (v0.1.35: two new apps, paths-inside-a-polygon and voronoi-diagrams; no shared code changed); no change to this app's code, behaviour or picture |
| 15 | v0.1.36 | 2026-11-11 | version number (v0.1.36: the full colour menu of voronoi-diagrams); no change to this app's code, behaviour or picture |
| 16 | v0.1.37 | 2026-11-12 | version number (v0.1.37: thirteen control and signal ports and the shared modules they use; the additions to shared/plot.js, graphics.js and manipulate.js are opt-in); no change to this app's code, behaviour or picture |
| 17 | v0.1.38 | 2026-11-12 | version number (v0.1.38: one new app, forward-kinematics; shared/traditional-form.js is new, and `Lighting -> "Neutral"` in shared/mma-lighting.js and graphics3d-view.js is opt-in); no change to this app's code, behaviour or picture |
| 18 | v0.1.39 | 2026-11-12 | version number (v0.1.39: selective testing — tools/affected.mjs and publish:tested run only the browser tests a change can affect; no app code changed); no change to this app's code, behaviour or picture |
| 19 | v0.1.40 | 2026-11-13 | version number (v0.1.40: three truss ports; shared/truss.js is new; shared/graphics.js gains Mouseover, RotatedText, rounded and line-less Framed, Arrowheads[Large] and heads at given places, Grid alignment at "=", styled scripts and fitPlotRange — the changes to existing drawing are a styled script keeping its style and the baseline after it, and framed or backed labels keeping their outer spaces); no change to this app's code or behaviour |
| 20 | v0.1.41 | 2026-11-17 | version number (v0.1.41: fourteen ports, five on waves, five on fields and machines and four on geometry and ecology; shared additions, all opt-in: the TogglerBar and Animator controls, the Trigger options AppearanceElements and AnimationRepetitions, LocatorAutoCreate with All and count limits, Interpolation, Plot3D with Hue colours, StreamPlot and ContourPlot of an equation, Drop[list, {n}]; a Trigger over an infinite range runs at 1 unit per second, and automatic 3D ticks of a zero-width range give one tick); no change to this app's code, behaviour or picture |
| 21 | v0.1.42 | 2026-11-23 | version number (v0.1.42: one new app, Potential Fields, from Dr. Becker's Lecture 22 notebook; no shared code changed); no change to this app's code, behaviour or picture |
| 22 | v0.1.43 | 2026-11-25 | version number (v0.1.43: Dr. Becker's changes to Artificial Potential Fields; no shared code changed); no change to this app's code, behaviour or picture |
| 23 | v0.1.44 | 2026-11-27 | version number (v0.1.44: eight new apps, on predator–prey agents, Gaussian autocorrelation, solar mountings, asteroid-belt resonances, a planetary atmosphere, batch distillation, degrees of freedom of a distillation and Carnot cycles; no shared code changed); no change to this app's code, behaviour or picture |
| 24 | v0.1.45 | 2026-11-30 | version number (v0.1.45: one new app, Constrained Random Walk; no shared code changed); no change to this app's code, behaviour or picture |

## 10. Improvements to consider (not implemented)

| ID | Improvement | Benefit | Cost / risk | Related |
|----|-------------|---------|-------------|---------|
| I-GS-01 | Show all edges dropped so far, not only those of the last step | the whole history of the scan at a glance | differs from the original (Q-GS-01) | Q-GS-01 |
| I-GS-02 | A harness run in Mathematica at the snapshot settings (start, order, stack) | the port checked against the original's own numbers | operator time | F-GS-05, F-GS-06 |
| I-GS-03 | Animate the step slider (play button) at a readable speed by default | a hands-free demonstration | none | F-GS-02 |

## 11. Errors in the original (conceptual and mathematical)

Checked when porting (rule 9).

| ID | Kind | Where in the original | What is (probably) wrong | What the port does | Effect of correcting it | Status |
|----|------|-----------------------|--------------------------|--------------------|-------------------------|--------|
| — | none found | — | — | — | — | — |
