# Design document: Probabilistic Roadmap Method with Seven-Link Articulated Robot

| | |
|---|---|
| Code version: | 0.1.45 |
| Document revision | 6 (2026-10-17) — §11 Errors in the original (R-C); checklist items as operator procedures (R-B) |
| Status | describes the app as implemented; changes go through *Proposed changes* (§8) and [`docs/DESIGN_PROCESS.md`](../../docs/DESIGN_PROCESS.md) |
| Original | Wolfram Demonstrations Project, "Probabilistic Roadmap Method with Seven-Link Articulated Robot", contributed by Aaron T. Becker and Yitong Lu, published April 29, 2020 (CC BY-NC-SA 3.0). <https://demonstrations.wolfram.com/ProbabilisticRoadmapMethodWithSevenLinkArticulatedRobot/>. Readable source: [`docs/original-source/prm-seven-link.txt`](../../docs/original-source/prm-seven-link.txt); snapshots: `docs/original-snapshots/prm-seven-link-*.png` |
| Port files | `model.js` (constants, geometry, one evaluation of the Manipulate body; pure), `main.js` (the Manipulate on `shared/manipulate.js`: controls, locators, Graphics data; v0.1.20), `index.html` |

## 1. Purpose and background

A puzzle: drag the joints of a seven-link planar robot (brown) from its start configuration to one of seven goal
configurations (green) while touching the blue obstacles as rarely as possible. The scene reproduces Figure 2 of
Kavraki et al. (1996), the paper that introduced the probabilistic roadmap method; the Demonstration itself contains
no planner and no random sampling — it lets the user feel why planning in a 7-dimensional configuration space is hard.

## 2. Scope

In scope: the original's controls (restart, movement relative/absolute, goal 1–7), the seven invisible joint
locators, the rate-limited joint motion, collision counting, the status and success texts, the drawing.
Out of scope (would need a design entry first): an actual PRM planner, more goals, undo, other sounds.

## 3. Users and use cases

| ID | User | Use case |
|----|------|----------|
| UC-SL-01 | student | move the robot joint by joint to a goal configuration and see the collision count |
| UC-SL-02 | student | compare "relative" (one joint angle) with "absolute" (rotate the rest of the chain) movement |
| UC-SL-03 | tester | compare the port with the original's saved state and snapshots |

## 4. Features

### 4.1 Controls

| ID | Feature | Why | Since | Verified by |
|----|---------|-----|-------|-------------|
| F-SL-01 | "restart" button: collisions = 0, isCollide = False, loc = locOld = locstart (the goal and movement settings are kept) | start over (UC-SL-01) | v0.1.0 | e2e "colliding turns the robot red, counts one collision and disables the movement setter, then restart resets"; unit "restart resets collisions, isCollide and both locator lists" |
| F-SL-02 | "movement" setter: relative (default) / absolute; disabled while the robot is in collision (`Enabled -> Dynamic[!isCollide]`) | the two ways of moving the chain (UC-SL-02) | v0.1.0 | e2e "has the controls of the original: restart button, movement and goal setters"; e2e "absolute movement rotates the following links with the dragged one" |
| F-SL-03 | "goal" setter 1–7 (default 1), selecting rows c2…c8 of the original's goal table | choose the target configuration | v0.1.0 | e2e "a goal button redraws the goal configuration and the worst error" |
| F-SL-04 | Seven joint locators (`{{loc, locstart}, {18, 7}, {884, 884}, Locator, Appearance -> None}`): invisible, draggable, positions clamped to the workspace box | moving the robot (UC-SL-01) | v0.1.0 | e2e "dragging joint 7 with the mouse turns the last link a little per update" |

### 4.2 Model (`model.js`)

