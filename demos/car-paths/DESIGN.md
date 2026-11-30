# Design document: Shortest Path for Forward and Reverse Motion of a Car

| | |
|---|---|
| Code version: | 0.1.45 |
| Document revision | 5 (2026-10-17) — §11 Errors in the original (R-C); checklist items as operator procedures (R-B) |
| Status | describes the app as implemented; changes go through *Proposed changes* (§8) and [`docs/DESIGN_PROCESS.md`](../../docs/DESIGN_PROCESS.md) |
| Original | Wolfram Demonstrations Project, "Shortest Path for Forward and Reverse Motion of a Car", contributed by Francesco Bernardini and Aaron T. Becker, published January 4, 2023 (CC BY-NC-SA 3.0). <https://demonstrations.wolfram.com/ShortestPathForForwardAndReverseMotionOfACar/>. Readable source: [`docs/original-source/car-paths.txt`](../../docs/original-source/car-paths.txt); snapshots: `docs/original-snapshots/car-paths-*.png` |
| Port files | `carpaths.js` (constants, the Reeds–Shepp and Dubins formulas, `drawPath` and the Graphics list without the Locators (`picture`) as `shared/graphics.js` data (v0.1.21), one evaluation of the Manipulate body; pure), `main.js` (the Manipulate on `shared/manipulate.js`: controls, locators, locator glyphs, plot label; v0.1.20), `index.html`; shared: `demos/common/car-icon.js` (`drawCar` returning Graphics data since v0.1.21, `wheelAngle`; owner dubins-path, COMMON-DECISIONS §3; since v0.1.20, before a copy in `carpaths.js`, which re-exports both; `demos/common/car-graphics.js` of v0.1.20 is gone) |

## 1. Purpose and background

Shows the shortest path between two poses (position of the rear-axle centre and heading) of a car with a minimum
turning radius *r*<sub>min</sub>: either a Reeds–Shepp car (forward and reverse gear; the optimum is one of 48 words of
at most five arcs/straights) or a Dubins car (forward only; six words). The user moves the start and goal cars and their
headings with locators, changes *r*<sub>min</sub>, and slides a blue car along the path. The Reeds–Shepp code is a
conversion of the MIT-licensed Python library `reeds_shepp.py` (nathanlct, benjaminbecker); the Dubins words were added
by the authors of the Demonstration.

## 2. Scope

In scope: the original's controls (progress, *r*<sub>min</sub>, type, swap button), the four invisible locators with
their coupling rules, the Reeds–Shepp and Dubins formulas, the drawing (path with construction circles, three cars,
locator glyphs, plot label).
Out of scope (would need a design entry first): drawing all candidate paths (commented out in the original), obstacles,
other car models, export of the path.

## 3. Users and use cases

| ID | User | Use case |
|----|------|----------|
| UC-CP-01 | student | move start and goal cars and see the shortest Reeds–Shepp path and its length |
| UC-CP-02 | student | compare the Dubins path with the Reeds–Shepp path, and see that swapping start and goal changes only the Dubins length |
| UC-CP-03 | student | drive the car along the path with the progress slider and watch gear changes and steering |
| UC-CP-04 | tester | compare the port with the original's saved state and snapshots |

## 4. Features

### 4.1 Controls

| ID | Feature | Why | Since | Verified by |
|----|---------|-----|-------|-------------|
| F-CP-01 | "progress" slider 0…1, step 0.001, labelled value field and ⊕ animation panel (`{{progress, 0.0}, 0, 1, 0.001, Appearance -> "Labeled", ImageSize -> 500}`), default 0 | drive the blue car along the path (UC-CP-03) | v0.1.0 | e2e "has the controls of the original with their defaults: progress, r_min, type and the swap button"; e2e "moving the progress slider with the mouse moves the blue car along the path"; M-CP-03 |
| F-CP-02 | *r*<sub>min</sub> slider 0.001…10, step 0.001, labelled, default 3; the body corrects non-numeric values to 3 and clamps to 0.001…10 | the minimum turning radius | v0.1.0 | e2e "the r_min value field changes the turning radius and the path length"; unit "input corrections of minRadius and progress" |
| F-CP-03 | "type" setter Reeds-Shepp (default) / Dubins | the two car models (UC-CP-02) | v0.1.0 | e2e "the Dubins setter gives 26.47 in the configuration of snapshot 2"; unit "type Dubins uses the six forward-only words" |
| F-CP-04 | Button "swap start and goal": `locs = Join[locs[[3;;4]], locs[[1;;2]]]; locsOld = locs` | metric vs non-metric (UC-CP-02) | v0.1.0 | e2e "swap start and goal exchanges the cars and the Reeds-Shepp length stays 24.08"; unit "swap start and goal exchanges the locator pairs" |
| F-CP-05 | Four invisible locators (`{{locs, …}, {-14, -9}, {14, 9}, Locator, Appearance -> None}`): 1 start position, 2 start orientation, 3 goal position, 4 goal orientation; pointer positions limited to −14…14 × −9…9; LocatorPane picking: a press within 12 px grabs a locator in place, a press anywhere else makes the nearest of the four jump to the press point and drags it (D-CP-06), also while progress is animating | moving the cars (UC-CP-01) | v0.1.0 | e2e "dragging the start locator with the mouse moves the start car and keeps its heading"; e2e "dragging the goal orientation locator with the mouse turns the goal car"; e2e "dragging a car beyond 13 x 8 stops it at the limit"; M-CP-08; e2e "a press away from every locator moves the nearest locator there"; e2e "a press on the start car body drags the car"; e2e "dragging a car centre while progress is animating moves the car and the path follows" |

### 4.2 Model (`carpaths.js`)

