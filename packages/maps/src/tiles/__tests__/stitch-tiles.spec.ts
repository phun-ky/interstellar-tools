import fc from 'fast-check';

import assert from 'node:assert/strict';
import test, { describe } from 'node:test';

import { inverseMercator } from '../../projections/mercator.js';
import { contours } from '../../terrain/contours.js';
import { cellToMap } from '../../terrain/geotransform.js';
import { createGrid, gridValueAt } from '../../terrain/grid.js';
import { decodeElevationTile } from '../elevation-tile.js';
import { stitchTiles, type TileGridInterface } from '../stitch-tiles.js';
import { tileBounds } from '../tile-bounds.js';
import { tileGeoTransform } from '../tile-geotransform.js';

const R = 6378137;
const close = (a: number, b: number, eps = 1e-9) =>
  assert.ok(Math.abs(a - b) <= eps, `${a} is not within ${eps} of ${b}`);
/** A tile's grid, each cell `f(row, column)` of the whole block it sits in. */
const piece = (
  x: number,
  y: number,
  z: number,
  rows: number,
  columns: number,
  f: (row: number, column: number) => number,
  origin = { x: 0, y: 0 }
) => ({
  tile: { x, y, z },
  grid: createGrid({
    rows,
    columns,
    values: Array.from({ length: rows * columns }, (_, i) =>
      f(
        (y - origin.y) * rows + Math.floor(i / columns),
        (x - origin.x) * columns + (i % columns)
      )
    ),
    cellSize: { x: 1, y: 1 }
  })
});
const index = (row: number, column: number) => row * 100 + column;

