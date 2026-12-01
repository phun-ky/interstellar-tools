import assert from 'node:assert/strict';
import test, { describe } from 'node:test';

import { gridValueBetween } from '../grid-value-between.js';
import { createGrid, gridValueAt, type GridInterface } from '../grid.js';

const grid = (
  rows: number,
  columns: number,
  values: number[],
  noData?: number
): GridInterface =>
  createGrid({
    rows,
    columns,
    values,
    cellSize: { x: 10, y: 10 },
    ...(noData !== undefined && { noData })
  });
const square = grid(2, 2, [0, 10, 20, 30]);

describe('gridValueBetween', () => {
  test('is the cell’s value at its centre', () => {
    const ramp = grid(3, 4, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);

    for (let row = 0; row < 3; row++)
      for (let column = 0; column < 4; column++)
        assert.equal(
          gridValueBetween(ramp, { row, column }),
          gridValueAt(ramp, row, column)
        );
  });

  test('blends the four cells round a place between them', () => {
    assert.equal(gridValueBetween(square, { row: 0.5, column: 0.5 }), 15);
    assert.equal(gridValueBetween(square, { row: 0, column: 0.25 }), 2.5);
    assert.equal(gridValueBetween(square, { row: 0.75, column: 1 }), 25);
  });

  test('carries the outer cells’ values on to the grid’s edge', () => {
    assert.equal(gridValueBetween(square, { row: -0.5, column: -0.5 }), 0);
    assert.equal(gridValueBetween(square, { row: 1.5, column: 1.5 }), 30);
    assert.equal(
      gridValueBetween(grid(1, 1, [7]), { row: 0.3, column: -0.2 }),
      7
    );
    assert.equal(
      gridValueBetween(grid(1, 2, [0, 10]), { row: 0.4, column: 0.5 }),
      5
    );
  });

  test('is NaN next to a missing cell, but not past a row of present ones', () => {
    const holed = grid(2, 2, [0, NaN, 20, 30]);

    assert.ok(Number.isNaN(gridValueBetween(holed, { row: 0.5, column: 0.5 })));
    assert.equal(gridValueBetween(holed, { row: 1, column: 0.5 }), 25);
    assert.ok(
      Number.isNaN(
        gridValueBetween(grid(2, 2, [0, -9999, 20, 30], -9999), {
          row: 0.5,
          column: 0.5
        })
      )
    );
  });

  test('throws for a place off the grid, or not a number', () => {
    assert.throws(
      () => gridValueBetween(square, { row: 2, column: 0 }),
      RangeError
    );
    assert.throws(
      () => gridValueBetween(square, { row: 0, column: -0.6 }),
      RangeError
    );
    assert.throws(
      () => gridValueBetween(square, { row: NaN, column: 0 }),
      TypeError
    );
    assert.throws(
      () => gridValueBetween(square, { row: 0, column: Infinity }),
      TypeError
    );
  });

  test('throws for an infinite value in a grid written by hand', () => {
    const bad: GridInterface = {
      rows: 1,
      columns: 2,
      values: [0, Infinity],
      cellSize: { x: 1, y: 1 }
    };

    assert.throws(
      () => gridValueBetween(bad, { row: 0, column: 0.5 }),
      TypeError
    );
  });
});
