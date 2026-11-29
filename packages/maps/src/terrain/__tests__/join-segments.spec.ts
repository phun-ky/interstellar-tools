import fc from 'fast-check';

import assert from 'node:assert/strict';
import test, { describe } from 'node:test';

import { contours } from '../contours.js';
import { createGrid, type GridPositionInterface } from '../grid.js';
import { joinSegments } from '../join-segments.js';

type SegmentType = [GridPositionInterface, GridPositionInterface];

const p = (row: number, column: number): GridPositionInterface => ({
  row,
  column
});
const last = <T>(list: readonly T[]) => list[list.length - 1]!;
const key = ({ row, column }: GridPositionInterface) => `${row},${column}`;
const grid = (rows: number, columns: number, values: readonly number[]) =>
  createGrid({ rows, columns, values, cellSize: { x: 10, y: 10 } });
const closed = (line: GridPositionInterface[]) =>
  key(line[0]!) === key(last(line));
/** The line's segments, as unordered keys, to compare with the input's. */
const pieces = (lines: GridPositionInterface[][]) =>
  lines
    .flatMap((line) =>
      line.slice(1).map((q, i) => [key(line[i]!), key(q)].sort().join(' '))
    )
    .sort();
const given = (segments: SegmentType[]) =>
  segments
    .filter(([a, b]) => key(a) !== key(b))
    .map(([a, b]) => [key(a), key(b)].sort().join(' '))
    .sort();

describe('joinSegments', () => {
  test('closes the ring around a peak', () => {
    const [{ segments }] = contours(
      grid(3, 3, [0, 0, 0, 0, 10, 0, 0, 0, 0]),
      [5]
    ) as [ReturnType<typeof contours>[number]];
    const lines = joinSegments(segments);

    assert.equal(lines.length, 1);
    assert.equal(lines[0]!.length, 5);
    assert.ok(closed(lines[0]!));
    assert.deepEqual(pieces(lines), given(segments));
  });

  test('runs an open line from one end to the other, whatever the order', () => {
    // A chain of 3 segments, given out of order and some reversed
    const a = p(0, 0.5);
    const b = p(1, 0.5);
    const c = p(1.5, 1);
    const d = p(1.5, 2);
    const segments: SegmentType[] = [
      [c, b],
      [c, d],
      [a, b]
    ];
    const [line, ...rest] = joinSegments(segments);

    assert.equal(rest.length, 0);
    assert.deepEqual([key(line![0]!), key(last(line!))].sort(), [
      key(a),
      key(d)
    ]);
    assert.equal(line!.length, 4);
  });

  test('stops a contour where cells are missing', () => {
    const [{ segments }] = contours(
      grid(3, 3, [0, 0, 0, 0, 10, 0, 0, 0, NaN]),
      [5]
    ) as [ReturnType<typeof contours>[number]];
    const lines = joinSegments(segments);

    assert.equal(lines.length, 1);
    assert.equal(lines[0]!.length, 4);
    assert.ok(!closed(lines[0]!));
  });

  test('leaves out segments of length 0, and gives nothing for nothing', () => {
    const q = p(1, 1);

    assert.deepEqual(joinSegments([]), []);
    assert.deepEqual(joinSegments([[q, { ...q }]]), []);
    assert.deepEqual(
      joinSegments([
        [q, q],
        [q, p(1, 2)]
      ]),
      [[q, p(1, 2)]]
    );
  });

  test('splits lines where more than two segments meet', () => {
    // Two triangles touching at o: four segments meet there
    const o = p(1, 1);
    const segments: SegmentType[] = [
      [o, p(0, 1)],
      [p(0, 1), p(0, 0)],
      [p(0, 0), o],
      [o, p(2, 1)],
      [p(2, 1), p(2, 2)],
      [p(2, 2), o]
    ];
    const lines = joinSegments(segments);

    assert.deepEqual(pieces(lines), given(segments));
    assert.ok(lines.every(closed));

    // And a point where three meet: a Y, two open lines
    const y: SegmentType[] = [
      [o, p(0, 1)],
      [o, p(2, 0)],
      [o, p(2, 2)]
    ];

    assert.deepEqual(pieces(joinSegments(y)), given(y));
    assert.equal(joinSegments(y).length, 2);
  });

  test('uses each contour segment once, and closes every line off the edge', () => {
    // Integer heights and levels halfway between them: no crossing lands on a cell
    const surface = fc
      .tuple(fc.integer({ min: 2, max: 8 }), fc.integer({ min: 2, max: 8 }))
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
        const { segments } = contours(grid(rows, columns, values), [level])[0]!;
        const lines = joinSegments(segments);
        const onEdge = ({ row, column }: GridPositionInterface) =>
          row === 0 ||
          column === 0 ||
          row === rows - 1 ||
          column === columns - 1;

        assert.deepEqual(pieces(lines), given(segments));

        for (const line of lines) {
          assert.ok(line.length >= 2);

          // An open line ends at the grid's edge, both ends
          if (!closed(line)) {
            assert.ok(onEdge(line[0]!), `open start ${key(line[0]!)}`);
            assert.ok(onEdge(last(line)), `open end ${key(last(line))}`);
          }
        }
      })
    );
  });
});
