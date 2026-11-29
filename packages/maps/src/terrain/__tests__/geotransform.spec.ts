import fc from 'fast-check';

import assert from 'node:assert/strict';
import test, { describe } from 'node:test';

import {
  cellToMap,
  mapToCell,
  type GeoTransformInterface
} from '../geotransform.js';

const close = (a: number, b: number, eps = 1e-9) =>
  assert.ok(Math.abs(a - b) <= eps, `${a} is not within ${eps} of ${b}`);
// A UTM-like grid: 30 m cells, the north-west cell's centre at 500 000 E, 5 000 000 N
const UTM: GeoTransformInterface = {
  origin: { x: 500000, y: 5000000 },
  cellSize: { x: 30, y: 30 }
};

describe('cellToMap and mapToCell', () => {
  test('run east with the columns and south with the rows', () => {
    assert.deepEqual(cellToMap(UTM, { row: 0, column: 0 }), UTM.origin);
    assert.deepEqual(cellToMap(UTM, { row: 2, column: 3 }), {
      x: 500090,
      y: 4999940
    });
    // The north-west corner of the grid, half a cell out
    assert.deepEqual(cellToMap(UTM, { row: -0.5, column: -0.5 }), {
      x: 499985,
      y: 5000015
    });
    assert.deepEqual(mapToCell(UTM, { x: 500090, y: 4999940 }), {
      row: 2,
      column: 3
    });
  });

  test('take a position off the grid too', () => {
    assert.deepEqual(mapToCell(UTM, { x: 499940, y: 5000060 }), {
      row: -2,
      column: -2
    });
  });

  test('undo each other', () => {
    const finite = (min: number, max: number) =>
      fc.double({ min, max, noNaN: true });

    fc.assert(
      fc.property(
        finite(-2e7, 2e7),
        finite(-2e7, 2e7),
        finite(0.01, 1e5),
        finite(0.01, 1e5),
        finite(-1e4, 1e4),
        finite(-1e4, 1e4),
        (x0, y0, dx, dy, row, column) => {
          const transform = {
            origin: { x: x0, y: y0 },
            cellSize: { x: dx, y: dy }
          };
          const back = mapToCell(
            transform,
            cellToMap(transform, { row, column })
          );
          // The map position holds about 16 digits of x0 + c dx
          const eps = (a: number, d: number) =>
            ((Math.abs(a) + 1e4 * d) / d) * 1e-14;

          close(back.row, row, eps(y0, dy));
          close(back.column, column, eps(x0, dx));
        }
      )
    );
  });

  test('throw on a bad transform, position or point', () => {
    const bad: [GeoTransformInterface, RegExp][] = [
      [{ ...UTM, origin: { x: NaN, y: 0 } }, /origin\.x/],
      [{ ...UTM, origin: { x: 0, y: Infinity } }, /origin\.y/],
      [{ ...UTM, cellSize: { x: 0, y: 30 } }, /cellSize\.x must be > 0/],
      [{ ...UTM, cellSize: { x: 30, y: -1 } }, /cellSize\.y must be > 0/],
      [{ ...UTM, cellSize: { x: 30, y: NaN } }, /cellSize\.y/]
    ];

    for (const [transform, message] of bad) {
      assert.throws(() => cellToMap(transform, { row: 0, column: 0 }), message);
      assert.throws(() => mapToCell(transform, { x: 0, y: 0 }), message);
    }

    assert.throws(() => cellToMap(UTM, { row: NaN, column: 0 }), /row/);
    assert.throws(
      () => cellToMap(UTM, { row: 0, column: -Infinity }),
      /column/
    );
    assert.throws(() => mapToCell(UTM, { x: NaN, y: 0 }), /x/);
    assert.throws(() => mapToCell(UTM, { x: 0, y: Infinity }), /y/);
  });
});
