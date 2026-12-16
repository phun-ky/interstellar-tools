[Documentation](../../../index.md) /
[@interstellar-tools/constants](../index.md) / STAR_ASTROMETRY

# Variable: STAR_ASTROMETRY

```ts
const STAR_ASTROMETRY: ByBodyIdType<StarAstrometryType>;
```

Defined in:
[bodies/star-astrometry.ts:65](https://github.com/phun-ky/interstellar-tools/blob/main/packages/constants/src/bodies/star-astrometry.ts#L65)

Where each star **is on the sky**, keyed by star id: its catalogue identifiers,
its ICRS position at J2000, parallax, proper motion and radial velocity, its V
magnitude, and its letter within its system. Given for every star but the Sun
and the S-stars, from SIMBAD, Hipparcos, Gaia DR3 and Gaia DR4.

::: info Notes

- Gaia DR4's parallaxes are corrected by the catalogue's
  `tentative_parallax_bias` (median −46 µas), and their error bars are the
  catalogue's, which DR4's validation finds 3–30 % too small.
- `epoch` is the epoch of `direction` only: SIMBAD's J2000 positions, for every
  star. Parallaxes and proper motions are at their catalogue's epoch, J2017.5
  for Gaia DR4, J2016.0 for Gaia DR3 and J1991.25 for Hipparcos.
- Sirius B keeps Gaia DR3's values: DR4 flags its astrometry as unreliable.

:::

Kept apart from [STARS](STARS.md), so an app loads these only when it needs
them. [withObservations](../functions/withObservations.md) puts them on the
stars.

## Example

```ts
STAR_ASTROMETRY['proxima-centauri'].astrometry?.parallax?.value; // 768.0851, in mas
```
