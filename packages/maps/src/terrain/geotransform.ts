import type { ProjectedPointInterface } from '../projections/coordinates.js';
import { assertFinite, assertPositive } from '../validate.js';

import type { GridPositionInterface } from './grid.js';

/**
 * Where a grid lies on a **map**: the affine transform from its rows and columns to a projection's map coordinates, as a GeoTIFF's or GDAL's geotransform gives it.
 *
 * $$
 * x = x_0 + c\,\Delta x,
 * \qquad
 * y = y_0 - r\,\Delta y
 * $$
 *
 * Where $ r $ and $ c $ are the row and column, $ (x_0, y_0) $ is the `origin` and $ \Delta x, \Delta y $ the `cellSize`.
 *
 * - The map is the one a projection draws, such as {@link mercator} or {@link equirectangular}: its inverse, such as {@link inverseMercator}, takes a map position on to latitude and longitude.
 * - The `cellSize` here is on the **map**, which isn't always the grid's own `cellSize`, on the ground. For a Web Mercator tile the map's cells are $ 1/\cos\varphi $ larger; for a grid in a projection true to scale over it, such as UTM, they are the same.
 *
 * @group Terrain
 */
export interface GeoTransformInterface {
  /** Map position of the **centre** of the north-west cell, row 0 and column 0, in **m** (finite). GDAL's geotransform gives the cell's corner: add half a cell. */
  origin: ProjectedPointInterface;
  /** Size of a cell on the map in **m**, east–west (`x`) and north–south (`y`) (finite, > 0). */
  cellSize: { x: number; y: number };
}

const assertTransform = ({ origin, cellSize }: GeoTransformInterface) => {
  const sizes = [
    ['cellSize.x', cellSize.x],
    ['cellSize.y', cellSize.y]
  ] as const;

  assertFinite([['origin.x', origin.x], ['origin.y', origin.y], ...sizes]);
  assertPositive(sizes);
};

/**
 * Place a **grid position on a map**: the map coordinates of a row and column, through the grid's {@link GeoTransformInterface}.
 *
 * $$
 * x = x_0 + c\,\Delta x,
 * \qquad
 * y = y_0 - r\,\Delta y
 * $$
 *
 * **Units**
 * - Inputs: `row` and `column` in cells, fractional; the transform in **m**.
 * - Output: `{ x, y }` on the map in **m**.
 *
 * ::: info Notes
 *
 * - Whole rows and columns are cells' centres; ±0.5 are their edges.
 * - A position off the grid is placed too, by the same transform.
 * - The inverse is {@link mapToCell}. A projection's inverse, such as {@link inverseMercator}, goes on to latitude and longitude.
 *
 * :::
 *
 * @param transform - Where the grid lies on the map.
 * @param position - The row and column, fractional (each finite).
 * @returns The map position, in **m**.
 * @throws {TypeError} If the transform or the position is not finite.
 * @throws {RangeError} If a cell size is `<= 0`.
 * @group Terrain
 *
 * @example
 * ```ts
 * // Where is the highest cell of an elevation tile?
 * const transform = tileGeoTransform(tile, 256, 256, 6378137);
 * const { x, y } = cellToMap(transform, { row: 113, column: 128 });
 * inverseMercator(x, y, 6378137); // { phi, lambda } in radians
 * ```
 *
 * @see {@link mapToCell}
 * @see {@link tileGeoTransform}
 */
export const cellToMap = (
  transform: GeoTransformInterface,
  { row, column }: GridPositionInterface
): ProjectedPointInterface => {
  assertTransform(transform);
  assertFinite([
    ['row', row],
    ['column', column]
  ]);

  const { origin, cellSize } = transform;

  return {
    x: origin.x + column * cellSize.x,
    y: origin.y - row * cellSize.y
  };
};

/**
 * Find the **grid position of a map point**: the fractional row and column under it, through the grid's {@link GeoTransformInterface}. The inverse of {@link cellToMap}.
 *
 * $$
 * c = \frac{x - x_0}{\Delta x},
 * \qquad
 * r = \frac{y_0 - y}{\Delta y}
 * $$
 *
 * **Units**
 * - Inputs: `{ x, y }` on the map and the transform, in **m**.
 * - Output: `{ row, column }` in cells, fractional.
 *
 * ::: info Notes
 *
 * - Round both to the nearest integer for the cell the point falls in. A point off the grid gives a row or column outside it: check before reading the cell.
 * - A projection, such as {@link mercator}, takes latitude and longitude to the map first.
 *
 * :::
 *
 * @param transform - Where the grid lies on the map.
 * @param point - The map position, in **m** (each finite).
 * @returns The row and column, fractional.
 * @throws {TypeError} If the transform or the point is not finite.
 * @throws {RangeError} If a cell size is `<= 0`.
 * @group Terrain
 *
 * @example
 * ```ts
 * // Which cell of an elevation tile is the Matterhorn's summit in?
 * const transform = tileGeoTransform(tile, 256, 256, 6378137);
 * const { row, column } = mapToCell(
 *   transform,
 *   mercator(toRad(45.9763), toRad(7.6586), 6378137)
 * );
 * gridValueAt(grid, Math.round(row), Math.round(column));
 * ```
 *
 * @see {@link cellToMap}
 * @see {@link tileGeoTransform}
 */
export const mapToCell = (
  transform: GeoTransformInterface,
  { x, y }: ProjectedPointInterface
): GridPositionInterface => {
  assertTransform(transform);
  assertFinite([
    ['x', x],
    ['y', y]
  ]);

  const { origin, cellSize } = transform;

  return {
    row: (origin.y - y) / cellSize.y,
    column: (x - origin.x) / cellSize.x
  };
};
