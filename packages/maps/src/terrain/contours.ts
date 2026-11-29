import { assertFinite } from '../validate.js';

import type { GridInterface } from './grid.js';
import { assertGrid, assertHeight } from './window.js';

/**
 * A point on a contour, in **grid coordinates**: fractional `row` and `column`, as {@link GridInterface} counts them.
 *
 * Multiply by the grid's `cellSize` for metres: `x = column × cellSize.x` east and `y = −row × cellSize.y` north of the north-west cell.
 *
 * @group Terrain
 */
export interface ContourPointInterface {
  /** Row, from 0 at the north, fractional. */
  row: number;
  /** Column, from 0 at the west, fractional. */
  column: number;
}

/**
 * The contour line at one height, for {@link contours}: the line segments where the ground crosses `level`.
 *
 * @group Terrain
 */
export interface ContourInterface {
  /** Height of the contour, in the grid's units (**m** for an elevation grid). */
  level: number;
  /** Line segments, each from one point to another, in no particular order. */
  segments: [ContourPointInterface, ContourPointInterface][];
}

// Edges of a square of four cells: 0 top, 1 right, 2 bottom, 3 left. The
// segments for each case, indexed by which corners are at or above the level:
// top-left 8, top-right 4, bottom-right 2, bottom-left 1. Saddles, 5 and 10,
// are settled by the square's mean
const CASES: readonly (readonly (readonly [number, number])[])[] = [
  [],
  [[3, 2]],
  [[2, 1]],
  [[3, 1]],
  [[0, 1]],
  [],
  [[0, 2]],
  [[3, 0]],
  [[3, 0]],
  [[0, 2]],
  [],
  [[0, 1]],
  [[3, 1]],
  [[2, 1]],
  [[3, 2]],
  []
];
// A saddle whose middle joins the two corners above isolates the two below,
// and the other way round
const ISOLATE_TOP_LEFT_AND_BOTTOM_RIGHT = [
  [3, 0],
  [2, 1]
] as const;
const ISOLATE_TOP_RIGHT_AND_BOTTOM_LEFT = [
  [0, 1],
  [3, 2]
] as const;

/**
 * Trace **contour lines** through a grid, such as an elevation model: the lines of equal height on a topographic map.
 *
 * It runs **marching squares** over every square of four neighbouring cells, and puts each crossing on the square's edge by linear interpolation:
 *
 * $$
 * t = \frac{L - z_a}{z_b - z_a}
 * $$
 *
 * Where:
 * - $ L $ is the contour's level
 * - $ z_a $ and $ z_b $ are the heights at the two ends of the edge, one at or above $ L $ and the other below
 * - $ t $ is how far along the edge, from $ a $, the contour crosses it
 *
 * **Units**
 * - Inputs: the grid's values and `levels` in the same units, **m** for an elevation grid.
 * - Output: one {@link ContourInterface} for each level, in the order given, with points in **grid coordinates**: see {@link ContourPointInterface}.
 *
 * ::: info Notes
 *
 * - Cells are points at their centres, so the lines run between the centres of the outer cells, not to the grid's edge.
 * - A height exactly at a level counts as above it, so a flat area at that height is outlined rather than filled with lines.
 * - A square with a missing cell has no contour, so a line stops where the data does. Lines are open there and at the grid's edge, and closed elsewhere.
 * - Where two opposite corners are above the level and the other two below, a saddle, the square's mean height decides which pair the line joins.
 * - Neighbouring squares compute a shared edge's crossing the same way, so the end of one segment is exactly the start of the next.
 *
 * :::
 *
 * @param grid - The grid, such as heights in **m**.
 * @param levels - The heights to trace, in the grid's units (each finite).
 * @returns The contours, one for each level, in the order of `levels`.
 * @throws {TypeError} If a size, cell size or level is not finite, or a value is infinite.
 * @throws {RangeError} If the grid's parts don't fit together.
 * @group Terrain
 *
 * @example
 * ```ts
 * // A hill: a single peak in the middle of 3 × 3 cells of 10 m
 * const grid = createGrid({
 *   rows: 3,
 *   columns: 3,
 *   values: [0, 0, 0, 0, 10, 0, 0, 0, 0],
 *   cellSize: { x: 10, y: 10 }
 * });
 *
 * // The 5 m contour: a diamond halfway between the peak and the cells around it
 * const [contour] = contours(grid, [5]);
 * contour.segments.length; // 4
 * ```
 *
 * @see https://en.wikipedia.org/wiki/Marching_squares Marching squares
 */
export const contours = (
  grid: GridInterface,
  levels: readonly number[]
): ContourInterface[] => {
  assertGrid(grid);
  assertFinite(levels.map((level, i) => [`levels[${i}]`, level] as const));

  const { rows, columns, values, noData } = grid;
  const heightAt = (row: number, column: number) => {
    const z = values[row * columns + column]!;

    assertHeight(z);

    return z === noData ? NaN : z;
  };

  return levels.map((level) => {
    const segments: ContourInterface['segments'] = [];

    for (let row = 0; row < rows - 1; row++)
      for (let column = 0; column < columns - 1; column++) {
        const tl = heightAt(row, column);
        const tr = heightAt(row, column + 1);
        const br = heightAt(row + 1, column + 1);
        const bl = heightAt(row + 1, column);

        if ([tl, tr, br, bl].some(Number.isNaN)) continue;

        const index =
          (tl >= level ? 8 : 0) |
          (tr >= level ? 4 : 0) |
          (br >= level ? 2 : 0) |
          (bl >= level ? 1 : 0);
        const t = (a: number, b: number) => (level - a) / (b - a);
        const edge = (e: number): ContourPointInterface => {
          if (e === 0) return { row, column: column + t(tl, tr) };

          if (e === 1) return { row: row + t(tr, br), column: column + 1 };

          if (e === 2) return { row: row + 1, column: column + t(bl, br) };

          return { row: row + t(tl, bl), column };
        };

        let pairs = CASES[index]!;

        if (index === 5 || index === 10)
          pairs =
            (index === 5) === (tl + tr + br + bl) / 4 >= level
              ? ISOLATE_TOP_LEFT_AND_BOTTOM_RIGHT
              : ISOLATE_TOP_RIGHT_AND_BOTTOM_LEFT;

        for (const [a, b] of pairs) segments.push([edge(a), edge(b)]);
      }

    return { level, segments };
  });
};
