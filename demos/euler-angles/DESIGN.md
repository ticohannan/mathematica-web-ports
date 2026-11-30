# Design document: Euler Angles: Precession, Nutation, and Spin

| | |
|---|---|
| Code version: | 0.1.45 |
| Document revision | 5 (2026-10-17) — §11 Errors in the original (R-C); checklist items as operator procedures (R-B) |
| Status | describes the app as implemented; changes go through *Proposed changes* (§8) and [`docs/DESIGN_PROCESS.md`](../../docs/DESIGN_PROCESS.md) |
| Original | Wolfram Demonstrations Project, "Euler Angles: Precession, Nutation, and Spin", contributed by Kevin Hernandez, based on a program by Sándor Kabai (CC BY-NC-SA 3.0). Readable source: [`docs/original-source/euler-angles.txt`](../../docs/original-source/euler-angles.txt) |
| Port files | `model.js` (orientations, bookmarks, geometry constants; pure), `main.js` (the Manipulate on `shared/manipulate.js`: the three sliders, the bookmarks, the gyroscope as a three.js scene that is the picture's renderer; v0.1.21), `index.html` (with the start-up notice, A-EA-08) |

## 1. Purpose and background

The original uses a **gyroscope** to illustrate the three Euler angles of a 3-2-3 (z-y-z) rotation.
Caption: "Here a gyroscope is used to illustrate the Euler angles in a 3-2-3 rotation. The outer ring
is fixed in space. The angles are generally designated ψ, θ, φ or α, β, γ." Each nested body turns by
one angle: the middle ring by the **precession** angle about the fixed z axis, the inner ring
additionally by the **nutation** angle about the middle ring's y axis, and the rotor additionally by
the **spin** angle about its own z axis. Coordinate frames drawn on each body show how the three
rotations compose. The port makes this run in a browser with the same controls and geometry.

## 2. Scope

In scope: the original's three angle sliders, its bookmarks and bookmark animation, the gyroscope
geometry and frames, rotate/zoom of the 3D view (§4), plus the port additions in §4.4.
Out of scope (would need a design entry first): other Euler conventions, angle read-outs in other
units, physics (torque, real precession dynamics), saving views.

## 3. Users and use cases

| ID | User | Use case |
|----|------|----------|
| UC-EA-01 | student | change one Euler angle at a time and see which body turns about which axis |
| UC-EA-02 | student | step through the bookmarked sequence pos0 … pos6 that builds a rotation and undoes it |
| UC-EA-03 | student | look at the gyroscope from other directions |
| UC-EA-04 | tester | compare with the original's snapshot states |

## 4. Features

### 4.1 Controls

| ID | Feature | Why | Since | Verified by |
|----|---------|-----|-------|-------------|
| F-EA-01 | Three labelled sliders "precession angle" (a1), "nutation angle" (a2), "spin angle" (a3): 0 … 360 degrees, step 1, default 0, each with a value field and the ⊕ animation panel | set each Euler angle (UC-EA-01) | v0.1.0 | e2e "has the three labelled sliders of the original"; e2e "keyboard on a slider changes the angle"; e2e "typing a value in the field sets the angle"; e2e "slider animation" |
| F-EA-02 | Bookmarks menu (placeholder "—", then pos0 … pos6 = (0,0,0) (45,0,0) (45,30,0) (45,30,15) (0,30,15) (0,0,15) (0,0,0)); choosing one sets the three angles; the menu keeps showing the last choice after the sliders move | a ready-made sequence that applies the three rotations and removes them again (UC-EA-02) | v0.1.0 | e2e "bookmark pos3 = (45, 30, 15)"; unit "bookmark interpolation hits pos0..pos6"; golden "euler angles: snapshot states are the bookmark positions" |
| F-EA-03 | "Animate bookmarks": runs through pos0 … pos6 with linear interpolation (`InterpolationOrder -> 1`), 9 s per cycle, looping until stopped; each start begins at pos0; the angle fields show the interpolated (non-integer) values | shows the sequence as a movement | v0.1.0 | e2e "moves through the bookmarks and can be stopped"; M-EA-05 |

### 4.2 Model (`model.js`)

| ID | Feature | Why | Since | Verified by |
|----|---------|-----|-------|-------------|
| F-EA-04 | Nested rotations: middle ring Rz(a1); inner ring Rz(a1)·Ry(a2); rotor Rz(a1)·Ry(a2)·Rz(a3) (3-2-3 / ZYZ) | the meaning of the three Euler angles | v0.1.0 | unit "orientation is Rz(a1).Ry(a2).Rz(a3)"; unit "spin axis: tilted by the nutation angle"; unit "spin does not move the spin axis"; e2e "bookmark pos3 = (45, 30, 15)" |

### 4.3 Graphics (three.js, scene constants from the original)

| ID | Feature | Why | Since | Verified by |
|----|---------|-----|-------|-------------|
| F-EA-05 | Outer torus (fixed): radius 16, tube 1, yellow (1, 1, 0.4), in the YZ plane | the fixed reference of the gyroscope | v0.1.0 | M-EA-02 |
| F-EA-06 | Middle torus: radius 12, light blue (0.6, 0.8, 1), turns with precession | shows the first rotation | v0.1.0 | M-EA-02 |
| F-EA-07 | Inner torus: radius 8, orange (1, 0.6, 0.4), turns with precession and nutation | shows the second rotation | v0.1.0 | M-EA-02 |
| F-EA-08 | Rotor: disk (radius 5, height 2) and cube (side 6), green-yellow (0.8, 1, 0.2), turns with all three angles | shows the third rotation (spin) | v0.1.0 | M-EA-02; e2e "loads without errors and draws a non-blank 3D scene" |
| F-EA-09 | Axles on both sides: yellow along z from 10.7 to 17.4 (radius 0.5, fixed), blue along y from 6.7 to 13.4 (radius 0.5, middle ring), red along z from 1 to 9.4 (radius 0.3, inner ring) | show the rotation axes physically | v0.1.0 | M-EA-03 |
| F-EA-10 | Coordinate frames, lines of length 25 with italic labels at 27: black X Y Z (fixed), blue x y z (middle ring), red x y z (inner ring), olive (0.4, 0.5, 0.1) x y z (rotor); one label per moving frame (z, y, z) shifted sideways so overlapping labels stay readable (the original pads it with four spaces) | show how each rotation moves the axes | v0.1.0 | M-EA-04 |
| F-EA-11 | View: plot range ±35, `ViewPoint -> 0.35 {6, 1, 2}`, `ViewAngle -> π/8`, z up, no bounding box; picture as wide as its column, at most 520 px (original 400, D-EA-04) | the original's camera | v0.1.0 | M-EA-01; review |
| F-EA-12 | Mouse drag rotates, wheel zooms and right-drag pans the 3D view | the original's "Rotate and Zoom in 3D" (UC-EA-03) | v0.1.0 | e2e "mouse drag on the scene rotates the view" |
| F-EA-13 | Title and caption of the original | explains what is shown | v0.1.0 | M-EA-07 |

### 4.4 Port additions

| ID | Feature | Why | Since | Verified by |
|----|---------|-----|-------|-------------|
| A-EA-01 | "Initial settings" button: all angles to 0, bookmark menu cleared (see K-EA-01) | stands in for the Manipulate ⊕ menu → Initial Settings | v0.1.0 | e2e "resets all angles" |
| A-EA-02 | "Reset view" button: camera back to the original viewpoint | there is no other way back after rotating the view | v0.1.0 | inventory; M-EA-01 |
| A-EA-03 | `window.__demo` automation hook (state, orientations, rendered spin axis) | automated browser tests | v0.1.0 | e2e "bookmark pos3 = (45, 30, 15)" |
| A-EA-04 | "All demos" link back to the landing page | site navigation | v0.1.0 | inventory; M-GEN-01 |
| A-EA-05 | Credit footer: original title, authors, licence, adaptation notice, links | required by the CC BY-NC-SA 3.0 licence | v0.1.1 | e2e "attribution on" |
| A-EA-06 | Recovers by itself after the browser restores a lost WebGL context (GPU reset, driver update, sleep): redraws the same view on the white background | without it the scene vanished and came back on black only after the next interaction | v0.1.11 | e2e "redraws by itself after the WebGL context is lost and restored" |
| A-EA-07 | Standalone bundle: `npm run bundle -- euler-angles` writes this app alone, with exactly the files it loads, a root page, README and licence texts, to `dist/euler-angles/` (§6.1) | rule 7: anyone can take this one app and host it elsewhere | v0.1.15 | e2e "bundle: euler-angles runs from its own folder"; unit "bundle contents listed in DESIGN.md match the collector" |
| A-EA-08 | Start-up notice (DEC-22): `shared/requirements.js` with `data-needs-webgl2` (watchdog: the page counts as started when `window.__demo.ready` is set) and a `<noscript>` notice in the picture; a clear message when the browser lacks JavaScript modules or WebGL 2 or the page does not start | a clear message instead of an empty or dead page; the last apps without it | v0.1.21 | e2e "start-up notice when"; e2e "WebGL 2 notice on" |
| A-EA-09 | Landing-page thumbnail `thumbnail.webp`: the picture at the initial settings, made by `tools/make-thumbnails.mjs`; the card's picture links to this app | requested 2026-11-05 | v0.1.32 | e2e "every card on the landing page has a thumbnail that loads" |

## 5. UI inventory

Every interactive element of the page, identified by its `data-testid` (or that of the nearest
ancestor); `*` matches any text. Checked by the browser test "every control on … is specified in
its design document".

| data-testid | Feature |
|-------------|---------|
| `*-a1` | F-EA-01 |
| `*-a2` | F-EA-01 |
| `*-a3` | F-EA-01 |
| `scene-canvas` | F-EA-12 |
| `bookmarks` | F-EA-02 |
| `animate-bookmarks` | F-EA-03 |
| `reset` | A-EA-01 |
| `reset-view` | A-EA-02 |
| `crumbs` | A-EA-04 |
| `credits` | A-EA-05 |

## 6. Design

- `model.js` holds the angle specification, the bookmarks, the orientation formulas and all
  geometry constants of the original's Initialization; it has no DOM or WebGL code and is unit-tested.
- `main.js` (v0.1.21) is one `Manipulate({…})` call of `shared/manipulate.js`: the three sliders as Mathematica
  control specs (`{{a1, 0, "precession angle"}, 0, 360, 1}` …, with the port's own number fields, `steps: undefined`),
  `setState` restricted to the three angles (`merge`), and the picture `{id: 'graphic', renderer}`. The renderer
  (`Gyroscope`) builds, once and before the controls (as before, so the canvas has the same size), a three.js scene
  graph whose nesting mirrors the gyroscope: fixed → middle ring (rotated by a1 about z) → inner ring (a2 about y) →
  rotor (a3 about z); its `draw({a1, a2, a3})` only sets the three group rotations and renders. The bookmark menu and
  "Animate bookmarks" (panel tool bar) call the layer's `setState`; "Initial settings" is the layer's reset (plus
  clearing the menu). Not `View3D`: it has no `ViewAngle`, adds a content group and refits the camera, which would
  change the scene (gap reported).
- Mathematica's view (`ViewPoint`, `ViewAngle`, z vertical) is emulated by `shared/three-helpers.js` `createViewer`;
  labels are HTML overlays. Lighting (since v0.1.21, decision 2026-10-23, DEC-36, D-EA-05): as View3D's
  `Lighting -> Automatic` — Mathematica's documented default lights from `shared/mma-lighting.js`, attached to the
  camera, on the displayed colour values (`outputColorSpace = LinearSRGBColorSpace`), as in dh-parameters (D-DH-02).
- Start-up notice (since v0.1.21, decision 2026-10-23, DEC-37, A-EA-08): `index.html` loads
  `shared/requirements.js` with `data-needs-webgl2` before the module and has the `<noscript>` notice in `#graphic`,
  as the other apps; the layer's hook (`window.__demo.ready`) tells the watchdog that the page started.

### 6.1 Building and deploying this app alone

Rule 7: this one app can be taken out of the repository and hosted anywhere.

- Command, in the repository folder: `npm run bundle -- euler-angles` → `dist/euler-angles/` (with `--zip` also `dist/euler-angles.zip`;
  `npm run bundle -- --all` bundles every app). `tools/bundle-app.mjs` follows every file the page loads (HTML, import
  map, static and literal dynamic imports, stylesheets, pictures) and copies exactly those, keeping the repository's
  folder layout, so no path is rewritten; it stops with a list of problems if a reference cannot be resolved.
- Contents (generated with `npm run bundle -- --update-docs`; unit "bundle contents listed in DESIGN.md match the
  collector" keeps the table current):

<!-- bundle-contents:begin (generated by `npm run bundle -- --update-docs`; do not edit by hand) -->
| Area | Files | Files loaded by the page |
|---|---|---|
| the app (`demos/euler-angles/`) | 3 | `index.html`, `main.js`, `model.js` |
| `shared/` | 18 | `clock.js`, `graphics-extras.js`, `graphics.js`, `linalg.js`, `manipulate.js`, `mma-colors.js`, `mma-exact.js`, `mma-extra.js`, `mma-lighting.js`, `random.js`, `requirements.js`, `style.css`, `svg-frame.js`, `svg-plot.js`, `three-helpers.js`, `ui-extra.js`, `ui-interval.js`, `ui.js` |
| `vendor/three/` | 9 | `addons/controls/OrbitControls.js`, `addons/lines/Line2.js`, `addons/lines/LineGeometry.js`, `addons/lines/LineMaterial.js`, `addons/lines/LineSegments2.js`, `addons/lines/LineSegmentsGeometry.js`, `addons/renderers/CSS2DRenderer.js`, `three.core.js`, `three.module.js` |
| added by the bundler | 8 | `index.html`, `README.md`, `.nojekyll`, `LICENSE.md`, `LICENSES/CC-BY-NC-SA-3.0.txt`, `LICENSES/MIT.txt`, `demos/euler-angles/DESIGN.md`, `vendor/three/LICENSE` |
<!-- bundle-contents:end -->

- Added files: `index.html` opens the app (the app's "All demos" link, `../../index.html`, leads back to it and links
  to the app), a generated `README.md` (title, the credits of the footer, licence summary, how to serve and test),
  `.nojekyll` (GitHub Pages), this document, `LICENSE.md` and the `LICENSES/` texts of the SPDX identifiers found in the
  copied files, and `vendor/three/LICENSE` (three.js).
- Requirements: any static web server (`npx serve`, `python -m http.server`, GitHub Pages); not `file://` (browsers
  block ES modules there); a browser with ES modules and import maps (Firefox ≥ 108, Chrome/Edge ≥ 89, Safari ≥ 16.4);
  WebGL 2 (three.js draws the whole picture; without it the start-up notice explains why, A-EA-08). No server-side code.
- Checked by e2e "bundle: euler-angles runs from its own folder" (`tests/e2e/bundle.spec.js`): the bundle folder alone is
  served, its root page must open the app, the app must start (`window.__demo.ready`) without page errors, every request
  must stay inside the folder and succeed, and every script and stylesheet of the bundle must be loaded.

## 7. Deviations (D) and notes (N)

| ID | Kind | Description |
|----|------|-------------|
| D-EA-01 | deviation | Torus/rotor tessellation is smoother. (Until v0.1.20 also: lighting approximated Mathematica's default coloured lights; since v0.1.21 D-EA-05.) |
| D-EA-02 | deviation | Bookmark animation (9 s per cycle) and slider animation (6 s per sweep) speeds are guesses; Mathematica's defaults may differ. |
| D-EA-03 | deviation | Labels are HTML overlays: always on top, never hidden behind geometry. |
| D-EA-04 | deviation | The 3D picture is as wide as its column, at most 520 px (original `ImageSize -> 400`). |
| D-EA-05 | deviation | Colours and lighting as the other 3D ports (D-DH-02, D-RS-02): the renderer writes the displayed colour values directly (`outputColorSpace = LinearSRGBColorSpace`, no linear→sRGB encoding) and the lights are Mathematica's documented default lights of `shared/mma-lighting.js` (what `shared/graphics3d-view.js` View3D does for `Lighting -> Automatic`), instead of `shared/three-helpers.js`'s older approximation with sRGB output (K-EA-02). An intentional visible change of v0.1.21: the rings, axles and rotor are shaded with the coloured lights (darker, more saturated), and the unlit axis lines show their colour values unencoded (darker); everything else in the scene is unchanged (3D parity tool: the scene graph differs only in the lights under the camera and the output colour space; state identical). |
| K-EA-01 | known issue | While "Animate bookmarks" runs, "Initial settings" and slider moves are overwritten by the next animation frame (the animation is not stopped). Found by design review, v0.1.6. What the original does in the same situation (⊕ menu → Initial Settings during the bookmark animation) is to be checked (M-EA-08); the port is to behave like the original. A possible improvement is I-EA-01. |
| K-EA-02 | known issue (lead) | Lighting lead (found with K-RS-10 of the robot-singularities app, whose `shared/mma-lighting.js` reproduces Mathematica's documented default `Lighting`, confirmed in Mathematica 15.0.1): `shared/three-helpers.js` places the default lights with the colours of directional lights 1 and 3 swapped, the 4th light RGBColor[0, 0.18, 0.5] instead of RGBColor[0, 0, 0.18] and the green light at z = 2 instead of 3. Not changed (it is part of D-EA-01); to be compared with the original's snapshots before any change, which would go through §8. Resolved in v0.1.21: the page now uses `shared/mma-lighting.js` (DEC-36, D-EA-05). |
| N-EA-01 | note | `s1 = a1/1°` in the extracted source is `(a1/1)°` = a1 degrees in radians (box grouping), not a bug. |
| N-EA-02 | note | Sliders go 0 … 360; the original has no negative angles. |

## 8. Proposed changes

Proposals for this app are tracked separately.

## 9. Revision history

| Doc rev. | Code version | Date | Change |
|----------|--------------|------|--------|
| 1 | v0.1.0 | 2026-10-02 | feature list written with the first port |
| 1 | v0.1.1 | 2026-10-03 | credit footer added (A-EA-05) |
| 2 | v0.1.6 | 2026-10-03 | full design document: purpose, scope, use cases, reasons, versions, UI inventory, design, change process; no feature changes |
| 3 | v0.1.7 | 2026-10-03 | P-EA-01 withdrawn; K-EA-01 to be checked against the original (M-EA-08); §10 *Improvements to consider* added; no feature changes |
| 3 | v0.1.8 | 2026-10-03 | no change (motion-planning numerics and comparison tooling only) |
| 3 | v0.1.9 | 2026-10-03 | no change (WebKit browser tests added, test tooling only) |
| 3 | v0.1.10 | 2026-10-03 | no change (WebKit browser tests now required to publish; test tooling only) |
| 4 | v0.1.11 | 2026-10-05 | P-EA-02 approved and implemented as A-EA-06: redraw after a WebGL context is restored (shared viewer code) |
| 4 | v0.1.12 | 2026-10-06 | no behaviour change (seven further apps added to the site; their additions to `shared/style.css` apply only to their own pages); lighting lead K-EA-02 recorded |
| 4 | v0.1.13 | 2026-10-12 | no change to this app (collision beep with a mute checkbox in prm-seven-link; new `shared/beep.js` used only there) |
| 4 | v0.1.14 | 2026-10-16 | no change to this app (Mathematica harness tooling; snapshot-state golden tests for the seven newer apps) |
| 5 | v0.1.15 | 2026-10-17 | §11 Errors in the original added; Mathematica checklist items rewritten as operator procedures; standalone bundle: §6.1, A-EA-07, tools/bundle-app.mjs; review fixes |
| 6 | v0.1.16 | 2026-10-18 | version number only (batch B release); no change to this app |
| 7 | v0.1.17 | 2026-10-18 | version number only (harness run 2 accepted); no change to this app |
| 8 | v0.1.18 | 2026-10-18 | version number only (harness run 3 accepted for manipulability-ellipsoid); no change to this app |
| 9 | v0.1.19 | 2026-10-21 | version number only (shared Manipulate layer added, four apps migrated to it); no change to this app |
| 10 | v0.1.20 | 2026-10-21 | version number only (Manipulate layer extended, eleven more apps migrated to it); no change to this app |
| 11 | v0.1.21 | 2026-10-23 | `main.js` on the shared Manipulate layer; **decision 2026-10-23:** the newer lighting (Mathematica's documented default lights of `shared/mma-lighting.js`, linear output colour space) replaces createViewer's older approximation — a visible, intentional change (D-EA-05; scene graph otherwise identical); **:** the start-up notice (`shared/requirements.js` with WebGL 2 check, `<noscript>`) added (A-EA-08) |
| 12 | v0.1.22 | 2026-10-25 | version number; bundle table (`shared/manipulate.js` now also loads `shared/graphics-extras.js` and `shared/svg-frame.js` for the new Graphics options `Axes`/`Frame`/`PlotLabel`); no change to this app's code, behaviour or picture (pixel parity with v0.1.21) |
| 13 | v0.1.23 | 2026-10-25 | version number; the shared code gained plot functions, a geometry kit, 3D text and tube primitives and fixes for new apps (v0.1.23); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.22) |
| 14 | v0.1.24 | 2026-10-26 | version number; the shared code gained a clock for bodies that read the time, Locator variables that change between one point and a list, sector disks and Opacity on points and text (v0.1.24); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.23) |
| 15 | v0.1.25 | 2026-10-26 | version number; the shared code gained one page clock (`shared/clock.js`: slider animations and app animations read it, tests fix it), tolerant `Equal`/`Unequal` in `shared/wl.js` and exact slider texts from saved states (v0.1.25); `main.js`: the "Animate bookmarks" tour runs on the page clock (`animate` of `shared/clock.js`) instead of its own animation-frame loop — same timing, now testable with a fixed clock (e2e "with the page clock fixed"); no change to behaviour or picture (pixel and scene parity with v0.1.24) |
| 16 | v0.1.26 | 2026-10-27 | version number; the shared code gained region and density plots (`RegionPlot`, two-parameter `ParametricPlot`, `DensityPlot`), `BSplineCurve`, decorated insets, textures on polygons, `settleInterval` for bodies that pause between evaluations, typeset control headings and fixes found by the seven new ports (v0.1.26); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.25) |
| 17 | v0.1.27 | 2026-10-28 | version number; the shared code gained spans with a step, a cyclic `Riffle`, `EvenQ`/`OddQ`, `ArcCos`/`ArcSin`, `DeleteCases`, `ToString` and `StringForm` (`shared/wl.js`), legend labels that are pictures and Mathematica's `Placed[…, {pos, align}]` form, `Automatic` in PlotStyle lists, `Fraction` labels, 3D `Line` with several polylines, and View3D's `Epilog` and `SphericalRegion: false` (v0.1.27); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.26) |
| 18 | v0.1.28 | 2026-10-29 | version number; the shared slider gained the option `pauseWhenHidden` (off by default) plays and steps a stored value outside its range from the position shown, and stops a playing animation when the slider is disabled (it went on) (v0.1.28); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.27) |
| 19 | v0.1.29 | 2026-11-01 | version number (v0.1.29: motion-planning fixes F-12 and F-08 only, no shared code changed); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.28) |
| 20 | v0.1.30 | 2026-11-01 | version number (v0.1.30: the shared slider gained the opt-in option `fullPanel`, used by motion planning only); no change to this app's code, behaviour or picture |
| 21 | v0.1.31 | 2026-11-02 | version number (v0.1.31: a new app, line-parameterization from a lecture notebook; the shared `Rotate` turns a centred Text about its position, `tools/new-app.mjs` gained `--source`); no change to this app's code, behaviour or picture |
| 22 | v0.1.32 | 2026-11-05 | A-EA-09: landing-page thumbnail (`tools/make-thumbnails.mjs`); no change to this app's code, behaviour or picture |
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

