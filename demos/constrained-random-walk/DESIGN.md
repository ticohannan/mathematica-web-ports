# Design document: Constrained Random Walk

| | |
|---|---|
| Code version: | 0.1.45 |
| Document revision | 2 (2026-11-30) — the port |
| Status | describes the app as implemented; changes are proposed and approved before they are built |
| Original | Wolfram Demonstrations Project, "Constrained Random Walk", contributed by Erik Mahieu, published 2013-07-26 (CC BY-NC-SA 3.0). <https://demonstrations.wolfram.com/ConstrainedRandomWalk/> |
| Port files | `model.js` (the walk, the barrier test and the picture; pure), `main.js` (the Manipulate on `shared/manipulate.js`), `errata-mode.js` (the switch's corrections), `index.html` |

## 1. Purpose and background

A particle makes a random walk in a 100 × 100 square divided by a wall with an opening in its middle. Each step has
a length d·Rayleigh(1) and a uniformly distributed direction (a vector with normal components); a step that would end
outside the square, or beyond the wall's width above or below the opening, is refused and the particle stays. The
walk of 5000 steps starts at the red locator and ends at the green circle; sliders set the number of steps shown, the
step size, the size of the opening and the thickness of the wall. With SeedRandom[123] the same settings always give
the same walk.

## 2. Scope

In scope: the Demonstration's controls, picture and behaviour, reproduced from its Manipulate code
(`docs/original-source/constrained-random-walk.txt`) and checked against its snapshots
(`docs/original-snapshots/constrained-random-walk-*.png`) and saved settings
(`tests/golden/constrained-random-walk.original-states.json`). Out of scope: anything the original does not do; the
port's additions are the A- features.

## 3. Users and use cases

- UC-CW-01: a student sees how long a random walker takes to find a narrow opening, and how the step size, the
  opening and the wall change that, in a browser without Mathematica.
- UC-CW-02: Tico compares the port with the original (checklist `docs/checklists/constrained-random-walk.md`).

## 4. Features

| ID | Feature | Reason | Since | Verified by |
|----|----|----|----|----|
| F-CW-01 | Slider "number of steps" `{{time, 5000}, 1, 5000, 1, ImageSize -> Small, Appearance -> "Labeled"}`: the first `time` points of the path are drawn and the stop circle is at the last of them | the original's control | v0.1.45 | e2e "the number of steps shows a part of the same path" |
| F-CW-02 | Slider "mean step size" `{{d, 1.5}, .5, 3, .01, …}`: the step lengths are d RandomVariate[RayleighDistribution[1], 5000] | the original's control | v0.1.45 | e2e "the wall sliders move the rectangles; the step slider changes the walk"; unit "the step lengths are d times Rayleigh(1): mean d √(π/2), and the angles are uniform" |
| F-CW-03 | Slider "opening size" `{{h, 15}, 2.5, 25, .1, …}` | the original's control | v0.1.45 | e2e "the wall sliders move the rectangles; the step slider changes the walk" |
| F-CW-04 | Slider "wall thickness" `{{w, 10}, .5, 25, .1, …}` | the original's control | v0.1.45 | e2e "the wall sliders move the rectangles; the step slider changes the walk" |
| F-CW-05 | Locator "starting point" `{{pt, {16.9, 36.8}}, {0, 0}, {37, 100}, Locator, Appearance -> Style["⊕", Bold, Red, 20]}` | the original's control | v0.1.45 | e2e "dragging the red locator starts the walk there" |
| F-CW-06 | The walk: SeedRandom[123], the 5000 step lengths, then FoldList of nextStep with an angle Random[Real, {0, 2π}] per step; xBarrierQ refuses a step ending outside the square, or ending below or above the opening while the step's x range overlaps the wall; a refused step repeats the point | the original's model | v0.1.45 | unit "xBarrierQ: outside the square, or ending above or below the opening with an x range across the wall"; unit "the walk: 5001 points from the start, every point free, each step a move or a refusal"; unit "the same settings give the same path (SeedRandom[123]); other settings another one" |
| F-CW-07 | The picture: ListLinePlot of the path's first `time` points, PlotRange {{0, 100}, {0, 100}}, Frame without ticks, ImageSize 430; the wall's two light-gray rectangles; the thick dark-green circle of radius 1 at the last point; the legend "⊕: start" (red) and "O: stop" (dark green) at the top left | the original's picture | v0.1.45 | unit "the picture: the first `time` points, the wall rectangles, the stop circle at the last point, the legend"; e2e "loads without errors and draws the path, the wall, the stop circle and the legend" |
| F-CW-08 | Opening state: the notebook's live state (5000 steps, d = 1.5, opening 15, wall 10, start {16.9, 36.8}) | the saved state | v0.1.45 | unit "the opening state is the notebook live state"; e2e "has its controls with their defaults" |
| F-CW-09 | Caption text and the external links from the Demonstration | the original's explanation | v0.1.45 | M-CW-01 |
| F-CW-10 | Controls above the picture in two rows of two, as the original's Grid | the original's layout | v0.1.45 | inventory |
| A-CW-01 | "Initial settings" button restores the opening state | Manipulate's Initial Settings | v0.1.45 | e2e "Initial settings restores the opening state" |
| A-CW-02 | Test and automation hook `window.__demo` (getState, setState, view, graphics) from the Manipulate layer | automated tests | v0.1.45 | e2e "the number of steps shows a part of the same path" |
| A-CW-03 | Start-up notice when the browser cannot run the page | no empty page | v0.1.45 | e2e "start-up notice when" |
| A-CW-04 | Breadcrumb link to all demos | navigation | v0.1.45 | inventory |
| A-CW-05 | Credits footer (authors, title, source, licence, adaptation notice) | required by the licence (CC BY-NC-SA 3.0 §4) | v0.1.45 | e2e "attribution on" |
| A-CW-06 | This app can be bundled and served alone (§6.1) | rule 7 | v0.1.45 | e2e "bundle: constrained-random-walk runs from its own folder" |
| A-CW-07 | Landing-page thumbnail `thumbnail.webp`: the picture at the initial settings, made by `tools/make-thumbnails.mjs`; the card's picture links to this app | requested 2026-11-05 | v0.1.45 | e2e "every card on the landing page has a thumbnail that loads" |
| A-CW-08 | Switch "errors of the original: kept \| corrected" beside "Initial settings" (variable `errata`, default kept = the original's behaviour). "corrected" changes only E-CW-01, E-CW-02 (§11; `errata-mode.js`); the differences are listed on the page under "Errors of the original: what "corrected" changes" | requested 2026-11-17: every code-level error of the original can be switched between the original's behaviour and its correction | v0.1.45 | unit "corrected mode (E-CW)"; e2e "errata switch on constrained-random-walk: kept is the original, corrected changes the listed result" |

## 5. UI inventory

Every interactive element of the page, identified by its `data-testid` (or that of the nearest ancestor); `*`
matches any text. Checked by the browser test "every control on … is specified in its design document".

| data-testid | Feature |
|----|----|
| `slider-time` | F-CW-01 |
| `value-time` | F-CW-01 |
| `plus-time` | F-CW-01 |
| `play-time` | F-CW-01 |
| `stepback-time` | F-CW-01 |
| `stepfwd-time` | F-CW-01 |
| `slider-d` | F-CW-02 |
| `value-d` | F-CW-02 |
| `plus-d` | F-CW-02 |
| `play-d` | F-CW-02 |
| `stepback-d` | F-CW-02 |
| `stepfwd-d` | F-CW-02 |
| `slider-h` | F-CW-03 |
| `value-h` | F-CW-03 |
| `plus-h` | F-CW-03 |
| `play-h` | F-CW-03 |
| `stepback-h` | F-CW-03 |
| `stepfwd-h` | F-CW-03 |
| `slider-w` | F-CW-04 |
| `value-w` | F-CW-04 |
| `plus-w` | F-CW-04 |
| `play-w` | F-CW-04 |
| `stepback-w` | F-CW-04 |
| `stepfwd-w` | F-CW-04 |
| `locator-pt` | F-CW-05 |
| `reset` | A-CW-01 |
| `crumbs` | A-CW-04 |
| `details` | F-CW-09 |
| `credits` | A-CW-05 |
| `setter-errata-*` | A-CW-08 |
| `errata-details` | A-CW-08 |

## 6. Design

- `model.js`: `xBarrierQ` (the original's test), `segmentMeetsRect` and `barrierCorrected` (E-CW-02), `walk(state,
  corrected)` (the seeded stream: 5000 lengths, then one angle per step), `wallCuts`, `crossings`, `evaluate(state)` →
  `{ view, graphics }`. The path is kept for the last pt, d, h, w and switch, so the slider "number of steps" only
  cuts it. Test ids: `path`, `wall-lower`, `wall-upper`, `stop`, `legend`, `locator-pt`.
- `main.js`: one `Manipulate({…})`, ControlPlacement Top, two Rows of sliders, the locator with a ⊕ as Graphics data,
  the switch.
- `errata-mode.js`: the corrections of E-CW-01 and E-CW-02 (§11).

### 6.1 Building and deploying this app alone

Rule 7 of docs/DESIGN_PROCESS.md: this one app can be taken out of the repository and hosted anywhere.

- Command, in the repository folder: `npm run bundle -- constrained-random-walk` → `dist/constrained-random-walk/`.
- Contents (generated with `node tools/bundle-app.mjs constrained-random-walk --update-docs`):

<!-- bundle-contents:begin (generated by `npm run bundle -- --update-docs`; do not edit by hand) -->
| Area | Files | Files loaded by the page |
|---|---|---|
| the app (`demos/constrained-random-walk/`) | 4 | `errata-mode.js`, `index.html`, `main.js`, `model.js` |
| `shared/` | 17 | `clock.js`, `errata.js`, `graphics-extras.js`, `graphics.js`, `manipulate.js`, `mma-colors.js`, `mma-exact.js`, `mma-extra.js`, `plot.js`, `random.js`, `requirements.js`, `style.css`, `svg-frame.js`, `svg-plot.js`, `ui-extra.js`, `ui-interval.js`, `ui.js` |
| added by the bundler | 7 | `index.html`, `README.md`, `.nojekyll`, `LICENSE.md`, `LICENSES/CC-BY-NC-SA-3.0.txt`, `LICENSES/MIT.txt`, `demos/constrained-random-walk/DESIGN.md` |
<!-- bundle-contents:end -->

- Checked by e2e "bundle: constrained-random-walk runs from its own folder" (A-CW-06).

## 7. Deviations (D), quirks kept (Q), known issues (K) and notes (N)

| ID | Kind | Description |
|----|----|----|
| D-CW-01 | deviation | The random numbers come from the port's seeded generator (seed 123, the same order of draws: the 5000 step lengths, then an angle per step). Mathematica's random stream cannot be reproduced, so the walks are not the snapshots' walks: they have the same distributions, the same constraints and, as in the original, the same walk for the same settings. |
| D-CW-02 | deviation | The legend is drawn as text at the top left inside the frame (Placed[…, {Left, Top}] of PlotLegends). |
| D-CW-03 | deviation | The ⊕ glyph's size depends on the browser's font; Mathematica draws it smaller than its 20 pt. |
| Q-CW-01 | quirk kept | With one step (time = 1) there is no line, only the stop circle at the start. |
| Q-CW-02 | quirk kept | The 5001st point of the path is never shown (path[[;; time]] with time ≤ 5000). |
| N-CW-01 | note | Checked (unit tests): xBarrierQ case by case; every point of the walks at the opening and snapshot settings inside the square and outside the wall; the mean step length d √(π/2), the Rayleigh tail at d, the uniform angles; the walk cutting the wall three times at d = 3, h = 10, w = 0.5 (counted by sampling along the steps), none when corrected. |

## 8. Proposed changes

Proposals for this app are tracked separately.

## 9. Revision history

| Doc rev. | Code version | Date | Change |
|----------|--------------|------|--------|
| 1 | v0.1.45 | 2026-11-30 | generated by `tools/new-app.mjs` (example model and controls) |
| 2 | v0.1.45 | 2026-11-30 | the port: the walk with the original's barrier test, the picture, the four sliders and the locator; the switch for E-CW-01 and E-CW-02 |

## 10. Improvements to consider (not implemented)

| ID | Improvement | Benefit | Cost / risk | Related |
|----|----|----|----|----|
| I-CW-01 | Show the number of passages through the opening and the first passage time | the walk's behaviour in numbers | not in the original | F-CW-06 |
| I-CW-02 | A "new walk" button that changes the seed | other walks for the same settings | the original's walk is fixed by SeedRandom[123] | D-CW-01 |
| I-CW-03 | Animate the number of steps | the walk as it happens | not in the original | F-CW-01 |

## 11. Errors in the original (conceptual and mathematical)

Checked when the Demonstration's code was ported (rule 9), with the checks of N-CW-01. Kind: conceptual,
mathematical, numerical or text; Status: open, kept or corrected in vX.Y.Z (the tests check these words).

| ID | Kind | Where in the original | What is (probably) wrong | What the port does | Effect of correcting it | Status |
|----|------|-----------------------|--------------------------|--------------------|-------------------------|--------|
| E-CW-01 | conceptual | the slider "mean step size" with `d RandomVariate[RayleighDistribution[1], 5000]` | d is the scale σ of the Rayleigh distribution; the mean step length is d √(π/2) ≈ 1.25 d (d = 1.5: 1.88) | kept **Switch:** with "errors of the original: corrected" (A-CW-08, v0.1.45) — the step lengths are drawn with σ = d/√(π/2), so their mean is the slider's value d (1.5 there). | the steps are 20 % shorter; the walk spreads more slowly and finds the opening later | switchable since v0.1.45 |
| E-CW-02 | mathematical | `xBarrierQ`: only the end point is tested against the wall (above or below the opening, with the step's x range across the wall) | a step that ends in the opening's band or past the wall can pass through a corner of the wall: the drawn path crosses the wall (d = 3, h = 10, w = 0.5: 3 of 5000 steps) | kept **Switch:** with "errors of the original: corrected" (A-CW-08, v0.1.45) — a step is refused when the segment of the step meets either rectangle of the wall, so the path never crosses the wall. | the path never cuts the wall; such steps are refused instead | switchable since v0.1.45 |
