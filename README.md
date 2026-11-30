# Wolfram Demonstrations — Browser Ports

**Live site:** <https://ticohannan.github.io/mathematica-web-ports/> · **Source:** <https://github.com/ticohannan/mathematica-web-ports>

Eighty-six Mathematica `Manipulate` demonstrations (and two lecture notebooks) re-implemented as a **static website**:
plain HTML + JavaScript (ES modules, no build step), SVG for 2D, three.js/WebGL for 3D.

| Demo | Folder | Rendering | Interaction |
|------|--------|-----------|-------------|
| Motion Planning for Robot Path around Obstacles (**main target**) | `demos/motion-planning/` | SVG | drag 6 locators, setter bars, progress slider |
| Three Parametrizations of Rotations | `demos/three-parametrizations/` | WebGL | method setter, 7 sliders, 2D slider, progress |
| Euler Angles: Precession, Nutation, and Spin | `demos/euler-angles/` | WebGL | 3 sliders, bookmarks, animation |
| Probabilistic Roadmap Method with Seven-Link Articulated Robot | `demos/prm-seven-link/` | SVG | drag 7 joints, movement and goal setters |
| Shortest Path for Forward and Reverse Motion of a Car | `demos/car-paths/` | SVG | drag 4 locators, r_min, Reeds–Shepp / Dubins, progress |
| Unit Balls for Different p-Norms in 2D and 3D | `demos/unit-balls/` | WebGL 2 | p setter and slider, 2D/3D |
| Art Gallery Problem | `demos/art-gallery/` | SVG | drag guards (and obstacles), number of guards, environment |
| Probabilistic Roadmap Method | `demos/prm/` | SVG | add samples, radius, drag start/goal, progress |
| Probabilistic Roadmap Method for Robot Arm | `demos/prm-robot-arm/` | SVG + WebGL 2 | add samples, radius, obstacle controls, drag start/goal, progress |
| Robot Singularities in Three-Link Manipulators | `demos/robot-singularities/` | WebGL 2 | robot type, joint sliders, linear/angular, ellipsoid |
| Forward and Inverse Kinematics for Two-Link Arm | `demos/two-link-kinematics/` | SVG | r₁ slider, two angle dials, elbow up?, joint-velocity pad, drag end effector and its velocity |
| Robot Motion with Obstacles | `demos/robot-motion-obstacles/` | SVG | drag 2 obstacles and the configuration, Q (grid resolution) |
| Breadth-First Search Robot Motion Planning | `demos/bfs-motion-planning/` | SVG | drag 2 obstacles, start and goal; Q (grid), P (progress along the path) |
| Distance Norms in Robot Workspace and Phase Space | `demos/distance-norms/` | SVG | norm space and norm type setters, d and r₁ sliders, two angle dials |
| Shortest Path for the Dubins Car | `demos/dubins-path/` | SVG | drag goal and heading locators, r_min, progress |
| Isochrons for a Dubins Car | `demos/dubins-isochrons/` | SVG | r, t, set = / ≤, path type, τ, p |
| Rapidly Exploring Random Tree (RRT) and RRT* | `demos/rrt/` | SVG | tree type, obstacles, add-node buttons, bias and goal radius sliders, drag the goal |
| Measuring Distance and Orientation Using Camera and Lasers | `demos/camera-lasers/` | SVG | drag the object, orientation dial, laser spacing and focal length sliders |
| Minkowski Sum of Convex Robot and Obstacle | `demos/minkowski-sum/` | SVG | drag 10 vertex locators, robot/obstacle edges, show normals, move animation |
| Configuration Space for Four-Bar Linkage | `demos/four-bar-linkage/` | SVG | drag in the configuration space, separation slider, link-length interval slider |
| Denavit-Hartenberg Parameters for a Three-Link Robot | `demos/dh-parameters/` | WebGL 2 | joint type setters, θ, d, r, α sliders for three joints, grip slider |
| Chart for a Torus | `demos/torus-chart/` | WebGL 2 + SVG dials | Torus → Plane slider with animation, two angle dials, rotate the 3D picture |
| Manipulability Ellipsoid of a Robot Arm | `demos/manipulability-ellipsoid/` | WebGL 2 + SVG dials | three joint-angle dials (π/32 steps, arrow keys), rotate the 3D picture |
| Common Robot Arm Configurations | `demos/arm-configurations/` | WebGL 2 | joint sliders (2–6, per robot), grip slider, show robot, popup of nine DH-table robots, DH table and end-effector transform H |
| Robot Manipulator Workspaces | `demos/manipulator-workspaces/` | WebGL 2 | robot popup menu (14 robots), three joint sliders, three range (interval) sliders, rotate the 3D picture |
| Probabilistic Roadmap Method in 3D | `demos/prm-3d/` | WebGL 2 | θ₁–θ₃ sliders, two sphere pads with height sliders, show C-obstacles, add 100 vertices, restart, new goal, radius, progress; rotate both 3D pictures |
| Graham Scan to Find the Convex Hull of a Set of Points in 2D | `demos/graham-scan/` | SVG | drag the points, step slider, number of points, generate n new points |
| Sensor Fusion with Normally Distributed Noise | `demos/sensor-fusion/` | SVG | number of measurements, four variance sliders, drag the measurements on the axis |
| Ensemble Control of Robots with Unicycle Kinematics | `demos/ensemble-control/` | SVG | number of robots, forward command, turn counter-clockwise button |
| Shortest Distance between Two Line Segments | `demos/segment-distance/` | WebGL 2 | four xy pads, four z sliders, show the two planes, rotate the 3D picture |
| Distribution of a Swarm of Robots in a Circular Workplace under Gravity | `demos/swarm-circle/` | SVG | β and h sliders, show particles, show values |
| Steering Multiple Radio Control (RC) Cars with One Joystick | `demos/steering-rc-cars/` | SVG | n, radius, mode (setup / running), robot (RC car, cell, particle), range, offset; drag cars and heading handles; a joystick locator drives all cars in real time |
| Visibility Region of a Polygon | `demos/visibility-region/` | SVG | drag the blue reference point; step slider through the vertices sorted by angle (sweep ray, active edge, J list and the region built so far) |
| Moving Two Particles with Shared Control Inputs Using Wall Friction | `demos/wall-friction/` | SVG | drag the two start squares and the two goal circles; progress and ϵ sliders; show the moves or the configuration space on the right |
| Reachable Set for a Drone | `demos/drone-reachable-set/` | SVG | drag the switching times (t̂R, t̂T) in their pad; T̂ final and t sliders, U min/max interval slider, drone and optimum checkboxes |
| 3D Reachability Set for a Dubins Car | `demos/dubins-reachability-3d/` | WebGL 2 | dimension 2D / 3D, r and t sliders, path type (six), switching-times interval slider, path progress; rotate the 3D set |
| Probabilistic Models for Robot Motion | `demos/probabilistic-motion/` | SVG | mode (velocity or odometry model, density or samples), θ, v, ω sliders, noise sliders α₁–α₆ |
| The Homicidal Chauffeur Problem | `demos/homicidal-chauffeur/` | SVG | r_min and speed-ratio sliders, mode (setup / running); drag the car, its heading and the pedestrian; when running, the pedestrian follows the locator and the car chases it in real time |
| Maximizing Apparent Velocity in a Camera's Frame | `demos/camera-apparent-velocity/` | WebGL 2 | camera x, y, z sliders, sphere radius r, show sphere / 2D view / drone, animate; rotate the 3D picture |
| Packing Spheres into a Thin Cylinder | `demos/packing-spheres-into-a-thin-cylinder/` | SVG + WebGL 2 | tube radius / sphere radius, stacking plane angle, sphere opacity and spheres sliders; rotate the 3D picture |
| Line Parameterization | `demos/line-parameterization/` | SVG | ρ slider and θ dial (multiples of π/32); the line x cos θ + y sin θ = ρ (a lecture notebook, not a Demonstration) |
| Lowpass Filter Design by Pole Placement | `demos/lowpass-filter-design/` | SVG | type setter bar, number of poles n and real part α sliders; in "manual", drag poles and Alt/⌘-click to add or delete them |
| Synthesis with Even and Odd Functions | `demos/even-odd-synthesis/` | SVG | signal setter, time offset T slider; the signal and its even and odd parts |
| Time Shifting and Time Scaling in Signal Processing | `demos/time-shifting-scaling/` | SVG | signal setter bar, b, a and T sliders (b and T coupled), display checkboxes for x, y, z, w |
| Defects in an Optical Fiber | `demos/optical-fiber-defects/` | SVG | defect height and width, two light angles; drag the two light sources |
| Paths inside a Polygon | `demos/paths-inside-a-polygon/` | SVG | polygon type setter bar; drag the start and finish points (rounded, snapped to a corner when outside) |
| Voronoi Diagrams | `demos/voronoi-diagrams/` | SVG | drag the points, Alt/⌘-click to add or delete one; colour scheme menu, show borders checkbox |
| Link Budget for Communication Systems | `demos/link-budget/` | SVG | 14 sliders in a column (frequency, antennas, power, path-loss exponent, noise, bandwidth, distance range); log distance axis |
| Harmonic Distortion of Nonlinear Transfer Function | `demos/harmonic-distortion/` | SVG | c₁, c₂ sliders, clipping checkbox and level, linear/decibel spectrum |
| First-Order Transfer Functions in Process Control | `demos/first-order-process-control/` | SVG | step / ramp / sinusoidal setter, τ, a, ω sliders; errors switch |
| First- and Second-Order Transfer Functions | `demos/first-second-order-tf/` | SVG | FOPDT / SOPDT popup, τ, K, θ, ζ sliders; block diagram |
| Performance Characteristics for Step Response of an Underdamped Process | `demos/underdamped-step-performance/` | SVG | K_g, τ, ζ, M sliders; response / performance table |
| Integral Error Criteria for Controller Tuning | `demos/integral-error-criteria/` | SVG | response / tuning setter, K_c slider, IAE / ISE / ITAE radio buttons; errors switch |
| Proportional Temperature Control | `demos/proportional-temperature-control/` | SVG | 5 sliders (computed on release); errors switch |
| Feedback Control in a Stirred-Tank Reactor | `demos/stirred-tank-feedback/` | SVG | 6 sliders (PI constants, heat, inlet, disturbance, flow); errors switch |
| Active Shock Absorbers | `demos/active-shock-absorbers/` | SVG | damping popup, y₀, y₀′, m, k, t sliders; phase plane |
| Simulating Vehicle Suspension with a Simplified Quarter-Car Model | `demos/quarter-car-suspension/` | SVG | start / pause / reset trigger, 5 sliders; errors switch |
| Quarter-Car Suspension Model with Double Spring | `demos/quarter-car-double-spring/` | SVG | play trigger and time slider, 6 mass/stiffness/damping sliders, input radio buttons; errors switch |
| Zero-Pole Cancellation in Transfer Functions | `demos/zero-pole-cancellation/` | SVG | gain slider, three transfer functions; root locus; errors switch |
| Simulation of Feedback Control System with Controller and Second-Order Plant | `demos/feedback-control-simulation/` | SVG | run / stop, time and speed, plant and P/PI/PD/PID controller; step, Bode, Nyquist, poles |
| Forward Kinematics | `demos/forward-kinematics/` | WebGL 2 | 4 joint sliders (π/32), show frames; 3D arm with its frames and the exact local matrices; errors switch |
| Determine If a Truss Can Be Solved | `demos/truss-solvability/` | SVG | support at B, joint labels, roller or pin at each support; counts and verdict; errors switch |
| Method of Sections to Solve a Truss | `demos/truss-method-of-sections/` | SVG | reactions (moment with Mouseover, force balance), six cuts with balances, solved truss; member width and height; errors switch |
| Method of Joints to Solve a Truss Problem | `demos/truss-method-of-joints/` | SVG | reaction views (popup, Mouseover), balances at joints A … D in focus, solved truss; errors switch |
| The Vibrating String | `demos/vibrating-string/` | SVG | initial-data setter, locators (click adds, Alt-click deletes), velocity, x interval, time trigger; d'Alembert's solution and the first three modes; errors switch |
| Guitar String Harmonics: Standing Waves | `demos/guitar-string-harmonics/` | SVG | harmonic popup (1st … 5th), time trigger; fretboard with the forced node; equations and frequency table |
| Longitudinal Standing Waves | `demos/longitudinal-standing-waves/` | SVG | harmonic setter, pipe-end and display togglers, time trigger; displacement, pressure, density and transverse picture; errors switch |
| How to Catch a Standing Wave | `demos/catch-a-standing-wave/` | SVG | frequency slider (high to low), time trigger, first-harmonic setter; the cavity end is a locator; the nodes as points |
| Vibrations of a Rectangular Membrane | `demos/rectangular-membrane/` | WebGL 2 | length, width, four mode amplitudes, time, speed and box height; Plot3D coloured by height |
| Electrostatics of a Linear System of Three Charged Particles | `demos/three-charges-electrostatics/` | SVG | charges q1, q2, qt (sliders over −20 … 20 without 0), positions x1, x2, xt, four checkboxes; net force and field plots, data tables, equilibrium point |
| AC Induction Motor Rotor Design | `demos/induction-motor-rotor-design/` | SVG | blocked rotor voltage, rotor resistance and reactance sliders, NEMA A / B / D buttons; torque–speed curve with three labelled points; errors switch |
| Operating an AC Three-Phase Induction Motor | `demos/three-phase-induction-motor/` | WebGL 2 | animator and phase slider, magnitude, phase shift and bar skew; 3D motor with phase bands and skewed bars; three-phase plot |
| Path of Light through an Acoustic Wave | `demos/light-through-acoustic-wave/` | SVG | index of air, sound volume (its maximum follows the index), frequency and angle; the light path over the wave |
| Solar Energy Incident on Earth's Surface | `demos/solar-energy-earth-surface/` | WebGL 2 | season, latitude and time of day; globe with the night half, tropics and the Sun and normal arrows; power and daily totals; errors switch |
| Rotating a Hypercube in 4D | `demos/hypercube-4d-rotation/` | WebGL 2 | six animators (one per plane of 4D), full hypercube or one or three holes, coloured, blue or no faces, opacity, axes, projection and duration; the hypercube in 3D with its angles |
| Rotating a Tesseract in Perspective | `demos/tesseract-perspective/` | WebGL 2 | rotate slider; the tesseract as tubes in perspective |
| Simple Crystal Structures and Miller Indices | `demos/crystal-structures-miller/` | WebGL 2 | crystal structure, repeats and shifts, radii, cell face, Miller indices; spheres, unit cell and plane families; errors switch |
| Lotka-Volterra Competition Model | `demos/lotka-volterra-competition/` | SVG | competition coefficients, growth rates and carrying capacities, reset; StreamPlot phase portrait with nullclines or separatrices and basins; time plot; errors switch |
| Artificial Potential Fields | `demos/potential-fields/` | WebGL 2 + SVG | four tabs: attractive, repulsive, attractive + repulsive (surfaces with d<sub>i</sub>, ζ<sub>i</sub>, η<sub>i</sub>, ρ<sub>0</sub> sliders and one obstacle pad with a locator per obstacle, add and remove) and its contour plot (a lecture notebook, not a Demonstration) |
| Carnot Cycles with Irreversible Heat Transfer | `demos/carnot-irreversible-heat-transfer/` | SVG | heat engine or heat pump between two reservoirs with ΔT<sub>1</sub>, ΔT<sub>2</sub> sliders: the cycle on a T–S diagram, heats, work, entropy changes, efficiency or COP |
| Orbital Resonance in the Asteroid Belt | `demos/asteroid-belt-resonance/` | SVG | the asteroid belt with Jupiter, the Kirkwood gaps of the 3:1 … 2:1 resonances, a time slider |
| Single-Layer Model for Planetary Atmospheres | `demos/planetary-atmosphere-single-layer/` | SVG | Mercury … Mars: albedo, emissivity and distance sliders, the energy flows through one atmospheric layer, surface temperature in K, °C or °F |
| Linking Autocorrelation of Gaussian Random Process to Conditional Probabilities | `demos/gaussian-autocorrelation-conditional/` | SVG | three autocorrelation functions with their power spectra, the conditional probability P(X(t+τ) > L | X(t) = y) against τ and the conditional density |
| Solar Energy Yield for Three Mounting Systems | `demos/solar-yield-mounting-systems/` | SVG | latitude, panel angle and day: the power through the day of fixed, one-axis and two-axis mountings and their daily yields |
| Degree-of-Freedom Analysis on a Distillation Process | `demos/distillation-degrees-of-freedom/` | SVG | a distillation flowsheet with random known streams; degrees of freedom of the column, condenser, reboiler or whole process |
| Predator-Prey Ecosystem: A Real-Time Agent-Based Simulation | `demos/predator-prey-agents/` | SVG | foxes and rabbits as agents in a square, run in real time; growth rates, mobilities and fox endurance |
| Batch Distillation | `demos/batch-distillation/` | SVG | one mole of a binary mixture distilled flask by flask: the still, the condenser, the flasks, x–y and T–x–y plots for no, minimum- and maximum-boiling azeotropes |
| Constrained Random Walk | `demos/constrained-random-walk/` | SVG | a random walk in a square split by a wall with an opening: number of steps, step size, opening and wall sliders, a draggable start |