Ideas for making the app better than the original. **None of them is implemented**: the port
reproduces the original's behaviour. An idea becomes work only when Tico turns it into a
proposal in §8 and approves it.

| ID | Improvement | Benefit | Cost / risk | Related |
|----|-------------|---------|-------------|---------|
| I-EA-01 | "Initial settings" and any slider input stop a running bookmark animation (was P-EA-01) | the reset wins; no fight between the user and the animation | may differ from the original (see M-EA-08) | K-EA-01 |
| I-EA-02 | Allow negative angles (−180 … 180) | rotations in both directions, as in most textbooks | slider ranges differ from the original | N-EA-02 |
| I-EA-03 | Show the rotation matrix Rz(a1)·Ry(a2)·Rz(a3) with its current numbers | connects the picture with the formula | more page content (needs an F- entry) | F-EA-04 |
| I-EA-04 | Hide labels that are behind geometry | the picture is easier to read when rotated | needs depth tests for the HTML labels; small cost per frame | D-EA-03 |

## 11. Errors in the original (conceptual and mathematical)

Where the original is probably wrong, as distinct from the notes of §7 that are merely unusual (rule 9,
[`docs/DESIGN_PROCESS.md`](../../docs/DESIGN_PROCESS.md) rule 9). Checked on 2026-10-17 against the readable source
[`docs/original-source/euler-angles.txt`](../../docs/original-source/euler-angles.txt).

