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

  test('lights a slope from a Sun above it, at any angle to the grid', () => {
    // 20 × 20 cells of 10 m, rising 8° towards the north-east
    const rising = createGrid({
      rows: 20,
      columns: 20,
      values: Array.from({ length: 400 }, (_, i) => {
        const east = (i % 20) * 10;
        const north = (19 - Math.floor(i / 20)) * 10;

        return ((east + north) / Math.SQRT2) * Math.tan(toRad(8));
      }),
      cellSize: { x: 10, y: 10 }
    });
    const shaded = (sun: number) =>
      [...sunlitGrid(rising, toRad(45), toRad(sun), Infinity).values].filter(
        (v) => v === 0
      ).length;

    // 10° up, above the slope: lit everywhere. Rounding each step to the
    // nearest cell, √2 cells away on the diagonal, put 361 cells in shadow
    assert.equal(shaded(10), 0);
    // 7° up, below it: the slope ahead shades all but the cells at its top
    assert.ok(shaded(7) > 300);
  });

  test('casts mirror-image shadows from mirror-image Suns', () => {
    // A cone 21 cells across, its peak 40 m up in the middle
    const cone = createGrid({
      rows: 21,
      columns: 21,
      values: Array.from({ length: 441 }, (_, i) =>
        Math.max(0, 40 - 4 * Math.hypot(Math.floor(i / 21) - 10, (i % 21) - 10))
      ),
      cellSize: { x: 10, y: 10 }
    });

    for (const azimuth of [30, 63.4, 100, 150]) {
      const east = sunlitGrid(cone, toRad(azimuth), toRad(8), Infinity);
      const west = sunlitGrid(cone, toRad(-azimuth), toRad(8), Infinity);

      for (let row = 0; row < 21; row++)
        for (let column = 0; column < 21; column++)
          assert.equal(
            east.values[row * 21 + column],
            west.values[row * 21 + 20 - column],
            `${azimuth}° at ${row}, ${column}`
          );
    }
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
