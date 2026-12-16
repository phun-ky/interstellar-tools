[Documentation](../../../index.md) / [@interstellar-tools/types](../index.md) /
ThermalObservationsInterface

# Interface: ThermalObservationsInterface

Defined in:
[observations.ts:391](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L391)

Measured **temperatures** and heat.

## Properties

### daysideTemperature?

```ts
daysideTemperature?: ObservedType<TemperatureInterface>;
```

Defined in:
[observations.ts:401](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L401)

An exoplanet's dayside brightness temperature, from its secondary eclipse.

---

### energyBalance?

```ts
energyBalance?: ObservedType<DimensionlessInterface>;
```

Defined in:
[observations.ts:405](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L405)

Emitted over absorbed power: above 1, the body has heat of its own.

---

### equilibriumTemperature?

```ts
equilibriumTemperature?: ObservedType<TemperatureInterface>;
```

Defined in:
[observations.ts:393](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L393)

The blackbody equilibrium temperature.

---

### heatFlow?

```ts
heatFlow?: ObservedType<IrradianceInterface>;
```

Defined in:
[observations.ts:407](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L407)

Internal or tidal heat flowing out through the surface.

---

### nightsideTemperature?

```ts
nightsideTemperature?: ObservedType<TemperatureInterface>;
```

Defined in:
[observations.ts:403](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L403)

An exoplanet's nightside brightness temperature, from its phase curve.

---

### oneBarTemperature?

```ts
oneBarTemperature?: ObservedType<TemperatureInterface>;
```

Defined in:
[observations.ts:399](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L399)

A giant planet's temperature at the 1-bar level.

---

### surfaceTemperature?

```ts
surfaceTemperature?:
  | ObservedType<TemperatureInterface>
| ObservedRangeInterface<TemperatureInterface>;
```

Defined in:
[observations.ts:395](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L395)

A solid body's surface temperature, or its range.

---

### thermalInertia?

```ts
thermalInertia?: ObservedType<ThermalInertiaInterface>;
```

Defined in:
[observations.ts:409](https://github.com/phun-ky/interstellar-tools/blob/main/packages/types/src/observations.ts#L409)

The surface's thermal inertia.
