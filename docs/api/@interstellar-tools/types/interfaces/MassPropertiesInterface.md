[Documentation](../../../index.md) / [@interstellar-tools/types](../index.md) /
MassPropertiesInterface

# Interface: MassPropertiesInterface

Defined in:
[observations.ts:322](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L322)

Measured **mass and gravity**. The body's own `mu` stays the value the equations
use.

## Properties

### bulkDensity?

```ts
bulkDensity?: ObservedType<DensityInterface>;
```

Defined in:
[observations.ts:328](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L328)

The bulk density.

---

### escapeVelocity?

```ts
escapeVelocity?: ObservedType<SpeedInterface>;
```

Defined in:
[observations.ts:332](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L332)

The escape speed from the surface.

---

### gm?

```ts
gm?: ObservedType<GravitationalParameterInterface>;
```

Defined in:
[observations.ts:326](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L326)

$GM$ with its uncertainty, usually better known than the mass.

---

### j2?

```ts
j2?: ObservedType<DimensionlessInterface>;
```

Defined in:
[observations.ts:336](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L336)

The second zonal gravity harmonic, $J_2$.

---

### mass?

```ts
mass?: ObservedType<MassInterface>;
```

Defined in:
[observations.ts:324](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L324)

The mass.

---

### momentOfInertiaFactor?

```ts
momentOfInertiaFactor?: ObservedType<DimensionlessInterface>;
```

Defined in:
[observations.ts:334](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L334)

The normalised moment of inertia, $C / MR^2$.

---

### surfaceGravity?

```ts
surfaceGravity?: ObservedType<AccelerationInterface>;
```

Defined in:
[observations.ts:330](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L330)

The gravity at the surface, on the equator.
