[Documentation](../../../index.md) / [@interstellar-tools/maps](../index.md) /
tileGeoTransform

# Function: tileGeoTransform()

```ts
function tileGeoTransform(
  tile: TileInterface,
  width: number,
  height: number,
  R: number
): GeoTransformInterface;
```

Defined in:
[tiles/tile-geotransform.ts:57](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/tiles/tile-geotransform.ts#L57)

Find where a **web map tile's pixels** lie on the [mercator](mercator.md) map:
the [GeoTransformInterface](../interfaces/GeoTransformInterface.md) of a grid
made from the tile, such as by [decodeElevationTile](decodeElevationTile.md).

$$
\Delta x = \frac{2\pi R}{2^z\,w},
\qquad
x_0 = R\Big(\frac{2\pi\,(x + \tfrac{1}{2w})}{2^z} - \pi\Big),
\qquad
y_0 = R\pi\Big(1 - \frac{2\,(y + \tfrac{1}{2h})}{2^z}\Big)
$$

and $\Delta y$ likewise with $h$.

Where:

- $x$, $y$ and $z$ are the tile's column, row and zoom, and $w \times h$ its
  size in pixels
- $R$ is the sphere's radius (m) the tiles were cut for

**Units**

- Inputs: `R` in **m**; the size in pixels.
- Output: the transform onto the Mercator map with `lambda0` 0, in **m**.

::: info Notes

- It is exact: [cellToMap](cellToMap.md) then
  [inverseMercator](inverseMercator.md) gives each pixel's latitude and
  longitude, and the pixels' outer edges are [tileBounds](tileBounds.md)'s.
- The map's cells are $1/\cos\varphi$ larger than the ground's: the grid's own
  `cellSize`, from [decodeElevationTile](decodeElevationTile.md), is the
  ground's at the tile's middle.
- Use it with [mercator](mercator.md) and [inverseMercator](inverseMercator.md)
  with the same `R`, and their default `lambda0` of 0.

:::

## Parameters

| Parameter | Type                                              | Description                                                          |
| --------- | ------------------------------------------------- | -------------------------------------------------------------------- |
| `tile`    | [`TileInterface`](../interfaces/TileInterface.md) | The tile, `{ x, y, z }`, as [tileAt](tileAt.md) gives it.            |
| `width`   | `number`                                          | Width of the tile in pixels (an integer, > 0).                       |
| `height`  | `number`                                          | Height of the tile in pixels (an integer, > 0).                      |
| `R`       | `number`                                          | Radius of the sphere the tiles were cut for, in **m** (finite, > 0). |

## Returns

[`GeoTransformInterface`](../interfaces/GeoTransformInterface.md)

The transform from the tile's rows and columns to the Mercator map.

## Throws

- If `R` is not finite.
- If the tile doesn't exist, `width` or `height` is not a positive integer, or
  `R` is `<= 0`.

## Example

```ts
// Latitude and longitude of the north-west pixel of a 256 × 256 tile
const transform = tileGeoTransform(tile, 256, 256, 6378137);
const { x, y } = cellToMap(transform, { row: 0, column: 0 });
inverseMercator(x, y, 6378137); // { phi, lambda } in radians
```

## See

- [cellToMap](cellToMap.md)
- [mapToCell](mapToCell.md)
- [decodeElevationTile](decodeElevationTile.md)