The apps came in groups: the first three (motion planning, rotations, Euler angles); seven more from the
seven-link PRM to robot singularities, added in v0.1.12 as further proofs of concept (developed first in a separate,
unpublished repository and added here in one commit); ten, from two-link kinematics to the four-bar linkage, added in
v0.1.15 as "batch A" (designed together, with common modules in `demos/common/`); six 3D apps from
Denavit-Hartenberg parameters to the PRM in 3D, added in v0.1.16 as "batch B" (sharing the DH-family modules moved
from robot singularities to `demos/common/`); and new demonstrations ported on the shared layer with the app
generator: five from the Graham scan to the swarm in a circle in v0.1.23, the RC cars steered with one joystick
in v0.1.24, seven from the visibility region to the apparent velocity in a camera's frame in v0.1.26, and spheres packed into a
thin cylinder in v0.1.27; from a lecture notebook Dr. Becker gave Tico to convert, the normal form of a line in v0.1.31;
four signal-processing and optics demonstrations in v0.1.33; and two by other authors in v0.1.35, shortest paths inside a
polygon (Stan Wagon and Karen Saxe) and Voronoi diagrams (Ed Pegg Jr, Jeff Bryant and Theodore W. Gray); thirteen
control-theory and signal demonstrations by other authors in v0.1.37, with shared modules for transfer functions, NDSolve and
the control plots; forward kinematics of a three-link arm (Rob Lockhart) in v0.1.38; three truss demonstrations in
v0.1.40; fourteen in v0.1.41: five on waves, from the vibrating string to the vibrations of a rectangular membrane,
five on fields and machines, from three charges on a line to solar energy on the Earth's surface, and four on geometry
and ecology, from a hypercube rotating in 4D to the Lotka-Volterra competition model; and, from Dr. Becker's Lecture 22
notebook, attractive and repulsive potential fields in four tabs in v0.1.42, renamed Artificial Potential Fields with
an obstacle pad (add, remove and drag coloured locators) and a ρ<sub>0</sub> slider for the sum in v0.1.43; and eight by other authors in v0.1.44, from a Carnot cycle with irreversible
heat transfer to batch distillation; and a constrained random walk in v0.1.45.

