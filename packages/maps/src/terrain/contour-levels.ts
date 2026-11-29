import { assertFinite, assertPositive } from '../validate.js';

import type { GridInterface } from './grid.js';
import { assertGrid, assertHeight } from './window.js';

/** The most levels {@link contourLevels} gives, against a typo'd interval. */
const MAX_LEVELS = 10000;

/**
 * Find the **contour levels at an interval** through a grid: every height $ b + k\,\Delta $ between its lowest and highest values, for {@link contours}.
 *
 * $$
 * k = \Big\lceil \frac{z_\text{min} - b}{\Delta} \Big\rceil, \ldots, \Big\lfloor \frac{z_\text{max} - b}{\Delta} \Big\rfloor
 * $$
 *
 * Where:
 * - $ \Delta $ is the `interval` and $ b $ the `base`, a height the levels pass through
 * - $ z_\text{min} $ and $ z_\text{max} $ are the grid's lowest and highest values, leaving out missing cells
 *
 * **Units**
 * - Inputs: `interval`, `base` and the grid's values in the same units, **m** for an elevation grid.
 * - Output: the levels, lowest first.
 *
 * ::: info Notes
 *
 * - Each level is $ b + k\,\Delta $, worked out on its own, so rounding doesn't build up along the list. Levels are still floating point: 0.1 × 3 is 0.30000000000000004. Round them for labels.
 * - A level exactly at the lowest or highest value is included, as far as rounding goes. The one at the highest value only outlines the cells at that height.
 * - A grid with no values, only missing cells, has no levels.
 * - Mapmakers' **index contours**, drawn bolder every fifth line, are the levels where $ k $ is a multiple of 5: `(level - base) / interval % 5 === 0`, rounded.
 *
 * :::
 *
 * @param grid - The grid, such as heights in **m**.
 * @param interval - Height between levels, in the grid's units (finite, > 0).
 * @param base - A height the levels pass through, in the grid's units (finite). Defaults to 0, sea level for heights.
 * @returns The levels, lowest first.
 * @throws {TypeError} If a size, cell size, `interval` or `base` is not finite, or a value is infinite.
 * @throws {RangeError} If the grid's parts don't fit together, `interval` is `<= 0`, or it would give more than 10 000 levels.
 * @group Terrain
 *
 * @example
 * ```ts
 * // Every 100 m over terrain from 1702 m to 4352 m
 * contourLevels(grid, 100); // [1800, 1900, …, 4300]
 *
 * // Every 100 m, offset by 50 m
 * contourLevels(grid, 100, 50); // [1750, 1850, …, 4350]
 *
 * const lines = contours(grid, contourLevels(grid, 100)).map(({ level, segments }) => ({
 *   level,
 *   lines: joinSegments(segments)
 * }));
 * ```
 *
 * @see {@link contours}
 */
export const contourLevels = (
  grid: GridInterface,
  interval: number,
  base = 0
): number[] => {
  assertGrid(grid);
  assertFinite([
    ['interval', interval],
    ['base', base]
  ]);
  assertPositive([['interval', interval]]);

  let min = Infinity;
  let max = -Infinity;

  for (const v of grid.values) {
    assertHeight(v);

    if (Number.isNaN(v) || v === grid.noData) continue;

    if (v < min) min = v;

    if (v > max) max = v;
  }

  if (min > max) return [];

  const first = Math.ceil((min - base) / interval);
  const count = Math.floor((max - base) / interval) - first + 1;

  if (count > MAX_LEVELS)
    throw new RangeError(
      `interval ${interval} gives ${count} levels from ${min} to ${max}, more than ${MAX_LEVELS}: use a larger interval.`
    );

  return Array.from(
    { length: Math.max(0, count) },
    (_, i) => base + (first + i) * interval
  );
};
