[Documentation](../../../index.md) / [@interstellar-tools/maps](../index.md) /
GeoTransformInterface

# Interface: GeoTransformInterface

Defined in:
[terrain/geotransform.ts:22](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/geotransform.ts#L22)

Where a grid lies on a **map**: the affine transform from its rows and columns
to a projection's map coordinates, as a GeoTIFF's or GDAL's geotransform gives
it.

$$
x = x_0 + c\,\Delta x,
\qquad
y = y_0 - r\,\Delta y
$$

Where $r$ and $c$ are the row and column, $(x_0, y_0)$ is the `origin` and
$\Delta x, \Delta y$ the `cellSize`.

- The map is the one a projection draws, such as
  [mercator](../functions/mercator.md) or
  [equirectangular](../functions/equirectangular.md): its inverse, such as
  [inverseMercator](../functions/inverseMercator.md), takes a map position on to
  latitude and longitude.
- The `cellSize` here is on the **map**, which isn't always the grid's own
  `cellSize`, on the ground. For a Web Mercator tile the map's cells are
  $1/\cos\varphi$ larger; for a grid in a projection true to scale over it, such
  as UTM, they are the same.

## Properties

### cellSize

```ts
cellSize: {
  x: number;
  y: number;
}
```

Defined in:
[terrain/geotransform.ts:26](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/geotransform.ts#L26)

Size of a cell on the map in **m**, east–west (`x`) and north–south (`y`)
(finite, > 0).

| Name | Type     | Defined in                                                                                                                          |
| ---- | -------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `x`  | `number` | [terrain/geotransform.ts:26](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/geotransform.ts#L26) |
| `y`  | `number` | [terrain/geotransform.ts:26](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/geotransform.ts#L26) |

---

### origin

```ts
origin: ProjectedPointInterface;
```

Defined in:
[terrain/geotransform.ts:24](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/geotransform.ts#L24)

Map position of the **centre** of the north-west cell, row 0 and column 0, in
**m** (finite). GDAL's geotransform gives the cell's corner: add half a cell.
