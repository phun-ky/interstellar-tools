import type { Radians } from '@interstellar-tools/types';

import { gridValueBetween } from './grid-value-between.js';
import type { GridInterface, GridPositionInterface } from './grid.js';
import { assertGrid, assertPosition } from './window.js';

/**
 * A sample of a {@link profile}: how far along it is, and the height there.
 *
 * @group Terrain
 */
export interface ProfilePointInterface {
  /** Distance from the start along the ground, in **m**. */
  distance: number;
  /** Height in **m**, or `NaN` next to a missing cell. */
  height: number;
}

/**
 * A profile's figures, from {@link profileStats}.
 *
 * @group Terrain
 */
export interface ProfileStatsInterface {
  /** Its length along the ground, in **m**. */
  length: number;
  /** The last height less the first, in **m**: negative going down. */
  rise: number;
  /** The highest and lowest heights on it, in **m**. */
  highest: number;
  lowest: number;
  /** The steepest grade between neighbouring samples, in **radians**, up or down. */
  steepestGrade: Radians;
}

/**
 * The **height profile** along a straight line on an elevation grid: heights
 * about a cell apart, from {@link gridValueBetween}.
 *
 * $$
 * n = \max\left(1, \left\lceil \sqrt{\Delta r^2 + \Delta c^2} \right\rceil\right), \qquad
 * d_k = \frac{k}{n} \sqrt{(\Delta r\, s_y)^2 + (\Delta c\, s_x)^2}
 * $$
 *
 * Where:
 * - $ \Delta r $ and $ \Delta c $ are the rows and columns from start to end, and $ s_x $ and $ s_y $ the cell size
 * - $ n $ is the number of steps: about one a cell; $ d_k $ is sample $ k $'s distance along the line
 *
 * **Units**
 * - Positions in grid coordinates; distances and heights in **m**.
 *
 * ::: info Notes
 *
 * - The first sample is at the start and the last at the end, so there are $ n + 1 $.
 * - The line is straight on the grid, a rhumb line on its map: over a few kilometres, the same as on the ground.
 * - The building block for line of sight, clearance under a flight path and the cost of a route.
 *
 * :::
 *
 * @param grid - Elevation grid, heights in **m**.
 * @param from - Where it starts, in grid coordinates (on the grid).
 * @param to - Where it ends, in grid coordinates (on the grid).
 * @returns The samples, from the start.
 * @throws {TypeError} If a size, cell size or position is not finite.
 * @throws {RangeError} If the grid's parts don't fit together, or a position is off the grid.
 * @group Terrain
 *
 * @example
 * ```ts
 * // Across a crater, west to east through its middle
 * const points = profile(grid, { row: 128, column: 0 }, { row: 128, column: 255 });
 * profileStats(points).lowest; // the crater's floor, in m
 * ```
 *
 * @see {@link pathProfile}
 * @see {@link profileStats}
 */
export const profile = (
  grid: GridInterface,
  from: GridPositionInterface,
  to: GridPositionInterface
): ProfilePointInterface[] => {
  assertGrid(grid);
  assertPosition(grid, from, 'from');
  assertPosition(grid, to, 'to');

  const rows = to.row - from.row;
  const columns = to.column - from.column;
  const length = Math.hypot(rows * grid.cellSize.y, columns * grid.cellSize.x);
  const steps = Math.max(1, Math.ceil(Math.hypot(rows, columns)));

  return Array.from({ length: steps + 1 }, (_, k) => ({
    distance: (length * k) / steps,
    height: gridValueBetween(grid, {
      row: from.row + (rows * k) / steps,
      column: from.column + (columns * k) / steps
    })
  }));
};