| ID | Feature | Why | Since | Verified by |
|----|---------|-----|-------|-------------|
| F-SL-05 | One evaluation of the Manipulate body per front-end update: the first joint whose locator moved turns by `Clip[angDiff[θ, θold], 0.05 {-1, 1}]` about the previous joint; link length stays 140 | the original's rate-limited, one-joint-at-a-time motion (Q-SL-01) | v0.1.0 | unit "a drag moves the link by at most 0.05 rad per evaluation"; unit "only the first changed locator is processed (Break)"; e2e "dragging joint 7 with the mouse turns the last link a little per update"; golden "seven-link: snapshots 2 to 5: every link of the dragged robot is 140 long (Cos and Sin of the original, within 1e-12)" |
| F-SL-06 | "relative": the following joints are translated by the dragged joint's displacement; "absolute": the following links are rotated by the same angle | the two movement modes | v0.1.0 | unit "relative movement translates all following joints by the displacement of the dragged joint"; unit "absolute movement rotates all following links by the same angle" |
| F-SL-07 | Collision test: any joint outside x 18…884 / y 7…884, or any link joint i → joint i+1 (i = 1…6) crossing an obstacle edge (`segmentIntersectionQ`, inclusive end points, parallel segments never intersect) | detect collisions as the original does (Q-SL-02, Q-SL-03) | v0.1.0 | unit "segmentIntersectionQ: crossing segments intersect, separate ones do not"; unit "segmentIntersectionQ: touching at an end point counts (inclusive 0 <= Gamma <= 1)"; unit "a joint outside the workspace counts as a collision"; golden "seven-link: snapshot 4: evaluating the saved state changes nothing and the status reads 14 collisions, worst error = 467.9"; golden "seven-link: snapshot 5: evaluating the saved state changes nothing and the status reads 36 collisions, worst error = 3.4" |
| F-SL-08 | Collision handling: the first colliding update counts one collision and keeps the colliding position in `loc` (robot drawn at `locOld`, in red); a further colliding update restores `loc = locOld`; a collision-free update accepts the move | the original's collision counter and "undo" | v0.1.0 | unit "first entry into a collision counts once and keeps loc, then the next colliding update reverts loc"; e2e "colliding turns the robot red, counts one collision and disables the movement setter, then restart resets" |
| F-SL-09 | Goal configuration og from the accumulated relative angles of the goal row; worst error = largest distance between corresponding joints of og and the robot (base included); success when worst error < 20 and no collision | the puzzle's objective | v0.1.0 | unit "goal configuration: og starts at the base and has 8 points, links of length 140"; unit "success needs worst error < 20 and no collision in the PREVIOUS evaluation"; golden "seven-link: worst error of the start position for goal 1 is 669.7, as in the original snapshot"; golden "seven-link: snapshot 1: evaluating the saved state changes nothing and the status reads 0 collisions, worst error = 669.7"; golden "seven-link: snapshot 2: evaluating the saved state changes nothing and the status reads 0 collisions, worst error = 752.6"; golden "seven-link: snapshot 3: evaluating the saved state changes nothing and the status reads 3 collisions, worst error = 748.9"; golden "seven-link: snapshot 4: evaluating the saved state changes nothing and the status reads 14 collisions, worst error = 467.9"; golden "seven-link: snapshot 5: evaluating the saved state changes nothing and the status reads 36 collisions, worst error = 3.4" |
| F-SL-10 | Constants of the original: 7 obstacles (Fig. 2 of [1]), base (445, 846), start joints, goal table, workspace 18…884 × 7…884 | same scene as the original | v0.1.0 | golden "seven-link: the saved state is the state after the first evaluation of the initial settings"; golden "seven-link: evaluating the saved state again changes nothing"; golden "seven-link: snapshot 1: the Settings are the live state (start position, goal 1, 0 collisions)" |

### 4.3 Graphics (SVG) and sound

| ID | Feature | Why | Since | Verified by |
|----|---------|-----|-------|-------------|
| F-SL-11 | Text "`n` collisions, worst error = `e`" above the workspace (worst error rounded to 0.1) and, on success, "Congratulations! You solved goal `g` in only `n` collisions!" | feedback to the player | v0.1.0 | e2e "status text reads "0 collisions, worst error = 669.7" at the start (as the original snapshot)"; e2e "success message when the robot matches the goal"; golden "seven-link: snapshot 3: evaluating the saved state changes nothing and the status reads 3 collisions, worst error = 748.9"; golden "seven-link: snapshot 5: evaluating the saved state changes nothing and the status reads 36 collisions, worst error = 3.4" |
| F-SL-12 | Drawing order and colours of the original: white workspace rectangle with thick black edge; blue obstacles with thick black edges; goal chain as a darker-green line with large points; robot as a brown line (red while colliding), Thickness 0.005; locator glyphs at the robot's accepted joints (`Locator /@ locOld`) | same picture as the original | v0.1.0 | e2e "loads without errors and draws workspace, obstacles, robot and goal"; review |
| F-SL-13 | Title, caption and details text of the original | explains the Demonstration | v0.1.0 | M-SL-01 |
| F-SL-14 | A beep on every newly counted collision (`collisions=collisions+1;Beep[];collideState = 1;`), not on the updates that undo further pushing; a short Web Audio tone (D-SL-02) | the original's audible collision feedback (P-SL-01) | v0.1.13 | unit "is silent until the first pointer press, then plays one tone per beep"; e2e "a newly counted collision beeps once and the mute checkbox silences it (Beep[] of the original)"; M-SL-03 |

### 4.4 Port additions

| ID | Feature | Why | Since | Verified by |
|----|---------|-----|-------|-------------|
| A-SL-01 | "Initial settings" button: all controls and the robot back to the opening state | stands in for the Manipulate ⊕ menu → Initial Settings | v0.1.0 | e2e "Initial settings restores the opening state" |
| A-SL-02 | Arrow keys move a focused joint locator (5 units; Shift = 25); each key press is one update, so the rate limit applies | keyboard access | v0.1.0 | e2e "arrow keys move a focused joint locator (port addition)" |
| A-SL-03 | `window.__demo` automation hook (state, view values, `moveLocator`, `setState`) | automated tests | v0.1.0 | e2e "success message when the robot matches the goal" |
| A-SL-04 | "All demos" link (the private-preview banner of v0.1.0–v0.1.1 was removed in v0.1.12, when publication was cleared) | site navigation | v0.1.0 | inventory; M-GEN-01 |
| A-SL-05 | Credit footer: original title, authors, licence, adaptation notice | required by CC BY-NC-SA 3.0 | v0.1.0 | e2e "attribution on" |
| A-SL-06 | Start-up notice (watchdog, `<noscript>`) when the page cannot start (DEC-22) | a clear message instead of an empty page | v0.1.0 | e2e "start-up notice when" |
| A-SL-07 | "mute beep" checkbox next to "Initial settings" (default: not muted); silences F-SL-14; a page preference, so "Initial settings" and "restart" leave it as it is | the beep may get annoying (requested 2026-10-12, P-SL-01) | v0.1.13 | unit "plays nothing while muted and again after unmuting"; e2e "a newly counted collision beeps once and the mute checkbox silences it (Beep[] of the original)"; inventory |
| A-SL-08 | Standalone bundle: `npm run bundle -- prm-seven-link` writes this app alone, with exactly the files it loads, a root page, README and licence texts, to `dist/prm-seven-link/` (§6.1) | rule 7: anyone can take this one app and host it elsewhere | v0.1.15 | e2e "bundle: prm-seven-link runs from its own folder"; unit "bundle contents listed in DESIGN.md match the collector" |
| A-SL-09 | Landing-page thumbnail `thumbnail.webp`: the picture at the initial settings, made by `tools/make-thumbnails.mjs`; the card's picture links to this app | requested 2026-11-05 | v0.1.32 | e2e "every card on the landing page has a thumbnail that loads" |

