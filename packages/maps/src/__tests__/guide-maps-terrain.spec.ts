import type { Radians } from '@interstellar-tools/types';

import assert from 'node:assert/strict';
import test, { describe } from 'node:test';

import {
  equirectangular,
  inverseEquirectangular
} from '../projections/equirectangular.js';
import { inverseMercator, mercator } from '../projections/mercator.js';
import { contourLevels } from '../terrain/contour-levels.js';
import { contours } from '../terrain/contours.js';
import { cellToMap, mapToCell } from '../terrain/geotransform.js';
import { createGrid } from '../terrain/grid.js';
import { joinSegments } from '../terrain/join-segments.js';
import { decodeElevationTile } from '../tiles/elevation-tile.js';
import { stitchTiles } from '../tiles/stitch-tiles.js';
import { tileAt } from '../tiles/tile-at.js';
import { tileGeoTransform } from '../tiles/tile-geotransform.js';

// Every number in the elevation tiles and contour lines guides
// (docs/guide/usage/maps/elevation-tiles.md and contours.md), so the pages
// can't drift from the code.

const toRad = (deg: number) => ((deg * Math.PI) / 180) as Radians;
const toDeg = (rad: number) => (rad * 180) / Math.PI;
const fixed = (n: number, digits: number) => n.toFixed(digits);
const R = 6_378_137;
const lat = toRad(45.9763);
const lon = toRad(7.6586);
const blank = (width: number, height: number) => ({
  data: new Uint8ClampedArray(width * height * 4).fill(255),
  width,
  height
});

describe('Elevation tiles guide', () => {
  const tile = tileAt(lat, lon, 12);
  const summit = mercator(lat, lon, R);

  test('the summit’s tile, and its cells’ size', () => {
    assert.deepEqual(tile, { x: 2135, y: 1457, z: 12 });

    const grid = decodeElevationTile(blank(256, 256), tile, R);

    assert.equal(grid.rows, 256);
    assert.equal(fixed(grid.cellSize.x, 2), '26.56');
  });

  test('pixels to heights, and what a flipped red bit costs', () => {
    const height = (data: number[]) =>
      decodeElevationTile({ data, width: 1, height: 1 }, tile, R).values[0]!;

    assert.equal(height([128, 100, 128, 255]), 100.5);
    assert.equal(height([128, 0, 0, 255]), 0);
    assert.equal(height([129, 0, 0, 255]) - height([128, 0, 0, 255]), 256);
    assert.ok(Number.isNaN(height([128, 0, 0, 0])));
  });

  test('the cell size is off by about 0.3% at 60° and zoom 10, half that a zoom deeper', () => {
    const edgeError = (zoom: number) => {
      const y = Math.asinh(Math.tan(toRad(60)));
      const half = Math.PI / 2 ** zoom;

      return Math.cos(Math.atan(Math.sinh(y - half))) / Math.cos(toRad(60)) - 1;
    };

    assert.equal(fixed(edgeError(10) * 100, 1), '0.3');
    assert.ok(Math.abs(edgeError(11) / edgeError(10) - 0.5) < 0.01);
  });

  test('the stitched 2 × 2 tiles', () => {
    const tiles = [];

    for (const x of [2134, 2135])
      for (const y of [1457, 1458]) tiles.push({ x, y, z: 12 });

    const { grid, transform } = stitchTiles(
      tiles.map((t) => ({
        tile: t,
        grid: decodeElevationTile(blank(256, 256), t, R)
      })),
      R
    );
    const { row, column } = mapToCell(transform, summit);

    assert.equal(grid.rows, 512);
    assert.equal(grid.columns, 512);
    assert.equal(fixed(grid.cellSize.x, 2), '26.57');
    assert.equal(fixed(row, 2), '150.11');
    assert.equal(fixed(column, 2), '290.79');
  });

  test('the summit’s cell, and the north-west cell’s place', () => {
    const transform = tileGeoTransform(tile, 256, 256, R);
    const { row, column } = mapToCell(transform, summit);

    assert.equal(fixed(row, 2), '150.11');
    assert.equal(fixed(column, 2), '34.79');

    const { x, y } = cellToMap(transform, { row: 0, column: 0 });
    const { phi, lambda } = inverseMercator(x, y, R);

    assert.equal(fixed(toDeg(phi), 4), '46.0121');
    assert.equal(fixed(toDeg(lambda), 4), '7.6467');
  });

  test('Perseverance’s landing site on the Jezero CTX model, and back', () => {
    const pixel = 20.162955124498982;
    const jezero = {
      origin: { x: 4_577_133.445 + pixel / 2, y: 1_146_178.502 - pixel / 2 },
      cellSize: { x: pixel, y: pixel }
    };
    const site = equirectangular(toRad(18.4447), toRad(77.4508), 3_396_190);
    const { row, column } = mapToCell(jezero, site);

    assert.equal(fixed(pixel, 3), '20.163');
    assert.equal(fixed(row, 2), '2621.86');
    assert.equal(fixed(column, 2), '680.91');

    const { x, y } = cellToMap(jezero, { row, column });
    const back = inverseEquirectangular(x, y, 3_396_190);

    assert.equal(fixed(toDeg(back.phi), 4), '18.4447');
    assert.equal(fixed(toDeg(back.lambda), 4), '77.4508');
  });
});

describe('Contour lines guide', () => {
  const values: number[] = [];

  for (let row = 0; row < 41; row++)
    for (let column = 0; column < 41; column++) {
      const r = Math.hypot(row - 20, column - 20) * 10;

      values.push(95 * Math.exp(-(r * r) / (2 * 80 * 80)));
    }

  const hill = createGrid({
    rows: 41,
    columns: 41,
    values,
    cellSize: { x: 10, y: 10 }
  });

  test('the levels', () => {
    assert.deepEqual(contourLevels(hill, 20), [20, 40, 60, 80]);
    assert.deepEqual(contourLevels(hill, 20, 10), [10, 30, 50, 70, 90]);
  });

  test('one closed ring a level, near the exact circle', () => {
    const table = contours(hill, contourLevels(hill, 20)).map(
      ({ level, segments }) => {
        const lines = joinSegments(segments);
        const points = lines[0]!;
        const first = points[0]!;
        const last = points[points.length - 1]!;
        const mean =
          points.reduce(
            (sum, { row, column }) =>
              sum + Math.hypot(row - 20, column - 20) * 10,
            0
          ) / points.length;

        assert.equal(lines.length, 1);
        assert.deepEqual(first, last);

        return [
          level,
          segments.length,
          points.length,
          fixed(mean, 2),
          fixed(80 * Math.sqrt(2 * Math.log(95 / level)), 2)
        ];
      }
    );

    assert.deepEqual(table, [
      [20, 116, 117, '141.27', '141.22'],
      [40, 84, 85, '105.24', '105.22'],
      [60, 60, 61, '76.65', '76.69'],
      [80, 36, 37, '46.71', '46.90']
    ]);
  });

  test('more than 10 000 levels is refused', () => {
    assert.throws(() => contourLevels(hill, 0.001), /more than 10000/);
  });
});