/**
 * The **height profile** along a path of straight legs, such as a rover's
 * route: each leg's {@link profile}, the distance going on from leg to leg.
 *
 * ::: info Notes
 *
 * - A corner is sampled once, at the end of the leg into it.
 * - A leg of no length adds nothing: a point repeated is sampled once.
 *
 * :::
 *
 * @param grid - Elevation grid, heights in **m**.
 * @param path - The path's points, in grid coordinates (at least two, each on the grid).
 * @returns The samples, from the start.
 * @throws {TypeError} If a size, cell size or point is not finite.
 * @throws {RangeError} If the grid's parts don't fit together, a point is off the grid, or the path has fewer than two points.
 * @group Terrain
 *
 * @example
 * ```ts
 * // East 20 m, then south 10 m, on a grid of 10 m cells
 * pathProfile(grid, [
 *   { row: 1, column: 0 },
 *   { row: 1, column: 2 },
 *   { row: 2, column: 2 }
 * ]).map(({ distance }) => distance); // [0, 10, 20, 30]
 * ```
 *
 * @see {@link profile}
 */
export const pathProfile = (
  grid: GridInterface,
  path: readonly GridPositionInterface[]
): ProfilePointInterface[] => {
  if (path.length < 2)
    throw new RangeError(
      `path must have at least two points. Received: ${path.length}`
    );

  const points: ProfilePointInterface[] = [];

  let along = 0;

  path.slice(1).forEach((to, i) => {
    const leg = profile(grid, path[i]!, to);
    const length = leg[leg.length - 1]!.distance;

    // The start once, then each leg past its first sample; a leg of no
    // length has nothing past it
    if (!points.length) points.push(leg[0]!);

    if (!length) return;

    for (const { distance, height } of leg.slice(1))
      points.push({ distance: along + distance, height });

    along += length;
  });

  return points;
};

/**
 * A profile's **figures**: its length, how much it rises from start to end,
 * its highest and lowest points, and its steepest grade.
 *
 * $$
 * \text{grade}_k = \arctan \frac{|h_{k} - h_{k-1}|}{d_{k} - d_{k-1}}
 * $$
 *
 * ::: info Notes
 *
 * - The grade is between neighbouring samples, about a cell apart from {@link profile}: it's the slope along the line, which is at most the ground's own slope there.
 * - Samples with a `NaN` height are left out: of the rise, which runs from the first sample with a height to the last, of the highest and lowest, and of the grades next to them. With none, the rise, highest and lowest are `NaN`, and the grade 0.
 *
 * :::
 *
 * @param points - The profile, as {@link profile} or {@link pathProfile} give it (at least one sample).
 * @returns Its length, rise, highest and lowest heights, and steepest grade.
 * @throws {RangeError} If there are no samples.
 * @group Terrain
 *
 * @example
 * ```ts
 * profileStats([
 *   { distance: 0, height: 5 },
 *   { distance: 10, height: 15 },
 *   { distance: 20, height: 12 }
 * ]); // length 20, rise 7, highest 15, lowest 5, steepestGrade π/4
 * ```
 *
 * @see {@link profile}
 */
export const profileStats = (
  points: readonly ProfilePointInterface[]
): ProfileStatsInterface => {
  if (!points.length) throw new RangeError('points must not be empty.');

  let highest = NaN;
  let lowest = NaN;
  let steepest = 0;

  points.forEach(({ distance, height }, k) => {
    if (Number.isNaN(height)) return;

    if (!(height <= highest)) highest = height;

    if (!(height >= lowest)) lowest = height;

    const before = points[k - 1];
    const run = before ? distance - before.distance : 0;
    const climb = before ? Math.abs(height - before.height) : NaN;

    if (run > 0 && !Number.isNaN(climb))
      steepest = Math.max(steepest, Math.atan(climb / run));
  });

  const heights = points.filter(({ height }) => !Number.isNaN(height));

  return {
    length: points[points.length - 1]!.distance - points[0]!.distance,
    // From the first sample with a height to the last
    rise: heights.length
      ? heights[heights.length - 1]!.height - heights[0]!.height
      : NaN,
    highest,
    lowest,
    steepestGrade: steepest as Radians
  };
};