| ID | Feature | Why | Since | Verified by |
|----|---------|-----|-------|-------------|
| F-CP-06 | Locator coupling of the Manipulate body: a moved position is clamped to ±13 × ±8, keeps the heading of the OLD locator pair and carries its orientation marker; a moved marker sets the heading (`angfrom1to2`) and is put back 2 units from the car; `locsOld` follows | headings are set by dragging a marker around the car (Q-CP-02) | v0.1.0 | unit "dragging the start position keeps the heading and carries the orientation marker 2 units away"; unit "dragging an orientation marker turns the car and holds the marker 2 units away"; unit "the goal locators behave like the start locators"; unit "positions are clamped to 13 x 8 (tighter than the locator range 14 x 9)" |
| F-CP-07 | Reeds–Shepp optimum: `getAllPaths` (12 formulas `path1`…`path12`, each plain / `timeflip` / `reflect` / `reflect∘timeflip`), `getOptimalPath` = first shortest (`First@MinimalBy`) | the shortest path with both gears (UC-CP-01) | v0.1.0 | unit "Reeds-Shepp optimal lengths agree with the upstream Python library (fixture)"; unit "every Reeds-Shepp and Dubins candidate path ends at the goal (independent integrator)"; unit "ties keep generation order: straight behind picks the timeflip variant of path1"; unit "the Reeds-Shepp length does not change when start and goal are swapped (Details text)"; golden "car-paths: getOptimalPath of the saved inputs equals the saved optPath, 3 of 4 parameters bit for bit"; golden "car-paths: the saved optPath is the correctly rounded exact result (why the port differs by 1 ulp)"; golden "car-paths: snapshots 3 and 4 (r_min 8.142, poses read off the pictures) give about 18.18 and 56.43"; golden "car-paths: saved state 1 (machine-number poses, r_min 6.318) gives the saved optPath bit for bit"; golden "car-paths: snapshot 3: Reeds-Shepp with r_min 8.142 gives the saved path word, parameters within 1 ulp, label 18.18 and 5.76"; golden "car-paths: snapshot 3: path7 with the machine terms of Theta + Pi/2 + a added first reproduces the saved parameters (evidence for K-CP-11)" |
| F-CP-08 | Dubins optimum: `getAllDubinsPaths` (`dLSL`, `dLSR`, `dRSR`, `dRSL`, `dLRL`, `dRLR`), `getOptimalDubinsPath` = first shortest | the forward-only car (UC-CP-02) | v0.1.0 | unit "Dubins paths drive forward only and are never shorter than the Reeds-Shepp path (Details text)"; unit "Dubins U-turn has length pi times r_min, ties keep the order LSL, LSR, RSR, RSL, LRL, RLR"; golden "car-paths: snapshot 2 (Dubins, both headings turned by pi) reads path length 26.47 and distance 20.62"; golden "car-paths: snapshot 2: Dubins with machine-number markers gives the saved optPath bit for bit, label 26.47 and 20.62"; golden "car-paths: snapshot 4: Dubins with r_min 8.142 gives the saved optPath bit for bit, label 56.43 and 5.76" |
| F-CP-09 | Helpers with the original's names: `changeOfBasisR` (goal in the start's frame, lengths ÷ *r*<sub>min</sub>), `modπ` (`modPi`, result in (−π, π]), `mod2π` (`mod2Pi`, [0, 2π)), `cart2Polar`, `angfrom1to2`, `createPathElement`, `reverseSteering`, `reverseGear`, `timeflip`, `reflect`, `pathLength`; constants sLEFT = −1, sSTRAIGHT = 0, sRIGHT = 1, gFORWARD = 1, gBACKWARD = −1 | the formulas work with radius 1 at the origin | v0.1.0 | unit "changeOfBasisR: goal in the frame of the start, lengths divided by minRadius"; unit "modPi maps into (-pi, pi] and keeps pi as pi (the Python maps it to -pi)"; unit "mod2Pi maps into [0, 2pi) and its Phi < 0 branch is dead"; unit "cart2Polar: radius and Mathematica ArcTan[x, y] angle, and 0 at the origin"; unit "createPathElement reverses the gear of a negative parameter"; unit "reverseSteering, reverseGear, timeflip and reflect"; unit "constants of the original: sLEFT -1, sSTRAIGHT 0, sRIGHT 1, gFORWARD 1, gBACKWARD -1"; unit "angfrom1to2 gives the headings of the default cars: -pi/2 (start) and -ArcTan[1/2] (goal)"; unit "pathLength is the sum of the parameters" |
| F-CP-10 | `getPos`: pose of the car after `progress` × path length, and `Alpha` (= *r*<sub>min</sub> on a left arc, −*r*<sub>min</sub> on a right arc, 0 straight) for the front wheels | the moving car (UC-CP-03) | v0.1.0 | unit "getPos: a quarter left turn of radius 2 ends at (2, 2) heading up, Alpha = r_min"; unit "getPos: a backward right arc moves the car to (-1, -1) and turns it left, Alpha = -r_min"; unit "getPos: progress stops inside an element"; unit "getPos: at progress 0 the car sits at the start with the wheels of the first arc (snapshot 1 shows turned front tyres)" |
| F-CP-11 | Progress cache exactly as written: recompute when `progress == progressOld \|\| progressOld == -1`, else `progressOld = progress` (never active, Q-CP-06) | fidelity | v0.1.0 | unit "progressOld stays -1, so the path is recomputed on every evaluation (the cache never works)"; unit "with a progressOld other than -1 the path is kept until progress repeats (cache branch as written)" |
| F-CP-12 | Degenerate poses as in the original: identical start and goal give a zero-length path; zero-length elements are kept (Q-CP-04); the original's ρ == 0 branches of `path5` (live) and `path7` (dead) | same output as the original in edge cases | v0.1.0 | unit "identical start and goal: the original gives a zero-length path (the Python would divide by zero)"; unit "straight ahead gives L0 S5 L0: zero-length elements are kept (the DeleteCases pattern with exact 0 never matches reals)"; unit "the rho == 0 branch of path7 can never run (u1 = 20/16 > 1)" |
| F-CP-13 | Initial values of the Manipulate variables (`locs` = `locsOld` = {{−10, −5}, {−10, −7}, {8, 5}, {10, 4}}, progress 0, progressOld −1, *r*<sub>min</sub> 3, Reeds-Shepp) and one evaluation of the body per change | same opening picture as the original | v0.1.0 | golden "car-paths: the saved state is the state after the first evaluation of the initial settings"; golden "car-paths: evaluating the saved state again keeps locators, settings and path word"; unit "the first evaluation of the initial settings keeps the locators and computes the path"; golden "car-paths: snapshot 1: the Settings are the live state, with exact integer poses, label 24.08 and 20.62" |

### 4.3 Graphics (SVG)

| ID | Feature | Why | Since | Verified by |
|----|---------|-----|-------|-------------|
| F-CP-14 | Path (`drawPath`): orange, Thickness 0.005; for each arc first the grey construction circle (Thin) and its centre (PointSize 0.01), then the arc `Circle[c, r, {angS, angE}]`; straight elements as lines | shows the path and its turning circles | v0.1.0 | unit "drawPath: arcs with centres, angles and construction circles, lines for straight elements"; unit "drawPath: a forward right arc has angE < angS (drawn between the two angles, K-CP-01)"; e2e "loads without errors and draws the path, the three cars and the locator glyphs"; review; golden "car-paths: snapshot 4: the two forward right arcs of 1.42 and 4.80 rad have angE < angS and are drawn over their own length, as the picture shows (K-CP-01)" |
| F-CP-15 | Cars (`drawCar`): body 2 × 1 with its rear axle at the pose, yellow headlights (Opacity 0.8·opac), axles and tyres in Darker[Gray], front tyres turned by `ArcTan[Alpha ∓ .375, 1.4]`, black arrow (Arrowheads 0.02); start car Green 0.2, goal car Red 0.2, moving car Blue 0.6, drawn in this order after the path | the car poses and the steering | v0.1.0 | unit "drawCar: body rectangle of the car centred at the rear axle"; unit "drawCar: front wheels turn by ArcTan[Alpha - .375, 1.4] and ArcTan[Alpha + .375, 1.4] (Mathematica argument order)"; unit "drawCar: headlights, axles, four tyres and the arrow, with the opacities of the original"; M-CP-02 |
| F-CP-16 | Locator glyphs drawn at `locsOld`: default locator glyph for the positions; `colorLocatorOrient` (vertical reticle only, circle, faint ring) rotated by the heading, Darker[Green] for the start, Red for the goal | shows which locator does what | v0.1.0 | e2e "loads without errors and draws the path, the three cars and the locator glyphs"; M-CP-02 |
| F-CP-17 | Plot label "path length: `Round[pathLength·r_min, 0.01]`   distance: `Round[Norm[goal − start], 0.01]`" (Style 14, Black); PlotRange {{−15, 15}, {−10, 10}}, ImageSize 620 | the numbers of the Demonstration (Q-CP-01) | v0.1.0 | e2e "plot label reads path length 24.08 and distance 20.62 at the start, as in the original snapshot"; golden "car-paths: snapshot 1 label reads path length 24.08 and distance 20.62"; unit "distance includes the heading difference: 20.62 at the initial settings (the xy distance would be 20.59)"; unit "Round[x, 0.01] display rounding"; golden "car-paths: snapshot 2: Dubins with machine-number markers gives the saved optPath bit for bit, label 26.47 and 20.62"; golden "car-paths: snapshot 3: Reeds-Shepp with r_min 8.142 gives the saved path word, parameters within 1 ulp, label 18.18 and 5.76"; golden "car-paths: snapshot 4: Dubins with r_min 8.142 gives the saved optPath bit for bit, label 56.43 and 5.76" |
| F-CP-18 | Title, caption and details text of the original | explains the Demonstration | v0.1.0 | M-CP-01 |

