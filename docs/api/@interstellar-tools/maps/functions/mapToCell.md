[Documentation](../../../index.md) / [@interstellar-tools/maps](../index.md) /
mapToCell

# Function: mapToCell()

```ts
function mapToCell(
  transform: GeoTransformInterface,
  point: ProjectedPointInterface
): GridPositionInterface;
```

Defined in:
[terrain/geotransform.ts:137](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/geotransform.ts#L137)

Find the **grid position of a map point**: the fractional row and column under
it, through the grid's
[GeoTransformInterface](../interfaces/GeoTransformInterface.md). The inverse of
[cellToMap](cellToMap.md).

$$
c = \frac{x - x_0}{\Delta x},
\qquad
r = \frac{y_0 - y}{\Delta y}
$$

**Units**

- Inputs: `{ x, y }` on the map and the transform, in **m**.
- Output: `{ row, column }` in cells, fractional.

::: info Notes

- Round both to the nearest integer for the cell the point falls in. A point off
  the grid gives a row or column outside it: check before reading the cell.
- A projection, such as [mercator](mercator.md), takes latitude and longitude to
  the map first.

:::

## Parameters

| Parameter   | Type                                                                  | Description                               |
| ----------- | --------------------------------------------------------------------- | ----------------------------------------- |
| `transform` | [`GeoTransformInterface`](../interfaces/GeoTransformInterface.md)     | Where the grid lies on the map.           |
| `point`     | [`ProjectedPointInterface`](../interfaces/ProjectedPointInterface.md) | The map position, in **m** (each finite). |

## Returns

[`GridPositionInterface`](../interfaces/GridPositionInterface.md)

The row and column, fractional.

## Throws

- If the transform or the point is not finite.
- If a cell size is `<= 0`.

## Example

```ts
// Which cell of an elevation tile is the Matterhorn's summit in?
const transform = tileGeoTransform(tile, 256, 256, 6378137);
const { row, column } = mapToCell(
  transform,
  mercator(toRad(45.9763), toRad(7.6586), 6378137)
);
gridValueAt(grid, Math.round(row), Math.round(column));
```

## See

- [cellToMap](cellToMap.md)
- [tileGeoTransform](tileGeoTransform.md)
