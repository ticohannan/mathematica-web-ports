// SPDX-FileCopyrightText: 2026 Tico Hannan
// SPDX-FileCopyrightText: Original Wolfram Demonstration by Erik Mahieu
// SPDX-License-Identifier: CC-BY-NC-SA-3.0
// demos/constrained-random-walk/main.js — the page: the original's Manipulate (shared/manipulate.js) with its Grid of
// four sliders above the picture and the starting point as a locator drawn as a red ⊕.
import { Manipulate, Locator, Row } from '../../shared/manipulate.js';
import { Text, Style, Bold, Red } from '../../shared/graphics.js';
import { ErrataControl } from '../../shared/errata.js';
import { CORRECTIONS } from './errata-mode.js';
import { initialState, evaluate } from './model.js';

const init = initialState();

Manipulate({
  name: 'constrained-random-walk',
  ControlPlacement: 'Top',
  initial: initialState,
  body: evaluate,
  graphics: {
    id: 'graphic',
    label: 'The path of the random walk in the square with the wall and its opening; the start ⊕ and the stop circle',
  },
  controls: [
    // Grid[{{Control[time], Control[d]}, {Control[h], Control[w]}}], each ImageSize -> Small, Appearance -> "Labeled"
    Row([
      [['time', init.time, 'number of steps'], 1, 5000, 1, { ImageSize: 'Small', Appearance: 'Labeled' }],
      [['d', init.d, 'mean step size'], 0.5, 3, 0.01, { ImageSize: 'Small', Appearance: 'Labeled' }],
    ], { name: 'first' }),
    Row([
      [['h', init.h, 'opening size'], 2.5, 25, 0.1, { ImageSize: 'Small', Appearance: 'Labeled' }],
      [['w', init.w, 'wall thickness'], 0.5, 25, 0.1, { ImageSize: 'Small', Appearance: 'Labeled' }],
    ], { name: 'second' }),
    // {{pt, {16.9, 36.8}, "starting point"}, {0, 0}, {37, 100}, Locator, Appearance -> Style["⊕", Bold, Red, 20]}
    [['pt', init.pt, 'starting point'], [0, 0], [37, 100], Locator, { Appearance: [Text(Style('⊕', Bold, Red, 20), [0, 0])] }],
    ErrataControl(CORRECTIONS),
  ],
});
