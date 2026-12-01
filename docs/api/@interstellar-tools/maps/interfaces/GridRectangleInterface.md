[Documentation](../../../index.md) / [@interstellar-tools/maps](../index.md) /
GridRectangleInterface

# Interface: GridRectangleInterface

Defined in:
[terrain/crop-grid.ts:12](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/crop-grid.ts#L12)

A rectangle on a grid, in grid coordinates: whole numbers at the cells' centres,
rows down from the north.

## Properties

### bottom

```ts
bottom: number;
```

Defined in:
[terrain/crop-grid.ts:16](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/crop-grid.ts#L16)

The southern edge's row, at or after `top`.

---

### left

```ts
left: number;
```

Defined in:
[terrain/crop-grid.ts:18](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/crop-grid.ts#L18)

The western edge's column.

---

### right

```ts
right: number;
```

Defined in:
[terrain/crop-grid.ts:20](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/crop-grid.ts#L20)

The eastern edge's column, at or after `left`.

---

### top

```ts
top: number;
```

Defined in:
[terrain/crop-grid.ts:14](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/crop-grid.ts#L14)

The northern edge's row.
