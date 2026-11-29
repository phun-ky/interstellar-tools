[Documentation](../../../index.md) / [@interstellar-tools/maps](../index.md) /
RgbaPixelsInterface

# Interface: RgbaPixelsInterface

Defined in:
[tiles/elevation-tile.ts:22](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/tiles/elevation-tile.ts#L22)

A tile's pixels, red, green, blue and alpha in turn, row by row from the top
left: the shape of a canvas's `ImageData`.

## Properties

### data

```ts
data: ArrayLike<number>;
```

Defined in:
[tiles/elevation-tile.ts:24](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/tiles/elevation-tile.ts#L24)

The pixels' bytes, 4 for each pixel: `width × height × 4` of them, each an
integer in \[0, 255].

---

### height

```ts
height: number;
```

Defined in:
[tiles/elevation-tile.ts:28](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/tiles/elevation-tile.ts#L28)

Height in pixels (an integer, > 0).

---

### width

```ts
width: number;
```

Defined in:
[tiles/elevation-tile.ts:26](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/tiles/elevation-tile.ts#L26)

Width in pixels (an integer, > 0).
