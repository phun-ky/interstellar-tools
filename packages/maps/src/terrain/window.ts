// Shared by the terrain functions; not part of the public API.
import { assertFinite } from '../validate.js';

import type { GridInterface } from './grid.js';

/** Throw unless the grid's size, values and cell size fit together. */
export const assertGrid = ({
  rows,
  columns,
  values,
  cellSize,
  noData
}: GridInterface) => {
  for (const [name, x] of [
    ['rows', rows],
    ['columns', columns],
    ['cellSize.x', cellSize.x],
    ['cellSize.y', cellSize.y]
  ] as const)
    if (!Number.isFinite(x))
      throw new TypeError(`${name} must be a finite number. Received: ${x}`);

  for (const [name, x] of [
    ['rows', rows],
    ['columns', columns]
  ] as const)
    if (!Number.isInteger(x) || x <= 0)
      throw new RangeError(
        `${name} must be a positive integer. Received: ${x}`
      );

  for (const [name, x] of [
    ['cellSize.x', cellSize.x],
    ['cellSize.y', cellSize.y]
  ] as const)
    if (x <= 0) throw new RangeError(`${name} must be > 0. Received: ${x}`);

  if (values.length !== rows * columns)
    throw new RangeError(
      `values must hold rows × columns = ${rows * columns} values. Received: ${values.length}`
    );

  if (noData !== undefined && !Number.isFinite(noData))
    throw new TypeError(
      `noData must be a finite number; NaN always marks a missing cell. Received: ${noData}`
    );
};

/** Throw unless `row` and `column` are integer indices inside the grid. */
// createGrid rejects an infinite height, but a grid written by hand, or
// whose values changed after createGrid, can still hold one
export const assertHeight = (z: number) => {
  if (z === Infinity || z === -Infinity)
    throw new TypeError(
      `values must be finite, or noData or NaN for a missing cell. Received: ${z}`
    );
};

export const assertCell = (
  grid: GridInterface,
  row: number,
  column: number
) => {
  // A plain object can be any shape: check it here too, for the per-cell
  // functions. It doesn't look at the values, so it costs the same per cell
  assertGrid(grid);

  const { rows, columns } = grid;

  for (const [name, index, size] of [
    ['row', row, rows],
    ['column', column, columns]
  ] as const)
    if (!Number.isInteger(index) || index < 0 || index >= size)
      throw new RangeError(
        `${name} must be an integer in [0, ${size}). Received: ${index}`
      );
};

/**
 * Throw unless a fractional position lies on the grid: within its outer
 * edge, half a cell beyond its outer cells' centres.
 */
export const assertPosition = (
  { rows, columns }: GridInterface,
  { row, column }: { row: number; column: number },
  name: string
) => {
  for (const [part, index, size] of [
    ['row', row, rows],
    ['column', column, columns]
  ] as const) {
    if (!Number.isFinite(index))
      throw new TypeError(
        `${name}.${part} must be a finite number. Received: ${index}`
      );

    if (index < -0.5 || index > size - 0.5)
      throw new RangeError(
        `${name}.${part} must be in [-0.5, ${size - 0.5}]. Received: ${index}`
      );
  }
};

/**
 * Throw unless `radius` is a body's radius: positive, or `Infinity` for flat
 * ground.
 */
export const assertRadius = (radius: number) => {
  if (Number.isNaN(radius) || radius <= 0)
    throw new RangeError(
      `radius must be > 0, or Infinity for flat ground. Received: ${radius}`
    );
};

/** Throw unless the Sun's azimuth is finite and its elevation in [−π/2, π/2]. */
export const assertSun = (sunAzimuth: number, sunElevation: number) => {
  assertFinite([
    ['sunAzimuth', sunAzimuth],
    ['sunElevation', sunElevation]
  ]);

  if (Math.abs(sunElevation) > Math.PI / 2)
    throw new RangeError(
      `sunElevation must be in [-π/2, π/2]. Received: ${sunElevation}`
    );
};

/**
 * The value between cells at a place on the grid, blended from the four
 * round it, for {@link gridValueBetween}: `NaN` next to a missing cell. The
 * place must already be on the grid.
 */
export const blend = (
  { rows, columns, values, noData }: GridInterface,
  rowAt: number,
  columnAt: number
): number => {
  // On the outer half cell, the outer cells' values carry on
  const row = Math.min(rows - 1, Math.max(0, rowAt));
  const column = Math.min(columns - 1, Math.max(0, columnAt));
  const row0 = Math.min(Math.floor(row), Math.max(0, rows - 2));
  const column0 = Math.min(Math.floor(column), Math.max(0, columns - 2));
  const v = row - row0;
  const u = column - column0;

  let sum = 0;

  for (const [r, c, weight] of [
    [row0, column0, (1 - u) * (1 - v)],
    [row0, column0 + 1, u * (1 - v)],
    [row0 + 1, column0, (1 - u) * v],
    [row0 + 1, column0 + 1, u * v]
  ] as const) {
    if (weight === 0) continue;

    const z = values[r * columns + c]!;

    if (Number.isNaN(z) || z === noData) return NaN;

    assertHeight(z);
    sum += weight * z;
  }

  return sum;
};

/**
 * The ground's height at a place on the grid: between cells, or next to a
 * missing cell the nearest cell's own, so ground beside a gap still counts.
 * `NaN` on a missing cell.
 */
export const heightNear = (
  grid: GridInterface,
  row: number,
  column: number
): number => {
  const z = blend(grid, row, column);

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
 * The 3 × 3 neighbourhood of a cell, row by row from the north-west:
 * `[z11, z12, z13, z21, z22, z23, z31, z32, z33]`, with `z22` the cell itself.
 * `null` if it leaves the grid or holds a missing cell.
 */
export const windowAt = (
  { rows, columns, values, noData }: GridInterface,
  row: number,
  column: number
): number[] | null => {
  if (row < 1 || column < 1 || row > rows - 2 || column > columns - 2)
    return null;

  const window: number[] = [];

  for (let r = row - 1; r <= row + 1; r++)
    for (let c = column - 1; c <= column + 1; c++) {
      const z = values[r * columns + c]!;

      if (Number.isNaN(z) || z === noData) return null;

      assertHeight(z);

      window.push(z);
    }

  return window;
};

/** A new grid the same shape as `grid`, with `f(row, column)` in each cell. */
export const mapGrid = (
  { rows, columns, cellSize }: GridInterface,
  f: (row: number, column: number) => number
): GridInterface => {
  const values = new Float64Array(rows * columns);

  for (let row = 0; row < rows; row++)
    for (let column = 0; column < columns; column++)
      values[row * columns + column] = f(row, column);

  return { rows, columns, values, cellSize: { x: cellSize.x, y: cellSize.y } };
};
