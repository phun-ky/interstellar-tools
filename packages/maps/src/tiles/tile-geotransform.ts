import type { GeoTransformInterface } from '../terrain/geotransform.js';
import { assertFinite, assertPositive } from '../validate.js';

import { assertTile } from './shared.js';
import type { TileInterface } from './tile.js';

/**
 * Find where a **web map tile's pixels** lie on the {@link mercator} map: the {@link GeoTransformInterface} of a grid made from the tile, such as by {@link decodeElevationTile}.
 *
 * $$
 * \Delta x = \frac{2\pi R}{2^z\,w},
 * \qquad
 * x_0 = R\Big(\frac{2\pi\,(x + \tfrac{1}{2w})}{2^z} - \pi\Big),
 * \qquad
 * y_0 = R\pi\Big(1 - \frac{2\,(y + \tfrac{1}{2h})}{2^z}\Big)
 * $$
 *
 * and $ \Delta y $ likewise with $ h $.
 *
 * Where:
 * - $ x $, $ y $ and $ z $ are the tile's column, row and zoom, and $ w \times h $ its size in pixels
 * - $ R $ is the sphere's radius (m) the tiles were cut for
 *
 * **Units**
 * - Inputs: `R` in **m**; the size in pixels.
 * - Output: the transform onto the Mercator map with `lambda0` 0, in **m**.
 *
 * ::: info Notes
 *
 * - It is exact: {@link cellToMap} then {@link inverseMercator} gives each pixel's latitude and longitude, and the pixels' outer edges are {@link tileBounds}'s.
 * - The map's cells are $ 1/\cos\varphi $ larger than the ground's: the grid's own `cellSize`, from {@link decodeElevationTile}, is the ground's at the tile's middle.
 * - Use it with {@link mercator} and {@link inverseMercator} with the same `R`, and their default `lambda0` of 0.
 *
 * :::
 *
 * @param tile - The tile, `{ x, y, z }`, as {@link tileAt} gives it.
 * @param width - Width of the tile in pixels (an integer, > 0).
 * @param height - Height of the tile in pixels (an integer, > 0).
 * @param R - Radius of the sphere the tiles were cut for, in **m** (finite, > 0).
 * @returns The transform from the tile's rows and columns to the Mercator map.
 * @throws {TypeError} If `R` is not finite.
 * @throws {RangeError} If the tile doesn't exist, `width` or `height` is not a positive integer, or `R` is `<= 0`.
 * @group Tiles
 *
 * @example
 * ```ts
 * // Latitude and longitude of the north-west pixel of a 256 × 256 tile
 * const transform = tileGeoTransform(tile, 256, 256, 6378137);
 * const { x, y } = cellToMap(transform, { row: 0, column: 0 });
 * inverseMercator(x, y, 6378137); // { phi, lambda } in radians
 * ```
 *
 * @see {@link cellToMap}
 * @see {@link mapToCell}
 * @see {@link decodeElevationTile}
 */
export const tileGeoTransform = (
  { x, y, z }: TileInterface,
  width: number,
  height: number,
  R: number
): GeoTransformInterface => {
  assertTile(x, y, z);

  for (const [name, size] of [
    ['width', width],
    ['height', height]
  ] as const)
    if (!Number.isInteger(size) || size <= 0)
      throw new RangeError(
        `${name} must be a positive integer. Received: ${size}`
      );

  assertFinite([['R', R]]);
  assertPositive([['R', R]]);

  const n = 2 ** z;

  return {
    origin: {
      x: R * ((2 * Math.PI * (x + 1 / (2 * width))) / n - Math.PI),
      y: R * Math.PI * (1 - (2 * (y + 1 / (2 * height))) / n)
    },
    cellSize: {
      x: (2 * Math.PI * R) / (n * width),
      y: (2 * Math.PI * R) / (n * height)
    }
  };
};
