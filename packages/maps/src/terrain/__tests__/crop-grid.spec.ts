import assert from 'node:assert/strict';
import test, { describe } from 'node:test';

import { cropGrid } from '../crop-grid.js';
import { createGrid } from '../grid.js';

const sixteen = createGrid({
  rows: 4,
  columns: 4,
  values: Array.from({ length: 16 }, (_, i) => i),
  cellSize: { x: 10, y: 20 }
});

describe('cropGrid', () => {
  test('keeps the cells whose centres are in the rectangle, edges included', () => {
    const middle = cropGrid(sixteen, { top: 1, bottom: 2, left: 1, right: 2 });

    assert.deepEqual(
      { rows: middle.rows, columns: middle.columns, cellSize: middle.cellSize },
      { rows: 2, columns: 2, cellSize: { x: 10, y: 20 } }
    );
    assert.deepEqual([...middle.values], [5, 6, 9, 10]);
  });

  test('takes fractional edges to the centres inside them', () => {
    assert.deepEqual(
      [
        ...cropGrid(sixteen, { top: 0.5, bottom: 1.5, left: 2.2, right: 3.9 })
          .values
      ],
      [7]
    );
  });

  test('keeps the part of a rectangle that reaches past the grid', () => {
    assert.deepEqual(
      [
        ...cropGrid(sixteen, { top: -3, bottom: 0.5, left: 2.5, right: 99 })
          .values
      ],
      [3]
    );
  });

  test('keeps the grid’s noData', () => {
    const marked = createGrid({
      rows: 1,
      columns: 2,
      values: [-9999, 4],
      cellSize: { x: 1, y: 1 },
      noData: -9999
    });

    assert.equal(
      cropGrid(marked, { top: 0, bottom: 0, left: 0, right: 1 }).noData,
      -9999
    );
  });

  test('throws for edges that aren’t numbers, are the wrong way round, or hold no cell', () => {
    assert.throws(
      () => cropGrid(sixteen, { top: NaN, bottom: 1, left: 0, right: 1 }),
      TypeError
    );
    assert.throws(
      () => cropGrid(sixteen, { top: 2, bottom: 1, left: 0, right: 1 }),
      RangeError
    );
    assert.throws(
      () => cropGrid(sixteen, { top: 0, bottom: 1, left: 1, right: 0 }),
      RangeError
    );
    assert.throws(
      () => cropGrid(sixteen, { top: 0.2, bottom: 0.8, left: 0, right: 3 }),
      RangeError
    );
    assert.throws(
      () => cropGrid(sixteen, { top: 5, bottom: 9, left: 0, right: 3 }),
      RangeError
    );
  });
});
