[Documentation](../../../index.md) / [@interstellar-tools/maps](../index.md) /
ProfilePointInterface

# Interface: ProfilePointInterface

Defined in:
[terrain/profile.ts:12](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/profile.ts#L12)

A sample of a [profile](../functions/profile.md): how far along it is, and the
height there.

## Properties

### distance

```ts
distance: number;
```

Defined in:
[terrain/profile.ts:14](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/profile.ts#L14)

Distance from the start along the ground, in **m**.

---

### height

```ts
height: number;
```

Defined in:
[terrain/profile.ts:16](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/profile.ts#L16)

Height in **m**, or `NaN` next to a missing cell.
