import type { Radians } from '@interstellar-tools/types';

import type { GridInterface, GridPositionInterface } from './grid.js';
import { assertGrid, assertHeight } from './window.js';

/**
 * An ellipse on the ground, such as a landing ellipse or an impact's
 * footprint.
 *
 * @group Terrain
 */
export interface GroundEllipseInterface {
  /** Its centre, in grid coordinates. It can lie off the grid. */
  centre: GridPositionInterface;
  /** Half its long axis, in **m**. */
  semiMajorAxis: number;
  /** Half its short axis, in **m**. */
  semiMinorAxis: number;
  /** Its long axis's direction, in **radians** clockwise from north. */
  azimuth: Radians;
}

const assertEllipse = ({
  centre,
  semiMajorAxis,
  semiMinorAxis,
  azimuth
}: GroundEllipseInterface) => {
  for (const [name, x] of [
    ['centre.row', centre.row],
    ['centre.column', centre.column],
    ['semiMajorAxis', semiMajorAxis],
    ['semiMinorAxis', semiMinorAxis],
    ['azimuth', azimuth]
  ] as const)
    if (!Number.isFinite(x))
      throw new TypeError(`${name} must be a finite number. Received: ${x}`);

  for (const [name, x] of [
    ['semiMajorAxis', semiMajorAxis],
    ['semiMinorAxis', semiMinorAxis]
  ] as const)
    if (x <= 0) throw new RangeError(`${name} must be > 0. Received: ${x}`);
};

/**
 * The **outline of an ellipse** on the ground, as places on a grid, to draw
 * it.
 *
 * $$
 * \begin{aligned}
 * e &= a\cos t \sin\psi + b\sin t \cos\psi \\
 * n &= a\cos t \cos\psi - b\sin t \sin\psi
 * \end{aligned}
 * $$
 *
 * Where:
 * - $ a $ and $ b $ are its semi-major and semi-minor axes, and $ \psi $ its `azimuth`
 * - $ e $ and $ n $ are how far east and north of its centre the place at $ t $ is, in m, turned into rows and columns by the cell size
 *
 * ::: info Notes
 *
 * - The first place, at $ t = 0 $, is the long axis's end in the direction of `azimuth`; the places go round from there, a quarter turn later at the short axis's end on its right. The last is the first again, to close it.
 * - The grid is taken as flat with north up, so it suits an ellipse a few kilometres across on a map with little distortion there.
 *
 * :::
 *
 * @param grid - The grid, for its cell size.
 * @param ellipse - The ellipse.
 * @param points - How many places round it (an integer ≥ 3). Defaults to 96.
 * @returns `points + 1` places, in grid coordinates.
 * @throws {TypeError} If a size, cell size or the ellipse's centre, axes or azimuth is not finite.
 * @throws {RangeError} If the grid's parts don't fit together, an axis is not > 0, or `points` is not an integer ≥ 3.
 * @group Terrain
 *
 * @example
 * ```ts
 * // Perseverance's landing ellipse, 7.7 km × 6.6 km, long side east–west
 * ellipseOutline(grid, {
 *   centre,
 *   semiMajorAxis: 3850,
 *   semiMinorAxis: 3300,
 *   azimuth: toRad(90)
 * });
 * ```
 *
 * @see {@link ellipseCells}
 */
export const ellipseOutline = (
  grid: GridInterface,
  ellipse: GroundEllipseInterface,
  points = 96
): GridPositionInterface[] => {
  assertGrid(grid);
  assertEllipse(ellipse);

  if (!Number.isInteger(points) || points < 3)
    throw new RangeError(`points must be an integer ≥ 3. Received: ${points}`);

  const { centre, semiMajorAxis: a, semiMinorAxis: b, azimuth } = ellipse;
  const { cellSize } = grid;

  return Array.from({ length: points + 1 }, (_, k) => {
    const t = (2 * Math.PI * k) / points;
    const long = a * Math.cos(t);
    const short = b * Math.sin(t);

    return {
      row:
        centre.row -
        (long * Math.cos(azimuth) - short * Math.sin(azimuth)) / cellSize.y,
      column:
        centre.column +
        (long * Math.sin(azimuth) + short * Math.cos(azimuth)) / cellSize.x
    };
  });
};

/**
 * A grid with only the cells whose centres lie **inside an ellipse**: the
 * rest are missing. Pass it, or a grid of slopes cut the same way, to the
 * terrain functions to ask about the ground inside: how steep it is, or how
 * much of it a camera sees.
 *
 * A cell is inside when
 *
 * $$
 * \left(\frac{x_\parallel}{a}\right)^2 + \left(\frac{x_\perp}{b}\right)^2 \leq 1
 * $$
 *
 * Where:
 * - $ x_\parallel $ and $ x_\perp $ are its centre's distances from the ellipse's centre along its long and short axes, in m
 *
 * ::: info Notes
 *
 * - The result is the same shape as the grid, with no `noData`: the cells outside, and missing cells inside, are `NaN`.
 * - The grid is taken as flat with north up, as in {@link ellipseOutline}.
 *
 * :::
 *
 * @param grid - The grid, of heights or anything else.
 * @param ellipse - The ellipse.
 * @returns The grid's values inside the ellipse, `NaN` outside.
 * @throws {TypeError} If a size, cell size or the ellipse's centre, axes or azimuth is not finite, or a cell inside holds an infinite value.
 * @throws {RangeError} If the grid's parts don't fit together, or an axis is not > 0.
 * @group Terrain
 *
 * @example
 * ```ts
 * // The share of a landing ellipse steeper than 15°
 * const slopes = ellipseCells(slopeGrid(grid), ellipse).values.filter(
 *   (s) => !Number.isNaN(s)
 * );
 * slopes.filter((s) => s > toRad(15)).length / slopes.length;
 * ```
 *
 * @see {@link ellipseOutline}
 */
export const ellipseCells = (
  grid: GridInterface,
  ellipse: GroundEllipseInterface
): GridInterface => {
  assertGrid(grid);
  assertEllipse(ellipse);

  const { rows, columns, cellSize, values, noData } = grid;
  const { centre, semiMajorAxis: a, semiMinorAxis: b, azimuth } = ellipse;

  return {
    rows,
    columns,
    values: Float64Array.from(values, (z, i) => {
      const east = ((i % columns) - centre.column) * cellSize.x;
      const north = (centre.row - Math.floor(i / columns)) * cellSize.y;
      const long = east * Math.sin(azimuth) + north * Math.cos(azimuth);
      const short = east * Math.cos(azimuth) - north * Math.sin(azimuth);

      if ((long / a) ** 2 + (short / b) ** 2 > 1 || z === noData) return NaN;

      assertHeight(z);

      return z;
    }),
    cellSize: { x: cellSize.x, y: cellSize.y }
  };
};
