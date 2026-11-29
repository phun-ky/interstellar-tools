import { createGrid, type ElevationGridInterface } from '../terrain/grid.js';
import { assertFinite, assertPositive } from '../validate.js';

import { assertTile } from './shared.js';
import type { TileInterface } from './tile.js';

/**
 * How an elevation tile packs a height into a pixel's red, green and blue, for {@link decodeElevationTile}.
 *
 * - `'terrarium'`: $ h = 256R + G + B/256 - 32768 $, the Terrarium format of Mapzen's and AWS's open terrain tiles: steps of 1/256 m.
 * - `'terrain-rgb'`: $ h = 0.1\,(65536R + 256G + B) - 10000 $, Mapbox Terrain-RGB and MapTiler's terrain tiles: steps of 0.1 m.
 *
 * @group Tiles
 */
export type ElevationEncodingType = 'terrarium' | 'terrain-rgb';

/**
 * A tile's pixels, red, green, blue and alpha in turn, row by row from the top left: the shape of a canvas's `ImageData`.
 *
 * @group Tiles
 */
export interface RgbaPixelsInterface {
  /** The pixels' bytes, 4 for each pixel: `width × height × 4` of them, each an integer in [0, 255]. */
  data: ArrayLike<number>;
  /** Width in pixels (an integer, > 0). */
  width: number;
  /** Height in pixels (an integer, > 0). */
  height: number;
}

const DECODE: Record<
  ElevationEncodingType,
  (r: number, g: number, b: number) => number
> = {
  terrarium: (r, g, b) => r * 256 + g + b / 256 - 32768,
  'terrain-rgb': (r, g, b) => (r * 65536 + g * 256 + b) * 0.1 - 10000
};

/**
 * Decode an **elevation tile**, a web map tile whose colours hold heights, into an elevation grid that the terrain functions and {@link contours} read.
 *
 * Each pixel becomes a cell, row 0 at the north as {@link GridInterface} has it. The cells' size comes from the tile's place on the Web Mercator map, at the latitude of its middle:
 *
 * $$
 * \Delta x = \frac{2\pi R\cos\varphi_c}{2^z\,w},
 * \qquad
 * \Delta y = \frac{2\pi R\cos\varphi_c}{2^z\,h},
 * \qquad
 * \varphi_c = \arctan\sinh\!\Big(\pi\Big(1 - \frac{2y + 1}{2^z}\Big)\Big)
 * $$
 *
 * Where:
 * - $ R $ is the sphere's radius (m) the tiles were cut for
 * - $ z $ is the zoom, $ y $ the tile's row, and $ w \times h $ its size in pixels
 * - $ \varphi_c $ is the latitude of the tile's middle
 *
 * **Units**
 * - Inputs: `R` in **m**; pixels as bytes.
 * - Output: an elevation grid of heights in **m**, `height` rows by `width` columns, cell size in **m**.
 *
 * ::: info Notes
 *
 * - A transparent pixel, alpha 0, is a missing cell: `NaN`. Tiles mark the sea or the edge of the data that way, if at all.
 * - The cell size is right at the tile's middle only. Web Mercator stretches the map by $ 1/\cos\varphi $, so it is off by about $ \tan\varphi_c\,\Delta\varphi $ at the tile's north and south edges, where $ \Delta\varphi $ is half the tile's height in radians: about 0.3 % at 60° at zoom 10, and half that a zoom deeper. Slopes are off by the same factor; use zoom 8 or deeper for terrain.
 * - Cells are square on the map, and so on the ground, for a square tile: Web Mercator keeps shapes.
 * - Earth's tiles are cut for WGS 84's equatorial radius, 6 378 137 m. Tiles for another body are cut for its own radius.
 * - The pixels must be decoded exactly: draw the image to a canvas without smoothing or colour management, and read it with `getImageData`. A JPEG tile can't be decoded at all, since compression changes the colours.
 *
 * :::
 *
 * @param pixels - The tile's pixels: a canvas's `ImageData`, or the same shape.
 * @param tile - The tile, `{ x, y, z }`, as {@link tileAt} gives it.
 * @param R - Radius of the sphere the tiles were cut for, in **m** (finite, > 0).
 * @param encoding - How the colours hold the heights. Defaults to `'terrarium'`.
 * @returns The elevation grid.
 * @throws {TypeError} If `R` is not finite, or `encoding` is not a known encoding.
 * @throws {RangeError} If the tile doesn't exist, `R` is `<= 0`, `width` or `height` is not a positive integer, or `data` doesn't hold `width × height × 4` integers in [0, 255].
 * @group Tiles
 *
 * @example
 * ```ts
 * // A Terrarium tile from AWS's open terrain tiles, over the Matterhorn
 * const tile = tileAt(toRad(45.9763), toRad(7.6586), 10); // { x: 533, y: 364, z: 10 }
 * const image = await createImageBitmap(
 *   await (
 *     await fetch(
 *       `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${tile.z}/${tile.x}/${tile.y}.png`
 *     )
 *   ).blob(),
 *   { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }
 * );
 * const canvas = new OffscreenCanvas(image.width, image.height);
 * const context = canvas.getContext('2d')!;
 *
 * context.drawImage(image, 0, 0);
 *
 * const grid = decodeElevationTile(
 *   context.getImageData(0, 0, image.width, image.height),
 *   tile,
 *   6378137
 * );
 * ```
 *
 * @see {@link tileBounds}
 * @see https://github.com/tilezen/joerd/blob/master/docs/formats.md Terrarium and other formats of the open terrain tiles
 * @see https://docs.mapbox.com/data/tilesets/reference/mapbox-terrain-rgb-v1/ Mapbox Terrain-RGB
 */
export const decodeElevationTile = (
  { data, width, height }: RgbaPixelsInterface,
  { x, y, z }: TileInterface,
  R: number,
  encoding: ElevationEncodingType = 'terrarium'
): ElevationGridInterface => {
  assertTile(x, y, z);
  assertFinite([['R', R]]);
  assertPositive([['R', R]]);

  if (encoding !== 'terrarium' && encoding !== 'terrain-rgb')
    throw new TypeError(
      `encoding must be 'terrarium' or 'terrain-rgb'. Received: ${encoding}`
    );

  for (const [name, size] of [
    ['width', width],
    ['height', height]
  ] as const)
    if (!Number.isInteger(size) || size <= 0)
      throw new RangeError(
        `${name} must be a positive integer. Received: ${size}`
      );

  if (data.length !== width * height * 4)
    throw new RangeError(
      `data must hold width × height × 4 = ${width * height * 4} bytes. Received: ${data.length}`
    );

  for (let i = 0; i < data.length; i++) {
    const byte = data[i]!;

    if (!Number.isInteger(byte) || byte < 0 || byte > 255)
      throw new RangeError(
        `data must hold integers in [0, 255]. Received: ${byte} at ${i}`
      );
  }

  const decode = DECODE[encoding];
  const values = new Float64Array(width * height);

  for (let i = 0; i < values.length; i++)
    values[i] =
      data[i * 4 + 3] === 0
        ? NaN
        : decode(data[i * 4]!, data[i * 4 + 1]!, data[i * 4 + 2]!);

  const n = 2 ** z;
  const middle = Math.atan(Math.sinh(Math.PI * (1 - (2 * y + 1) / n)));
  const across = (2 * Math.PI * R * Math.cos(middle)) / n;

  return createGrid({
    rows: height,
    columns: width,
    values,
    cellSize: { x: across / width, y: across / height }
  });
};