## Where the code runs

| | Server (GitHub Pages or any static web server) | Client (the visitor's browser) |
|---|---|---|
| What runs | nothing — files are only delivered | all computation, rendering, interaction |
| Files | `index.html`, `demos/**`, `shared/**`, `vendor/**` | same files, executed as ES modules |
| State | none (no database, no cookies, no logins) | control values in memory; motion-planning scenes can be shared as URL parameters; the PRM pages accept `?seed=N` for reproducible random samples |

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for details. Development tools (`tests/`, `tools/`, `node_modules/`) never run on the server.

## Quick start (Windows, Firefox)

1. Install **Node.js LTS** (<https://nodejs.org>) and **Git for Windows** (<https://git-scm.com>).
2. Open **Command Prompt** (not PowerShell — see the note in docs/TESTING.md) in the repository folder:
   ```bat
   npm install
   npm run serve
   ```
3. Open <http://127.0.0.1:8080/> in Firefox. (Opening `index.html` by double-click does **not** work: browsers block ES modules on `file://`.)

## Tests

```bat
npm test                              :: unit + golden parity tests (Node, no browser)
npx playwright install firefox chromium webkit  :: one-time
npm run test:e2e                      :: browser tests in Firefox, Chromium and WebKit
npm run bundle -- --all               :: every app as its own deployable folder in dist\ (see below)
npm run publish:tested                :: unit tests + the browser tests the change can affect (docs/TESTING.md), then tag + push
node tools\affected.mjs --explain     :: which browser tests a change selects, and why
node tools\explore-motion.mjs 300 1   :: randomized investigation of the motion planner
npm run compare:original              :: motion planning: port vs the ORIGINAL code run in local Mathematica
npm run test-run -- car-paths         :: fill-in file _internal\test-runs\<date>_car-paths.md for the manual checks of one app
npm run new-app -- my-demo --title "…" --slug WolframSlug --authors "A; B" [--3d]   :: start a new port (see below)
```

Human/manual tests: [docs/MANUAL_TEST_CHECKLIST.md](docs/MANUAL_TEST_CHECKLIST.md) and, for the seventeen apps
added since v0.1.12, one file per app in [docs/checklists/](docs/checklists/); checks in Mathematica are step-by-step operator procedures, with the general
procedure in [docs/MATHEMATICA_CHECKS.md](docs/MATHEMATICA_CHECKS.md) and results in a test-run file per app and day
(`npm run test-run -- <dir>`). Where an original is probably wrong (conceptually or mathematically), its design
document lists it in §11 *Errors in the original*; the ports keep the original's behaviour until Tico decides.
Full guide: [docs/TESTING.md](docs/TESTING.md). Feature changes: [docs/DESIGN_PROCESS.md](docs/DESIGN_PROCESS.md).

### Errors of the originals: kept or corrected

Every port reproduces its original, including the errors found in it (section 11 of each app's `DESIGN.md`). Since
v0.1.34 the apps with code-level findings have a switch beside "Initial settings", **errors of the original: kept |
corrected**. "kept" is the default and is the original's behaviour; "corrected" changes only the code needed for the
listed findings. What changes in each app is on its page (under the Details) and in
[docs/CORRECTED_MODE.md](docs/CORRECTED_MODE.md). The last version without the switch is the tag
`pre-fixed-mode-v0.1.33`.

## Deploying a single app

Every app can be taken out and hosted on its own (rule 7). `npm run bundle -- prm-robot-arm` writes one app
to `dist\prm-robot-arm\` (add `--zip` for `dist\prm-robot-arm.zip` as well; `--all` instead of a name bundles every app;
`--out <folder>` writes elsewhere):

```bat
npm run bundle -- prm-robot-arm
npm run bundle -- --all --zip
```

`tools/bundle-app.mjs` starts at `demos/<app>/index.html` and follows everything the page loads (scripts, the import
map, static and literal dynamic imports, stylesheets, pictures), recursively through `shared/`, `demos/common/` and
`vendor/three/`, and copies exactly those files into `dist/<app>/` with the repository's folder layout, so no path is
rewritten. It adds a root `index.html` that opens the app (once per browser tab), a generated `README.md` (title, credits, licence, how to
serve and test), the app's `DESIGN.md`, `LICENSE.md` and the licence texts that apply, and an empty `.nojekyll`. It
stops with a list of problems if a reference cannot be resolved. Each `DESIGN.md` §6.1 lists what its bundle contains.

To host it, copy the folder to any static web server — e.g. push its contents to a GitHub repository and enable
GitHub Pages for that branch, or put it in an nginx/Apache/Netlify folder — or try it locally with
`npx serve dist\prm-robot-arm` or `node tools\serve.mjs 8081 dist\prm-robot-arm` and open the address shown. As for the
whole site, opening `index.html` from the file system does not work. `dist/` is git-ignored. The browser test
`tests/e2e/bundle.spec.js` bundles every app and runs it from its own folder.

## Starting a new port

`npm run new-app -- my-demo --title "Title of the Demonstration" --slug WolframSlug --authors "A. Author; B. Author"`
(add `--3d` for a three.js picture) writes a small working app — `demos/my-demo/` with `index.html`, `main.js` (one
`Manipulate({…})` of `shared/manipulate.js`), `model.js` (the body: state in, picture as Graphics data out), its
`DESIGN.md`, a unit test, a browser test and a manual checklist — and registers it on the landing page, in the test
app list, LICENSE.md, this README and `docs/DESIGN_PROCESS.md`, so `npm test` and the browser tests pass at once.
Replace the example with the Demonstration's code (list and vector functions with Mathematica's names are in
`shared/wl.js`; Graphics options `Axes`, `Frame`, `PlotLabel` … are understood by the layer) and keep the design
document in step. `npm run new-app -- --remove my-demo` undoes it. [docs/NEW_APP.md](docs/NEW_APP.md) is the
short guide for Mathematica users (Manipulate, Graphics and list functions side by side).

## Repository layout

```
index.html                 landing page
demos/<demo>/              index.html, main.js (page/rendering), pure model file, DESIGN.md, thumbnail.webp
                           (its landing-page picture, generated: npm run thumbnails [-- <dir> …])
demos/common/              code shared by several apps (derived from the originals; owner and users in each file)
shared/                    mma.js (Mathematica semantics), mma-exact.js (bit-exact Det/Norm/ArcTan),
                           linalg.js, ui.js (Manipulate-style controls), three-helpers.js, style.css;
                           for the newer apps also svg-plot.js (Graphics as SVG, locators), ui-extra.js,
                           mma-extra.js, mma-colors.js, mma-lighting.js, random.js, requirements.js, beep.js;
                           for the batch A apps ui-interval.js (IntervalSlider), mma-text.js (text of exact
                           numbers), exact-pi.js (Cos/Sin of exact multiples of π), svg-frame.js (frame, ticks, axes)
vendor/three/              three.js r186 (MIT), served locally — no CDN needed
tests/unit/                Vitest unit + property tests
tests/golden/              fixtures extracted from the ORIGINAL notebooks (saved states) + parity tests
tests/e2e/                 Playwright browser tests
tests/support/             independent reference implementation used as a test oracle
tools/                     serve.mjs (local server), bundle-app.mjs (one app as its own folder, see above), explore-motion.mjs, compare-with-original.mjs (+ wolfram/,
                           lib/, data/), notebook extraction scripts, publish-tested.mjs, make-thumbnails.mjs; run-harness.mjs and
                           harness/ (Mathematica harness: wolfram/manipulate-harness.wls runs an original's stored
                           Manipulate code headless for scripted control changes; scenario extractor and checkers)
tests/harness/             Mathematica-harness scenario files (inputs; results become tests/golden/<dir>.harness.json)
docs/                      architecture, testing, checklists, readable original source, original snapshot pictures
dist/                      single-app bundles made by `npm run bundle` (git-ignored)
_internal/                 PRIVATE (git-ignored): notes, assignment material, original .nb files
```

## Licence and credits

These are adaptations (JavaScript translations) of Wolfram Demonstrations Project content by their
original authors — Shreyas Poyrekar, Aaron T. Becker and Arifa Sultana (motion planning, art gallery, Minkowski
sum); Aaron T. Becker and Benedict Isichei (rotation parametrizations, distance norms); Kevin Hernandez, based on a
program by Sándor Kabai (Euler angles); Aaron T. Becker and Yitong Lu (the three PRM apps, robot singularities);
Francesco Bernardini and Aaron T. Becker (car paths); Aaron T. Becker and Ravi Patel (unit balls); Aaron T. Becker
and Lillian Lin (two-link kinematics); Aaron T. Becker and Haoran Zhao (robot motion with obstacles); Aaron T.
Becker, Benedict Isichei and Praveen Reddy Padala (breadth-first search motion planning); Aaron T. Becker and Shiva
Shahrokhi (Dubins car path, Dubins isochrons, four-bar linkage); Aaron T. Becker and Li Huang (rapidly exploring
random tree); Shiva Shahrokhi and Aaron T. Becker (camera and lasers) — licensed
[CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/). This repository is released
under the same licence, for non-commercial use; separable tooling (`tools/`, `shared/`, configuration)
is MIT-licensed. Author of the adaptation: Tico Hannan (© 2026).
Not affiliated with or endorsed by the original authors or Wolfram Research.
The car-path port carries code converted (by the original's authors) from the MIT-licensed Python library
*reeds-shepp-curves*; its notice is kept in LICENSE.md.
Full credits, sources, the per-file licence map and third-party licences: [LICENSE.md](LICENSE.md).
