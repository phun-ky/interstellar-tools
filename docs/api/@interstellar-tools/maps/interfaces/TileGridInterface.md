[Documentation](../../../index.md) / [@interstellar-tools/maps](../index.md) /
TileGridInterface

# Interface: TileGridInterface

Defined in:
[tiles/stitch-tiles.ts:15](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/tiles/stitch-tiles.ts#L15)

A tile and its grid, for [stitchTiles](../functions/stitchTiles.md): such as a
grid from [decodeElevationTile](../functions/decodeElevationTile.md).

## Properties

### grid

```ts
grid: GridInterface;
```

Defined in:
[tiles/stitch-tiles.ts:19](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/tiles/stitch-tiles.ts#L19)

Its grid, one cell for each pixel, row 0 at the north.

---

### tile

```ts
tile: TileInterface;
```

Defined in:
[tiles/stitch-tiles.ts:17](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/tiles/stitch-tiles.ts#L17)

The tile, `{ x, y, z }`.
