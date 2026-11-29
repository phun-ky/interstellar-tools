[Documentation](../../../index.md) / [@interstellar-tools/maps](../index.md) /
GridPositionInterface

# Interface: GridPositionInterface

Defined in:
[terrain/grid.ts:41](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/grid.ts#L41)

A position on a [GridInterface](GridInterface.md), in **grid coordinates**:
fractional `row` and `column`, with whole numbers at the cells' centres.

Multiply by the grid's `cellSize` for metres on the ground:
`column × cellSize.x` east and `row × cellSize.y` south of the north-west cell's
centre. [cellToMap](../functions/cellToMap.md) places it on a map.

## Properties

### column

```ts
column: number;
```

Defined in:
[terrain/grid.ts:45](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/grid.ts#L45)

Column, from 0 at the west, fractional.

---

### row

```ts
row: number;
```

Defined in:
[terrain/grid.ts:43](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/grid.ts#L43)

Row, from 0 at the north, fractional.
