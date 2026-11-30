# Design document: Sensor Fusion with Normally Distributed Noise

| | |
|---|---|
| Code version: | 0.1.45 |
| Document revision | 2 (2026-10-25) |
| Status | describes the app as implemented; changes go through Proposed changes (§8) |
| Original | Wolfram Demonstrations Project, "Sensor Fusion with Normally Distributed Noise", contributed by Aaron Becker, published 2015-06-04 (CC BY-NC-SA 3.0). <https://demonstrations.wolfram.com/SensorFusionWithNormallyDistributedNoise/> Source as text: [`docs/original-source/sensor-fusion.txt`](../../docs/original-source/sensor-fusion.txt); snapshots `docs/original-snapshots/sensor-fusion-1…4.png`; saved states `tests/golden/sensor-fusion.original-states.json` |
| Port files | `model.js` (the Manipulate body: the scalar Kalman update and the plot as Graphics data; pure), `main.js` (the Manipulate on `shared/manipulate.js`), `index.html` |

## 1. Purpose and background

The Demonstration shows how up to four unbiased measurements of one scalar quantity, each with independent normally
distributed noise of its own variance σ²ᵢ, combine into one estimate (sensor fusion). Each measurement is drawn as its
normal density around the measured value zᵢ; the combined estimate is again a normal density (purple, dashed), found
with the scalar Kalman filter: K = σ̂²/(σ̂² + σ²ᵢ), x̂ ← x̂ + K (zᵢ − x̂), σ̂² ← (1 − K) σ̂². The estimate is
pulled towards the measurements with small variance and is narrower than every single measurement (inverse variances
add). The measured values are dragged along the axis; the variances are set with sliders.

## 2. Scope

In scope: the original's controls, picture and behaviour, opening at the notebook's initial settings. Out of scope:
anything the original does not do; port additions are the A- features.

## 3. Users and use cases

- UC-SF-01: a student moves a measurement and sees the estimate follow by an amount set by the variances.
- UC-SF-02: a student makes one sensor precise (small variance) and sees it dominate the estimate.
- UC-SF-03: a teacher shows that one measurement gives the measurement itself and that more measurements narrow the
  estimate.

## 4. Features

