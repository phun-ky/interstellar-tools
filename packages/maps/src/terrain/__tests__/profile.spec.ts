import assert from 'node:assert/strict';
import test, { describe } from 'node:test';

import { createGrid } from '../grid.js';
import { pathProfile, profile, profileStats } from '../profile.js';

const close = (a: number, b: number, eps = 1e-12) =>
  assert.ok(Math.abs(a - b) <= eps, `${a} is not within ${eps} of ${b}`);
/** Rising 1 m a 10 m cell to the east. */
const ramp = createGrid({
  rows: 4,
  columns: 4,
  values: Array.from({ length: 16 }, (_, i) => i % 4),
  cellSize: { x: 10, y: 10 }
});

describe('profile', () => {
  test('samples heights about a cell apart, between cells, from start to end', () => {
    const points = profile(
      ramp,
      { row: 1, column: 0 },
      { row: 1, column: 2.5 }
    );

    assert.equal(points.length, 4);
    assert.equal(points[0]!.distance, 0);
    close(points[3]!.distance, 25);
    close(points[3]!.height - points[0]!.height, 2.5);
  });

  test('measures a diagonal on the ground', () => {
    const points = profile(ramp, { row: 0, column: 0 }, { row: 3, column: 3 });

    close(points[points.length - 1]!.distance, Math.hypot(30, 30));
    assert.equal(points.length, 6);
  });

  test('is a single step for a line of no length', () => {
    assert.deepEqual(
      profile(ramp, { row: 1, column: 1 }, { row: 1, column: 1 }),
      [
        { distance: 0, height: 1 },
        { distance: 0, height: 1 }
      ]
    );
  });

  test('throws for an end off the grid', () => {
    assert.throws(
      () => profile(ramp, { row: 0, column: 0 }, { row: 9, column: 0 }),
      RangeError
    );
    assert.throws(
      () => profile(ramp, { row: NaN, column: 0 }, { row: 0, column: 0 }),
      TypeError
    );
  });
});

describe('pathProfile', () => {
  test('goes on from leg to leg, sampling each corner once', () => {
    const points = pathProfile(ramp, [
      { row: 1, column: 0 },
      { row: 1, column: 2 },
      { row: 2, column: 2 }
    ]);

    assert.deepEqual(
      points.map(({ distance, height }) => [distance, height]),
      [
        [0, 0],
        [10, 1],
        [20, 2],
        [30, 2]
      ]
    );
  });

  test('samples a repeated point once', () => {
    const at = (path: { row: number; column: number }[]) =>
      pathProfile(ramp, path).map(({ distance }) => distance);

    assert.deepEqual(
      at([
        { row: 1, column: 1 },
        { row: 1, column: 1 },
        { row: 1, column: 3 }
      ]),
      [0, 10, 20]
    );
    assert.deepEqual(
      at([
        { row: 1, column: 1 },
        { row: 1, column: 2 },
        { row: 1, column: 2 },
        { row: 2, column: 2 }
      ]),
      [0, 10, 20]
    );
    assert.deepEqual(
      at([
        { row: 1, column: 1 },
        { row: 1, column: 1 }
      ]),
      [0]
    );
  });

  test('throws for a path of fewer than two points', () => {
    assert.throws(() => pathProfile(ramp, [{ row: 0, column: 0 }]), RangeError);
    assert.throws(() => pathProfile(ramp, []), RangeError);
  });
});

describe('profileStats', () => {
  test('gives the length, rise, extremes and steepest grade', () => {
    const stats = profileStats([
      { distance: 0, height: 5 },
      { distance: 10, height: 15 },
      { distance: 20, height: 12 }
    ]);

    assert.deepEqual(
      { ...stats, steepestGrade: undefined },
      { length: 20, rise: 7, highest: 15, lowest: 5, steepestGrade: undefined }
    );
    close(stats.steepestGrade, Math.PI / 4);
  });

  test('leaves out samples with no height', () => {
    const stats = profileStats([
      { distance: 0, height: NaN },
      { distance: 10, height: 4 },
      { distance: 20, height: 6 }
    ]);

    assert.deepEqual([stats.highest, stats.lowest], [6, 4]);
    close(stats.steepestGrade, Math.atan(0.2));
    // From the first sample with a height, as the extremes leave it out
    assert.equal(stats.rise, 2);
    assert.equal(
      profileStats([
        { distance: 0, height: 3 },
        { distance: 10, height: 7 },
        { distance: 20, height: NaN }
      ]).rise,
      4
    );
  });

  test('has no extremes and no grade with no heights, or a single sample', () => {
    const none = profileStats([{ distance: 0, height: NaN }]);

    assert.ok(Number.isNaN(none.highest) && Number.isNaN(none.lowest));
    assert.ok(Number.isNaN(none.rise));
    assert.equal(none.steepestGrade, 0);
    assert.equal(profileStats([{ distance: 3, height: 2 }]).length, 0);
  });

  test('throws with no samples', () => {
    assert.throws(() => profileStats([]), RangeError);
  });
});