### 4.4 Port additions

| ID | Feature | Why | Since | Verified by |
|----|---------|-----|-------|-------------|
| A-CP-01 | "Initial settings" button: all controls and locators back to the opening state | stands in for the Manipulate ⊕ menu → Initial Settings | v0.1.0 | e2e "Initial settings restores the opening state" |
| A-CP-02 | Arrow keys move a focused locator (0.1 units; Shift = 0.5); each key press is one update | keyboard access | v0.1.0 | e2e "arrow keys move a focused locator (port addition)" |
| A-CP-03 | `window.__demo` automation hook (state, view values, label text, `moveLocator`, `setState`, `worldToClient`) | automated tests | v0.1.0 | e2e "the Dubins setter gives 26.47 in the configuration of snapshot 2" |
| A-CP-04 | "All demos" link (the private-preview banner of v0.1.0–v0.1.1 was removed in v0.1.12, when publication was cleared) | site navigation | v0.1.0 | inventory; M-GEN-01 |
| A-CP-05 | Credit footer: original title, authors, licence, adaptation notice | required by CC BY-NC-SA 3.0 | v0.1.0 | e2e "attribution on" |
| A-CP-06 | Start-up notice (watchdog, `<noscript>`) when the page cannot start (DEC-22) | a clear message instead of an empty page | v0.1.0 | e2e "start-up notice when" |
| A-CP-07 | Standalone bundle: `npm run bundle -- car-paths` writes this app alone, with exactly the files it loads, a root page, README and licence texts, to `dist/car-paths/` (§6.1) | rule 7: anyone can take this one app and host it elsewhere | v0.1.15 | e2e "bundle: car-paths runs from its own folder"; unit "bundle contents listed in DESIGN.md match the collector" |
| A-CP-08 | Landing-page thumbnail `thumbnail.webp`: the picture at the initial settings, made by `tools/make-thumbnails.mjs`; the card's picture links to this app | requested 2026-11-05 | v0.1.32 | e2e "every card on the landing page has a thumbnail that loads" |

## 5. UI inventory

Every interactive element of the page, identified by its `data-testid` (or that of the nearest ancestor); `*`
matches any text. Checked by the browser test "every control on … is specified in its design document".

| data-testid | Feature |
|-------------|---------|
| `slider-progress` | F-CP-01 |
| `value-progress` | F-CP-01 |
| `plus-progress` | F-CP-01 |
| `play-progress` | F-CP-01 |
| `stepback-progress` | F-CP-01 |
| `stepfwd-progress` | F-CP-01 |
| `slider-minRadius` | F-CP-02 |
| `value-minRadius` | F-CP-02 |
| `plus-minRadius` | F-CP-02 |
| `play-minRadius` | F-CP-02 |
| `stepback-minRadius` | F-CP-02 |
| `stepfwd-minRadius` | F-CP-02 |
| `setter-type-*` | F-CP-03 |
| `button-swap` | F-CP-04 |
| `locator-*` | F-CP-05, A-CP-02 |
| `reset` | A-CP-01 |
| `crumbs` | A-CP-04 |
| `details` | F-CP-18 |
| `credits` | A-CP-05 |

## 6. Design

- `carpaths.js` holds every function of the original's initialization code under the same name (`modπ`/`mod2π` are
  spelled `modPi`/`mod2Pi`), in the same order of operations, plus `evaluate(state)`, which performs exactly one
  evaluation of the Manipulate body: locator coupling and clamping, `start`/`goal`, the input corrections of
  *r*<sub>min</sub> and progress, the progress cache, `getPos`, and the two label values. Since v0.1.21 `drawPath(color,
  path, pose, minRadius, showConstruction)` returns `{color, Table[…]}` as `shared/graphics.js` data like the original
  (per element `{If[showConstruction, {Gray, PointSize[0.01], Point[center], Thin, Gray, Circle[center, r]}],
  Circle[center, r, {angS, angE}]}` or `{Line[{posOld, pos}]}`, annotated `construction-center-k`,
  `construction-circle-k`, `path-piece-k`; before, `{kind, …}` records), `drawCar` (re-exported) returns Graphics data,
  and `picture(state, view)` is the Graphics list without the Locators (path, the three cars with `Arrowheads[.02]` as
  `arrowSize`); no DOM code, unit-tested (numbers read with `annotations()`).
- Paths are arrays of `[param, steer, gear]` machine numbers, as after the original's `N[path]`.
- Mathematica semantics come from the shared helpers: tolerant `==`, `<`, `>`, `<=`, `>=` (`shared/mma.js`) wherever
  the original compares reals, `Mod`, `Round[x, 0.01]` (half to even), `Total` (compensated sum), `MinimalBy` (input
  order), a bit-exact `ArcTan[x, y]` (`shared/mma-exact.js`, Mathematica argument order) and BLAS-style `Norm`.
- `main.js` (v0.1.20; 100 → 86 lines in v0.1.21) is one `Manipulate({…})` call of `shared/manipulate.js`: the four locators as one `Locator`
  control over the list `locs` (the page keeps their test ids `locator-1` … `locator-4`), the progress slider and the
  `Row` of *r*<sub>min</sub>, type and the swap `Button` as Mathematica control specs (the sliders keep the port's own
  steps and number fields, `steps: undefined`; their widths 500 and 150 px are set on the page), a body returning
  `{state, view, graphics}` (`evaluate`; the graphics `picture` followed by the four locator glyphs; the body's
  corrections of progress and *r*<sub>min</sub> are written back into the controls by the layer), and `after` for the
  plot label. The layer keeps the Manipulate variables (`locs`,
  `locsOld`, `progress`, `progressOld`, `optPath`, `minRadius`, `type`) and evaluates the body after every control
  change, as Mathematica re-evaluates the body. A locator drag sets
  `locs[i]` to the pointer position (limited to the locator range) once per animation frame and evaluates.
