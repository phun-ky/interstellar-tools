import assert from 'node:assert/strict';
import test, { describe } from 'node:test';

import { downsampleGrid } from '../downsample-grid.js';
import { createGrid, type GridInterface } from '../grid.js';

const grid = (
  rows: number,
  columns: number,
  values: number[],
  noData?: number
) =>
  createGrid({
    rows,
    columns,
    values,
    cellSize: { x: 10, y: 20 },
    ...(noData !== undefined && { noData })
  });

describe('downsampleGrid', () => {
  test('takes each block’s mean, with cells factor times the size', () => {
    const coarse = downsampleGrid(
      grid(
        4,
        4,
        Array.from({ length: 16 }, (_, i) => i)
      ),
      2
    );

    assert.deepEqual([...coarse.values], [2.5, 4.5, 10.5, 12.5]);
    assert.deepEqual(coarse.cellSize, { x: 20, y: 40 });
  });

  test('is the grid again with a factor of 1', () => {
    assert.deepEqual(
      [...downsampleGrid(grid(1, 3, [1, 2, 3]), 1).values],
      [1, 2, 3]
    );
  });

  test('leaves out a part block at the far edges', () => {
    const coarse = downsampleGrid(
      grid(
        5,
        5,
        Array.from({ length: 25 }, () => 1)
      ),
      2
    );

    assert.deepEqual([coarse.rows, coarse.columns], [2, 2]);
  });

  test('leaves out missing cells, and a block of them is missing', () => {
    const holed = downsampleGrid(
      grid(2, 4, [1, NaN, NaN, NaN, 3, -9999, NaN, -9999], -9999),
      2
    );

    assert.equal(holed.values[0], 2);
    assert.ok(Number.isNaN(holed.values[1]!));
  });

  test('throws for a factor that isn’t a whole number from 1 to the grid’s size', () => {
    const small = grid(2, 3, [1, 2, 3, 4, 5, 6]);

    for (const factor of [0, 1.5, 3, NaN])
      assert.throws(() => downsampleGrid(small, factor), RangeError);
  });

  test('throws for an infinite value in a grid written by hand', () => {
    const bad: GridInterface = {
      rows: 1,
      columns: 2,
      values: [0, -Infinity],
      cellSize: { x: 1, y: 1 }
    };

    assert.throws(() => downsampleGrid(bad, 1), TypeError);
  });
});
