import { gridValueBetween } from './grid-value-between.js';
import type { GridInterface, GridPositionInterface } from './grid.js';
import {
  assertGrid,
  assertHeight,
  assertPosition,
  assertRadius
} from './window.js';

/**
 * The height at a place on the grid: between cells, or next to a missing
 * cell the nearest cell's own, so ground beside a gap still counts.
 */
const heightNear = (grid: GridInterface, row: number, column: number) => {
  const z = gridValueBetween(grid, { row, column });

  if (!Number.isNaN(z)) return z;

  const nearest =
    grid.values[
      Math.min(grid.rows - 1, Math.max(0, Math.round(row))) * grid.columns +
        Math.min(grid.columns - 1, Math.max(0, Math.round(column)))
    ]!;

  if (nearest === grid.noData) return NaN;

  assertHeight(nearest);

  return nearest;
};

/**
 * The **viewshed** of a point on an elevation grid: the ground that can be
 * seen from `height` m above it, over the terrain between and round the
 * body's curve.
 *
 * Rays go from the point to every cell on the grid's edge, about half a cell
 * a step, with heights from {@link gridValueBetween}, or the nearest cell's
 * own next to a missing one. A cell is seen where no
 * ground nearer on the ray rises above the line to it:
 *
 * $$
 * \tan\theta(d) = \frac{z(d) - \dfrac{d^2}{2R} - (z_0 + h)}{d}, \qquad
 * \text{seen} \iff \tan\theta(d) \geq \max_{d' < d} \tan\theta(d')
 * $$
 *
 * Where:
 * - $ z(d) $ is the ground's height $ d $ along the ray, and $ z_0 $ the ground's height at the point
 * - $ h $ is `height`, and $ R $ the body's `radius`: $ d^2 / 2R $ is how far its curve drops the ground below the point's horizon
 *
 * **Units**
 * - Heights, distances and the radius in **m**; the position in grid coordinates.
 *
 * ::: info Notes
 *
 * - The result is 1 where a cell is seen and 0 where it isn't, the same shape as the grid, with `NaN` where it's missing. The point's own cell is seen.
 * - A cell many rays cross is seen if any of them sees it, so the edges of hidden ground lean towards seen by up to a cell.
 * - Light bending in an atmosphere, which on Earth carries sight a little past the geometric horizon, is left out.
 * - From 2 m up, the horizon on flat ground is $ \sqrt{2Rh} $ away: 5.0 km on Earth, 3.7 km on Mars, 2.6 km on the Moon.
 *
 * :::
 *
 * @param grid - Elevation grid, heights in **m**.
 * @param from - The point, in grid coordinates (on the grid; its nearest cell not missing).
 * @param height - How far above the ground the eye is, in **m** (finite, ≥ 0).
 * @param radius - The body's radius, in **m** (> 0, or `Infinity` for flat ground).
 * @returns A grid of the same shape: 1 seen, 0 hidden, `NaN` missing.
 * @throws {TypeError} If a size, cell size, the position or `height` is not finite, or a cell holds an infinite value.
 * @throws {RangeError} If the grid's parts don't fit together, the point is off the grid or its nearest cell is missing, `height` is negative, or `radius` is not > 0.
 * @group Terrain
 *
 * @example
 * ```ts
 * // What Perseverance's mast camera, 2 m up, could see from where it landed
 * const seen = viewshedGrid(grid, landing, 2, 3_396_190);
 * ```
 *
 * @see {@link sunlitGrid}
 * @see {@link profile}
 */
export const viewshedGrid = (
  grid: GridInterface,
  from: GridPositionInterface,
  height: number,
  radius: number
): GridInterface => {
  assertGrid(grid);
  assertPosition(grid, from, 'from');

  if (!Number.isFinite(height))
    throw new TypeError(`height must be a finite number. Received: ${height}`);

  if (height < 0)
    throw new RangeError(`height must be ≥ 0. Received: ${height}`);

  assertRadius(radius);

  const ground = heightNear(grid, from.row, from.column);

  if (Number.isNaN(ground))
    throw new RangeError(
      `from must not be on a missing cell. Received: ${JSON.stringify(from)}`
    );

  const { rows, columns, cellSize } = grid;
  const seen = new Float64Array(rows * columns);
  const eye = ground + height;
  const edge: GridPositionInterface[] = [];

  for (let column = 0; column < columns; column++)
    edge.push({ row: 0, column }, { row: rows - 1, column });

  for (let row = 1; row < rows - 1; row++)
    edge.push({ row, column: 0 }, { row, column: columns - 1 });

  for (const to of edge) {
    const dr = to.row - from.row;
    const dc = to.column - from.column;
    const steps = Math.ceil(Math.hypot(dr, dc) * 2);

    let steepest = -Infinity;

    for (let k = 1; k <= steps; k++) {
      const row = from.row + (dr * k) / steps;
      const column = from.column + (dc * k) / steps;
      const z = heightNear(grid, row, column);

      if (Number.isNaN(z)) continue;

      const d = Math.hypot(
        ((dr * k) / steps) * cellSize.y,
        ((dc * k) / steps) * cellSize.x
      );
      const tangent = (z - (d * d) / (2 * radius) - eye) / d;

      if (tangent >= steepest)
        seen[Math.round(row) * columns + Math.round(column)] = 1;

      steepest = Math.max(steepest, tangent);
    }
  }

  seen[
    Math.min(rows - 1, Math.max(0, Math.round(from.row))) * columns +
      Math.min(columns - 1, Math.max(0, Math.round(from.column)))
  ] = 1;

  return {
    rows,
    columns,
    values: seen.map((v, i) =>
      Number.isNaN(grid.values[i]!) || grid.values[i] === grid.noData ? NaN : v
    ),
    cellSize: { x: cellSize.x, y: cellSize.y }
  };
};
