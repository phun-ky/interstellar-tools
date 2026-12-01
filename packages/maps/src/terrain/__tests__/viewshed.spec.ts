import assert from 'node:assert/strict';
import test, { describe } from 'node:test';

import { createGrid, type GridInterface } from '../grid.js';
import { viewshedGrid } from '../viewshed.js';

/** 3 rows of 10 m cells, flat, but for a 10 m wall down column 5. */
const walled = (
  change: (values: number[]) => void = () => {},
  noData?: number
) => {
  const values = Array.from({ length: 33 }, (_, i) => (i % 11 === 5 ? 10 : 0));

  change(values);

  return createGrid({
    rows: 3,
    columns: 11,
    values,
    cellSize: { x: 10, y: 10 },
    ...(noData !== undefined && { noData })
  });
};
const middleRow = (grid: GridInterface) => [...grid.values].slice(11, 22);
const from = { row: 1, column: 0 };

describe('viewshedGrid', () => {
  test('sees up to and onto a wall, and not behind it', () => {
    assert.deepEqual(
      middleRow(viewshedGrid(walled(), from, 2, Infinity)),
      [1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0]
    );
  });

  test('sees over it from higher up', () => {
    assert.deepEqual(
      middleRow(viewshedGrid(walled(), from, 100, Infinity)),
      Array(11).fill(1)
    );
  });

  test('loses flat ground past the horizon on a small body', () => {
    // From 2 m up, the horizon is √(2Rh) = 20 m away on a body of 100 m
    const flat = walled((values) => values.fill(0));

    assert.deepEqual(
      middleRow(viewshedGrid(flat, from, 2, 100)),
      [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0]
    );
  });

  test('sees from the grid’s outer half cell', () => {
    assert.equal(
      viewshedGrid(walled(), { row: 1, column: -0.5 }, 2, Infinity).values[11],
      1
    );
  });

  test('leaves missing cells missing, and looks past them', () => {
    const holed = walled((values) => {
      values[11 + 2] = NaN;
      values[11 + 9] = -9999;
    }, -9999);
    const row = middleRow(viewshedGrid(holed, from, 100, Infinity));

    assert.ok(Number.isNaN(row[2]!) && Number.isNaN(row[9]!));
    assert.equal(row[10], 1);
  });

  test('sees the ground beside a gap, where samples next to it have no height', () => {
    // Flat, with columns 4 and 6 missing: column 5, between them, is in plain view
    const gapped = createGrid({
      rows: 11,
      columns: 11,
      values: Array.from({ length: 121 }, (_, i) =>
        i % 11 === 4 || i % 11 === 6 ? NaN : 0
      ),
      cellSize: { x: 10, y: 10 }
    });
    const seen = viewshedGrid(gapped, { row: 5, column: 0 }, 100, Infinity);

    assert.deepEqual(
      Array.from({ length: 11 }, (_, row) => seen.values[row * 11 + 5]),
      Array(11).fill(1)
    );
  });

  test('sees from beside a missing cell, but not from one', () => {
    const holed = walled((values) => {
      values[11] = NaN;
    });

    // Nearest to column 1, which is there
    assert.equal(
      viewshedGrid(holed, { row: 1, column: 0.5 }, 2, Infinity).values[12],
      1
    );
    assert.throws(() => viewshedGrid(holed, from, 2, Infinity), RangeError);
    assert.throws(
      () => viewshedGrid(holed, { row: 1, column: 0.4 }, 2, Infinity),
      RangeError
    );
  });

  test('throws for an infinite value next to a missing cell in a grid written by hand', () => {
    const bad: GridInterface = {
      rows: 1,
      columns: 2,
      values: [NaN, Infinity],
      cellSize: { x: 1, y: 1 }
    };

    assert.throws(
      () => viewshedGrid(bad, { row: 0, column: 0.6 }, 2, Infinity),
      TypeError
    );
  });

  test('throws for a point off the grid', () => {
    assert.throws(
      () => viewshedGrid(walled(), { row: 3, column: 0 }, 2, Infinity),
      RangeError
    );
  });

  test('throws for a height that isn’t a number ≥ 0, or a radius that isn’t > 0', () => {
    assert.throws(() => viewshedGrid(walled(), from, NaN, Infinity), TypeError);
    assert.throws(() => viewshedGrid(walled(), from, -1, Infinity), RangeError);
    assert.throws(() => viewshedGrid(walled(), from, 2, 0), RangeError);
    assert.throws(() => viewshedGrid(walled(), from, 2, NaN), RangeError);
  });
});