describe('stitchTiles', () => {
  test('puts each tile in its place, in any order', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 3 }),
        fc.integer({ min: 1, max: 3 }),
        fc.integer({ min: 1, max: 3 }),
        fc.integer({ min: 1, max: 3 }),
        fc.integer({ min: 0, max: 10 }),
        (across, down, rows, columns, seed) => {
          const z = 4;
          const origin = { x: 5, y: 7 };
          const tiles: TileGridInterface[] = [];

          for (let ty = 0; ty < down; ty++)
            for (let tx = 0; tx < across; tx++)
              tiles.push(
                piece(
                  origin.x + tx,
                  origin.y + ty,
                  z,
                  rows,
                  columns,
                  index,
                  origin
                )
              );

          // Rotate the order: stitching mustn't depend on it
          const shuffled = tiles.map(
            (_, i) => tiles[(i + seed) % tiles.length]!
          );
          const { grid } = stitchTiles(shuffled, R);

          assert.equal(grid.rows, down * rows);
          assert.equal(grid.columns, across * columns);

          for (let row = 0; row < grid.rows; row++)
            for (let column = 0; column < grid.columns; column++)
              assert.equal(gridValueAt(grid, row, column), index(row, column));
        }
      )
    );
  });

  test('is the decoded tile itself for one tile', () => {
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
          const decoded = decodeElevationTile(
            { data: new Array(3 * 2 * 4).fill(255), width: 3, height: 2 },
            tile,
            R
          );
          const { grid, transform } = stitchTiles([{ tile, grid: decoded }], R);

          assert.deepEqual([...grid.values], [...decoded.values]);
          assert.deepEqual(grid.cellSize, decoded.cellSize);
          assert.deepEqual(transform, tileGeoTransform(tile, 3, 2, R));
        }
      )
    );
  });

  test('sizes cells at the middle of the block, and maps its corners', () => {
    // Tiles 0 and 1 of column 0 at zoom 1: the block's middle is the equator
    const { grid, transform } = stitchTiles(
      [piece(0, 1, 1, 2, 4, () => 0), piece(0, 0, 1, 2, 4, () => 0)],
      R
    );

    close(grid.cellSize.x, (2 * Math.PI * R) / 2 / 4);
    close(grid.cellSize.y, (2 * Math.PI * R) / 2 / 2);

    // The block's outer corners are its corner tiles' edges
    const nw = cellToMap(transform, { row: -0.5, column: -0.5 });
    const se = cellToMap(transform, { row: 3.5, column: 3.5 });
    const top = tileBounds(0, 0, 1);
    const bottom = tileBounds(0, 1, 1);

    close(inverseMercator(nw.x, nw.y, R).phi, top.north);
    close(inverseMercator(nw.x, nw.y, R).lambda, top.west);
    close(inverseMercator(se.x, se.y, R).phi, bottom.south);
    close(inverseMercator(se.x, se.y, R).lambda, bottom.east);
  });

  test('marks missing cells NaN, and takes a tile of NaN for a missing one', () => {
    const withNoData = {
      tile: { x: 0, y: 0, z: 1 },
      grid: createGrid({
        rows: 1,
        columns: 2,
        values: [-9999, 5],
        cellSize: { x: 1, y: 1 },
        noData: -9999
      })
    };
    const { grid } = stitchTiles(
      [withNoData, piece(1, 0, 1, 1, 2, () => NaN)],
      R
    );

    assert.ok(Number.isNaN(gridValueAt(grid, 0, 0)));
    assert.equal(gridValueAt(grid, 0, 1), 5);
    assert.ok(Number.isNaN(gridValueAt(grid, 0, 2)));
    assert.equal(grid.noData, undefined);
  });

  test('lets a contour run across the seams', () => {
    // A cone over 2 × 2 tiles of 3 × 3 cells, its peak where the four meet
    const cone = (row: number, column: number) =>
      10 - Math.hypot(row - 2.5, column - 2.5);
    const { grid } = stitchTiles(
      [
        piece(0, 0, 3, 3, 3, cone),
        piece(1, 0, 3, 3, 3, cone),
        piece(0, 1, 3, 3, 3, cone),
        piece(1, 1, 3, 3, 3, cone)
      ],
      R
    );
    const [{ segments }] = contours(grid, [8]) as [
      ReturnType<typeof contours>[number]
    ];
    const ends = new Map<string, number>();

    for (const { row, column } of segments.flat())
      ends.set(`${row},${column}`, (ends.get(`${row},${column}`) ?? 0) + 1);

    assert.ok(segments.length > 4);
    // A closed ring: every end meets another
    for (const n of ends.values()) assert.equal(n, 2);
  });

  test('throws on bad tiles or a bad radius', () => {
    const a = piece(0, 0, 2, 1, 1, () => 0);
    const throws = (tiles: Parameters<typeof stitchTiles>[0], m: RegExp) =>
      assert.throws(() => stitchTiles(tiles, R), m);

    assert.throws(() => stitchTiles([a], NaN), TypeError);
    assert.throws(() => stitchTiles([a], 0), /R must be > 0/);
    throws([], /at least one tile/);
    throws([a, piece(1, 0, 3, 1, 1, () => 0)], /one zoom: 2 and 3/);
    throws([a, piece(1, 0, 2, 1, 2, () => 0)], /one size: 1 × 1 and 1 × 2/);
    throws([a, a], /tile 2\/0\/0 is given twice/);
    throws([{ ...a, tile: { x: 4, y: 0, z: 2 } }], /x must be an integer/);
    // An L of three tiles leaves a gap
    throws(
      [a, piece(1, 0, 2, 1, 1, () => 0), piece(0, 1, 2, 1, 1, () => 0)],
      /3 tiles leave gaps in 2 × 2/
    );
    // Columns 0 and 3 at zoom 2 meet only across the antimeridian
    throws([a, piece(3, 0, 2, 1, 1, () => 0)], /antimeridian/);
    throws(
      [
        {
          tile: { x: 0, y: 0, z: 2 },
          grid: { rows: 1, columns: 1, values: [], cellSize: { x: 1, y: 1 } }
        }
      ],
      /values must hold/
    );
    throws(
      [
        {
          tile: { x: 0, y: 0, z: 2 },
          grid: {
            rows: 1,
            columns: 1,
            values: [Infinity],
            cellSize: { x: 1, y: 1 }
          }
        }
      ],
      /values must be finite/
    );
  });
});
