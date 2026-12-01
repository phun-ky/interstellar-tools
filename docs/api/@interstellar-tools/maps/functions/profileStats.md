[Documentation](../../../index.md) / [@interstellar-tools/maps](../index.md) /
profileStats

# Function: profileStats()

```ts
function profileStats(
  points: readonly ProfilePointInterface[]
): ProfileStatsInterface;
```

Defined in:
[terrain/profile.ts:194](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/profile.ts#L194)

A profile's **figures**: its length, how much it rises from start to end, its
highest and lowest points, and its steepest grade.

$$
\text{grade}_k = \arctan \frac{|h_{k} - h_{k-1}|}{d_{k} - d_{k-1}}
$$

::: info Notes

- The grade is between neighbouring samples, about a cell apart from
  [profile](profile.md): it's the slope along the line, which is at most the
  ground's own slope there.
- Samples with a `NaN` height are left out: of the rise, which runs from the
  first sample with a height to the last, of the highest and lowest, and of the
  grades next to them. With none, the rise, highest and lowest are `NaN`, and
  the grade 0.

:::

## Parameters

| Parameter | Type                                                                          | Description                                                                                           |
| --------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `points`  | readonly [`ProfilePointInterface`](../interfaces/ProfilePointInterface.md)\[] | The profile, as [profile](profile.md) or [pathProfile](pathProfile.md) give it (at least one sample). |

## Returns

[`ProfileStatsInterface`](../interfaces/ProfileStatsInterface.md)

Its length, rise, highest and lowest heights, and steepest grade.

## Throws

If there are no samples.

## Example

```ts
profileStats([
  { distance: 0, height: 5 },
  { distance: 10, height: 15 },
  { distance: 20, height: 12 }
]); // length 20, rise 7, highest 15, lowest 5, steepestGrade π/4
```

## See

[profile](profile.md)
