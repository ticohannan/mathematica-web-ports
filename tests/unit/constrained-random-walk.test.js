// SPDX-FileCopyrightText: 2026 Tico Hannan
// SPDX-FileCopyrightText: Original Wolfram Demonstration by Erik Mahieu
// SPDX-License-Identifier: CC-BY-NC-SA-3.0
// tests/unit/constrained-random-walk.test.js — the model of "Constrained Random Walk": the original's barrier test
// xBarrierQ case by case, the walk's constraints and distributions (the original's random numbers cannot be reproduced:
// the snapshots are compared by eye, the statistics here), the picture, and the switch for E-CW-01 and E-CW-02.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  initialState, evaluate, walk, xBarrierQ, segmentMeetsRect, barrierCorrected, wallRects, wallCuts, crossings, STEPS,
} from '../../demos/constrained-random-walk/model.js';
import { annotation } from '../../shared/graphics.js';

const golden = JSON.parse(readFileSync(new URL('../golden/constrained-random-walk.original-states.json', import.meta.url), 'utf8'));
const corrected = (s) => ({ ...s, errata: 'corrected' });
const moved = (p, q) => p[0] !== q[0] || p[1] !== q[1];
/** Is the point inside the square and outside the wall's two rectangles? */
const free = ([x, y], h, w) => x >= 0 && x <= 100 && y >= 0 && y <= 100
  && !wallRects(h, w).some(([[ax, ay], [bx, by]]) => x > ax && x < bx && y > ay && y < by);
const SETTINGS = [initialState(), ...Object.values(golden.snapshots)];

describe('constrained-random-walk model', () => {
  it('the opening state is the notebook live state', () => {
    expect(initialState()).toEqual(golden.specs);
    expect(initialState()).toEqual(golden.states[0]);
  });

  it('xBarrierQ: outside the square, or ending above or below the opening with an x range across the wall', () => {
    const [h, w] = [15, 10]; // wall 45 … 55, opening 42.5 … 57.5
    expect(xBarrierQ([1, 1], [-0.1, 1], h, w)).toBe(true);
    expect(xBarrierQ([99, 50], [100.1, 50], h, w)).toBe(true);
    expect(xBarrierQ([20, 99], [20, 100.2], h, w)).toBe(true);
    expect(xBarrierQ([20, 50], [21, 51], h, w)).toBe(false);
    expect(xBarrierQ([44, 30], [46, 31], h, w)).toBe(true); // into the lower wall
    expect(xBarrierQ([44, 70], [45.5, 71], h, w)).toBe(true); // into the upper wall
    expect(xBarrierQ([44, 50], [56, 50], h, w)).toBe(false); // through the opening
    expect(xBarrierQ([43, 41], [46, 43], h, w)).toBe(false); // ends inside the opening: allowed (E-CW-02)
    expect(segmentMeetsRect([43, 41], [46, 43], wallRects(h, w)[0])).toBe(true); // … though it cuts the wall's corner
    expect(barrierCorrected([43, 41], [46, 43], h, w)).toBe(true);
    expect(barrierCorrected([44, 50], [56, 50], h, w)).toBe(false);
  });

  it('the walk: 5001 points from the start, every point free, each step a move or a refusal', () => {
    for (const s of SETTINGS) {
      const { path, refused } = walk(s);
      expect(path).toHaveLength(STEPS + 1);
      expect(path[0]).toEqual(s.pt);
      expect(path.every((p) => free(p, s.h, s.w))).toBe(true);
      let stays = 0;
      for (let i = 1; i < path.length; i++) if (!moved(path[i - 1], path[i])) stays += 1;
      expect(stays).toBe(refused);
    }
  });

  it('the same settings give the same path (SeedRandom[123]); other settings another one', () => {
    const a = walk(initialState()), b = walk(initialState());
    expect(a.path).toEqual(b.path);
    expect(walk({ ...initialState(), d: 1.6 }).path[1]).not.toEqual(a.path[1]);
    // the step lengths do not depend on the walls: the same draws for every h and w
    expect(walk({ ...initialState(), h: 5, w: 20 }).lengths).toEqual(a.lengths);
  });

  it('the step lengths are d times Rayleigh(1): mean d √(π/2), and the angles are uniform', () => {
    const d = 1.5;
    const { lengths, path } = walk({ ...initialState(), d, pt: [16.9, 36.8], h: 25, w: 0.5 });
    const mean = lengths.reduce((a, v) => a + v, 0) / lengths.length;
    expect(mean).toBeGreaterThan(0.97 * d * Math.sqrt(Math.PI / 2));
    expect(mean).toBeLessThan(1.03 * d * Math.sqrt(Math.PI / 2));
    // Rayleigh: P(L > r) = exp(−r²/(2 d²)); at r = d it is e^(−1/2) ≈ 0.607
    const above = lengths.filter((l) => l > d).length / lengths.length;
    expect(Math.abs(above - Math.exp(-0.5))).toBeLessThan(0.025);
    // angles of the moves in the four quadrants about equally often
    const q = [0, 0, 0, 0];
    for (let i = 1; i < path.length; i++) if (moved(path[i - 1], path[i])) {
      const a = Math.atan2(path[i][1] - path[i - 1][1], path[i][0] - path[i - 1][0]);
      q[Math.floor(((a + 2 * Math.PI) % (2 * Math.PI)) / (Math.PI / 2))] += 1;
    }
    const n = q.reduce((a, v) => a + v, 0);
    for (const c of q) expect(Math.abs(c / n - 0.25)).toBeLessThan(0.03);
  });

  it('the picture: the first `time` points, the wall rectangles, the stop circle at the last point, the legend', () => {
    const s = { ...initialState(), time: 100 };
    const { graphics, view } = evaluate(s);
    const full = walk(s).path;
    expect(view.points).toBe(100);
    expect(view.end).toEqual(full[99]);
    const stop = annotation(graphics, 'stop').g;
    expect([stop.c, stop.r]).toEqual([full[99], 1]);
    const lower = annotation(graphics, 'wall-lower').g, upper = annotation(graphics, 'wall-upper').g;
    expect([lower.a, lower.b, upper.a, upper.b]).toEqual([[45, 0], [55, 42.5], [45, 57.5], [55, 100]]);
    expect(wallRects(15, 10)).toEqual([[[45, 0], [55, 42.5]], [[45, 57.5], [55, 100]]]);
    expect(annotation(graphics, 'legend')).toBeTruthy();
    expect(graphics.options.PlotRange).toEqual([[0, 100], [0, 100]]);
    // one point: no line, the circle at the start
    const one = evaluate({ ...initialState(), time: 1 });
    expect(one.view.end).toEqual(initialState().pt);
  });

  it('the snapshot settings: the walls of the snapshots, the walk stays in its half until it finds the opening', () => {
    for (const s of SETTINGS) {
      const { view } = evaluate(s);
      expect(view.points).toBe(5000);
      expect(view.wallCuts).toBeLessThanOrEqual(3);
      expect(crossings(walk(s).path)).toBe(view.crossings);
    }
  });
});