## 5. UI inventory

Every interactive element of the page, identified by its `data-testid` (or that of the nearest ancestor); `*`
matches any text. Checked by the browser test "every control on … is specified in its design document".

| data-testid | Feature |
|-------------|---------|
| `button-restart` | F-SL-01 |
| `setter-movement-*` | F-SL-02 |
| `setter-goal-*` | F-SL-03 |
| `locator-*` | F-SL-04, A-SL-02 |
| `reset` | A-SL-01 |
| `check-mute` | A-SL-07 |
| `crumbs` | A-SL-04 |
| `details` | F-SL-13 |
| `credits` | A-SL-05 |

## 6. Design

- `model.js` holds the original's constants and functions (`Gamma`, `lineIntersectionPoint`,
  `segmentIntersectionQ`, `angDiff`, `lineList`, `listofAllLines`) and `evaluate(state)`, which performs exactly one
  evaluation of the Manipulate body: worst error and success (from the state *before* the update), the joint update,
  the collision test and the collision bookkeeping. It has no DOM code and is unit-tested.
- `main.js` (v0.1.20) is one `Manipulate({…})` call of `shared/manipulate.js`: the restart `Button`, the movement
  setter (`Enabled` as a function of `isCollide`) and the goal setter as Mathematica control specs, the seven joint
  locators as one `Locator` control over the list `loc` (one locator per point; the page keeps their test ids
  `locator-1` … `locator-7`), `body: evaluate`, `draw` returning the Graphics list in the original's order, and
  `after` for the beep and the disabled setter. The layer keeps the Manipulate variables (`loc`, `locOld`, `isCollide`,
  `collideState`, `collisions`, `movement`, `goal`) and evaluates the body after every control change — as Mathematica
  re-evaluates the body. A locator drag
  sets `loc[i]` to the pointer position once per animation frame (the port's "front-end update", see D-SL-01) and
  evaluates.
- The invisible Manipulate locators sit at `loc`; the drawn locator glyphs sit at `locOld`, as in the original.
- Mathematica's tolerant comparisons (`==`, `<=` on machine reals) come from `shared/mma.js`.
- The beep (F-SL-14) uses `shared/beep.js` (MIT): `createBeeper()` creates the Web Audio context on the first press,
  touch, click or key press on the page and resumes it on later ones when it is not running (browsers allow sound only
  after a user gesture); `beep()` plays a 0.15 s, 880 Hz tone while the context is running, unless muted (A-SL-07). `model.js` reports `view.beep` when an update counts a new collision; `main.js`
  calls the beeper in the layer's `after` step. `window.__demo.beeps()` counts the `Beep[]` evaluations, `__demo.sounds()` the tones started.
- Drawing uses `shared/graphics.js` Graphics data rendered into a `shared/svg-plot.js` picture (PlotRange → viewBox,
  Thickness/PointSize as fractions of the plot width, container-level locator hit-testing); the locator glyphs at
  `locOld` are the default glyph with a grey ring written as data (a `Disk` and four `Line`s).

### 6.1 Building and deploying this app alone

Rule 7: this one app can be taken out of the repository and hosted anywhere.

- Command, in the repository folder: `npm run bundle -- prm-seven-link` → `dist/prm-seven-link/` (with `--zip` also `dist/prm-seven-link.zip`;
  `npm run bundle -- --all` bundles every app). `tools/bundle-app.mjs` follows every file the page loads (HTML, import
  map, static and literal dynamic imports, stylesheets, pictures) and copies exactly those, keeping the repository's
  folder layout, so no path is rewritten; it stops with a list of problems if a reference cannot be resolved.
- Contents (generated with `npm run bundle -- --update-docs`; unit "bundle contents listed in DESIGN.md match the
  collector" keeps the table current):

<!-- bundle-contents:begin (generated by `npm run bundle -- --update-docs`; do not edit by hand) -->
| Area | Files | Files loaded by the page |
|---|---|---|
| the app (`demos/prm-seven-link/`) | 3 | `index.html`, `main.js`, `model.js` |
| `shared/` | 17 | `beep.js`, `clock.js`, `graphics-extras.js`, `graphics.js`, `manipulate.js`, `mma-colors.js`, `mma-exact.js`, `mma-extra.js`, `mma.js`, `random.js`, `requirements.js`, `style.css`, `svg-frame.js`, `svg-plot.js`, `ui-extra.js`, `ui-interval.js`, `ui.js` |
| added by the bundler | 7 | `index.html`, `README.md`, `.nojekyll`, `LICENSE.md`, `LICENSES/CC-BY-NC-SA-3.0.txt`, `LICENSES/MIT.txt`, `demos/prm-seven-link/DESIGN.md` |
<!-- bundle-contents:end -->

- Added files: `index.html` opens the app (the app's "All demos" link, `../../index.html`, leads back to it and links
  to the app), a generated `README.md` (title, the credits of the footer, licence summary, how to serve and test),
  `.nojekyll` (GitHub Pages), this document, `LICENSE.md` and the `LICENSES/` texts of the SPDX identifiers found in the
  copied files.
- Requirements: any static web server (`npx serve`, `python -m http.server`, GitHub Pages); not `file://` (browsers
  block ES modules there); a browser with ES modules and import maps (Firefox ≥ 108, Chrome/Edge ≥ 89, Safari ≥ 16.4);
  no WebGL needed (SVG only). No server-side code.
- Checked by e2e "bundle: prm-seven-link runs from its own folder" (`tests/e2e/bundle.spec.js`): the bundle folder alone is
  served, its root page must open the app, the app must start (`window.__demo.ready`) without page errors, every request
  must stay inside the folder and succeed, and every script and stylesheet of the bundle must be loaded.

## 7. Deviations (D), quirks kept (Q), known issues (K) and notes (N)

| ID | Kind | Description |
|----|------|-------------|
| Q-SL-01 | quirk kept | Each update turns the dragged link by at most 0.05 rad, and only the first changed joint (lowest index) is processed (`Break[]`). How far a drag gets therefore depends on how many updates happen during it. |
| Q-SL-02 | quirk kept | `segmentIntersectionQ` treats parallel or collinear overlapping segments as not intersecting; touching an edge at an end point counts as a collision. |
| Q-SL-03 | quirk kept | The first link (base → joint 1) is never collision-checked — without visible effect, because joint 1 always stays at y ≥ 706 while every obstacle ends at y = 620; links are never tested against each other (self-collision), which is visible. |
| Q-SL-04 | quirk kept | "worst error" and the success test use the state before the current update; the collision count in the text is the updated one. |
| Q-SL-05 | quirk kept | On the first colliding update the colliding joints stay in `loc` (the invisible locators stay there) while the robot is drawn at `locOld`; the next update reverts. |
| D-SL-01 | deviation | What counts as one update differs: Mathematica's front end decides how often it re-evaluates during a drag; the port evaluates once per animation frame with the latest pointer position (and once per arrow key). The rate limit per update is the same; the speed of a drag may differ. To be compared with the original by hand (M-SL-02). |
| D-SL-02 | deviation | The sound of `Beep[]` differs: Mathematica plays the operating system's alert sound, the port a short plain tone (Web Audio, 0.15 s, 880 Hz). The port is silent until the user's first press, touch, click or key press on the page (browser autoplay rule; tones are not queued while the browser keeps audio suspended) and in browsers without Web Audio (e.g. Playwright's WebKit on Windows). Until v0.1.12 the port did not beep at all (2026-10-12: beep, with a mute checkbox, P-SL-01). |
| D-SL-03 | deviation | Font, point sizes and line widths approximate Mathematica's (`Medium` text ≈ 13 px; `PointSize[Large]` = 1.8 % of the plot width, measured on the original's snapshot). `Opacity[6]` (> 1) is drawn as opaque. |
| D-SL-04 | deviation | When several joints collide with exact touching geometry, Mathematica may compare exact integers (unmoved joints keep integer coordinates) where the port uses machine numbers. Not observed; listed as a lead (K-SL-01). |
| D-SL-05 | deviation (resolved in v0.1.1) | Locator picking now follows Mathematica's LocatorPane, which "by default directs any click to the nearest locator" ([LocatorPane reference](https://reference.wolfram.com/language/ref/LocatorPane.html), Details); Manipulate `Locator` controls are LocatorPane locators. PORT DEVIATION: a press within 12 CSS px grabs that joint's invisible locator where it is (no jump; the distance at which Mathematica grabs without a jump is unknown, M-SL-06); a press also gives the locator keyboard focus; a press anywhere else moves the nearest joint's locator to the press point, and the evaluation then turns that link by at most 0.05 rad toward it (Q-SL-01). Ties: lower joint number. While dragging, the body runs once per animation frame (D-SL-01). After a first collision the invisible locators are not under the drawn glyphs (Q-SL-05); the nearest-locator rule still picks the joint nearest to the press. Still unknown in the original: the distance at which a press grabs without a jump, and the tie rule (M-SL-06). Verified by e2e "a press away from every locator turns the nearest joint toward the press point". |
| K-SL-01 | known issue (lead) | Exact (integer/rational) vs machine arithmetic in `segmentIntersectionQ` for segments whose ends are all integers (unmoved joints against obstacle edges): the port computes `Det` exactly for integer entries and with Mathematica's LU-based `Det` (bit-exact, `shared/mma-exact.js`) otherwise, and `ArcTan` correctly rounded; the intersection point and `Gamma` are machine numbers where Mathematica has exact rationals. Only matters at exact touching. `Cos`/`Sin` are the browser's (last-bit differences possible). |
| K-SL-02 | known issue (lead, resolved 2026-10-12) | **Does Mathematica evaluate the body again after the body assigns its own control variables** (`loc[[i]] = …`, `locOld = loc`, `collideState = …`)? The port evaluates once per update. If the original re-evaluates until nothing changes, holding a link against an obstacle behaves very differently: measured with the port's model over 120 updates, one pass gives 1 collision and a red robot; re-running to a fixed point gives 108 collisions and the robot never turns red. No snapshot shows a red robot; snapshots 4–5 show 14 and 36 collisions — suggestive, not proof. To check by hand (M-SL-03). If the original re-runs, `main.js` should loop `evaluate` until `loc`, `locOld` and `collideState` stop changing (a proposed change, §8). **Owner evidence (2026-10-06):** Tico's saved state after playing goal 7 in Mathematica 15.0.1 has **132 collisions** with the robot not in collision (saved state 1; golden "seven-link: evaluating saved state 1 again changes nothing and keeps the count of 132 collisions"). Under the port's one-pass rule each collision needs a separate entry into an obstacle after a collision-free update, so 132 would mean 132 separate bumps; under re-evaluation a few seconds of pushing gives that many. Strongly suggestive of re-evaluation, still not proof: Tico is asked whether the count kept climbing while he pushed and whether the robot stayed red (M-SL-03). **Resolved (Tico, 2026-10-12, Mathematica 15.0.1, M-SL-03):** "the collision counter increments once every time the robot is pushed into an obstacle" — one count per push, not a count that keeps climbing while pushing: the original evaluates the body once per update, as the port does (O-SL-03). The 132 collisions of saved state 1 must therefore have been 132 separate pushes. No change. **Reopened in part (2026-10-28, O-SL-04):** in the original the robot returns to its normal colour after the release without another movement, which the one-pass model does not do (a further evaluation at the release?); 14 beeps were heard in one interaction. Open until the count per push is read in the original (M-SL-03). |
| K-SL-03 | known issue (lead, mostly resolved in v0.1.1) | Which invisible locator a press grabs, from how far, and what a press on empty space does in the original. Resolved from the LocatorPane reference and Tico's car-paths and art-gallery observations (the same front-end mechanism): any press goes to the nearest locator (D-SL-05). Open: the no-jump grab distance and the tie rule (M-SL-06). |
| K-SL-04 | known issue (lead, resolved in v0.1.1) | Is `locOld[[i]] != loc[[i]]` (Unequal on point lists) tolerant? extra-checks.wls, Mathematica 15.0.1, Tico's run 2026-10-06: `{1., 2.} != {1. + 2.^-52, 2.}` → False, `{1., 2.} != {1.001, 2.}` → True. Tolerant, as the port's `samePoint` (`mEqual` per coordinate, `shared/mma.js`). No change. |
| O-SL-01 | observation (2026-10-06) | "In neither version do relative/absolute appear to change anything (same collision counts and worst error)." Explanation: with joint 7 (the usual one to drag) there is no following link, so both modes are identical; for joints 1–6 the difference per update is small (one 0.05 rad step: "relative" shifts the following joints parallel, "absolute" rotates them with the link). Visible when joint 2 or 3 is dragged through about 30° (M-SL-04, reworded). Both modes are implemented as in the original (F-SL-06, unit tests). |
| O-SL-02 | observation (2026-10-06) | Saved state 1 (goal 7, 132 collisions, not colliding, "relative"): the port reproduces it — every link 140 long, no collision, re-evaluation changes nothing; the port's status text for it is "132 collisions, worst error = 489.2" (Tico to compare with the saved output, M-SL-07). Evidence for K-SL-02 (superseded by O-SL-03). |
| O-SL-03 | observation (2026-10-12) | "The collision counter increments once every time the robot is pushed into an obstacle" (M-SL-03 (b)). Resolves K-SL-02: one evaluation per update. Still to record when convenient: whether the robot stays red while pushing (M-SL-03 (a)) — this alone would settle the question directly, since under re-evaluation it never turns red — and whether "movement" is disabled (c); both follow from the one-pass rule. |
| O-SL-04 | observation (Ryan Hembree, 2026-10-28, Mathematica 15.0.1 on macOS, T-6 for ALLREM-Q07; `internal/test-runs/ryan/W-02_T-6_ALLREM-Q07_2026-10-28.md`, no screenshots) | From Initial Settings, sound on, a link pushed into an obstacle and the mouse released: the robot **turned red** while it intersected the obstacle and **went back to its normal colour after the release, without another movement**; **14 beeps** were heard during the interaction (how many pushes, the collision count shown and the time until the colour changed were not recorded). The red robot during the push confirms that the original does not re-evaluate to a fixed point during a drag (K-SL-02: then it never turns red). Not explained by the port's model, which keeps the robot red until the next update: possibly the front end evaluates the body once more when the mouse is released (`ControlActive` changes), which undoes the push (`loc = locOld`). The 14 beeps agree with O-SL-03 only if they came from 14 separate pushes. Next: a sharper check with the collision count read before and after one push and after the release (M-SL-03); no change to the port until then. |
| N-SL-01 | note | `For[i==1, …]` in the original is a comparison, not an assignment; it works because the Module sets `i = 1`. |
| N-SL-02 | note | The goal table has 8 rows; the setter offers 1–7, row 8 is the robot's start (c1 in the original's comments). |
| N-SL-03 | note | Snapshot states (`tests/golden/prm-seven-link.original-states.json`, since v0.1.14): snapshots 2–5 are machine-number states toward goal 1 with 0, 3, 14 and 36 collisions and the robot not in collision; each is a fixed point of the port's body, every link is 140 long within 1e-13, and the port's status line matches the picture (752.6, 748.9, 467.9, 3.4 and the "Congratulations" line of snapshot 5). |

## 8. Proposed changes

Proposals for this app are tracked separately.

## 9. Revision history

| Doc rev. | Code version | Date | Change |
|----------|--------------|------|--------|
| 1 | v0.1.0 | 2026-10-06 | first port: feature list, quirks and deviations written with the port |
| 2 | v0.1.1 | 2026-10-06 | testing round 1 (Mathematica 15.0.1): nearest-locator picking (D-SL-05 resolved, K-SL-03 mostly resolved); K-SL-04 resolved (tolerant Unequal, no change); saved state 1 golden tests; O-SL-01 (relative/absolute explained), O-SL-02, 12 px no-jump grab zone marked as a port deviation and the 132-collision evidence for K-SL-02; checklist M-SL-04/06 reworded, M-SL-07 added. Beep (D-SL-02) still open's decision. |
| 3 | v0.1.12 | 2026-10-06 | added to this repository and published: private-preview banner removed (A-SL-04), role line updated; no other feature changes. Versions v0.1.0 and v0.1.1 in this document (Since column, rows above) are versions of the separate repository the app was developed in, not of this repository |
| 4 | v0.1.13 | 2026-10-12 | P-SL-01 implemented: collision beep (F-SL-14, `shared/beep.js`) with a "mute beep" checkbox (A-SL-07, inventory `check-mute`); D-SL-02 reworded (the tone differs from the system alert sound); K-SL-02 resolved by Tico's observation (O-SL-03), no change to the model; M-SL-03 reworded |
| 5 | v0.1.14 | 2026-10-16 | golden tests on the five snapshot states (`tests/golden/prm-seven-link.original-states.json`, `tools/extract_state.py --snapshots`): fixed points, link lengths, status lines of the pictures; note N-SL-03; no change to the app |
| 6 | v0.1.15 | 2026-10-17 | §11 Errors in the original added; Mathematica checklist items rewritten as operator procedures; standalone bundle: §6.1, A-SL-08, tools/bundle-app.mjs; review fixes |
| 7 | v0.1.16 | 2026-10-18 | version number only (batch B release); no change to this app |
| 8 | v0.1.17 | 2026-10-18 | version number only (harness run 2 accepted); no change to this app |
| 9 | v0.1.18 | 2026-10-18 | version number only (harness run 3 accepted for manipulability-ellipsoid); no change to this app |
| 10 | v0.1.19 | 2026-10-21 | version number only (shared Manipulate layer added, four apps migrated to it); no change to this app |
| 11 | v0.1.20 | 2026-10-21 | `main.js` rewritten on the shared Manipulate layer (`shared/manipulate.js`, `shared/graphics.js`): control specs in Mathematica's form, the picture as Graphics data; no change to behaviour or picture (all unit, golden and browser tests unchanged and passing; screenshots and Manipulate state identical to v0.1.19 at sample settings) |
| 12 | v0.1.21 | 2026-10-23 | version number; bundle table (shared modules renamed in v0.1.21: `shared/graphics-extras.js` etc.) |
| 13 | v0.1.22 | 2026-10-25 | version number; bundle table (`shared/manipulate.js` now also loads `shared/graphics-extras.js` and `shared/svg-frame.js` for the new Graphics options `Axes`/`Frame`/`PlotLabel`); no change to this app's code, behaviour or picture (pixel parity with v0.1.21) |
| 14 | v0.1.23 | 2026-10-25 | version number; the shared code gained plot functions, a geometry kit, 3D text and tube primitives and fixes for new apps (v0.1.23); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.22) |
| 15 | v0.1.24 | 2026-10-26 | version number; the shared code gained a clock for bodies that read the time, Locator variables that change between one point and a list, sector disks and Opacity on points and text (v0.1.24); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.23) |
| 16 | v0.1.25 | 2026-10-26 | version number; the shared code gained one page clock (`shared/clock.js`: slider animations and app animations read it, tests fix it), tolerant `Equal`/`Unequal` in `shared/wl.js` and exact slider texts from saved states (v0.1.25); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.24) |
| 17 | v0.1.26 | 2026-10-27 | version number; the shared code gained region and density plots (`RegionPlot`, two-parameter `ParametricPlot`, `DensityPlot`), `BSplineCurve`, decorated insets, textures on polygons, `settleInterval` for bodies that pause between evaluations, typeset control headings and fixes found by the seven new ports (v0.1.26); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.25) |
| 18 | v0.1.27 | 2026-10-28 | version number; the shared code gained spans with a step, a cyclic `Riffle`, `EvenQ`/`OddQ`, `ArcCos`/`ArcSin`, `DeleteCases`, `ToString` and `StringForm` (`shared/wl.js`), legend labels that are pictures and Mathematica's `Placed[…, {pos, align}]` form, `Automatic` in PlotStyle lists, `Fraction` labels, 3D `Line` with several polylines, and View3D's `Epilog` and `SphericalRegion: false` (v0.1.27); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.26) |
| 19 | v0.1.28 | 2026-10-29 | version number; the shared slider gained the option `pauseWhenHidden` (off by default) plays and steps a stored value outside its range from the position shown, and stops a playing animation when the slider is disabled (it went on) (v0.1.28); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.27); O-SL-04 recorded (14 beeps), K-SL-02 reopened in part |
| 20 | v0.1.29 | 2026-11-01 | version number (v0.1.29: motion-planning fixes F-12 and F-08 only, no shared code changed); no change to this app's code, behaviour or picture (pixel and scene parity with v0.1.28) |
| 21 | v0.1.30 | 2026-11-01 | version number (v0.1.30: the shared slider gained the opt-in option `fullPanel`, used by motion planning only); no change to this app's code, behaviour or picture |
| 22 | v0.1.31 | 2026-11-02 | version number (v0.1.31: a new app, line-parameterization from a lecture notebook; the shared `Rotate` turns a centred Text about its position, `tools/new-app.mjs` gained `--source`); no change to this app's code, behaviour or picture |
| 23 | v0.1.32 | 2026-11-05 | A-SL-09: landing-page thumbnail (`tools/make-thumbnails.mjs`); no change to this app's code, behaviour or picture |
| 24 | v0.1.33 | 2026-11-06 | version number (v0.1.33: four new apps; opt-in shared additions S-1 … S-7, unused by this app, and the locators of a Locator list made after the first evaluation); no change to this app's code, behaviour or picture |
| 25 | v0.1.34 | 2026-11-10 | version number (v0.1.34: the switch "errors of the original: kept \| corrected" for the apps with code-level findings in §11, `shared/errata.js`); no change to this app's code, behaviour or picture |
| 26 | v0.1.35 | 2026-11-11 | version number (v0.1.35: two new apps, paths-inside-a-polygon and voronoi-diagrams; no shared code changed); no change to this app's code, behaviour or picture |
| 27 | v0.1.36 | 2026-11-11 | version number (v0.1.36: the full colour menu of voronoi-diagrams); no change to this app's code, behaviour or picture |
| 28 | v0.1.37 | 2026-11-12 | version number (v0.1.37: thirteen control and signal ports and the shared modules they use; the additions to shared/plot.js, graphics.js and manipulate.js are opt-in); no change to this app's code, behaviour or picture |
| 29 | v0.1.38 | 2026-11-12 | version number (v0.1.38: one new app, forward-kinematics; shared/traditional-form.js is new, and `Lighting -> "Neutral"` in shared/mma-lighting.js and graphics3d-view.js is opt-in); no change to this app's code, behaviour or picture |
| 30 | v0.1.39 | 2026-11-12 | version number (v0.1.39: selective testing — tools/affected.mjs and publish:tested run only the browser tests a change can affect; no app code changed); no change to this app's code, behaviour or picture |
| 31 | v0.1.40 | 2026-11-13 | version number (v0.1.40: three truss ports; shared/truss.js is new; shared/graphics.js gains Mouseover, RotatedText, rounded and line-less Framed, Arrowheads[Large] and heads at given places, Grid alignment at "=", styled scripts and fitPlotRange — the changes to existing drawing are a styled script keeping its style and the baseline after it, and framed or backed labels keeping their outer spaces); no change to this app's code or behaviour |
| 32 | v0.1.41 | 2026-11-17 | version number (v0.1.41: fourteen ports, five on waves, five on fields and machines and four on geometry and ecology; shared additions, all opt-in: the TogglerBar and Animator controls, the Trigger options AppearanceElements and AnimationRepetitions, LocatorAutoCreate with All and count limits, Interpolation, Plot3D with Hue colours, StreamPlot and ContourPlot of an equation, Drop[list, {n}]; a Trigger over an infinite range runs at 1 unit per second, and automatic 3D ticks of a zero-width range give one tick); no change to this app's code, behaviour or picture |
| 33 | v0.1.42 | 2026-11-23 | version number (v0.1.42: one new app, Potential Fields, from Dr. Becker's Lecture 22 notebook; no shared code changed); no change to this app's code, behaviour or picture |
| 34 | v0.1.43 | 2026-11-25 | version number (v0.1.43: Dr. Becker's changes to Artificial Potential Fields; no shared code changed); no change to this app's code, behaviour or picture |
| 35 | v0.1.44 | 2026-11-27 | version number (v0.1.44: eight new apps, on predator–prey agents, Gaussian autocorrelation, solar mountings, asteroid-belt resonances, a planetary atmosphere, batch distillation, degrees of freedom of a distillation and Carnot cycles; no shared code changed); no change to this app's code, behaviour or picture |
| 36 | v0.1.45 | 2026-11-30 | version number (v0.1.45: one new app, Constrained Random Walk; no shared code changed); no change to this app's code, behaviour or picture |

## 10. Improvements to consider (not implemented)

| ID | Improvement | Benefit | Cost / risk | Related |
|----|-------------|---------|-------------|---------|
| I-SL-01 | Collision-check links against each other (self-collision); checking the first link adds nothing, since it cannot reach an obstacle | the puzzle would match physical intuition | differs from the original | Q-SL-03 |
| I-SL-02 | Make the rate limit time-based (rad per second) instead of per update | the same feel on every computer and browser | departs from the original's per-evaluation rule | Q-SL-01, D-SL-01 |
| I-SL-03 | Show the locators at `loc` while colliding, or not keep the colliding position | less confusing collision feedback | changes the original's behaviour | Q-SL-05 |

## 11. Errors in the original (conceptual and mathematical)

Where the original is probably wrong, as distinct from the quirks of §7 that are merely unusual (rule 9,
[`docs/DESIGN_PROCESS.md`](../../docs/DESIGN_PROCESS.md) rule 9). Every row is an open question for Tico; the port
keeps the original's behaviour. Checked on 2026-10-17 against the readable source
[`docs/original-source/prm-seven-link.txt`](../../docs/original-source/prm-seven-link.txt), the cited paper (Kavraki et
al. 1996, reference [1] of the Details) and small independent computations (the start and the seven goal
configurations are free of obstacle and self-collisions; link lengths of `locstart`).

| ID | Kind | Where in the original | What is (probably) wrong | What the port does | Effect of correcting it | Status |
|----|------|-----------------------|--------------------------|--------------------|-------------------------|--------|
| E-SL-01 | conceptual | `isCollide = … Or@@Table[Or@@(segmentIntersectionQ[{{loc[[i]],loc[[i+1]]},#}]&/@listofAllLines),{i,1,Length[loc]-1}]` (links against obstacle edges only); Details: "seven rotational joints that can each rotate from 0 to 2π … a seven-dimensional torus", "this Demonstration reproduces Figure 2 from [1]" | Links are never tested against each other: the robot can pass through itself and fold a link back onto its neighbour. The cited paper, whose Figure 2 the scene reproduces, forbids exactly this: "A self-collision configuration is any configuration where two nonadjacent links of the robot intersect each other. We do not allow such configurations", and it assumes joint limits that prevent collisions of adjacent links. For a puzzle whose score is the number of collisions, a crossing of two links is a collision the original does not count. | keeps it (Q-SL-03) | Crossing links would turn the robot red, count a collision, beep and undo the move, so some solutions found in the original would no longer be possible and the counts of saved games could differ. Snapshot states 2–5 and saved state 1 have no self-intersection, so their golden tests would still pass; new tests for the self-collision rule would be needed. Offered as I-SL-01. | open |
| E-SL-02 | conceptual | Collision test only at the configuration reached after each update (`isCollide` on `loc`), with steps of up to `Thetastep = 0.05` rad per update | The motion between two updates is not checked. A link turned by 0.05 rad sweeps a wedge 7 units wide at its tip (140 × 0.05), and in "absolute" mode the following joints move up to about 0.05 × 840 = 42 units per update; an obstacle corner that pokes into the swept region without touching the link before or after the step is passed without a collision. | keeps it (same rule, Q-SL-01, D-SL-01) | Grazing contacts at obstacle corners would count as collisions; the port's number of updates per drag (D-SL-01) would matter less. Needs a swept-segment test; no golden state is affected. No I- entry yet. | open |
| E-SL-03 | mathematical | `obs`, seventh obstacle: `{{820,218},{820,264},{884,263},{884,218}}` | Every other bar of the scene has its top edge at 263 (`{16,218}…{16,263}`, `{546,218}…{688,263}`); `264` is very probably a typo for 263, which makes the top edge of this obstacle slightly sloped (1 unit over 64). | keeps it (F-SL-10) | Collisions near the top edge of the right-hand obstacle would change by at most 1 unit; nothing visible at the picture's scale. No golden state touches that edge. | open |
| E-SL-04 | numerical | `locstart = {{321,780},{181,785},{104,668},{42,542},{144,446},{144,306},{133,167}}` with `linklen = 140` | The start configuration is stored as rounded integer joint positions, so its link lengths are 140.5, 140.1, 140.1, 140.4, 140.1, 140.0 and 139.4 instead of 140 (the eighth row of `goals`, the same configuration as angles, gives exactly 140). The first move of a joint snaps its link to 140 (a jump of up to 0.6 units), and in "relative" mode the untouched links keep their wrong lengths; "worst error" mixes both. | keeps it (F-SL-10) | The opening picture would move by less than 1 unit; "worst error" at the start would change in the first decimal (e.g. 669.7 for goal 1 in snapshot 1), so the golden tests of the opening state and snapshot 1 would need new values. | open |
| E-SL-05 | text | Caption: "This example was used in 1995 to introduce the probabilistic roadmap method (PRM)"; Details: "The probabilistic roadmap method (PRM) was developed in 1996 by Lydia Kavraki et al.[1] … this Demonstration reproduces Figure 2 from [1]" | The two dates disagree; reference [1], which contains Figure 2, is from 1996 (IEEE Transactions on Robotics and Automation 12(4), August 1996; earlier versions of the method appeared from 1992 on). One of the two sentences should be adjusted. | shows the original's text (F-SL-13) | Text only (M-SL-01). | open |
