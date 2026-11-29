import type { Radians } from '@interstellar-tools/types';
import fc from 'fast-check';

import assert from 'node:assert/strict';
import test, { describe } from 'node:test';

import { inverseMercator, mercator } from '../../projections/mercator.js';
import { cellToMap, mapToCell } from '../../terrain/geotransform.js';
import { decodeElevationTile } from '../elevation-tile.js';
import { tileAt } from '../tile-at.js';
import { tileBounds } from '../tile-bounds.js';
import { tileGeoTransform } from '../tile-geotransform.js';

const R = 6378137;
const close = (a: number, b: number, eps = 1e-9) =>
  assert.ok(Math.abs(a - b) <= eps, `${a} is not within ${eps} of ${b}`);
const tiles = fc.integer({ min: 0, max: 20 }).chain((z) =>
  fc.record({
    x: fc.integer({ min: 0, max: 2 ** z - 1 }),
    y: fc.integer({ min: 0, max: 2 ** z - 1 }),
    z: fc.constant(z)
  })
);
/** Longitudes are the same meridian: −π and π are both the antimeridian. */
const sameMeridian = (a: number, b: number) => {
  const d = Math.abs(a - b) % (2 * Math.PI);

  close(Math.min(d, 2 * Math.PI - d), 0);
};
const sizes = fc.constantFrom(1, 3, 256, 512);
const geographic = (
  row: number,
  column: number,
  t: ReturnType<typeof tileGeoTransform>
) => {
  const { x, y } = cellToMap(t, { row, column });

  return inverseMercator(x, y, R);
};

describe('tileGeoTransform', () => {
  test('covers the whole map at zoom 0', () => {
    const t = tileGeoTransform({ x: 0, y: 0, z: 0 }, 256, 256, R);
    const corner = cellToMap(t, { row: -0.5, column: -0.5 });

    close(corner.x, -Math.PI * R);
    close(corner.y, Math.PI * R);
    close(t.cellSize.x, (2 * Math.PI * R) / 256);
  });

  test('puts the pixels’ outer edges on tileBounds', () => {
    fc.assert(
      fc.property(tiles, sizes, sizes, (tile, w, h) => {
        const t = tileGeoTransform(tile, w, h, R);
        const { north, south, west, east } = tileBounds(tile.x, tile.y, tile.z);
        const nw = geographic(-0.5, -0.5, t);
        const se = geographic(h - 0.5, w - 0.5, t);

        close(nw.phi, north);
        close(se.phi, south);
        sameMeridian(nw.lambda, west);
        sameMeridian(se.lambda, east);
      })
    );
  });

  test('puts every pixel’s centre inside its tile, and finds it again', () => {
    fc.assert(
      fc.property(
        tiles,
        sizes,
        fc.double({ min: 0, max: 1, maxExcluded: true, noNaN: true }),
        fc.double({ min: 0, max: 1, maxExcluded: true, noNaN: true }),
        (tile, size, u, v) => {
          const t = tileGeoTransform(tile, size, size, R);
          const row = Math.floor(u * size);
          const column = Math.floor(v * size);
          const { phi, lambda } = geographic(row, column, t);

          // fast-check may build the record with a null prototype
          assert.deepEqual(tileAt(phi, lambda, tile.z), { ...tile });

          const back = mapToCell(t, mercator(phi, lambda, R));

          close(back.row, row, 1e-3);
          close(back.column, column, 1e-3);
        }
      )
    );
  });

  test('has map cells 1/cos φ the ground’s at the tile’s middle', () => {
    fc.assert(
      fc.property(tiles, (tile) => {
        const t = tileGeoTransform(tile, 4, 2, R);
        const ground = decodeElevationTile(
          { data: new Array(4 * 2 * 4).fill(255), width: 4, height: 2 },
          tile,
          R
        ).cellSize;
        // Row 0.5 is the middle of 2 rows
        const { phi } = geographic(0.5, 0, t);

        close(ground.x, t.cellSize.x * Math.cos(phi), t.cellSize.x * 1e-12);
        close(ground.y, t.cellSize.y * Math.cos(phi), t.cellSize.y * 1e-12);
      })
    );
  });

  test('finds a summit’s cell', () => {
    // The Matterhorn, 45.9763° N 7.6586° E, in its 256-pixel tile at zoom 12
    const phi = ((45.9763 * Math.PI) / 180) as Radians;
    const lambda = ((7.6586 * Math.PI) / 180) as Radians;
    const tile = tileAt(phi, lambda, 12);
    const { row, column } = mapToCell(
      tileGeoTransform(tile, 256, 256, R),
      mercator(phi, lambda, R)
    );

    assert.deepEqual(tile, { x: 2135, y: 1457, z: 12 });
    // Worked out by hand from the tile's edges: 150.11 down, 34.79 across.
    // AWS's Terrarium tile there reads 4274 m
    close(row, 150.1134955274174, 1e-6);
    close(column, 34.78931555559393, 1e-6);
  });

  test('throws on a bad tile, size or radius', () => {
    const tile = { x: 0, y: 0, z: 0 };

    assert.throws(
      () => tileGeoTransform({ x: 0, y: 1, z: 0 }, 1, 1, R),
      RangeError
    );
    assert.throws(() => tileGeoTransform(tile, 0, 1, R), /width/);
    assert.throws(() => tileGeoTransform(tile, 1, 2.5, R), /height/);
    assert.throws(() => tileGeoTransform(tile, 1, 1, NaN), TypeError);
    assert.throws(() => tileGeoTransform(tile, 1, 1, -1), /R must be > 0/);
  });
});
