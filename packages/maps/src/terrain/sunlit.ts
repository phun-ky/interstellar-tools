import type { Radians } from '@interstellar-tools/types';

import type { GridInterface } from './grid.js';
import {
  assertGrid,
  assertHeight,
  assertRadius,
  assertSun,
  heightNear
} from './window.js';

/**
 * Which cells of an elevation grid the **Sun reaches**, and which lie in the
 * **shadow** of other terrain, such as a crater's rim.
 *
 * From each cell, the line to the Sun is followed a cell at a time, until it
 * is higher than any ground or leaves the grid, with the ground's height at
 * each point on it from {@link gridValueBetween}, or the nearest cell's own
 * next to a missing one. The cell is in shadow if ground on the way rises
 * above it:
 *
 * $$
 * z(d) > z_0 + d \tan\alpha + \frac{d^2}{2R}
 * $$
 *
 * Where:
 * - $ z_0 $ is the cell's height, and $ z(d) $ the ground's height $ d $ towards the Sun
 * - $ \alpha $ is the Sun's elevation, and $ R $ the body's `radius`: $ d^2 / 2R $ is how far its curve drops far ground
 *
 * **Units**
 * - Heights and the radius in **m**; angles in **radians**, the azimuth clockwise from north.
 *
 * ::: info Notes
 *
 * - The result is 1 where the Sun reaches a cell and 0 where it doesn't, the same shape as the grid, with `NaN` where it's missing. Missing cells cast no shadow.
 * - With the Sun at or below the horizon, every cell is in shadow.
 * - The Sun is a point here: its disc, half a degree across from Earth, would soften the shadows' edges.
 * - It finds cast shadows only. For how brightly the Sun lights the ground it reaches, multiply by {@link hillshadeGrid}.
 * - Each cell's ray stops once it's higher than the highest ground, or leaves the grid, so the work grows with the cells times that distance in cells. A high Sun is quick; a Sun a degree or two up over a large grid with one tall peak walks most rays to the grid's edge, millions of steps for every million cells. For that, work on a {@link downsampleGrid} first.
 *
 * :::
 *
 * @param grid - Elevation grid, heights in **m**.
 * @param sunAzimuth - Sun's azimuth in **radians**, clockwise from north (finite).
 * @param sunElevation - Sun's elevation above the horizon in **radians** (in [−π/2, π/2]).
 * @param radius - The body's radius, in **m** (> 0, or `Infinity` for flat ground).
 * @returns A grid of the same shape: 1 lit, 0 in shadow, `NaN` missing.
 * @throws {TypeError} If a size, cell size or Sun angle is not finite, or a cell holds an infinite value.
 * @throws {RangeError} If the grid's parts don't fit together, `sunElevation` is outside [−π/2, π/2], or `radius` is not > 0.
 * @group Terrain
 *
 * @example
 * ```ts
 * // Light and shadow, with the Sun 10° up in the east
 * const lit = sunlitGrid(grid, toRad(90), toRad(10), 6_371_000);
 * const shade = hillshadeGrid(grid, toRad(90), toRad(10));
 * const light = lit.values.map((on, i) => on * shade.values[i]!);
 * ```
 *
 * @see {@link hillshadeGrid}
 * @see {@link viewshedGrid}
 */
export const sunlitGrid = (
  grid: GridInterface,
  sunAzimuth: Radians,
  sunElevation: Radians,
  radius: number
): GridInterface => {
  assertGrid(grid);
  assertSun(sunAzimuth, sunElevation);
  assertRadius(radius);

  const { rows, columns, cellSize, values, noData } = grid;
  const missing = (z: number) => Number.isNaN(z) || z === noData;
  const step = Math.min(cellSize.x, cellSize.y);
  const rise = Math.tan(sunElevation);
  // Rows and columns a step, towards the Sun: north is up the grid
  const dr = (-Math.cos(sunAzimuth) * step) / cellSize.y;
  const dc = (Math.sin(sunAzimuth) * step) / cellSize.x;

  let highest = -Infinity;

  for (const z of values) {
    if (missing(z)) continue;

    assertHeight(z);

    if (z > highest) highest = z;
  }

  const lit = Float64Array.from(values, (z, i) => {
    if (missing(z)) return NaN;

    if (sunElevation <= 0) return 0;

    const row0 = Math.floor(i / columns);
    const column0 = i % columns;

    // At exactly d along the ray, not at the nearest cell, which can be
    // farther, or to one side of a mirror-image ray and not the other
    for (let n = 1; ; n++) {
      const row = row0 + dr * n;
      const column = column0 + dc * n;
      const d = n * step;
      const ray = z + d * rise + (d * d) / (2 * radius);

      if (
        row < -0.5 ||
        column < -0.5 ||
        row > rows - 0.5 ||
        column > columns - 0.5
      )
        return 1;

      if (ray > highest) return 1;

      if (heightNear(grid, row, column) > ray) return 0;
    }
  });

  return {
    rows,
    columns,
    values: lit,
    cellSize: { x: cellSize.x, y: cellSize.y }
  };
};
