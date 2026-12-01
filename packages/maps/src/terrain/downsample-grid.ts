import { createGrid, type GridInterface } from './grid.js';
import { assertGrid, assertHeight } from './window.js';

/**
 * **Downsample a grid**: each cell of the result is the mean of a block of
 * `factor` × `factor` cells, leaving out missing ones.
 *
 * $$
 * z'_{r,c} = \frac{1}{n} \sum_{i=0}^{f-1} \sum_{j=0}^{f-1} z_{rf + i,\,cf + j}
 * $$
 *
 * Where:
 * - $ f $ is `factor`, and the sum is over the $ n $ cells of the block that aren't missing
 *
 * **Units**
 * - The cell size grows by `factor` both ways; values keep their units.
 *
 * ::: info Notes
 *
 * - Cell $ (r, c) $ of the result is centred on position $ (rf + (f - 1)/2,\ cf + (f - 1)/2) $ of the grid.
 * - A part block at the far edges, past the last whole one, is left out.
 * - A block with every cell missing is `NaN`. The result has no `noData`: missing cells are `NaN`.
 * - For a coarser mesh to draw or to work on quickly. A mean smooths: peaks get lower and slopes gentler.
 *
 * :::
 *
 * @param grid - The grid.
 * @param factor - Cells to a side of each block (an integer ≥ 1, no more than the grid's rows or columns).
 * @returns The coarser grid.
 * @throws {TypeError} If a size or cell size is not finite, or a cell holds an infinite value.
 * @throws {RangeError} If the grid's parts don't fit together, or `factor` is not an integer from 1 to the grid's rows and columns.
 * @group Terrain
 *
 * @example
 * ```ts
 * // A 256 × 256 grid of 80 m cells as a 64 × 64 mesh of 320 m cells
 * const mesh = downsampleGrid(grid, 4);
 * ```
 *
 * @see {@link cropGrid}
 */
export const downsampleGrid = (
  grid: GridInterface,
  factor: number
): GridInterface => {
  assertGrid(grid);

  if (
    !Number.isInteger(factor) ||
    factor < 1 ||
    factor > grid.rows ||
    factor > grid.columns
  )
    throw new RangeError(
      `factor must be an integer from 1 to ${Math.min(grid.rows, grid.columns)}. Received: ${factor}`
    );

  const { columns: across, values, noData } = grid;
  const rows = Math.floor(grid.rows / factor);
  const columns = Math.floor(across / factor);
  const means = new Float64Array(rows * columns);

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      let sum = 0;
      let n = 0;

      for (let r = 0; r < factor; r++) {
        for (let c = 0; c < factor; c++) {
          const z = values[(row * factor + r) * across + column * factor + c]!;

          if (Number.isNaN(z) || z === noData) continue;

          assertHeight(z);
          sum += z;
          n++;
        }
      }

      means[row * columns + column] = n ? sum / n : NaN;
    }
  }

  return createGrid({
    rows,
    columns,
    values: means,
    cellSize: { x: grid.cellSize.x * factor, y: grid.cellSize.y * factor }
  });
};
