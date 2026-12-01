import { PLANETS } from '@interstellar-tools/constants';
import type { DegreesType } from '@interstellar-tools/types';
import fc from 'fast-check';

import assert from 'node:assert/strict';
import test, { describe } from 'node:test';

import { stateAt } from '../../orbits/state-at.js';
import { subsolarPoint } from '../subsolar-point.js';
import { sunInSky } from '../sun-in-sky.js';

const close = (actual: number, expected: number, tol: number) =>
  assert.ok(
    Math.abs(actual - expected) <= tol,
    `expected ${expected} ± ${tol}, got ${actual}`
  );
const point = (latitude: number, longitude: number) => ({
  latitude: latitude as DegreesType,
  longitude: longitude as DegreesType
});
const overhead = point(0, 0);
/** The Sun over a place on a planet at a moment, from its orbit and rotation. */
const sunOver = (id: string, place: ReturnType<typeof point>, date: Date) => {
  const body = PLANETS.find((planet) => planet.id === id)!;
  const { r } = stateAt(body.orbit!, date);

  return sunInSky(
    place,
    subsolarPoint(body.rotation!.iau!, [-r[0], -r[1], -r[2]], date)
  );
};

describe('sunInSky', () => {
  test('is overhead under the subsolar point, at noon', () => {
    const sky = sunInSky(overhead, overhead);

    close(sky.elevation, 90, 1e-12);
    close(sky.localSolarTime, 12, 1e-12);
  });

  test('is setting in the west a quarter turn east of it, and rising a quarter turn west', () => {
    const evening = sunInSky(point(0, 90), overhead);
    const morning = sunInSky(point(0, -90), overhead);

    close(evening.elevation, 0, 1e-12);
    close(evening.azimuth, 270, 1e-12);
    close(evening.localSolarTime, 18, 1e-12);
    close(morning.azimuth, 90, 1e-12);
    close(morning.localSolarTime, 6, 1e-12);
  });

  test('is in the south at noon north of it, and in the north south of it', () => {
    const north = sunInSky(point(40, 10), point(0, 10));
    const south = sunInSky(point(-40, 10), point(0, 10));

    close(north.elevation, 50, 1e-12);
    close(north.azimuth, 180, 1e-9);
    close(south.azimuth, 0, 1e-9);
  });

  test('stays in range for any place and subsolar point', () => {
    fc.assert(
      fc.property(
        fc.double({ min: -90, max: 90, noNaN: true }),
        fc.double({ min: -720, max: 720, noNaN: true }),
        fc.double({ min: -30, max: 30, noNaN: true }),
        fc.double({ min: -720, max: 720, noNaN: true }),
        (latitude, longitude, subsolarLatitude, subsolarLongitude) => {
          const sky = sunInSky(
            point(latitude, longitude),
            point(subsolarLatitude, subsolarLongitude)
          );

          assert.ok(sky.elevation >= -90 && sky.elevation <= 90);
          assert.ok(sky.azimuth >= 0 && sky.azimuth < 360);
          assert.ok(sky.localSolarTime >= 0 && sky.localSolarTime < 24);
        }
      )
    );
  });

  test('is straight down opposite the subsolar point, where rounding once gave NaN', () => {
    // Each of these put the sine of the elevation just past -1
    for (const latitude of [2.5, 5.5, 8, 12, 15.25]) {
      for (const sign of [1, -1]) {
        const sky = sunInSky(
          point(sign * latitude, 180),
          point(-sign * latitude, 0)
        );

        close(sky.elevation, -90, 1e-6);
      }
    }

    fc.assert(
      fc.property(
        fc.double({ min: -30, max: 30, noNaN: true }),
        fc.double({ min: -360, max: 360, noNaN: true }),
        (latitude, longitude) => {
          const sky = sunInSky(
            point(latitude, longitude + 180),
            point(-latitude, longitude)
          );

          assert.ok(!Number.isNaN(sky.elevation));
          close(sky.elevation, -90, 1e-6);
        }
      )
    );
  });

  test('puts the Sun due south, 78.4° up, at Meteor Crater’s solar noon on the June solstice', () => {
    // 90° − (35.03° − 23.44°)
    const sky = sunOver(
      'earth',
      point(35.0275, -111.0225),
      new Date('2024-06-20T19:26:00Z')
    );

    close(sky.elevation, 78.4, 0.2);
    close(sky.azimuth, 180, 1);
    close(sky.localSolarTime, 12, 0.05);
  });

  test('agrees with Mars24 at Perseverance’s landing', () => {
    // Mars24: Ls 5.65°, local true solar time 15.440 h, the Sun 37.02° up
    const sky = sunOver(
      'mars',
      point(18.4447, 77.4508),
      new Date('2021-02-18T20:55:00Z')
    );

    close(sky.localSolarTime, 15.44, 0.02);
    close(sky.elevation, 37.02, 0.2);
    close(sky.azimuth, 259, 1);
  });

  test('throws for a latitude or longitude that isn’t finite, or a latitude out of range', () => {
    assert.throws(() => sunInSky(point(NaN, 0), overhead), TypeError);
    assert.throws(() => sunInSky(overhead, point(0, Infinity)), TypeError);
    assert.throws(() => sunInSky(point(91, 0), overhead), RangeError);
    assert.throws(() => sunInSky(overhead, point(-90.5, 0)), RangeError);
  });
});