| ID | Feature | Reason | Since | Verified by |
|----|----|----|----|----|
| F-SF-01 | Setter bar "number of measurements" `{{u, 2, "number of measurements"}, {1, 2, 3, 4}}`: the number of measurements used (curves, legend rows, stems, visible locators) | the original's control | v0.1.23 | e2e "the setter"; e2e "has the controls of the original" |
| F-SF-02 | Heading "measurement variances" and four sliders σ²₁…σ²₄ `{{σSqk, init, σ_k^2}, 0.1, 20, Appearance -> "Labeled"}` (continuous; defaults 5, 10, 10, 10); σ²₂, σ²₃, σ²₄ `Enabled -> u > 1`, `u > 2`, `u > 3` | the measurements' noise variances | v0.1.23 | e2e "has the controls of the original"; e2e "a variance slider step by keyboard"; M-SF-03 |
| F-SF-03 | Four locators z1…z4 `{{zk, {x0, 0}}, {-rg, 0}, {rg, 0}, Locator}` (defaults 2, 4, 6, 8), restricted to the x axis in [−10, 10] | the measured values | v0.1.23 | e2e "dragging a measurement locator with the mouse"; M-SF-07 |
| F-SF-04 | Locator appearance `Style["⊙", MyColors[[k]], 24]`, and `Style[""]` (nothing drawn) for a measurement k > u | each measurement's marker in its colour | v0.1.23 | M-SF-07; e2e "loads without errors" |
| F-SF-05 | The fusion: `zEst = z1, σEst = σSq1`, then for n = 2 … u: `k = σEst/(σSq[[n]] + σEst); zEst += k (z[[n]] − zEst); σEst = (1 − k) σEst` | the scalar Kalman filter of the original | v0.1.23 | unit "the Kalman update by hand"; unit "the recursion equals the closed form"; unit "one measurement" |
| F-SF-06 | The curves: `Plot[{PDF[NormalDistribution[z[[n]], Sqrt[σSq[[n]]]], x] (n = 1…u), PDF[NormalDistribution[zEst, Sqrt[σEst]], x]}, {x, -rg, rg}, Filling -> 0]`, styles MyColors[[n]] and {Dashed, Purple} | the measurement densities and the combined estimate | v0.1.23 | unit "the picture"; unit "the estimate density peaks"; M-SF-02 |
| F-SF-07 | Stems: `ListPlot[{{z[[n]], 1/(Sqrt[2 π] Sqrt[σSq[[n]]])}}, Filling -> 0]` in MyColors — a point at each measurement's peak with a line down to 0 | marks each measurement's peak | v0.1.23 | unit "the picture" |
| F-SF-08 | Plot options: `PlotRange -> {All, {0, 1}}`, `Frame -> {True, True, False, False}`, `FrameLabel -> {"measurement value(s)\nDrag locators to change measurements", "probability"}`, `AxesOrigin -> {-rg, 0}`; legend outside right "measurement 1"…"measurement u", "combined estimate" (two lines) | the original's picture | v0.1.23 | e2e "loads without errors"; unit "the picture"; e2e "review screenshots at the four snapshot settings"; M-SF-02 |
| F-SF-09 | Hidden variables `{rg, 10, None}` and `{MyColors, {four RGBColor}, None}` (ColorData[97]'s first four colours) | the original's constants as Manipulate variables | v0.1.23 | unit "the opening state" |
| F-SF-10 | Opening state: the notebook's initial settings (u = 2, σ² = 5, 10, 10, 10, z = 2, 4, 6, 8) | the published state | v0.1.23 | unit "the opening state"; e2e "has the controls of the original"; M-SF-02 |
| F-SF-11 | Caption and Details text (from the Demonstration) | the original's explanation | v0.1.23 | M-SF-01 |
| A-SF-01 | "Initial settings" button restores the opening state | Manipulate's Initial Settings | v0.1.23 | e2e "Initial settings restores the opening state" |
| A-SF-02 | Test and automation hook `window.__demo` (getState, setState, view, graphics, moveLocator, worldToClient) from the Manipulate layer | automated tests | v0.1.23 | e2e "a variance slider step by keyboard" |
| A-SF-03 | Start-up notice when the browser cannot run the page (DEC-22) | no empty page | v0.1.22 | e2e "start-up notice when" |
| A-SF-04 | Breadcrumb link to all demos | navigation | v0.1.22 | inventory |
| A-SF-05 | Credits footer (authors, title, source, licence, adaptation notice) | required by the licence (CC BY-NC-SA 3.0 §4) | v0.1.22 | e2e "attribution on" |
| A-SF-06 | This app can be bundled and served alone (§6.1) | rule 7 | v0.1.22 | e2e "bundle: sensor-fusion runs from its own folder" |
| A-SF-07 | Arrow keys move a focused locator (port addition of the Manipulate layer) | keyboard access | v0.1.23 | M-SF-05 |
| A-SF-08 | Landing-page thumbnail `thumbnail.webp`: the picture at the initial settings, made by `tools/make-thumbnails.mjs`; the card's picture links to this app | requested 2026-11-05 | v0.1.32 | e2e "every card on the landing page has a thumbnail that loads" |

## 5. UI inventory

Every interactive element of the page, identified by its `data-testid` (or that of the nearest ancestor); `*`
matches any text. Checked by the browser test "every control on … is specified in its design document".

| data-testid | Feature |
|----|----|
| `setter-u-*` | F-SF-01 |
| `slider-σSq*` | F-SF-02 |
| `value-σSq*` | F-SF-02 |
| `plus-σSq*` | F-SF-02 |
| `play-σSq*` | F-SF-02 |
| `stepback-σSq*` | F-SF-02 |
| `stepfwd-σSq*` | F-SF-02 |
| `locator-z*` | F-SF-03, F-SF-04, A-SF-07 |
| `reset` | A-SF-01 |
| `crumbs` | A-SF-04 |
| `details` | F-SF-11 |
| `credits` | A-SF-05 |

## 6. Design

- `model.js`: `initialState()` (the notebook's initial settings, the colours as RGB triples), `fuse(z, σSq, u)` (the
  For loop) and `evaluate(state)` → `{ view, graphics }`: `Show[Plot[…], ListPlot[…]]` with `shared/plot.js` and
  `PDF` / `NormalDistribution` of `shared/wl.js`. `view` reports zEst, σEst, the gains, the peaks and the estimate's
  peak for the tests.
- `main.js`: one `Manipulate({…})` — the original's control specs; rg and MyColors hidden; the locator appearance a
  function of the state (`s.u >= k`), drawn as `Text[Style["⊙", colour, 24], {0, 0}]`.
- Picture size: `ImageSize -> 545` including the legend (D-SF-01).

### 6.1 Building and deploying this app alone

Rule 7 of docs/DESIGN_PROCESS.md: this one app can be taken out of the repository and hosted anywhere.

- Command, in the repository folder: `npm run bundle -- sensor-fusion` → `dist/sensor-fusion/`.
- Contents (generated with `node tools/bundle-app.mjs sensor-fusion --update-docs`):

<!-- bundle-contents:begin (generated by `npm run bundle -- --update-docs`; do not edit by hand) -->
| Area | Files | Files loaded by the page |
|---|---|---|
| the app (`demos/sensor-fusion/`) | 3 | `index.html`, `main.js`, `model.js` |
| `shared/` | 18 | `clock.js`, `graphics-extras.js`, `graphics.js`, `manipulate.js`, `mma-colors.js`, `mma-exact.js`, `mma-extra.js`, `mma.js`, `plot.js`, `random.js`, `requirements.js`, `style.css`, `svg-frame.js`, `svg-plot.js`, `ui-extra.js`, `ui-interval.js`, `ui.js`, `wl.js` |
| added by the bundler | 7 | `index.html`, `README.md`, `.nojekyll`, `LICENSE.md`, `LICENSES/CC-BY-NC-SA-3.0.txt`, `LICENSES/MIT.txt`, `demos/sensor-fusion/DESIGN.md` |
<!-- bundle-contents:end -->

- Checked by e2e "bundle: sensor-fusion runs from its own folder" (A-SF-06).

## 7. Deviations (D), quirks kept (Q), known issues (K) and notes (N)

- D-SF-01: (resolved in v0.1.23 before release) the plot is 360 px wide as Mathematica's default and the legend is
  added beside it; the legend swatches are plain lines, as in the snapshots.
- D-SF-03: the slider labels are σ with subscript k, then superscript 2 (HTML `sub`/`sup`); the original's
  `SubsuperscriptBox` stacks the 2 above the k.
- D-SF-04: the legend's second line "estimate" is indented with six no-break spaces (the original's string has six
  ordinary spaces, which SVG would collapse).
