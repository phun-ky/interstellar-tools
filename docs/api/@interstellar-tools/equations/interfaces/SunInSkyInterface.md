[Documentation](../../../index.md) /
[@interstellar-tools/equations](../index.md) / SunInSkyInterface

# Interface: SunInSkyInterface

Defined in:
[cartography/sun-in-sky.ts:13](https://github.com/phun-ky/interstellar-tools/blob/main/packages/equations/src/categories/cartography/sun-in-sky.ts#L13)

Where the Sun is in a place's sky, as [sunInSky](../functions/sunInSky.md) gives
it.

## Properties

### azimuth

```ts
azimuth: DegreesType;
```

Defined in:
[cartography/sun-in-sky.ts:17](https://github.com/phun-ky/interstellar-tools/blob/main/packages/equations/src/categories/cartography/sun-in-sky.ts#L17)

Its direction, clockwise from north, from 0° up to 360°.

---

### elevation

```ts
elevation: DegreesType;
```

Defined in:
[cartography/sun-in-sky.ts:15](https://github.com/phun-ky/interstellar-tools/blob/main/packages/equations/src/categories/cartography/sun-in-sky.ts#L15)

Its height above the horizon, from −90° to 90°: below 0, it has set.

---

### localSolarTime

```ts
localSolarTime: number;
```

Defined in:
[cartography/sun-in-sky.ts:19](https://github.com/phun-ky/interstellar-tools/blob/main/packages/equations/src/categories/cartography/sun-in-sky.ts#L19)

The local true solar time, in the body's **hours**, from 0 up to 24: 12 with the
Sun highest.
