import fc from 'fast-check';

import assert from 'node:assert/strict';
import test, { describe } from 'node:test';

import { contourLevels } from '../contour-levels.js';
import { createGrid, type GridInterface } from '../grid.js';

const grid = (values: readonly number[], noData?: number): GridInterface =>
  createGrid({
    rows: 1,
    columns: values.length,
    values,
    cellSize: { x: 1, y: 1 },
    noData
  });
const close = (a: number, b: number, eps = 1e-9) =>
  assert.ok(Math.abs(a - b) <= eps, `${a} is not within ${eps} of ${b}`);

describe('contourLevels', () => {
  test('steps through the heights at the interval', () => {
    const matterhorn = grid([1702.5, 3000, 4352.3]);
    const levels = contourLevels(matterhorn, 100);

    assert.equal(levels.length, 26);
    assert.equal(levels[0], 1800);
    assert.equal(levels[levels.length - 1], 4300);
    assert.deepEqual(contourLevels(matterhorn, 1000), [2000, 3000, 4000]);
  });

  test('passes through the base', () => {
    assert.deepEqual(
      contourLevels(grid([1702.5, 2000]), 100, 50),
      [1750, 1850, 1950]
    );
    // A base far off works the same
    assert.deepEqual(contourLevels(grid([0, 10]), 5, 1e6), [0, 5, 10]);
  });

  test('includes levels at the lowest and highest values, and below sea level', () => {
    assert.deepEqual(contourLevels(grid([0, 10]), 5), [0, 5, 10]);
    assert.deepEqual(contourLevels(grid([-25, 7]), 10), [-20, -10, 0]);
  });

  test('leaves out missing cells, and has nothing to give without values', () => {
    assert.deepEqual(
      contourLevels(grid([-9999, 3, NaN, 12], -9999), 5),
      [5, 10]
    );
    assert.deepEqual(contourLevels(grid([NaN, -1], -1), 5), []);
    // Flat ground: a level only if it is the ground's height
    assert.deepEqual(contourLevels(grid([20, 20]), 10), [20]);
    assert.deepEqual(contourLevels(grid([21, 21]), 10), []);
  });

  test('gives every level in the range, and no other', () => {
    fc.assert(
      fc.property(
        fc.array(fc.double({ min: -1e4, max: 1e4, noNaN: true }), {
          minLength: 1,
          maxLength: 20
        }),
        // From 5: 2e4 of range stays under the 10 000 levels allowed
        fc.double({ min: 5, max: 1000, noNaN: true }),
        fc.double({ min: -1e4, max: 1e4, noNaN: true }),
        (values, interval, base) => {
          const levels = contourLevels(grid(values), interval, base);
          const min = Math.min(...values);
          const max = Math.max(...values);
          const eps = 1e-9 * (Math.abs(base) + 1e4);

          for (const [i, level] of levels.entries()) {
            assert.ok(level >= min - eps && level <= max + eps);
            // On the base's grid of heights
            close(
              (level - base) / interval,
              Math.round((level - base) / interval),
              eps
            );

            if (i > 0) close(level - levels[i - 1]!, interval, eps);
          }

          // None missed at either end
          const lowest = levels[0] ?? Infinity;
          const highest = levels[levels.length - 1] ?? -Infinity;

          if (levels.length > 0) {
            assert.ok(lowest - interval < min + eps);
            assert.ok(highest + interval > max - eps);
          } else
            assert.ok(
              Math.floor((max - base) / interval) <
                Math.ceil((min - base) / interval)
            );
        }
      )
    );
  });

  test('throws on a bad interval, base, grid or value, or too many levels', () => {
    const g = grid([0, 100]);

    assert.throws(() => contourLevels(g, 0), /interval must be > 0/);
    assert.throws(() => contourLevels(g, -5), /interval must be > 0/);
    assert.throws(() => contourLevels(g, NaN), TypeError);
    assert.throws(() => contourLevels(g, 1, Infinity), /base/);
    assert.throws(
      () => contourLevels(g, 0.001),
      /100001 levels from 0 to 100, more than 10000/
    );
    // 10 000 exactly is fine
    assert.equal(contourLevels(grid([1, 10000]), 1).length, 10000);
    assert.throws(
      () =>
        contourLevels(
          { rows: 1, columns: 2, values: [0], cellSize: { x: 1, y: 1 } },
          1
        ),
      RangeError
    );
    assert.throws(
      () =>
        contourLevels(
          {
            rows: 1,
            columns: 2,
            values: [0, -Infinity],
            cellSize: { x: 1, y: 1 }
          },
          1
        ),
      /values must be finite/
    );
  });
});