- D-SF-05: (resolved) the controls stand above the picture (`ControlPlacement: 'Top'`), as Mathematica's default.
- Q-SF-01: the locators of unused measurements (k > u) are invisible (`Style[""]`) but still on the axis and still
  draggable, as in the original; moving one changes nothing until u includes it.
- Q-SF-02: `PlotRange -> {All, {0, 1}}` clips a density higher than 1 (any variance below 1/(2π) ≈ 0.159, or a
  combined estimate that narrow), as in the original.
- Q-SF-03: the stems' points sit exactly at the peaks of the measurement curves; the estimate has no stem.
- K-SF-01: the ⊙ glyph and the legend text use the browser's font: their sizes differ slightly from the snapshots.
- N-SF-01: the combined estimates at the four snapshot settings equal the closed form σ̂² = 1/Σ(1/σᵢ²),
  x̂ = σ̂² Σ zᵢ/σᵢ², and their peaks (0.219, 0.520, 0.268, 0.718) match the snapshot pictures (unit "snapshot").

## 8. Proposed changes

Proposals for this app are tracked separately.

## 9. Revision history

| Doc rev. | Code version | Date | Change |
|----------|--------------|------|--------|
| 1 | v0.1.22 | 2026-10-25 | generated by `tools/new-app.mjs` (example model and controls) |
| 2 | v0.1.23 | 2026-10-25 | the port: the original's controls, Kalman update and plot in simple mode; opening state from the notebook |
| 3 | v0.1.24 | 2026-10-26 | version number; the shared code gained a clock for bodies that read the time, Locator variables that change between one point and a list, sector disks and Opacity on points and text (v0.1.24); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.23) |
| 4 | v0.1.25 | 2026-10-26 | version number; the shared code gained one page clock (`shared/clock.js`: slider animations and app animations read it, tests fix it), tolerant `Equal`/`Unequal` in `shared/wl.js` and exact slider texts from saved states (v0.1.25); the readable source re-extracted (fewer parentheses around subscripted bases); no change to this app's code, behaviour or picture (DOM parity with v0.1.24) |
| 5 | v0.1.26 | 2026-10-27 | version number; the shared code gained region and density plots (`RegionPlot`, two-parameter `ParametricPlot`, `DensityPlot`), `BSplineCurve`, decorated insets, textures on polygons, `settleInterval` for bodies that pause between evaluations, typeset control headings and fixes found by the seven new ports (v0.1.26); no change to this app's code, behaviour or picture (DOM parity with v0.1.25) |
| 6 | v0.1.27 | 2026-10-28 | version number; the shared code gained spans with a step, a cyclic `Riffle`, `EvenQ`/`OddQ`, `ArcCos`/`ArcSin`, `DeleteCases`, `ToString` and `StringForm` (`shared/wl.js`), legend labels that are pictures and Mathematica's `Placed[…, {pos, align}]` form, `Automatic` in PlotStyle lists, `Fraction` labels, 3D `Line` with several polylines, and View3D's `Epilog` and `SphericalRegion: false` (v0.1.27); no change to this app's code, behaviour or picture (DOM parity with v0.1.26) |
| 7 | v0.1.28 | 2026-10-29 | version number; the shared slider gained the option `pauseWhenHidden` (off by default) plays and steps a stored value outside its range from the position shown, and stops a playing animation when the slider is disabled (it went on) (v0.1.28); no change to this app's code, behaviour or picture (DOM parity with v0.1.27) |
| 8 | v0.1.29 | 2026-11-01 | version number (v0.1.29: motion-planning fixes F-12 and F-08 only, no shared code changed); no change to this app's code, behaviour or picture (DOM parity with v0.1.28) |
| 9 | v0.1.30 | 2026-11-01 | version number (v0.1.30: the shared slider gained the opt-in option `fullPanel`, used by motion planning only); no change to this app's code, behaviour or picture |
| 10 | v0.1.31 | 2026-11-02 | version number (v0.1.31: a new app, line-parameterization from a lecture notebook; the shared `Rotate` turns a centred Text about its position, `tools/new-app.mjs` gained `--source`); no change to this app's code, behaviour or picture |
| 11 | v0.1.32 | 2026-11-05 | A-SF-08: landing-page thumbnail (`tools/make-thumbnails.mjs`); no change to this app's code, behaviour or picture |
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
| I-SF-01 | Show the numbers x̂ and σ̂² (and the gains K) under the picture | the Kalman equations of the Details become concrete | differs from the original | F-SF-05 |
| I-SF-02 | A harness run in Mathematica at the snapshot settings (zEst, σEst) | the port checked against the original's own numbers | operator time | F-SF-05 |
| I-SF-03 | A stacked σ subsuperscript label (a shared `Subsuperscript`) | labels exactly as in the original | a shared text form | D-SF-03 |
| I-SF-04 | A `shared/plot.js` rule for line-only legend swatches (as Mathematica's) | no app-side workaround | shared change | D-SF-02 |

## 11. Errors in the original (conceptual and mathematical)

Checked when porting (rule 9): the Kalman update, the densities (`NormalDistribution[μ, σ]` with σ = √σ²) and
the peak height 1/(√(2π) σ) are correct.

| ID | Kind | Where in the original | What is (probably) wrong | What the port does | Effect of correcting it | Status |
|----|------|-----------------------|--------------------------|--------------------|-------------------------|--------|
| E-SF-01 | text | Details, recursive equations | K_i and x̂_{i+1} use σ²₂ and z₂ where measurement i (σ²ᵢ, zᵢ) is meant; the code uses σSq[[n]] and z[[n]] correctly | shows the original text unchanged | text only | kept |