describe('corrected mode (E-CW)', () => {
  it('E-CW-01: the step lengths have mean d (σ = d/√(π/2)); kept: mean d √(π/2)', () => {
    const s = { ...initialState(), d: 2 };
    const mean = (l) => l.reduce((a, v) => a + v, 0) / l.length;
    expect(mean(walk(s, true).lengths)).toBeCloseTo(2, 1);
    expect(mean(walk(s, false).lengths)).toBeCloseTo(2 * Math.sqrt(Math.PI / 2), 1);
    expect(evaluate(corrected(s)).view.corrected).toBe(true);
    expect(evaluate(s).view.corrected).toBe(false);
  });

  it('E-CW-02: no step of the corrected walk meets the wall; the original walk does at d = 3, h = 10, w = 0.5', () => {
    const s = { ...initialState(), d: 3, h: 10, w: 0.5 };
    // independent count: segments meeting a rectangle, by sampling 200 points along each step
    const cutsBySampling = (path) => {
      let c = 0;
      const [[l, u]] = [wallRects(s.h, s.w)];
      for (let i = 1; i < path.length; i++) {
        const p = path[i - 1], q = path[i];
        if (!moved(p, q)) continue;
        for (let k = 0; k <= 200; k++) {
          const x = p[0] + ((q[0] - p[0]) * k) / 200, y = p[1] + ((q[1] - p[1]) * k) / 200;
          if ([l, u].some(([[ax, ay], [bx, by]]) => x >= ax && x <= bx && y >= ay && y <= by)) { c += 1; break; }
        }
      }
      return c;
    };
    const kept = walk(s).path, fixed = walk(s, true).path;
    expect(cutsBySampling(kept)).toBe(3);
    expect(wallCuts(kept, s.h, s.w)).toBe(3);
    expect(cutsBySampling(fixed)).toBe(0);
    expect(evaluate(s).view.wallCuts).toBe(3);
    expect(evaluate(corrected(s)).view.wallCuts).toBe(0);
    // the corrected walk still passes through the opening
    expect(crossings(fixed)).toBeGreaterThan(0);
  });
});
