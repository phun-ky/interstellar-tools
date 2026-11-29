[Documentation](../../../index.md) / [@interstellar-tools/maps](../index.md) /
StitchedTilesInterface

# Interface: StitchedTilesInterface

Defined in:
[tiles/stitch-tiles.ts:27](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/tiles/stitch-tiles.ts#L27)

A grid stitched from tiles, and where it lies on the map, from
[stitchTiles](../functions/stitchTiles.md).

## Properties

### grid

```ts
grid: GridInterface;
```

Defined in:
[tiles/stitch-tiles.ts:29](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/tiles/stitch-tiles.ts#L29)

The stitched grid, missing cells `NaN`.

---

### transform

```ts
transform: GeoTransformInterface;
```

Defined in:
[tiles/stitch-tiles.ts:31](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/tiles/stitch-tiles.ts#L31)

Where it lies on the [mercator](../functions/mercator.md) map: the north-west
tile's [tileGeoTransform](../functions/tileGeoTransform.md).