- The invisible Manipulate locators sit at `locs`; the drawn glyphs sit at `locsOld`, as in the original.
- Drawing order follows the original's `Graphics` list: path (with construction), start car, goal car, moving car,
  locator glyphs. The cars are `drawCar` of `demos/common/car-icon.js` (its default options are this Demonstration's
  car; Graphics data since v0.1.21, before drawn by `demos/common/car-graphics.js` `carGraphics`); the default locator glyphs are written as data, the two
  orientation glyphs `Rotate[colorLocatorOrient[…], θ]` still as SVG through the layer's `Raw` (the browser tests
  read their `rotate(θ)` transform). The plot label is an HTML line above the SVG (D-CP-05).

### 6.1 Building and deploying this app alone

Rule 7: this one app can be taken out of the repository and hosted anywhere.

- Command, in the repository folder: `npm run bundle -- car-paths` → `dist/car-paths/` (with `--zip` also `dist/car-paths.zip`;
  `npm run bundle -- --all` bundles every app). `tools/bundle-app.mjs` follows every file the page loads (HTML, import
  map, static and literal dynamic imports, stylesheets, pictures) and copies exactly those, keeping the repository's
  folder layout, so no path is rewritten; it stops with a list of problems if a reference cannot be resolved.
- Contents (generated with `npm run bundle -- --update-docs`; unit "bundle contents listed in DESIGN.md match the
  collector" keeps the table current):

<!-- bundle-contents:begin (generated by `npm run bundle -- --update-docs`; do not edit by hand) -->
| Area | Files | Files loaded by the page |
|---|---|---|
| the app (`demos/car-paths/`) | 3 | `carpaths.js`, `index.html`, `main.js` |
| `shared/` | 16 | `clock.js`, `graphics-extras.js`, `graphics.js`, `manipulate.js`, `mma-colors.js`, `mma-exact.js`, `mma-extra.js`, `mma.js`, `random.js`, `requirements.js`, `style.css`, `svg-frame.js`, `svg-plot.js`, `ui-extra.js`, `ui-interval.js`, `ui.js` |
| `demos/common/` | 1 | `car-icon.js` |
| added by the bundler | 8 | `index.html`, `README.md`, `.nojekyll`, `LICENSE.md`, `LICENSES/CC-BY-NC-SA-3.0.txt`, `LICENSES/MIT.txt`, `demos/car-paths/DESIGN.md`, `docs/third-party/reeds-shepp-curves-LICENSE.txt` |
<!-- bundle-contents:end -->

- Added files: `index.html` opens the app (the app's "All demos" link, `../../index.html`, leads back to it and links
  to the app), a generated `README.md` (title, the credits of the footer, licence summary, how to serve and test),
  `.nojekyll` (GitHub Pages), this document, `LICENSE.md` and the `LICENSES/` texts of the SPDX identifiers found in the
  copied files.
- The bundle also carries `docs/third-party/reeds-shepp-curves-LICENSE.txt`, the MIT notice of the library the original's
  Reeds–Shepp code was converted from (listed as a notice in `tools/bundle-app.config.json`).
- Requirements: any static web server (`npx serve`, `python -m http.server`, GitHub Pages); not `file://` (browsers
  block ES modules there); a browser with ES modules and import maps (Firefox ≥ 108, Chrome/Edge ≥ 89, Safari ≥ 16.4);
  no WebGL needed (SVG only). No server-side code.
- Checked by e2e "bundle: car-paths runs from its own folder" (`tests/e2e/bundle.spec.js`): the bundle folder alone is
  served, its root page must open the app, the app must start (`window.__demo.ready`) without page errors, every request
  must stay inside the folder and succeed, and every script and stylesheet of the bundle must be loaded.

## 7. Deviations (D), quirks kept (Q), known issues (K) and notes (N)

| ID | Kind | Description |
|----|------|-------------|
| Q-CP-01 | quirk kept | The label "distance" is `Norm[goal - start]` of the {x, y, θ} triples: the heading difference (not reduced modulo 2π) is included. Initial settings: 20.62, while the planar distance is 20.59. |
| Q-CP-02 | quirk kept | Car positions are clamped to ±13 × ±8 by the body, tighter than the locator range ±14 × ±9: dragging further leaves the car at the limit while the pointer moves on. A moved position keeps the heading computed from the OLD locator pair. |
| Q-CP-03 | quirk kept | Equal-length paths: `First@MinimalBy` keeps generation order (path1 plain, timeflip, reflect, reflect∘timeflip, then path2 …; Dubins: LSL, LSR, RSR, RSL, LRL, RLR). Which of several equally short paths is drawn therefore depends on that order (and on last-bit rounding, K-CP-02). |
| Q-CP-04 | quirk kept | `DeleteCases[paths, {0, _, _}, 2]` never removes anything: the pattern's exact `0` does not match the machine `0.` of `N[path]`. Zero-length elements stay in the path, and a zero-length arc still draws its grey construction circle and centre (e.g. two circles for a car driving straight ahead). |
| Q-CP-05 | quirk kept | Dead code kept: `If[Phi < -π, …]` in `modπ` and `If[Phi < 0, …]` in `mod2π` (Mod already gives 0 ≤ Phi < 2π), and the `ρ == 0` branch of `path7` (then u1 = 20/16 > 1). |
| Q-CP-06 | quirk kept | The progress cache never works: `progressOld` starts at −1 and is only assigned in the branch that requires `progressOld != -1`, so the path is recomputed on every evaluation. |
| D-CP-01 | deviation | The port always computes with machine numbers. The original's initial settings are exact numbers (integer locators, *r*<sub>min</sub> = 3), so Mathematica evaluates the formulas symbolically until `N[path]`, and comparisons are exact. For the saved state this gives 0.6464033872903242 for the first parameter where the port (and any machine-arithmetic order, and the Python) gives 0.6464033872903241; a 300-bit evaluation rounded once reproduces all four saved parameters (fixture `exactDefault`). Only last bits differ; the labels are unaffected. |
| D-CP-02 | deviation | What counts as one update differs: Mathematica's front end decides how often it re-evaluates during a drag (and the body assigns its own variables, which can trigger further evaluations); the port evaluates once per animation frame with the latest pointer position and once per key press. The body is idempotent, so the final picture is the same. |
| D-CP-03 | deviation | Sizes approximate Mathematica's: Thickness/PointSize as fractions of the plot width, default line width 1 px, `Thin` = AbsoluteThickness[0.25] = 0.25 px at ImageSize 620 (construction circles, headlight edges), the arrowhead (Arrowheads[.02]) drawn as a plain triangle, the locator glyphs as SVG (the orientation glyph's `Antialiasing -> False` is not reproduced). Headlight edges get the headlight opacity (K-CP-08). Measured darkest pixel of a grey construction circle at the initial settings: snapshot 1 220/255, port 204/255 in Chromium (181 with the shared 0.5 px `Thin` of the first draft); the remaining difference is rasterisation of sub-pixel strokes. |
| D-CP-04 | deviation | Slider value fields show "0" where Mathematica shows "0." (an HTML number field cannot show a trailing point); slider, setter and ⊕ panel look like the shared port controls, not like Mathematica's. |
| D-CP-05 | deviation | The plot label is an HTML line (14 px, black, centred) above the SVG instead of text inside the graphic; font differs. |
| D-CP-06 | deviation (resolved in v0.1.1) | Locator picking. v0.1.0: only a press within 12 CSS px of an invisible locator grabbed it, a press elsewhere did nothing, so the cars could not be dragged by their bodies (O-CP-01). The original's `Locator` controls are LocatorPane locators, which "by default direct any click to the nearest locator" (Wolfram Language reference, LocatorPane, Details). Since v0.1.1 (shared `addLocators`, `pickAnywhere`): a press within 12 px grabs the nearest locator in place (the pointer offset is kept), a press anywhere else makes the nearest of the four locators jump to the press point and drags it; all four are always active; on an exact tie the first in the order start, start orientation, goal, goal orientation wins. PORT DEVIATION kept: the 12 px zone in which a press grabs a locator WITHOUT making it jump (pointer offset kept) is the port's own choice — the distance at which Mathematica grabs an invisible locator without a jump is unknown (M-CP-08 (c)), and so is its order on exact ties (M-CP-08 (d), K-CP-10). A press that grabs a locator also gives it keyboard focus (port addition A-CP-02). During a drag see D-CP-02. |
| K-CP-01 | known issue (lead, resolved 2026-10-16 by snapshot 4) | `Circle[c, r, {angS, angE}]` with angE < angS (forward right or backward left arcs): the port draws the arc between the two angles (it covers [min, max]). Snapshot 1 supported this (the goal-side right arc of 1.11 rad is drawn short, not as its 2π complement). **Settled by the snapshot Settings:** snapshot 4 stores its optPath (Dubins, *r*<sub>min</sub> 8.142; `tests/golden/car-paths.original-states.json`): two forward right arcs of 1.4165 and 4.8013 rad, both with angE < angS (start arc angS = π, angE = 1.725; goal arc angS = 1.725, angE = −3.076). The picture car-paths-4.png shows the start arc short (up and right of the green car) and the goal arc long, running below its circle's centre round to the red car: each arc is drawn over its own length angS − angE, as the port draws it; a 2π-complement convention would have drawn 4.87 and 1.48 rad. No change (golden "car-paths: snapshot 4: the two forward right arcs of 1.42 and 4.80 rad have angE < angS and are drawn over their own length, as the picture shows (K-CP-01)"). |
| K-CP-02 | known issue (lead) | Ties between different paths: which one is drawn depends on whether `MinimalBy` compares lengths exactly, with SameQ's last-bit tolerance or with Equal's tolerance, and on how `Total` rounds. Example from the fixture: start (10.567, 3.978, 2.365506), goal (2.433, 6.701, −0.211651), *r*<sub>min</sub> 10 has five equally short paths; the port and the Python pick different words. Check in Mathematica. |
| K-CP-03 | known issue (lead) | Tolerant comparisons can admit values just outside a formula's domain (`ρ >= 2` with ρ a hair below 2, then `Sqrt[ρ² − 4]` of a tiny negative number; `ArcSin` of a value a hair above 1 in `path5`/`path7`). Mathematica then computes complex numbers; the port gets NaN and such a path is never chosen. What Mathematica draws in that case is unknown. |
| K-CP-04 | known issue (lead) | Machine `Sin`, `Cos`, `ArcCos`, `ArcSin`, `Sqrt`, `Mod` may differ in the last bit between Mathematica and the browser (only `ArcTan` and `Norm` are bit-exact reproductions). Matters only for exact ties (K-CP-02) and at domain edges (K-CP-03). |
| K-CP-05 | known issue (lead) | The original draws its own `Locator` objects at `locsOld` (static positions) on top of the invisible Manipulate locators at `locs`. Whether a click on a glyph can grab such a static locator instead of the Manipulate locator is not known; the port always drags the Manipulate locator. |
| K-CP-06 | known issue (lead) | Differences between the upstream Python and the original (the port keeps the original): radians and division by *r*<sub>min</sub> (Python: degrees, radius 1); `modπ` gives (−π, π] (Python `M`: [−π, π)), so a half-turn element keeps its gear; `path2` does not reduce Phi first (Python does); extra `ρ == 0` branch in `path5` (Python divides by zero for identical poses) and `ρ > 0` checks; zero-length elements kept (Python removes them); `Total` vs left-to-right `sum`; the Dubins words have no Python counterpart (checked by geometry, the Details text and snapshot 2). |
| K-CP-07 | known issue (lead, display part resolved in v0.1.1) | Slider values: Mathematica's *r*<sub>min</sub> slider may produce 0.001 + k·0.001 with other last bits than the port's snapped value; a value typed into the field as an integer would be exact in Mathematica (exact arithmetic, D-CP-01). extra-checks.wls, Mathematica 15.0.1, Tico's run 2026-10-06: the `Round[…, 0.01]`/`Round[…, 0.1]` display strings are "24.08", "669.7", "670.", "20.62", which confirms the port's label formatting (F-CP-17) — resolved for the display. The slider's last bits and typed integer values were not part of that check and stay open. **Snapshot Settings (2026-10-16):** the original's slider values are min + k·step in machine arithmetic: snapshot 4 stores progress 0.34900000000000003 = 349 × 0.001 (not the decimal 0.349) and *r*<sub>min</sub> 8.142 = 0.001 + 8141 × 0.001. The port's shared slider rounds a stepped value to 10 decimals (0.349 for that position), one ulp away; with progress only the last bits of the moving car's pose can differ. Still open: typed integer values (exact in Mathematica). |
| K-CP-08 | known issue (lead) | `EdgeForm[{Thin, Black}]` inside `{Yellow, Opacity[0.8 opac], …}`: whether Mathematica applies the opacity to the headlight edges; the port does. |
| K-CP-09 | known issue (lead) | D-CP-01 is verified for the saved state only. The other exact states (after "swap start and goal" and with Dubins at the initial settings, *r*<sub>min</sub> 3) were not compared; `N` of a symbolic expression is not guaranteed to be correctly rounded. Example: after the swap the port's straight piece is 4.699796477066469, the exact value rounds to 4.699796477066468. Check with wolframscript. |
| K-CP-10 | known issue (lead, resolved in v0.1.1) | Locator picking in the original (D-CP-06). Answer: observation O-CP-01 (Mathematica 15.0.1, 2026-10-06: the cars can be dragged by pressing on them, also while the animation runs) and the LocatorPane reference (any click goes to the nearest locator). Changed: nearest-locator picking (D-CP-06). Still unverified: from how far a press grabs a locator without making it jump, and which locator wins when two lie on top of each other (M-CP-08). |
| K-CP-11 | known issue (lead, answered 2026-10-17; fix proposed as P-CP-02) | Order of the sum `Theta + π/2 ± a` in `t = modπ[…]` / `mod2π[…]` (13 places in `carpaths.js`: path3–path12 and dLRL/dRLR). Evidence: snapshot 3 (machine-number poses, *r*<sub>min</sub> 8.142, Reeds-Shepp, `tests/golden/car-paths.original-states.json`) stores optPath {{0.4273569245847597, L, −}, {0.6563135594931571, R, +}, {0.6563135594931571, L, +}, {0.4926843942081116, R, −}}, path7 (C|CuCu|C) in its timeflip variant. The port finds the same word and the same u bit for bit, but t = 0.42735692458475966 and v = 0.49268439420811155, 1 ulp lower each (label 18.18 unaffected). With Theta = −1.61126714922706 and a = 0.46782774701692315: (Theta + π/2) + a = 0.42735692458475966 (the port, left to right), (Theta + a) + π/2 = 0.4273569245847597 (the saved value); v = modπ[t − Phi] follows t; `2 Sin[u]/rho` as a·(1/b) or a/b makes no difference here. What this shows: the original did NOT add left to right with N[π/2] in place; it does not show which rule it used, because three candidates give the saved …597 here: (a) the machine terms first and the exact π/2 last, (b) all terms (π/2 as N[π/2]) added in Plus's canonical, i.e. ascending, order (Theta, a, π/2), (c) a correctly rounded (compensated) sum; Theta + (π/2 + a) also gives …597. With rule (a) all four machine-number states agree bit for bit (snapshots 2, 3, 4 and saved state 1, tried on a scratch copy of `carpaths.js`; the app is unchanged; the current order: 3 of 4; rules b and c were not tried); the exact-input state (snapshot 1) stays as D-CP-01. How to settle (wolframscript, two lines): (1) `With[{t = -1.61126714922706, a = 0.46782774701692315}, {t + Pi/2 + a, t + N[Pi/2] + a, (t + Pi/2) + a}] // InputForm` — if only the first is 0.4273569245847597 and the second 0.42735692458475966, the exact π/2 is what moves (rule a); if the first two are both …597, Plus reorders or compensates machine terms (rule b or c); the third must be …5966 (the port's order). (2) `{1. + 1.*^-16 + -1., 1. + 1.*^-16 + 1.*^-16} // InputForm` — written order gives {0., 1.}; ascending canonical order (b) gives {1.1102230246251565*^-16, 1.0000000000000002}; a compensated sum (c) gives {1.*^-16, 1.0000000000000002}. Meaning for `carpaths.js`: (a) write `(Theta ± a) + PI / 2` in the 13 places; (b) a helper that sorts the machine summands of every multi-term Plus (also `t - Phi + π/2` and others) before adding; (c) a compensated `plus` helper; if (1) shows the port's order, the snapshot came from another version. The decision is Tico's (a proposed change); the port stays as it is until then. Tests: golden "car-paths: snapshot 3: path7 with the machine terms of Theta + Pi/2 + a added first reproduces the saved parameters (evidence for K-CP-11)"; the bit-for-bit test "car-paths: snapshot 3: the saved optPath bit for bit (K-CP-11, order of Theta + Pi/2 + a)" is skipped until this is decided. **Answered (Tico's run, Mathematica 15.0.1, `_internal/checks/check-K-CP-11.wls`, 2026-10-17):** (1) `{0.4273569245847597, 0.42735692458475966, 0.42735692458475966}` — only the form with the exact `Pi/2` gives the saved …597; `t + N[Pi/2] + a` gives the port's …5966; (2) `{0., 1.}` — machine terms are added in written order (no sorting, no compensated sum). So rule (a): Mathematica adds the machine terms first, in written order, and the exact π/2 last. The port matches the original only after writing `(Theta ± a) + PI / 2` in the 13 places — proposed change P-CP-02 (approval pending); until then the bit-for-bit snapshot-3 test stays skipped. |
| O-CP-01 | observation | Testing round 1 (Mathematica 15.0.1, 2026-10-06): in v0.1.0 the centres of the cars could not be dragged in the port; in the original they can, even while progress is animating. Cause: the 12 px grab radius (D-CP-06). Fixed in v0.1.1; tests e2e "a press away from every locator moves the nearest locator there", e2e "a press on the start car body drags the car", e2e "dragging a car centre while progress is animating moves the car and the path follows". |
| O-CP-02 | observation | Saved state 1 (Mathematica 15.0.1, saved 2026-10-06; `tests/golden/car-paths.owner-state-1.json`): machine-number poses, *r*<sub>min</sub> 6.318, progress 0.4. `getOptimalPath` of its locators reproduces the saved optPath bit for bit, and evaluating the state leaves it unchanged (golden "car-paths: saved state 1 (machine-number poses, r_min 6.318) gives the saved optPath bit for bit"). Supports D-CP-01: with machine-number inputs the port and the original agree to the last bit (exception found later in snapshot 3: K-CP-11). |
| N-CP-01 | note | `Times` is Orderless in Mathematica: products such as `gear*minRadius*sectionParam` in `getPos`/`drawPath` may be formed in another order there (last bit of drawn positions only). |
| N-CP-02 | note | The original's header comment says the formulas take "angle (in degrees)" (copied from the Python); the Wolfram code works in radians. |
| N-CP-03 | note | `getAllPaths` returns all candidates, but only the optimum is used: the line that would draw all of them in pink is commented out in the original ("This draws far too many lines"). |
| N-CP-04 | note | For right turns (Alpha < 0) the front-wheel angle `ArcTan[Alpha ± .375, 1.4]` lies between π/2 and π; a tyre rectangle turned by that angle about its centre looks the same as one turned by the small mirrored angle. |
| N-CP-05 | note | At progress 0 the moving car already shows the steering of the first path element (snapshot 1: turned front tyres). |

## 8. Proposed changes

Proposals for this app are tracked separately.

## 9. Revision history

| Doc rev. | Code version | Date | Change |
|----------|--------------|------|--------|
| 1 | v0.1.0 | 2026-10-06 | first port: feature list, quirks and deviations written with the port |
| 2 | v0.1.1 | 2026-10-06 | testing round 1: nearest-locator (LocatorPane) picking, also during the progress animation (F-CP-05, D-CP-06 and K-CP-10 resolved, O-CP-01); golden test for saved state 1 (O-CP-02); K-CP-07 display part resolved by extra-checks.wls; K-CP-01 picture requested again; M-CP-08 updated |
| 3 | v0.1.12 | 2026-10-06 | added to this repository and published: private-preview banner removed (A-CP-04), role line updated; no other feature changes. Versions v0.1.0 and v0.1.1 in this document (Since column, rows above) are versions of the separate repository the app was developed in, not of this repository |
| 3 | v0.1.13 | 2026-10-12 | no change to this app (collision beep with a mute checkbox in prm-seven-link; new `shared/beep.js` used only there) |
| 4 | v0.1.14 | 2026-10-16 | golden tests on the four snapshot states stored in the notebook (`tests/golden/car-paths.original-states.json`, `tools/extract_state.py --snapshots`): snapshots 2 and 4 bit for bit, snapshot 3 within 1 ulp, labels 26.47 / 18.18 / 56.43; K-CP-01 resolved (snapshot 4); new lead K-CP-11 (order of Theta + π/2 + a; one skipped test); K-CP-07 and O-CP-02 updated; no change to the app |
| 5 | v0.1.15 | 2026-10-17 | §11 Errors in the original added; Mathematica checklist items rewritten as operator procedures; standalone bundle: §6.1, A-CP-07, tools/bundle-app.mjs; review fixes |
| 6 | v0.1.16 | 2026-10-18 | version number only (batch B release); no change to this app |
| 7 | v0.1.17 | 2026-10-18 | version number only (harness run 2 accepted); no change to this app |
| 8 | v0.1.18 | 2026-10-18 | version number only (harness run 3 accepted for manipulability-ellipsoid); no change to this app |
| 9 | v0.1.19 | 2026-10-21 | version number only (shared Manipulate layer added, four apps migrated to it); no change to this app |
| 10 | v0.1.20 | 2026-10-21 | `main.js` rewritten on the shared Manipulate layer (`shared/manipulate.js`, `shared/graphics.js`): control specs in Mathematica's form, the picture as Graphics data; no change to behaviour or picture (all unit, golden and browser tests unchanged and passing; screenshots and Manipulate state identical to v0.1.19 at sample settings); the car icon now comes from `demos/common/car-icon.js` (`carpaths.js` re-exports `drawCar`, `wheelAngle`) and `demos/common/car-graphics.js` |
| 11 | v0.1.21 | 2026-10-23 | the model builds the picture as `shared/graphics.js` Graphics data and the body returns {state, view, graphics}; `main.js` shortened; `drawPath` returns Circle/Line/Point data like the original; the car icon is Graphics data (`car-graphics.js` removed); the old drawing output frozen in `tests/unit/fixtures/car-paths-drawing.pre-graphics.json` and tests that read the old format now read the same numbers through `annotations `/`Cases `; no change to behaviour or picture (screenshots and Manipulate state identical to v0.1.20 at sample settings) |
| 12 | v0.1.22 | 2026-10-25 | version number; bundle table (`shared/manipulate.js` now also loads `shared/graphics-extras.js` and `shared/svg-frame.js` for the new Graphics options `Axes`/`Frame`/`PlotLabel`); no change to this app's code, behaviour or picture (pixel parity with v0.1.21) |
| 13 | v0.1.23 | 2026-10-25 | version number; the shared code gained plot functions, a geometry kit, 3D text and tube primitives and fixes for new apps (v0.1.23); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.22) |
| 14 | v0.1.24 | 2026-10-26 | version number; the shared code gained a clock for bodies that read the time, Locator variables that change between one point and a list, sector disks and Opacity on points and text (v0.1.24); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.23) |
| 15 | v0.1.25 | 2026-10-26 | version number; the shared code gained one page clock (`shared/clock.js`: slider animations and app animations read it, tests fix it), tolerant `Equal`/`Unequal` in `shared/wl.js` and exact slider texts from saved states (v0.1.25); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.24) |
| 16 | v0.1.26 | 2026-10-27 | version number; the shared code gained region and density plots (`RegionPlot`, two-parameter `ParametricPlot`, `DensityPlot`), `BSplineCurve`, decorated insets, textures on polygons, `settleInterval` for bodies that pause between evaluations, typeset control headings and fixes found by the seven new ports (v0.1.26); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.25) |
| 17 | v0.1.27 | 2026-10-28 | version number; the shared code gained spans with a step, a cyclic `Riffle`, `EvenQ`/`OddQ`, `ArcCos`/`ArcSin`, `DeleteCases`, `ToString` and `StringForm` (`shared/wl.js`), legend labels that are pictures and Mathematica's `Placed[…, {pos, align}]` form, `Automatic` in PlotStyle lists, `Fraction` labels, 3D `Line` with several polylines, and View3D's `Epilog` and `SphericalRegion: false` (v0.1.27); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.26) |
| 18 | v0.1.28 | 2026-10-29 | version number; the shared slider gained the option `pauseWhenHidden` (off by default) plays and steps a stored value outside its range from the position shown, and stops a playing animation when the slider is disabled (it went on) (v0.1.28); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.27) |
| 19 | v0.1.29 | 2026-11-01 | version number (v0.1.29: motion-planning fixes F-12 and F-08 only, no shared code changed); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.28) |
| 20 | v0.1.30 | 2026-11-01 | version number (v0.1.30: the shared slider gained the opt-in option `fullPanel`, used by motion planning only); no change to this app's code, behaviour or picture |
| 21 | v0.1.31 | 2026-11-02 | version number (v0.1.31: a new app, line-parameterization from a lecture notebook; the shared `Rotate` turns a centred Text about its position, `tools/new-app.mjs` gained `--source`); no change to this app's code, behaviour or picture |
| 22 | v0.1.32 | 2026-11-05 | A-CP-08: landing-page thumbnail (`tools/make-thumbnails.mjs`); no change to this app's code, behaviour or picture |
| 23 | v0.1.33 | 2026-11-06 | version number (v0.1.33: four new apps; opt-in shared additions S-1 … S-7, unused by this app, and the locators of a Locator list made after the first evaluation); no change to this app's code, behaviour or picture |
| 24 | v0.1.34 | 2026-11-10 | version number (v0.1.34: the switch "errors of the original: kept \| corrected" for the apps with code-level findings in §11, `shared/errata.js`); no change to this app's code, behaviour or picture |
| 25 | v0.1.35 | 2026-11-11 | version number (v0.1.35: two new apps, paths-inside-a-polygon and voronoi-diagrams; no shared code changed); no change to this app's code, behaviour or picture |
| 26 | v0.1.36 | 2026-11-11 | version number (v0.1.36: the full colour menu of voronoi-diagrams); no change to this app's code, behaviour or picture |
| 27 | v0.1.37 | 2026-11-12 | version number (v0.1.37: thirteen control and signal ports and the shared modules they use; the additions to shared/plot.js, graphics.js and manipulate.js are opt-in); no change to this app's code, behaviour or picture |
| 28 | v0.1.38 | 2026-11-12 | version number (v0.1.38: one new app, forward-kinematics; shared/traditional-form.js is new, and `Lighting -> "Neutral"` in shared/mma-lighting.js and graphics3d-view.js is opt-in); no change to this app's code, behaviour or picture |
| 29 | v0.1.39 | 2026-11-12 | version number (v0.1.39: selective testing — tools/affected.mjs and publish:tested run only the browser tests a change can affect; no app code changed); no change to this app's code, behaviour or picture |
| 30 | v0.1.40 | 2026-11-13 | version number (v0.1.40: three truss ports; shared/truss.js is new; shared/graphics.js gains Mouseover, RotatedText, rounded and line-less Framed, Arrowheads[Large] and heads at given places, Grid alignment at "=", styled scripts and fitPlotRange — the changes to existing drawing are a styled script keeping its style and the baseline after it, and framed or backed labels keeping their outer spaces); no change to this app's code or behaviour |
| 31 | v0.1.41 | 2026-11-17 | version number (v0.1.41: fourteen ports, five on waves, five on fields and machines and four on geometry and ecology; shared additions, all opt-in: the TogglerBar and Animator controls, the Trigger options AppearanceElements and AnimationRepetitions, LocatorAutoCreate with All and count limits, Interpolation, Plot3D with Hue colours, StreamPlot and ContourPlot of an equation, Drop[list, {n}]; a Trigger over an infinite range runs at 1 unit per second, and automatic 3D ticks of a zero-width range give one tick); no change to this app's code, behaviour or picture |
| 32 | v0.1.42 | 2026-11-23 | version number (v0.1.42: one new app, Potential Fields, from Dr. Becker's Lecture 22 notebook; no shared code changed); no change to this app's code, behaviour or picture |
| 33 | v0.1.43 | 2026-11-25 | version number (v0.1.43: Dr. Becker's changes to Artificial Potential Fields; no shared code changed); no change to this app's code, behaviour or picture |
| 34 | v0.1.44 | 2026-11-27 | version number (v0.1.44: eight new apps, on predator–prey agents, Gaussian autocorrelation, solar mountings, asteroid-belt resonances, a planetary atmosphere, batch distillation, degrees of freedom of a distillation and Carnot cycles; no shared code changed); no change to this app's code, behaviour or picture |
| 35 | v0.1.45 | 2026-11-30 | version number (v0.1.45: one new app, Constrained Random Walk; no shared code changed); no change to this app's code, behaviour or picture |

## 10. Improvements to consider (not implemented)

| ID | Improvement | Benefit | Cost / risk | Related |
|----|-------------|---------|-------------|---------|
| I-CP-01 | Label the "distance" as a configuration-space norm, or show the planar distance next to it | users are not misled by a "distance" that includes the heading | changes the original's label | Q-CP-01 |
| I-CP-02 | Drop zero-length elements (and their construction circles) | no stray grey circles on straight paths | differs from the original's picture | Q-CP-04 |
| I-CP-03 | Optional overlay of all candidate paths (the original's commented-out pink drawing) | shows why the optimum wins | clutter; a new control needs a design entry | N-CP-03 |
| I-CP-04 | Exact (high-precision) evaluation while all inputs are integers | bit-identical numbers with the original at the initial settings | needs a high-precision math library; only the last bit changes | D-CP-01, K-CP-09 |

## 11. Errors in the original (conceptual and mathematical)

Where the original is probably wrong, as distinct from the quirks of §7 that are merely unusual (rule 9,
[`docs/DESIGN_PROCESS.md`](../../docs/DESIGN_PROCESS.md) rule 9). Every row is an open question for Tico; the port
keeps the original's behaviour. Checked on 2026-10-17 against the readable source
[`docs/original-source/car-paths.txt`](../../docs/original-source/car-paths.txt): the Reeds–Shepp and Dubins formulas
end at the goal (unit test with an independent integrator), the Dubins CCC words use the middle arc π + 2a > π (the
only CCC candidate that can be optimal), `getPos`/`drawPath` follow the arcs correctly, and the front-wheel angles
`ArcTan[Alpha ∓ .375, 1.4]` are the Ackermann angles for wheelbase 1.4 and half-track 0.375. The Details claims
"no more than five segments", "48 path types", "metric" (Reeds–Shepp) and "not a metric" (Dubins) are correct.

| ID | Kind | Where in the original | What is (probably) wrong | What the port does | Effect of correcting it | Status |
|----|------|-----------------------|--------------------------|--------------------|-------------------------|--------|
| E-CP-01 | conceptual | Plot label "distance: `Round[Norm[goal - start], 0.01]`" with `start`, `goal` = {x, y, θ} and θ from `angfrom1to2` in (−π, π] | The "distance" is the Euclidean norm of the pose difference in (x, y, θ): it adds radians to lengths and does not reduce the heading difference modulo 2π. Two cars at the same place with headings π − 0.01 and −π + 0.01 (almost the same pose) show "distance: 6.26"; at the initial settings it shows 20.62 where the distance of the two cars is 20.59. Next to "path length" a reader takes it for the distance between the cars. | keeps it (Q-CP-01) | The label would change in almost every state (e.g. 20.62 → 20.59 at the start), so the e2e and golden label tests ("label reads path length 24.08 and distance 20.62", snapshots 2–4) and M-CP-02, M-CP-05 would need new values or an "original mode". Offered as I-CP-01. | open |
| E-CP-02 | mathematical | `getAllPaths` and `getAllDubinsPaths`: `(*remove path elements that have parameter 0*) paths=DeleteCases[paths,{0,_,_},2]` | The pattern's exact `0` never matches the machine `0.` that `N[path]` produces, so zero-length elements are never removed, contrary to the comment (the Python library the code was converted from does remove them). Each zero-length arc still draws its grey construction circle and centre, e.g. two extra circles when the goal is straight ahead. | keeps it (Q-CP-04) | Fewer grey circles in degenerate cases; lengths and the moving car do not change. The unit test "straight ahead gives L0 S5 L0 …" and M-CP-07 would change; the snapshot states have no zero-length element. Offered as I-CP-02 (`DeleteCases[…, {0. \| 0, _, _}, 2]` or a tolerance). | open |
| E-CP-03 | numerical | Domain tests with tolerant comparisons, e.g. `dLSR`: `If[ρ>=2, u=Sqrt[ρ^2-4]; …]`, and `ArcSin`/`ArcCos` arguments in `path5`, `path7`, `dLRL`, `dRLR` | Mathematica's `>=` and `<=` on machine numbers are tolerant, so ρ a few ulps below 2 passes the test and `Sqrt` of a tiny negative number gives a complex parameter (likewise `ArcSin` of a value a hair above 1). What the original then draws (a complex path length in `MinimalBy`, an error box) is unknown; the correct result is the limit case (u = 0). | computes NaN and never chooses such a path (K-CP-03) | Clamping the argument (u = Sqrt[Max[0, ρ² − 4]]) would give the limit path; only states exactly on a domain boundary change. No golden state is there. No I- entry yet. | open |
| E-CP-04 | text | Details: "The changes of coordinates with velocity v are given by dx = v cos θ, dy = v sin θ, dθ = u, with the steering constraint limits u ∈ [−1/r<sub>min</sub>, 1/r<sub>min</sub>]" | With a velocity v, a bound on dθ/dt is a bound on the turning RATE, not on the turning radius: the minimum turning radius r<sub>min</sub> = abs(v)/abs(u) holds only for abs(v) = 1. Correct forms: dθ = u·v with abs(u) ≤ 1/r<sub>min</sub> (u is the curvature), or v ∈ {−1, 1} (unit speed, as in Reeds and Shepp). | shows the original's text (F-CP-18) | Text only (M-CP-01). | open |
