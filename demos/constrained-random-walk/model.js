// SPDX-FileCopyrightText: 2026 Tico Hannan
// SPDX-FileCopyrightText: Original Wolfram Demonstration by Erik Mahieu
// SPDX-License-Identifier: CC-BY-NC-SA-3.0
// demos/constrained-random-walk/model.js — "Constrained Random Walk": one evaluation of the Manipulate body, the state in,
// { view, graphics } out (pure, no DOM). The walk of the original — SeedRandom[123], 5000 step lengths
// d RandomVariate[RayleighDistribution[1]], then FoldList of nextStep with a uniform angle Random[Real, {0, 2π}] per step,
// a step that would leave the square or end beyond the wall's x range outside the opening (xBarrierQ) being refused —
// and its picture: the first `time` points of the path, the wall's two rectangles, the green circle at the last point.
import { Graphics, Annotation, Text, Style, Row, Bold, Red, Green, Darker, Black, Thick, Circle, Rectangle, FaceForm, EdgeForm,
  LightGray, None } from '../../shared/graphics.js';
import { ListLinePlot } from '../../shared/plot.js';
import { mulberry32 } from '../../shared/random.js';
import { isCorrected } from '../../shared/errata.js';

export const STEPS = 5000;
export const SEED = 123;
export const initialState = () => ({ time: 5000, d: 1.5, h: 15, w: 10, pt: [16.9, 36.8] });

/** The wall: two rectangles {50 − w/2, 0}–{50 + w/2, 50 − h/2} and {50 − w/2, 50 + h/2}–{50 + w/2, 100}. */
export const wallRects = (h, w) => [[[50 - w / 2, 0], [50 + w / 2, 50 - h / 2]], [[50 - w / 2, 50 + h / 2], [50 + w / 2, 100]]];

/**
 * xBarrierQ[{x1, y1}, {x2, y2}, h, w] of the original: True when the end point leaves the square, or when the step's x
 * range overlaps the wall's (50 ± w/2) and the end point is below or above the opening (50 ± h/2).
 */
export function xBarrierQ([x1, y1], [x2, y2], h, w) {
  if (x2 < 0 || y2 < 0 || x2 > 100 || y2 > 100) return true;
  const across = Math.max(x1, x2) > 50 - w / 2 && Math.min(x1, x2) < 50 + w / 2;
  return (across && y2 < 50 - h / 2) || (across && y2 > 50 + h / 2);
}

/** Does the segment p–q meet the closed rectangle [a, b] (Liang–Barsky clipping)? */
export function segmentMeetsRect([x1, y1], [x2, y2], [[ax, ay], [bx, by]]) {
  let t0 = 0, t1 = 1;
  const dx = x2 - x1, dy = y2 - y1;
  for (const [p, q] of [[-dx, x1 - ax], [dx, bx - x1], [-dy, y1 - ay], [dy, by - y1]]) {
    if (p === 0) { if (q < 0) return false; continue; }
    const r = q / p;
    if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; }
  }
  return t0 <= t1;
}

/** Corrected (E-CW-02): a step is refused when it leaves the square or when the segment itself meets the wall. */
export const barrierCorrected = (p, q, h, w) =>
  q[0] < 0 || q[1] < 0 || q[0] > 100 || q[1] > 100 || wallRects(h, w).some((r) => segmentMeetsRect(p, q, r));

/** RandomVariate[RayleighDistribution[σ]] by inversion: σ √(−2 log(1 − u)). */
const rayleigh = (u, sigma = 1) => sigma * Math.sqrt(-2 * Math.log(1 - u));

/**
 * path = FoldList[nextStep[#1, #2, h, w] &, pt, d RandomVariate[RayleighDistribution[1], 5000]] after SeedRandom[123]:
 * the 5000 step lengths first, then one angle per step, from one seeded stream (the port's generator: the numbers are
 * not Mathematica's, the distributions and the order of the draws are). corrected: the step lengths have mean d
 * (E-CW-01) and a step through the wall is refused (E-CW-02).
 */
export function walk({ pt, d, h, w }, corrected = false) {
  const u = mulberry32(SEED);
  const sigma = corrected ? d / Math.sqrt(Math.PI / 2) : d;
  const lengths = Array.from({ length: STEPS }, () => rayleigh(u(), sigma));
  const blocked = corrected ? barrierCorrected : (p, q) => xBarrierQ(p, q, h, w);
  const path = [[pt[0], pt[1]]];
  let refused = 0;
  for (const δ of lengths) {
    const [x1, y1] = path[path.length - 1];
    const θ = 2 * Math.PI * u();
    const q = [x1 + δ * Math.cos(θ), y1 + δ * Math.sin(θ)];
    if (blocked([x1, y1], q, h, w)) { path.push([x1, y1]); refused += 1; } else path.push(q);
  }
  return { path, lengths, refused };
}

let cache = { key: '', value: null };
/** The path is recomputed only when pt, d, h, w or the switch change (the original recomputes the same seeded path). */
function cachedWalk(s, corrected) {
  const key = JSON.stringify([s.pt, s.d, s.h, s.w, corrected]);
  if (cache.key !== key) cache = { key, value: walk(s, corrected) };
  return cache.value;
}

/** Steps crossing from one half to the other (x = 50) in the first n points. */
export function crossings(path, n = path.length) {
  let c = 0;
  for (let i = 1; i < n; i++) if ((path[i - 1][0] < 50) !== (path[i][0] < 50)) c += 1;
  return c;
}

/** Steps among the first n points whose segment meets the wall (the original allows some, E-CW-02). */
export function wallCuts(path, h, w, n = path.length) {
  const rects = wallRects(h, w);
  let c = 0;
  for (let i = 1; i < n; i++) {
    const p = path[i - 1], q = path[i];
    if ((p[0] !== q[0] || p[1] !== q[1]) && rects.some((r) => segmentMeetsRect(p, q, r))) c += 1;
  }
  return c;
}

export function evaluate(state) {
  const s = state;
  const corrected = isCorrected(state);
  const { path, refused } = cachedWalk(s, corrected);
  const shown = path.slice(0, s.time);
  const end = path[s.time - 1];
  const [r1, r2] = wallRects(s.h, s.w);
  // PlotLegends -> Placed[Text@Row[{…, …}, Spacer[10]], {Left, Top}]: the two texts at the top left of the frame
  const legend = [
    Annotation(Text(Row([Style('\u2295: start', Bold, Red, 14), '\u2002', Style('O: stop', Bold, Darker(Green), 13)]), [0.6, 97], [-1, 0]), 'legend'),
  ];
  const plot = ListLinePlot(shown.length > 1 ? shown : [], {
    PlotRange: [[0, 100], [0, 100]], Frame: true, FrameTicks: None, AspectRatio: 1, ImageSize: 430, ImagePadding: 6,
    Epilog: [
      Thick, Darker(Green), Annotation(Circle(end, 1), 'stop'),
      FaceForm(LightGray), EdgeForm(Black), Annotation(Rectangle(...r1), 'wall-lower'), Annotation(Rectangle(...r2), 'wall-upper'),
      ...legend,
    ],
  });
  const graphics = Graphics([Annotation(plot.list, 'path')], plot.options);
  const view = {
    points: shown.length, end, refused, corrected, crossings: crossings(path, s.time), wallCuts: wallCuts(path, s.h, s.w, s.time),
    side: end[0] < 50 ? 'left' : 'right',
    meanStep: shown.length > 1 ? shown.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - shown[i][0], p[1] - shown[i][1]), 0) / (shown.length - 1) : 0,
  };
  return { view, graphics };
}
