import fc from 'fast-check';

import assert from 'node:assert/strict';
import test, { describe } from 'node:test';

import { contours } from '../contours.js';
import {
  createGrid,
  type GridInterface,
  type GridPositionInterface
} from '../grid.js';

const grid = (
  rows: number,
  columns: number,
  values: readonly number[],
  noData?: number
): GridInterface =>
  createGrid({ rows, columns, values, cellSize: { x: 10, y: 10 }, noData });
const key = ({ row, column }: GridPositionInterface) => `${row},${column}`;
/** How many segment ends meet at each point. */
const ends = (segments: [GridPositionInterface, GridPositionInterface][]) => {
  const count = new Map<string, number>();

  for (const point of segments.flat())
    count.set(key(point), (count.get(key(point)) ?? 0) + 1);

  return count;
};
const sorted = (segments: [GridPositionInterface, GridPositionInterface][]) =>
  segments.map((s) => s.map(key).sort().join(' ')).sort();
const HILL = grid(3, 3, [0, 0, 0, 0, 10, 0, 0, 0, 0]);

describe('contours', () => {
  test('rings a peak with a closed diamond', () => {
    const [contour] = contours(HILL, [5]);

    assert.equal(contour!.level, 5);
    assert.deepEqual(sorted(contour!.segments), [
      '0.5,1 1,0.5',
      '0.5,1 1,1.5',
      '1,0.5 1.5,1',
      '1,1.5 1.5,1'
    ]);

    for (const n of ends(contour!.segments).values()) assert.equal(n, 2);
  });

  test('interpolates along a slope, one line per level, in the order given', () => {
    // Rising 10 a column to the east
    const slope = grid(2, 4, [0, 10, 20, 30, 0, 10, 20, 30]);
    const [a, b, c] = contours(slope, [25, 2.5, 30]);

    assert.deepEqual(
      [a, b, c].map((x) => x!.level),
      [25, 2.5, 30]
    );
    assert.deepEqual(sorted(a!.segments), ['0,2.5 1,2.5']);
    assert.deepEqual(sorted(b!.segments), ['0,0.25 1,0.25']);
    // A height at the level counts as above: the line runs along the east edge
    assert.deepEqual(sorted(c!.segments), ['0,3 1,3']);
  });

  test('draws nothing outside the range, on flat ground or with no squares', () => {
    assert.deepEqual(contours(HILL, [-1, 11]), [
      { level: -1, segments: [] },
      { level: 11, segments: [] }
    ]);
    assert.deepEqual(contours(grid(2, 2, [5, 5, 5, 5]), [5])[0]!.segments, []);
    assert.deepEqual(contours(grid(1, 3, [0, 5, 10]), [5])[0]!.segments, []);
    assert.deepEqual(contours(HILL, []), []);
  });

  test('settles a saddle by the mean of its square', () => {
    // Top-right and bottom-left high: case 5
    const high = contours(grid(2, 2, [0, 10, 10, 0]), [4]);
    const low = contours(grid(2, 2, [0, 10, 10, 0]), [6]);

    // Mean 5 >= 4: the high corners join, cutting off top-left and bottom-right
    assert.deepEqual(sorted(high[0]!.segments), ['0,0.4 0.4,0', '0.6,1 1,0.6']);
    // Mean 5 < 6: the low corners join, cutting off top-right and bottom-left
    assert.deepEqual(sorted(low[0]!.segments), ['0,0.6 0.4,1', '0.6,0 1,0.4']);

    // Top-left and bottom-right high: case 10, both ways
    const tlbr = grid(2, 2, [10, 0, 0, 10]);

    assert.deepEqual(sorted(contours(tlbr, [4])[0]!.segments), [
      '0,0.6 0.4,1',
      '0.6,0 1,0.4'
    ]);
    assert.deepEqual(sorted(contours(tlbr, [6])[0]!.segments), [
      '0,0.4 0.4,0',
      '0.6,1 1,0.6'
    ]);
  });

  test('stops at missing cells', () => {
    for (const missing of [NaN, -9999]) {
      const values = [0, 0, 0, 0, 10, 0, 0, 0, missing];
      const [contour] = contours(grid(3, 3, values, -9999), [5]);

      // The bottom-right square is gone: three segments, an open line
      assert.equal(contour!.segments.length, 3);
      assert.deepEqual(
        [...ends(contour!.segments).values()].sort(),
        [1, 1, 2, 2]
      );
    }
  });

  test('throws on a bad level, grid or value', () => {
    assert.throws(() => contours(HILL, [NaN]), TypeError);
    assert.throws(() => contours(HILL, [5, Infinity]), /levels\[1\]/);
    assert.throws(
      () =>
        contours(
          { rows: 2, columns: 2, values: [0], cellSize: { x: 1, y: 1 } },
          [0]
        ),
      RangeError
    );
    assert.throws(
      () =>
        contours(
          {
            rows: 2,
            columns: 2,
            values: [0, 1, Infinity, 1],
            cellSize: { x: 1, y: 1 }
          },
          [0.5]
        ),
      TypeError
    );
  });

  test('crosses each edge at the level, and closes every line inside the grid', () => {
    // Integer heights and levels halfway between them: no crossing lands on a cell
    const surface = fc
      .tuple(fc.integer({ min: 2, max: 6 }), fc.integer({ min: 2, max: 6 }))
      .chain(([rows, columns]) =>
        fc.record({
          rows: fc.constant(rows),
          columns: fc.constant(columns),
          values: fc.array(fc.integer({ min: -100, max: 100 }), {
            minLength: rows * columns,
            maxLength: rows * columns
          }),
          level: fc.integer({ min: -100, max: 100 }).map((n) => n + 0.5)
        })
      );

    fc.assert(
      fc.property(surface, ({ rows, columns, values, level }) => {
        const g = grid(rows, columns, values);
        const z = (r: number, c: number) => values[r * columns + c]!;
        const { segments } = contours(g, [level])[0]!;

        for (const { row, column } of segments.flat()) {
          // Every point lies on a grid edge, between two cells
          const height = Number.isInteger(row)
            ? z(row, Math.floor(column)) +
              (column - Math.floor(column)) *
                (z(row, Math.ceil(column)) - z(row, Math.floor(column)))
            : z(Math.floor(row), column) +
              (row - Math.floor(row)) *
                (z(Math.ceil(row), column) - z(Math.floor(row), column));

          assert.ok(Math.abs(height - level) < 1e-9, `${height} ≠ ${level}`);
        }

        for (const [point, n] of ends(segments)) {
          const [row, column] = point.split(',').map(Number) as [
            number,
            number
          ];
          const onBorder =
            row === 0 ||
            column === 0 ||
            row === rows - 1 ||
            column === columns - 1;

          if (!onBorder) assert.equal(n % 2, 0, `open end at ${point}`);
        }
      })
    );
  });
});
