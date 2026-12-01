import type { DegreesType } from '@interstellar-tools/types';

import type { PlanetocentricPointInterface } from './subsolar-point.js';
import { assertFinite } from './validate.js';

const DEG = Math.PI / 180;

/**
 * Where the Sun is in a place's sky, as {@link sunInSky} gives it.
 *
 * @group Cartography
 */
export interface SunInSkyInterface {
  /** Its height above the horizon, from −90° to 90°: below 0, it has set. */
  elevation: DegreesType;
  /** Its direction, clockwise from north, from 0° up to 360°. */
  azimuth: DegreesType;
  /** The local true solar time, in the body's **hours**, from 0 up to 24: 12 with the Sun highest. */
  localSolarTime: number;
}

/* node:coverage disable */
/**
 * **Where the Sun is in a place's sky**: its elevation, its azimuth and the
 * local solar time, from where on the body it is overhead, the
 * {@link subsolarPoint}.
 *
 * $$
 * \begin{aligned}
 * H &= \lambda - \lambda_s \\
 * \sin h &= \sin\varphi \sin\varphi_s + \cos\varphi \cos\varphi_s \cos H \\
 * A &= \operatorname{atan2}\bigl(-\cos\varphi_s \sin H,\ \cos\varphi \sin\varphi_s - \sin\varphi \cos\varphi_s \cos H\bigr) \\
 * t &= 12 + H / 15^\circ
 * \end{aligned}
 * $$
 *
 * Where:
 * - $ \varphi $ and $ \lambda $ are the place's latitude and east longitude, and $ \varphi_s $ and $ \lambda_s $ the subsolar point's
 * - $ H $ is the Sun's hour angle, west of the place's meridian
 * - $ h $ is the elevation, $ A $ the azimuth clockwise from north, and $ t $ the local true solar time in hours
 *
 * **Units**
 * - Inputs and angles out in **degrees**; the time in the body's **hours**, 24 to its solar day.
 *
 * ::: info Notes
 *
 * - The body is taken as a sphere, with latitudes planetocentric, and the Sun as a point far away: its disc, and the place's height, are left out.
 * - On Mars this is the local *true* solar time: a sundial's. The local *mean* solar time, which mission clocks keep, differs from it by Mars's equation of time, up to about 50 minutes.
 * - Light bending in an atmosphere, which on Earth lifts the Sun about half a degree at the horizon, is left out.
 *
 * :::
 *
 * ::: practice Perseverance's landing, Jezero Crater
 *
 * **37.0° up, at 15:26 local solar time**
 *
 * _The Sun over Jezero at 20:55 UTC on 18 February 2021, as Perseverance landed_
 *
 * Mars24, NASA's Mars clock, gives a local true solar time of 15.44 hours and the Sun 37.0° up at the landing site then: an afternoon Sun, in the west.
 *
 * ```ts
 * import { PLANETS } from '@interstellar-tools/constants';
 * import {
 *   stateAt,
 *   subsolarPoint,
 *   sunInSky
 * } from '@interstellar-tools/equations';
 * import type { DegreesType } from '@interstellar-tools/types';
 *
 * const mars = PLANETS.find(({ id }) => id === 'mars')!;
 * const landed = new Date('2021-02-18T20:55:00Z');
 * const { r } = stateAt(mars.orbit!, landed);
 * const subsolar = subsolarPoint(
 *   mars.rotation!.iau!,
 *   [-r[0], -r[1], -r[2]],
 *   landed
 * );
 *
 * sunInSky(
 *   { latitude: 18.4447 as DegreesType, longitude: 77.4508 as DegreesType },
 *   subsolar
 * ); // elevation ≈ 37.0°, azimuth ≈ 259°, localSolarTime ≈ 15.44
 * ```
 *
 * :::
 *
 * @param place - The place: planetocentric latitude (in [−90°, 90°]) and east longitude (finite), in **degrees**.
 * @param subsolar - Where the Sun is overhead, as {@link subsolarPoint} gives it, in **degrees**.
 * @returns The Sun's elevation and azimuth, and the local solar time.
 * @throws {TypeError} If a latitude or longitude is not finite.
 * @throws {RangeError} If a latitude is outside [−90°, 90°].
 *
 * @example
 * ```ts
 * // A quarter turn east of where the Sun is overhead, it's setting in the west
 * sunInSky(
 *   { latitude: 0 as DegreesType, longitude: 90 as DegreesType },
 *   { latitude: 0 as DegreesType, longitude: 0 as DegreesType }
 * ); // elevation 0°, azimuth 270°, localSolarTime 18
 * ```
 *
 * @see {@link subsolarPoint}
 * @see https://www.giss.nasa.gov/tools/mars24/help/algorithm.html Mars24 algorithm
 * @group Cartography
 */
/* node:coverage enable */
export const sunInSky = (
  place: PlanetocentricPointInterface,
  subsolar: PlanetocentricPointInterface
): SunInSkyInterface => {
  assertFinite([
    ['place.latitude', place.latitude],
    ['place.longitude', place.longitude],
    ['subsolar.latitude', subsolar.latitude],
    ['subsolar.longitude', subsolar.longitude]
  ]);

  for (const [name, latitude] of [
    ['place.latitude', place.latitude],
    ['subsolar.latitude', subsolar.latitude]
  ] as const)
    if (Math.abs(latitude) > 90)
      throw new RangeError(
        `${name} must be in [-90°, 90°]. Received: ${latitude}`
      );

  const phi = place.latitude * DEG;
  const delta = subsolar.latitude * DEG;
  const hour = (place.longitude - subsolar.longitude) * DEG;
  // Clamped both ways: rounding can carry it just past ±1, opposite the
  // subsolar point or under it
  const elevation = Math.asin(
    Math.max(
      -1,
      Math.min(
        1,
        Math.sin(phi) * Math.sin(delta) +
          Math.cos(phi) * Math.cos(delta) * Math.cos(hour)
      )
    )
  );
  const azimuth = Math.atan2(
    -Math.cos(delta) * Math.sin(hour),
    Math.cos(phi) * Math.sin(delta) -
      Math.sin(phi) * Math.cos(delta) * Math.cos(hour)
  );
  const wrap = (x: number, turn: number) => ((x % turn) + turn) % turn;

  return {
    elevation: (elevation / DEG) as DegreesType,
    azimuth: wrap(azimuth / DEG, 360) as DegreesType,
    localSolarTime: wrap(12 + hour / DEG / 15, 24)
  };
};
