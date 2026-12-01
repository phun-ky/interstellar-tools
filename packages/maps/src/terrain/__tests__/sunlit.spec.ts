import type { Radians } from '@interstellar-tools/types';

import assert from 'node:assert/strict';
import test, { describe } from 'node:test';

import { createGrid, type GridInterface } from '../grid.js';
import { sunlitGrid } from '../sunlit.js';

const toRad = (deg: number) => ((deg * Math.PI) / 180) as Radians;
const WEST = toRad(270);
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

describe('sunlitGrid', () => {
  test('casts a wall’s shadow away from a low Sun', () => {
    // From the west, 30° up: the 10 m wall's shadow is 17 m long
    assert.deepEqual(
      middleRow(sunlitGrid(walled(), WEST, toRad(30), Infinity)),
      [1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1]
    );
  });

  test('casts a longer shadow from a lower Sun', () => {
    // 10°: 57 m
    assert.deepEqual(
      middleRow(sunlitGrid(walled(), WEST, toRad(10), Infinity)),
      [1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0]
    );
  });

  test('drops the wall below the light on a small body', () => {
    // 40° up: 10 m away the light is 8.4 m up, plus d²/2R = 5 m on a body of 10 m
    assert.equal(
      middleRow(sunlitGrid(walled(), WEST, toRad(40), Infinity))[6],
      0
    );
    assert.equal(middleRow(sunlitGrid(walled(), WEST, toRad(40), 10))[6], 1);
  });

  test('puts everything in shadow with the Sun set', () => {
    assert.deepEqual(
      middleRow(sunlitGrid(walled(), WEST, toRad(-5), Infinity)),
      Array(11).fill(0)
    );
    assert.deepEqual(
      middleRow(sunlitGrid(walled(), WEST, 0 as Radians, Infinity)),
      Array(11).fill(0)
    );
  });

  test('leaves missing cells missing, and they cast no shadow', () => {
    const holed = walled((values) => {
      values[11 + 5] = NaN;
      values[11 + 9] = -9999;
    }, -9999);
    const row = middleRow(sunlitGrid(holed, WEST, toRad(30), Infinity));

    assert.ok(Number.isNaN(row[5]!) && Number.isNaN(row[9]!));
    assert.equal(row[6], 1);
  });

  test('throws for Sun angles and radii out of range', () => {
    assert.throws(
      () => sunlitGrid(walled(), NaN as Radians, toRad(30), 1),
      TypeError
    );
    assert.throws(() => sunlitGrid(walled(), WEST, toRad(91), 1), RangeError);
    assert.throws(() => sunlitGrid(walled(), WEST, toRad(30), -1), RangeError);
  });

  test('throws for an infinite value in a grid written by hand', () => {
    const bad: GridInterface = {
      rows: 1,
      columns: 2,
      values: [0, Infinity],
      cellSize: { x: 1, y: 1 }
    };

    assert.throws(() => sunlitGrid(bad, WEST, toRad(30), Infinity), TypeError);
  });
});
