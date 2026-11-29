[Documentation](../../../index.md) / [@interstellar-tools/maps](../index.md) /
ContourInterface

# Interface: ContourInterface

Defined in:
[terrain/contours.ts:11](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/contours.ts#L11)

The contour line at one height, for [contours](../functions/contours.md): the
line segments where the ground crosses `level`.

## Properties

### level

```ts
level: number;
```

Defined in:
[terrain/contours.ts:13](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/contours.ts#L13)

Height of the contour, in the grid's units (**m** for an elevation grid).

---

### segments

```ts
segments: [GridPositionInterface, GridPositionInterface][];
```

Defined in:
[terrain/contours.ts:15](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/contours.ts#L15)

Line segments, each from one point to another, in no particular order.
