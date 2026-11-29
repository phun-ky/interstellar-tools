import fc from 'fast-check';

import assert from 'node:assert/strict';
import test, { describe } from 'node:test';

import { contours } from '../../terrain/contours.js';
import { gridValueAt } from '../../terrain/grid.js';
import {
  decodeElevationTile,
  type ElevationEncodingType
} from '../elevation-tile.js';
import { tileBounds } from '../tile-bounds.js';

const R = 6378137;
const close = (a: number, b: number, eps = 1e-9) =>
  assert.ok(Math.abs(a - b) <= eps, `${a} is not within ${eps} of ${b}`);
/** The opaque pixel that holds `h`, rounded down to the encoding's step. */
const encode = (h: number, encoding: ElevationEncodingType) => {
  const v =
    encoding === 'terrarium'
      ? Math.floor((h + 32768) * 256)
      : Math.floor((h + 10000) * 10);

  return encoding === 'terrarium'
    ? [v >> 16, (v >> 8) & 255, v & 255, 255]
    : [(v >> 16) & 255, (v >> 8) & 255, v & 255, 255];
};
const pixels = (data: number[], width: number, height = 1) => ({
  data: Uint8ClampedArray.from(data),
  width,
  height
});
const TILE = { x: 0, y: 0, z: 0 };

describe('decodeElevationTile', () => {
  test('decodes known Terrarium and Terrain-RGB pixels', () => {
    const terrarium = decodeElevationTile(
      pixels([128, 0, 0, 255, 128, 100, 128, 255, 127, 246, 0, 255], 3),
      TILE,
      R
    );

    assert.deepEqual([...terrarium.values], [0, 100.5, -10]);

    const rgb = decodeElevationTile(
      pixels([1, 134, 160, 255, 0, 0, 0, 255], 2),
      TILE,
      R,
      'terrain-rgb'
    );

    close(rgb.values[0]!, 0);
    close(rgb.values[1]!, -10000);
  });

  test('gets heights back to within the encoding step', () => {
    for (const [encoding, step] of [
      ['terrarium', 1 / 256],
      ['terrain-rgb', 0.1]
    ] as const)
      fc.assert(
        fc.property(fc.double({ min: -10000, max: 9000, noNaN: true }), (h) => {
          const [z] = decodeElevationTile(
            pixels(encode(h, encoding), 1),
            TILE,
            R,
            encoding
          ).values;

          assert.ok(z! <= h + 1e-6 && z! > h - step - 1e-6, `${z} vs ${h}`);
        })
      );
  });

  test('marks transparent pixels missing, and keeps row 0 at the north', () => {
    // 2 × 2: north-west 1 m, north-east transparent, south-west 3 m, south-east 4 m
    const grid = decodeElevationTile(
      pixels(
        [
          ...encode(1, 'terrarium'),
          128,
          0,
          0,
          0,
          ...encode(3, 'terrarium'),
          ...encode(4, 'terrarium')
        ],
        2,
        2
      ),
      TILE,
      R
    );

    assert.equal(gridValueAt(grid, 0, 0), 1);
    assert.ok(Number.isNaN(gridValueAt(grid, 0, 1)));
    assert.equal(gridValueAt(grid, 1, 0), 3);
    assert.equal(gridValueAt(grid, 1, 1), 4);
  });

  test('sizes cells by the tile’s middle on the Web Mercator map', () => {
    // The whole map at zoom 0 is centred on the equator
    const world = decodeElevationTile(
      pixels(new Array(256 * 256 * 4).fill(255), 256, 256),
      TILE,
      R
    );

    close(world.cellSize.x, (2 * Math.PI * R) / 256);
    close(world.cellSize.y, world.cellSize.x);

    // Any tile: the middle is halfway between its edges in Mercator's y
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: 20 }).chain((z) =>
          fc.record({
            x: fc.integer({ min: 0, max: 2 ** z - 1 }),
            y: fc.integer({ min: 0, max: 2 ** z - 1 }),
            z: fc.constant(z)
          })
        ),
        (tile) => {
          const { north, south } = tileBounds(tile.x, tile.y, tile.z);
          const middle = Math.atan(
            Math.sinh(
              (Math.asinh(Math.tan(north)) + Math.asinh(Math.tan(south))) / 2
            )
          );
          const across = (2 * Math.PI * R * Math.cos(middle)) / 2 ** tile.z;
          const { cellSize } = decodeElevationTile(
            pixels(new Array(2 * 4 * 4).fill(255), 4, 2),
            tile,
            R
          );

          close(cellSize.x, across / 4, across * 1e-12);
          close(cellSize.y, across / 2, across * 1e-12);
        }
      )
    );
  });

  test('gives a grid the terrain functions read', () => {
    // A 3 × 3 tile with a 20 m peak in the middle
    const data = Array.from({ length: 9 }, (_, i) =>
      encode(i === 4 ? 20 : 0, 'terrarium')
    ).flat();
    const [contour] = contours(
      decodeElevationTile(pixels(data, 3, 3), TILE, R),
      [10]
    );

    assert.equal(contour!.segments.length, 4);
  });

  test('throws on a bad tile, radius, encoding or pixels', () => {
    const one = pixels([0, 0, 0, 255], 1);

    assert.throws(
      () => decodeElevationTile(one, { x: 1, y: 0, z: 0 }, R),
      RangeError
    );
    assert.throws(() => decodeElevationTile(one, TILE, NaN), TypeError);
    assert.throws(() => decodeElevationTile(one, TILE, 0), RangeError);

    for (const encoding of ['png', 'toString'])
      assert.throws(
        () =>
          decodeElevationTile(one, TILE, R, encoding as ElevationEncodingType),
        TypeError
      );

    assert.throws(
      () => decodeElevationTile({ ...one, width: 0 }, TILE, R),
      /width/
    );
    assert.throws(
      () => decodeElevationTile({ ...one, height: 1.5 }, TILE, R),
      /height/
    );
    assert.throws(
      () => decodeElevationTile(pixels([0, 0, 0, 255], 2), TILE, R),
      /data must hold width × height × 4 = 8/
    );

    for (const byte of [256, -1, 1.5, NaN])
      assert.throws(
        () =>
          decodeElevationTile(
            { data: [0, byte, 0, 255], width: 1, height: 1 },
            TILE,
            R
          ),
        /at 1$/
      );
  });
});