| ID | Kind | Where in the original | What is (probably) wrong | What the port does | Effect of correcting it | Status |
|----|------|-----------------------|--------------------------|--------------------|-------------------------|--------|
| — | none found | — | Checked: the nesting `gimbal = Rotate[{c2, c3r, …}, s1, {0,0,1}]`, `c3r = Rotate[{c3, rotorr, …}, s2, {0,1,0}]`, `rotorr = Rotate[{rotor, axis3}, s3, {0,0,1}]` composes R<sub>z</sub>(precession)·R<sub>y</sub>(nutation)·R<sub>z</sub>(spin) about the current axes, i.e. the 3-2-3 (z-y-z) Euler rotation the caption names (the forward reference to `c3r` and `rotorr` before their assignment resolves at evaluation, N-EA-01 for the degree conversion); the rings are tori in the y-z plane with radii 16, 12, 8, so the z axles (z 10.7…17.4) join the outer and middle rings and stay fixed under the precession, the y axles (6.7…13.4) join the middle and inner rings and are the nutation axis, the red z axles (1…9.4) join rotor and inner ring; each frame is drawn inside the body it belongs to; the bookmarks pos0…pos6 give the stated angles; the caption's naming (ψ, θ, φ or α, β, γ) is a common convention. The range 0…360° for nutation reaches every orientation twice, which is redundant, not wrong (N-EA-02). | — | — | — |
