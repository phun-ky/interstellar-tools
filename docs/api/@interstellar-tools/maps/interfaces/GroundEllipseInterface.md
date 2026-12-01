[Documentation](../../../index.md) / [@interstellar-tools/maps](../index.md) /
GroundEllipseInterface

# Interface: GroundEllipseInterface

Defined in:
[terrain/ellipse.ts:12](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/ellipse.ts#L12)

An ellipse on the ground, such as a landing ellipse or an impact's footprint.

## Properties

### azimuth

```ts
azimuth: Radians;
```

Defined in:
[terrain/ellipse.ts:20](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/ellipse.ts#L20)

Its long axis's direction, in **radians** clockwise from north.

---

### centre

```ts
centre: GridPositionInterface;
```

Defined in:
[terrain/ellipse.ts:14](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/ellipse.ts#L14)

Its centre, in grid coordinates. It can lie off the grid.

---

### semiMajorAxis

```ts
semiMajorAxis: number;
```

Defined in:
[terrain/ellipse.ts:16](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/ellipse.ts#L16)

Half its long axis, in **m**.

---

### semiMinorAxis

```ts
semiMinorAxis: number;
```

Defined in:
[terrain/ellipse.ts:18](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/ellipse.ts#L18)

Half its short axis, in **m**.
