// SPDX-FileCopyrightText: 2026 Tico Hannan
// SPDX-FileCopyrightText: Original Wolfram Demonstration by Erik Mahieu
// SPDX-License-Identifier: CC-BY-NC-SA-3.0
// demos/constrained-random-walk/errata-mode.js — what the switch "errors of the original: corrected" changes in this app
// (shared/errata.js; DESIGN.md §11). Shown on the page and in docs/CORRECTED_MODE.md.
// v0.1.45: this app was ported with its switch (tools/errata-docs.mjs reads the version and request from here)
export const SWITCH = Object.freeze({ since: 'v0.1.45', date: '2026-11-30', request: 'requested 2026-11-17' });
export const CORRECTIONS = [
  {
    id: 'E-CW-01',
    original: 'the slider "mean step size" sets the scale σ = d of the Rayleigh distribution of the step lengths; their mean is d √(π/2) ≈ 1.25 d (d = 1.5: mean step 1.88).',
    corrected: 'the step lengths are drawn with σ = d/√(π/2), so their mean is the slider\'s value d (1.5 there).',
  },
  {
    id: 'E-CW-02',
    original: 'a step is refused only when its end point is outside the square or beyond the wall\'s x range outside the opening; a step that ends inside the opening (or past the wall) may cut through a corner of the wall.',
    corrected: 'a step is refused when the segment of the step meets either rectangle of the wall, so the path never crosses the wall.',
  },
];
