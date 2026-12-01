[Documentation](../../../index.md) / [@interstellar-tools/maps](../index.md) /
ProfileStatsInterface

# Interface: ProfileStatsInterface

Defined in:
[terrain/profile.ts:24](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/profile.ts#L24)

A profile's figures, from [profileStats](../functions/profileStats.md).

## Properties

### highest

```ts
highest: number;
```

Defined in:
[terrain/profile.ts:30](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/profile.ts#L30)

The highest and lowest heights on it, in **m**.

---

### length

```ts
length: number;
```

Defined in:
[terrain/profile.ts:26](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/profile.ts#L26)

Its length along the ground, in **m**.

---

### lowest

```ts
lowest: number;
```

Defined in:
[terrain/profile.ts:31](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/profile.ts#L31)

---

### rise

```ts
rise: number;
```

Defined in:
[terrain/profile.ts:28](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/profile.ts#L28)

The last height less the first, in **m**: negative going down.

---

### steepestGrade

```ts
steepestGrade: Radians;
```

Defined in:
[terrain/profile.ts:33](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/profile.ts#L33)

The steepest grade between neighbouring samples, in **radians**, up or down.
