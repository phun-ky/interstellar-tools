[Documentation](../../../index.md) / [@interstellar-tools/maps](../index.md) /
profile

# Function: profile()

```ts
function profile(
  grid: GridInterface,
  from: GridPositionInterface,
  to: GridPositionInterface
): ProfilePointInterface[];
```

Defined in:
[terrain/profile.ts:78](https://github.com/phun-ky/interstellar-tools/blob/main/packages/maps/src/terrain/profile.ts#L78)

The **height profile** along a straight line on an elevation grid: heights about
a cell apart, from [gridValueBetween](gridValueBetween.md).

$$
n = \max\left(1, \left\lceil \sqrt{\Delta r^2 + \Delta c^2} \right\rceil\right), \qquad
d_k = \frac{k}{n} \sqrt{(\Delta r\, s_y)^2 + (\Delta c\, s_x)^2}
$$

Where:

- $\Delta r$ and $\Delta c$ are the rows and columns from start to end, and
  $s_x$ and $s_y$ the cell size
- $n$ is the number of steps: about one a cell; $d_k$ is sample $k$'s distance
  along the line

**Units**

- Positions in grid coordinates; distances and heights in **m**.

::: info Notes

- The first sample is at the start and the last at the end, so there are $n +
  1$.
- The line is straight on the grid, a rhumb line on its map: over a few
  kilometres, the same as on the ground.
- The building block for line of sight, clearance under a flight path and the
  cost of a route.

:::

## Parameters

| Parameter | Type                                                              | Description                                         |
| --------- | ----------------------------------------------------------------- | --------------------------------------------------- |
| `grid`    | [`GridInterface`](../interfaces/GridInterface.md)                 | Elevation grid, heights in **m**.                   |
| `from`    | [`GridPositionInterface`](../interfaces/GridPositionInterface.md) | Where it starts, in grid coordinates (on the grid). |
| `to`      | [`GridPositionInterface`](../interfaces/GridPositionInterface.md) | Where it ends, in grid coordinates (on the grid).   |

## Returns

[`ProfilePointInterface`](../interfaces/ProfilePointInterface.md)\[]

The samples, from the start.

## Throws

- If a size, cell size or position is not finite.
- If the grid's parts don't fit together, or a position is off the grid.

## Example

```ts
// Across a crater, west to east through its middle
const points = profile(
  grid,
  { row: 128, column: 0 },
  { row: 128, column: 255 }
);
profileStats(points).lowest; // the crater's floor, in m
```

## See

- [pathProfile](pathProfile.md)
- [profileStats](profileStats.md)
