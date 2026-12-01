import { assertFinite } from '../validate.js';

import { createGrid, type GridInterface } from './grid.js';
import { assertGrid } from './window.js';

/**
 * A rectangle on a grid, in grid coordinates: whole numbers at the cells'
 * centres, rows down from the north.
 *
 * @group Terrain
 */
export interface GridRectangleInterface {
  /** The northern edge's row. */
  top: number;
  /** The southern edge's row, at or after `top`. */
  bottom: number;
  /** The western edge's column. */
  left: number;
  /** The eastern edge's column, at or after `left`. */
  right: number;
}

/**
 * **Crop a grid** to a rectangle: the cells whose centres lie in it, edges
 * included, as a grid of their own.
 *
 * ::: info Notes
 *
 * - The rectangle can reach past the grid: the part on it is kept.
 * - Values are copied as they are, `noData` with them, so a missing cell stays missing.
 * - Cell (0, 0) of the result is the grid's cell at the rectangle's top-left centre: row $ \lceil top \rceil $ and column $ \lceil left \rceil $, or 0 past the grid's edge.
 *
 * :::
 *
 * @param grid - The grid.
 * @param rectangle - The rectangle, in grid coordinates (finite; `top` ≤ `bottom`, `left` ≤ `right`).
 * @returns The cells in the rectangle.
 * @throws {TypeError} If a size, cell size or edge is not finite.
 * @throws {RangeError} If the grid's parts don't fit together, the edges are the wrong way round, or no cell's centre is in the rectangle.
 * @group Terrain
 *
 * @example
 * ```ts
 * // The 2 × 2 cells round the middle of a 4 × 4 grid
 * cropGrid(grid, { top: 1, bottom: 2, left: 1, right: 2 }); // 2 rows, 2 columns
 * ```
 *
 * @see {@link downsampleGrid}
 */
export const cropGrid = (
  grid: GridInterface,
  rectangle: GridRectangleInterface
): GridInterface => {
  assertGrid(grid);

  const { top, bottom, left, right } = rectangle;

  assertFinite([
    ['top', top],
    ['bottom', bottom],
    ['left', left],
    ['right', right]
  ]);

  if (top > bottom || left > right)
    throw new RangeError(
      `The rectangle's edges must have top ≤ bottom and left ≤ right. Received: ${JSON.stringify(rectangle)}`
    );

  const row0 = Math.max(0, Math.ceil(top));
  const column0 = Math.max(0, Math.ceil(left));
  const rows = Math.min(grid.rows - 1, Math.floor(bottom)) - row0 + 1;
  const columns = Math.min(grid.columns - 1, Math.floor(right)) - column0 + 1;

  if (rows < 1 || columns < 1)
    throw new RangeError(
      `No cell's centre is in the rectangle. Received: ${JSON.stringify(rectangle)}`
    );

  return createGrid({
    rows,
    columns,
    values: Float64Array.from(
      { length: rows * columns },
      (_, i) =>
        grid.values[
          (row0 + Math.floor(i / columns)) * grid.columns +
            column0 +
            (i % columns)
        ]!
    ),
    cellSize: grid.cellSize,
    ...(grid.noData !== undefined && { noData: grid.noData })
  });
};
