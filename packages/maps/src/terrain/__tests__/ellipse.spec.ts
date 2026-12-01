import type { Radians } from '@interstellar-tools/types';

import assert from 'node:assert/strict';
import test, { describe } from 'node:test';

import {
  ellipseCells,
  ellipseOutline,
  type GroundEllipseInterface
} from '../ellipse.js';
import { createGrid } from '../grid.js';

const close = (a: number, b: number, eps = 1e-9) =>
  assert.ok(Math.abs(a - b) <= eps, `${a} is not within ${eps} of ${b}`);
const toRad = (deg: number) => ((deg * Math.PI) / 180) as Radians;
// 10 m cells; 30 m by 10 m half axes, the long one east–west
const flat = createGrid({
  rows: 11,
  columns: 11,
  values: Array(121).fill(1),
  cellSize: { x: 10, y: 10 }
});
const eastWest: GroundEllipseInterface = {
  centre: { row: 5, column: 5 },
  semiMajorAxis: 30,
  semiMinorAxis: 10,
  azimuth: toRad(90)
};

describe('ellipseOutline', () => {
  test('starts at the long axis’s end, turns to the short axis’s, and closes', () => {
    const outline = ellipseOutline(flat, eastWest, 4);

    assert.equal(outline.length, 5);
    close(outline[0]!.row, 5);
    close(outline[0]!.column, 8);
    // A quarter turn on: south, on the right of an axis pointing east
    close(outline[1]!.row, 6);
    close(outline[1]!.column, 5);
    close(outline[4]!.row, outline[0]!.row);
    close(outline[4]!.column, outline[0]!.column);
  });

  test('points the long axis north with an azimuth of 0', () => {
    const [start] = ellipseOutline(flat, {
      ...eastWest,
      azimuth: 0 as Radians
    });

    close(start!.row, 2);
    close(start!.column, 5);
  });

  test('has 96 places, and the first again, by default', () => {
    assert.equal(ellipseOutline(flat, eastWest).length, 97);
  });

  test('throws for fewer than three places', () => {
    assert.throws(() => ellipseOutline(flat, eastWest, 2), RangeError);
    assert.throws(() => ellipseOutline(flat, eastWest, 3.5), RangeError);
  });
});

describe('ellipseCells', () => {
  test('keeps only the cells inside', () => {
    const inside = [...ellipseCells(flat, eastWest).values].filter(
      (v) => !Number.isNaN(v)
    );

    // Row 5: columns 2 to 8; rows 4 and 6 touch it at column 5 only
    assert.equal(inside.length, 7 + 1 + 1);
  });

  test('leaves missing cells inside missing', () => {
    const marked = createGrid({
      rows: 1,
      columns: 3,
      values: [1, -9999, 1],
      cellSize: { x: 10, y: 10 },
      noData: -9999
    });
    const cells = ellipseCells(marked, {
      ...eastWest,
      centre: { row: 0, column: 1 }
    });

    assert.deepEqual(
      [...cells.values].map((v) => (Number.isNaN(v) ? null : v)),
      [1, null, 1]
    );
  });

  test('throws for an infinite value inside, in a grid written by hand, and not outside', () => {
    const hand = (values: number[]) => ({
      rows: 1,
      columns: 3,
      values,
      cellSize: { x: 10, y: 10 }
    });
    const centred = { ...eastWest, centre: { row: 0, column: 0 } };

    // 30 m by 10 m round column 0: columns 0 to 2 are inside
    assert.throws(
      () => ellipseCells(hand([0, Infinity, 0]), centred),
      TypeError
    );
    assert.doesNotThrow(() =>
      ellipseCells(hand([0, 0, Infinity]), { ...centred, semiMajorAxis: 15 })
    );
  });

  test('throws for an ellipse that isn’t finite, or an axis that isn’t > 0', () => {
    for (const ellipse of [
      { ...eastWest, centre: { row: NaN, column: 5 } },
      { ...eastWest, semiMajorAxis: Infinity },
      { ...eastWest, azimuth: NaN as Radians }
    ])
      assert.throws(() => ellipseCells(flat, ellipse), TypeError);

    assert.throws(
      () => ellipseCells(flat, { ...eastWest, semiMinorAxis: 0 }),
      RangeError
    );
    assert.throws(
      () => ellipseOutline(flat, { ...eastWest, semiMajorAxis: -1 }),
      RangeError
    );
  });
});
