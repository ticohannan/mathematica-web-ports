// SPDX-FileCopyrightText: 2026 Tico Hannan
// SPDX-FileCopyrightText: Original Wolfram Demonstration by Erik Mahieu
// SPDX-License-Identifier: CC-BY-NC-SA-3.0
// tests/e2e/constrained-random-walk.spec.js — browser tests of the "Constrained Random Walk" page (attribution, start-up
// notice, UI inventory and bundle are in site.spec.js and bundle.spec.js)
import { test, expect } from '@playwright/test';
import { openDemo } from './helpers.js';

const URL = '/demos/constrained-random-walk/';
const state = (page) => page.evaluate(() => window.__demo.getState());
const view = (page) => page.evaluate(() => window.__demo.view());
/** Number of points of the drawn path (its SVG polyline). */
const drawnPoints = (page) => page.getByTestId('path').evaluate((g) => {
  const el = g.querySelector('polyline, path');
  if (!el) return 0;
  const pts = el.getAttribute('points');
  return pts ? pts.trim().split(/\s+/).length : (el.getAttribute('d').match(/[ML]/g) ?? []).length;
});

test.describe('constrained-random-walk', () => {
  test('loads without errors and draws the path, the wall, the stop circle and the legend', async ({ page }) => {
    const problems = await openDemo(page, URL);
    expect(problems).toEqual([]);
    for (const id of ['path', 'wall-lower', 'wall-upper', 'stop', 'legend', 'locator-pt']) await expect(page.getByTestId(id)).toHaveCount(1);
    await expect(page.getByTestId('legend')).toContainText('start');
    await expect(page.getByTestId('legend')).toContainText('stop');
    expect(await drawnPoints(page)).toBe(5000);
  });

  test('has its controls with their defaults', async ({ page }) => {
    await openDemo(page, URL);
    await expect(page.getByTestId('value-time')).toHaveValue('5000');
    await expect(page.getByTestId('value-d')).toHaveValue('1.5');
    await expect(page.getByTestId('value-h')).toHaveValue('15');
    await expect(page.getByTestId('value-w')).toHaveValue('10');
    expect((await state(page)).pt).toEqual([16.9, 36.8]);
  });

  test('the number of steps shows a part of the same path', async ({ page }) => {
    await openDemo(page, URL);
    const full = await view(page);
    await page.getByTestId('value-time').fill('200');
    await page.getByTestId('value-time').press('Enter');
    await expect.poll(async () => (await view(page)).points).toBe(200);
    expect(await drawnPoints(page)).toBe(200);
    await page.getByTestId('value-time').fill('5000');
    await page.getByTestId('value-time').press('Enter');
    await expect.poll(async () => (await view(page)).end).toEqual(full.end);
  });

  test('the wall sliders move the rectangles; the step slider changes the walk', async ({ page }) => {
    await openDemo(page, URL);
    const before = await view(page);
    const wide = (await page.getByTestId('wall-lower').boundingBox()).width;
    await page.evaluate(() => window.__demo.setState({ h: 6, w: 4 }));
    // the wall is 4 wide of 100 instead of 10
    await expect.poll(async () => (await page.getByTestId('wall-lower').boundingBox()).width).toBeLessThan(wide / 2);
    expect((await page.getByTestId('wall-upper').boundingBox()).width).toBeGreaterThan(12);
    await page.getByTestId('slider-d').focus();
    await page.keyboard.press('ArrowRight');
    await expect.poll(async () => (await state(page)).d).toBeCloseTo(1.51, 12);
    expect((await view(page)).end).not.toEqual(before.end);
  });

  test('dragging the red locator starts the walk there', async ({ page }) => {
    await openDemo(page, URL);
    const from = await page.evaluate(() => window.__demo.worldToClient([16.9, 36.8]));
    const to = await page.evaluate(() => window.__demo.worldToClient([25, 70]));
    await page.mouse.move(from.x, from.y);
    await page.mouse.down();
    await page.mouse.move(to.x, to.y, { steps: 6 });
    await page.mouse.up();
    const pt = (await state(page)).pt;
    expect(pt[0]).toBeCloseTo(25, 0);
    expect(pt[1]).toBeCloseTo(70, 0);
    // the locator stays in its range {0, 0} … {37, 100}
    await page.evaluate(() => window.__demo.moveLocator('pt', [80, 50]));
    expect((await state(page)).pt[0]).toBeLessThanOrEqual(37);
  });

  test('Initial settings restores the opening state', async ({ page }) => {
    await openDemo(page, URL);
    const opening = await state(page);
    await page.evaluate(() => window.__demo.setState({ time: 10, d: 2, h: 5, w: 20, pt: [5, 5] }));
    await page.getByTestId('reset').click();
    expect(await state(page)).toEqual(opening);
  });
});
