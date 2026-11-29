import type { GeoTransformInterface } from '../terrain/geotransform.js';
import { createGrid, type GridInterface } from '../terrain/grid.js';
import { assertGrid, assertHeight } from '../terrain/window.js';
import { assertFinite, assertPositive } from '../validate.js';

import { assertTile, tileWidthOnGround } from './shared.js';
import { tileGeoTransform } from './tile-geotransform.js';
import type { TileInterface } from './tile.js';

/**
 * A tile and its grid, for {@link stitchTiles}: such as a grid from {@link decodeElevationTile}.
 *
 * @group Tiles
 */
export interface TileGridInterface {
  /** The tile, `{ x, y, z }`. */
  tile: TileInterface;
  /** Its grid, one cell for each pixel, row 0 at the north. */
  grid: GridInterface;
}

/**
 * A grid stitched from tiles, and where it lies on the map, from {@link stitchTiles}.
 *
 * @group Tiles
 */
export interface StitchedTilesInterface {
  /** The stitched grid, missing cells `NaN`. */
  grid: GridInterface;
  /** Where it lies on the {@link mercator} map: the north-west tile's {@link tileGeoTransform}. */
  transform: GeoTransformInterface;
}

/**
 * **Stitch neighbouring tiles** into one grid, such as a block of elevation tiles for an area larger than a tile, and find where it lies on the map.
 *
 * The tiles must fill a rectangle of tiles at one zoom, each with a grid of the same size. Its cells' size, on the ground, is taken at the middle of the whole block, as {@link decodeElevationTile} takes a single tile's:
 *
 * $$
 * \Delta x = \frac{2\pi R\cos\varphi_c}{2^z\,w},
 * \qquad
 * \varphi_c = \arctan\sinh\!\Big(\pi\Big(1 - \frac{y_\text{top} + y_\text{bottom} + 1}{2^z}\Big)\Big)
 * $$
 *
 * Where:
 * - $ R $ is the sphere's radius (m) the tiles were cut for
 * - $ z $ is the zoom, $ w $ a tile's width in cells, and $ \Delta y $ likewise with its height
 * - $ y_\text{top} $ and $ y_\text{bottom} $ are the block's first and last rows of tiles
 *
 * **Units**
 * - Inputs: `R` in **m**.
 * - Output: the grid, cell size in **m** on the ground, and its transform onto the Mercator map in **m**.
 *
 * ::: info Notes
 *
 * - The tiles may come in any order. A tile that couldn't be fetched can be stood in for by a grid of `NaN`.
 * - Missing cells, `noData` or `NaN` in any tile, are `NaN` in the stitched grid.
 * - The cell size is right at the block's middle only, so the error toward its north and south edges grows with the block's height: keep blocks a few tiles high, or project the grid, for slopes far from the middle.
 * - Tiles on both sides of the antimeridian don't form a rectangle, as columns 0 and $ 2^z - 1 $ aren't next to each other here: stitch each side apart.
 *
 * :::
 *
 * @param tiles - The tiles and their grids.
 * @param R - Radius of the sphere the tiles were cut for, in **m** (finite, > 0).
 * @returns The stitched grid and its transform.
 * @throws {TypeError} If `R`, a size or a cell size is not finite, or a value is infinite.
 * @throws {RangeError} If there are no tiles, a tile doesn't exist or is given twice, the zooms or grid sizes differ, the tiles don't fill a rectangle, a grid's parts don't fit together, or `R` is `<= 0`.
 * @group Tiles
 *
 * @example
 * ```ts
 * // The 2 × 2 tiles around a point, decoded and stitched
 * const { x, y, z } = tileAt(phi, lambda, 12);
 * const tiles = [
 *   { x, y, z },
 *   { x: x + 1, y, z },
 *   { x, y: y + 1, z },
 *   { x: x + 1, y: y + 1, z }
 * ];
 * const { grid, transform } = stitchTiles(
 *   tiles.map((tile, i) => ({
 *     tile,
 *     grid: decodeElevationTile(images[i], tile, 6378137)
 *   })),
 *   6378137
 * );
 * ```
 *
 * @see {@link decodeElevationTile}
 * @see {@link tileGeoTransform}
 */
export const stitchTiles = (
  tiles: readonly TileGridInterface[],
  R: number
): StitchedTilesInterface => {
  assertFinite([['R', R]]);
  assertPositive([['R', R]]);

  const [first] = tiles;

  if (!first) throw new RangeError('tiles must hold at least one tile.');

  const { z } = first.tile;
  const { rows, columns } = first.grid;
  const seen = new Set<string>();

  for (const { tile, grid } of tiles) {
    assertTile(tile.x, tile.y, tile.z);
    assertGrid(grid);

    if (tile.z !== z)
      throw new RangeError(
        `tiles must share one zoom: ${z} and ${tile.z} differ.`
      );

    if (grid.rows !== rows || grid.columns !== columns)
      throw new RangeError(
        `grids must share one size: ${rows} × ${columns} and ${grid.rows} × ${grid.columns} differ.`
      );

    const key = `${tile.x}/${tile.y}`;

    if (seen.has(key)) throw new RangeError(`tile ${z}/${key} is given twice.`);

    seen.add(key);
  }

  const xs = tiles.map(({ tile }) => tile.x);
  const ys = tiles.map(({ tile }) => tile.y);
  const west = Math.min(...xs);
  const north = Math.min(...ys);
  const across = Math.max(...xs) - west + 1;
  const down = Math.max(...ys) - north + 1;

  // Distinct tiles, as many as the box holds: they fill it
  if (tiles.length !== across * down)
    throw new RangeError(
      `tiles must fill a rectangle: ${tiles.length} tiles leave gaps in ${across} × ${down}. Stand in a grid of NaN for a missing tile, and stitch each side of the antimeridian apart.`
    );

  const width = across * columns;
  const values = new Float64Array(down * rows * width);

  for (const { tile, grid } of tiles) {
    const top = (tile.y - north) * rows;
    const left = (tile.x - west) * columns;

    for (let row = 0; row < rows; row++)
      for (let column = 0; column < columns; column++) {
        const v = grid.values[row * columns + column]!;

        assertHeight(v);
        values[(top + row) * width + left + column] =
          v === grid.noData ? NaN : v;
      }
  }

  const tileWidth = tileWidthOnGround(north, north + down - 1, z, R);

  return {
    grid: createGrid({
      rows: down * rows,
      columns: width,
      values,
      cellSize: { x: tileWidth / columns, y: tileWidth / rows }
    }),
    transform: tileGeoTransform({ x: west, y: north, z }, columns, rows, R)
  };
};
