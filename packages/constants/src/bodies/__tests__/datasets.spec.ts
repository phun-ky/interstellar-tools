import type {
  AsteroidInterface,
  CometInterface,
  IauPeriodicTermInterface,
  IauRotationModelInterface,
  MoonInterface,
  OrbitInterface,
  PlanetInterface,
  StarInterface
} from '@interstellar-tools/types';

import assert from 'node:assert/strict';
import test, { describe } from 'node:test';

import {
  ASTEROID_BELTS,
  ASTEROIDS,
  AU_METERS,
  COMETS,
  DISCOVERIES,
  G_SI,
  GALAXIES,
  HELIOSPHERE,
  HELIOSPHERE_DISPLAY,
  INTERSTELLAR_OBJECT_OBSERVATIONS,
  INTERSTELLAR_OBJECTS as INTERSTELLAR_OBJECT_BODIES,
  J2000_UTC,
  LY_PER_PC,
  MOON_RING_ROLES,
  MOONS as MOON_BODIES,
  PLANET_RINGS,
  PLANETS as PLANET_BODIES,
  RING_DISPLAY,
  SECONDS_PER_DAY,
  SOLAR_EFFECTIVE_TEMPERATURE_NOMINAL_K,
  SOLAR_GM_NOMINAL_M3_PER_S2,
  SPEED_OF_LIGHT_M_PER_S,
  STAR_ASTROMETRY,
  STAR_PARAMETERS,
  STARS as STAR_BODIES,
  SUN_GALACTOCENTRIC_DISTANCE,
  SUN_GALACTOCENTRIC_VELOCITY,
  SUN_HEIGHT_ABOVE_GALACTIC_PLANE,
  SYSTEMS,
  WGS84,
  withDisplay,
  withObservations
} from '../../index.js';

// The datasets carry what draws and moves the bodies; what is measured about
// them is exported apart. Put back together, they're checked as one
const STARS = withDisplay(
  withObservations(STAR_BODIES, STAR_PARAMETERS, STAR_ASTROMETRY, {
    sun: { astrosphere: HELIOSPHERE }
  }),
  { sun: { astrosphere: HELIOSPHERE_DISPLAY } }
);
const PLANETS = withDisplay(
  withObservations(PLANET_BODIES, PLANET_RINGS),
  RING_DISPLAY
);
const MOONS = withObservations(MOON_BODIES, MOON_RING_ROLES);
const INTERSTELLAR_OBJECTS = withObservations(
  INTERSTELLAR_OBJECT_BODIES,
  INTERSTELLAR_OBJECT_OBSERVATIONS,
  DISCOVERIES
);

type MeasureType = { value: number; unit: string };
type OrbitingType = {
  id: string;
  name: string;
  parent?: string;
  orbit?: OrbitInterface;
  mass?: { value: number; unit: string };
};
type BodyType =
  | PlanetInterface
  | MoonInterface
  | StarInterface
  | CometInterface
  | AsteroidInterface;

// Hex (#rrggbb) or a single-word CSS named color such as 'blue'
const COLOR = /^(#[0-9a-f]{6}|[a-z]+)$/i;
// Lowercase kebab-case, e.g. 'alpha-centauri-ab' or '67p-churyumov-gerasimenko'
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const TWO_PI = 2 * Math.PI;
const ORBITING: Record<
  string,
  { bodies: BodyType[]; units: Record<string, string> }
> = {
  PLANETS: {
    bodies: PLANETS,
    units: { a: 'au', period: 'd', radius: 'km', x: 'au', y: 'au', z: 'au' }
  },
  MOONS: { bodies: MOONS, units: { a: 'au', period: 'd', radius: 'km' } },
  STARS: { bodies: STARS, units: { radius: 'km' } },
  COMETS: { bodies: COMETS, units: { a: 'au', period: 'd', radius: 'km' } },
  ASTEROIDS: {
    bodies: ASTEROIDS,
    units: { a: 'au', period: 'd', radius: 'km' }
  }
};
const GALAXY_IDS = new Set(GALAXIES.map((galaxy) => galaxy.id));
const SYSTEM_IDS = new Set(SYSTEMS.map((system) => system.id));
const STAR_IDS = new Set(STARS.map((star) => star.id));
const PLANET_IDS = new Set(PLANETS.map((planet) => planet.id));
const ASTEROID_IDS = new Set(ASTEROIDS.map((asteroid) => asteroid.id));
// A black hole that stars orbit is a node too, bound to its galaxy
const BLACK_HOLES: OrbitingType[] = GALAXIES.flatMap(({ id, blackHole }) =>
  blackHole?.id
    ? [
        {
          id: blackHole.id,
          name: blackHole.name,
          parent: id,
          mass: blackHole.mass
        }
      ]
    : []
);
const BLACK_HOLE_IDS = new Set(BLACK_HOLES.map(({ id }) => id));
const NODES: OrbitingType[] = [
  ...BLACK_HOLES,
  ...SYSTEMS,
  ...STARS,
  ...PLANETS,
  ...ASTEROIDS,
  ...MOONS
];
const NODE_BY_ID = new Map(NODES.map((node) => [node.id, node]));
// Orbit fields live in `orbit`; everything else on the body itself
const measure = (body: BodyType, field: string) =>
  field === 'a' || field === 'period'
    ? (body.orbit as unknown as Record<string, MeasureType>)[field]
    : (body as unknown as Record<string, MeasureType>)[field];
const assertUnique = (label: string, values: string[]) => {
  const duplicates = values.filter((value, i) => values.indexOf(value) !== i);

  assert.deepEqual(duplicates, [], `${label} has duplicates`);
};
const assertValidOrbit = (name: string, orbit: OrbitInterface) => {
  assert.ok(orbit.e >= 0 && orbit.e < 1, `${name}.orbit.e = ${orbit.e}`);
  assert.ok(orbit.a.value > 0, `${name}.orbit.a`);
  assert.ok(orbit.period.value > 0, `${name}.orbit.period must be positive`);
  assert.ok(
    orbit.retrograde === undefined || orbit.retrograde === true,
    `${name}.orbit.retrograde is true or left out`
  );
  assert.ok(
    orbit.angle >= 0 && orbit.angle < TWO_PI,
    `${name}.orbit.angle = ${orbit.angle}`
  );
};
// Total mass of a star or system in M☉, summing a system's members
const massOf = (node: OrbitingType): number =>
  node.mass?.value ??
  NODES.filter((child) => child.parent === node.id).reduce(
    (sum, child) => sum + massOf(child),
    0
  );
const toUnit = (value: number, unit: string, units: Record<string, number>) =>
  value * units[unit];

for (const [label, { bodies, units }] of Object.entries(ORBITING)) {
  describe(label, () => {
    test('is non-empty with unique, non-empty names and ids', () => {
      assert.ok(bodies.length > 0);

      for (const body of bodies) {
        assert.ok(body.name.trim().length > 0);
        assert.match(body.id, ID, `${body.name}.id`);
      }

      assertUnique(
        label,
        bodies.map((body) => body.name)
      );
      assertUnique(
        label,
        bodies.map((body) => body.id)
      );
    });

    test('uses the documented unit for every measured field', () => {
      for (const body of bodies) {
        for (const [field, unit] of Object.entries(units)) {
          // Only the Sun's planets have a position: heliocentric, at J2000
          if (/^[xyz]$/.test(field) && body.parent !== 'sun') continue;

          const { value, unit: actual } = measure(body, field);

          assert.equal(actual, unit, `${body.name}.${field}`);
          assert.ok(Number.isFinite(value), `${body.name}.${field} = ${value}`);
        }
      }
    });

    test('has physically valid orbital and size values', () => {
      for (const body of bodies) {
        if (body.orbit) assertValidOrbit(body.name, body.orbit);

        assert.ok(measure(body, 'radius').value > 0, `${body.name}.radius`);
      }
    });

    test('has a valid display colour, and no renderer state', () => {
      for (const body of bodies) {
        const display = body.display ?? {};

        assert.match(display.color ?? '', COLOR, `${body.name}.display.color`);

        // Computed by a renderer, never shipped in the data
        for (const field of [
          'semiMinorAxis',
          'focusOffsetX',
          'orbitPath'
        ] as const) {
          assert.equal(
            display[field],
            undefined,
            `${body.name}.display.${field}`
          );
        }
      }
    });
  });
}

describe('ids', () => {
  test('are unique across all datasets', () => {
    assertUnique('ids', [
      ...GALAXIES.map((galaxy) => galaxy.id),
      ...ASTEROID_BELTS.map((belt) => belt.id),
      ...NODES.map((node) => node.id),
      ...COMETS.map((comet) => comet.id),
      ...INTERSTELLAR_OBJECTS.map((object) => object.id)
    ]);
  });
});

describe('parents', () => {
  const assertParentIn = (
    bodies: { name: string; parent?: string }[],
    ids: Set<string>,
    kind: string
  ) => {
    for (const body of bodies) {
      assert.ok(
        body.parent !== undefined && ids.has(body.parent),
        `${body.name}: parent ${body.parent} is not a ${kind}`
      );
    }
  };

  test('moons orbit a planet or an asteroid', () => {
    assertParentIn(
      MOONS,
      new Set([...PLANET_IDS, ...ASTEROID_IDS]),
      'planet in PLANETS or asteroid in ASTEROIDS'
    );
  });

  test('planets, comets, asteroids, belts and interstellar objects orbit a star', () => {
    assertParentIn(
      [
        ...PLANETS,
        ...COMETS,
        ...ASTEROIDS,
        ...ASTEROID_BELTS,
        ...INTERSTELLAR_OBJECTS
      ],
      STAR_IDS,
      'star in STARS'
    );
  });

  test('stars and systems are bound to a system, a galaxy or its black hole', () => {
    assertParentIn(
      [...STARS, ...SYSTEMS],
      new Set([...SYSTEM_IDS, ...GALAXY_IDS, ...BLACK_HOLE_IDS]),
      'system, galaxy or black hole'
    );
  });

  test('every chain of parents ends at a galaxy, without cycles', () => {
    for (const node of NODES) {
      const seen = new Set<string>();

      let id = node.id;

      while (!GALAXY_IDS.has(id)) {
        assert.ok(!seen.has(id), `${node.name}: cycle at ${id}`);
        seen.add(id);

        const parent = NODE_BY_ID.get(id)?.parent;

        assert.ok(parent, `${node.name}: ${id} has no parent`);
        id = parent;
      }
    }
  });
});

describe('heliocentric orbits', () => {
  const heliocentric = [...PLANETS, ...COMETS, ...ASTEROIDS].filter(
    (body) => body.parent === 'sun'
  );

  // Kepler's third law around the Sun: P [d] ≈ 365.25 × a [au]^1.5
  test('period matches the semi-major axis (Kepler III, within 2 %)', () => {
    for (const body of heliocentric) {
      const a = body.orbit!.a.value;
      const period = Math.abs(body.orbit!.period.value);
      const expected = 365.25 * a ** 1.5;

      assert.ok(
        Math.abs(period / expected - 1) < 0.02,
        `${body.name}: |period| ${period} d, expected ≈ ${expected.toFixed(0)} d from a = ${a} au`
      );
    }
  });

  test('asteroid periods match the semi-major axis (Kepler III, within 0.5 %)', () => {
    for (const { name, orbit } of ASTEROIDS) {
      const expected = 365.25 * orbit.a.value ** 1.5;

      assert.ok(
        Math.abs(orbit.period.value / expected - 1) < 0.005,
        `${name}: period ${orbit.period.value} d, Kepler III gives ${expected.toFixed(1)} d`
      );
    }
  });

  // JPL Horizons' heliocentric ecliptic elements osculating at J2000:
  // [a (au), e, i, w, om (°), true anomaly (rad), period (d)]
  test('asteroids match JPL Horizons at J2000', () => {
    const HORIZONS: Record<string, number[]> = {
      '4-vesta': [
        2.361535, 0.090022, 7.134, 149.587, 103.951, 5.886556, 1325.5
      ],
      '433-eros': [
        1.458339, 0.222759, 10.828, 178.646, 304.416, 1.435064, 643.3
      ],
      '2-pallas': [
        2.772322, 0.229644, 34.846, 310.266, 173.198, 6.082187, 1686
      ],
      '10-hygiea': [
        3.138421, 0.119465, 3.843, 314.368, 283.663, 5.822137, 2030.8
      ],
      '16-psyche': [
        2.920565, 0.138242, 3.093, 229.119, 150.466, 5.722216, 1823.1
      ],
      '3-juno': [
        2.668035, 0.258443, 12.967, 248.032, 170.173, 3.815791, 1591.8
      ],
      '15-eunomia': [
        2.643742, 0.186204, 11.747, 96.96, 293.516, 2.19739, 1570.1
      ],
      '52-europa': [
        3.098887, 0.100976, 7.468, 342.329, 129.046, 0.894411, 1992.5
      ],
      '704-interamnia': [
        3.06398, 0.146135, 17.323, 94.515, 280.657, 3.996901, 1959
      ],
      '511-davida': [
        3.170009, 0.183078, 15.942, 338.885, 107.764, 3.11773, 2061.5
      ],
      '31-euphrosyne': [
        3.146162, 0.227765, 26.345, 62.351, 31.292, 4.487739, 2038.3
      ]
    };

    for (const [id, expected] of Object.entries(HORIZONS)) {
      const { orbit } = ASTEROIDS.find((body) => body.id === id)!;

      assert.deepEqual(
        [
          orbit.a.value,
          orbit.e,
          orbit.i,
          orbit.w,
          orbit.om,
          orbit.angle,
          orbit.period.value
        ],
        expected,
        id
      );
    }
  });

  test('perihelion distance matches q = a(1 − e) (within 3 %)', () => {
    for (const { name, orbit } of [...COMETS, ...ASTEROIDS]) {
      const expected = orbit.a.value * (1 - orbit.e);

      assert.equal(orbit.q.unit, orbit.a.unit, `${name}: q and a share a unit`);
      assert.ok(
        Math.abs(orbit.q.value / expected - 1) < 0.03,
        `${name}: q = ${orbit.q.value} au, a(1 − e) = ${expected.toFixed(4)} au`
      );
    }
  });

  test('retrograde is set exactly when i > 90°', () => {
    for (const { name, orbit } of [...COMETS, ...ASTEROIDS]) {
      assert.equal(
        orbit.retrograde === true,
        orbit.i > 90,
        `${name}: i = ${orbit.i}°, retrograde = ${orbit.retrograde}`
      );
    }
  });
});

describe('orbits in 3D', () => {
  const ORBITS: { name: string; orbit: OrbitInterface }[] = [
    ...PLANETS,
    ...MOONS,
    ...STARS,
    ...SYSTEMS,
    ...COMETS,
    ...ASTEROIDS
  ].flatMap(({ name, orbit }) => (orbit ? [{ name, orbit }] : []));
  const WITH_POLE = new Set(['laplace', 'parent-equator']);

  test('name the plane their i, om and w are measured from', () => {
    for (const { name, orbit } of ORBITS) {
      assert.equal(
        orbit.frame !== undefined,
        orbit.i !== undefined,
        `${name}: a frame exactly when there's an i`
      );

      if (!orbit.frame) continue;

      assert.equal(
        orbit.frame.pole !== undefined,
        WITH_POLE.has(orbit.frame.plane),
        `${name}: a pole exactly for a Laplace plane or the parent's equator`
      );
    }
  });

  test("give the Sun's planets and every moon their i, om and w", () => {
    const bodies = [
      ...PLANETS.filter(({ parent }) => parent === 'sun'),
      ...MOONS
    ];

    for (const { name, orbit } of bodies)
      for (const field of ['i', 'w', 'om'] as const)
        assert.ok(Number.isFinite(orbit![field]), `${name}.orbit.${field}`);
  });

  // Against the planet's equator or Laplace plane, or the ecliptic for the
  // irregular moons, whose plane the Sun sets
  test('make a moon retrograde exactly when i > 90°', () => {
    for (const { name, orbit } of MOONS)
      assert.equal(orbit.retrograde === true, orbit.i! > 90, name);
  });

  // R3(−Ω) R1(−i) R3(−ω) applied to the position in the orbit's plane
  test("put the Sun's planets at their x, y, z from their elements (within 0.02 %)", () => {
    const rad = Math.PI / 180;

    for (const { name, orbit, x, y, z } of PLANETS.filter(
      ({ parent }) => parent === 'sun'
    )) {
      const { a, e, angle, i, w, om, frame } = orbit!;

      assert.equal(frame?.plane, 'ecliptic', name);

      const r = (a.value * (1 - e ** 2)) / (1 + e * Math.cos(angle));
      const u = w! * rad + angle;
      const [O, I] = [om! * rad, i! * rad];
      const position = [
        r *
          (Math.cos(O) * Math.cos(u) - Math.sin(O) * Math.sin(u) * Math.cos(I)),
        r *
          (Math.sin(O) * Math.cos(u) + Math.cos(O) * Math.sin(u) * Math.cos(I)),
        r * Math.sin(u) * Math.sin(I)
      ];
      const miss = Math.hypot(
        position[0]! - x!.value,
        position[1]! - y!.value,
        position[2]! - z!.value
      );

      assert.ok(miss / r < 2e-4, `${name}: ${miss.toExponential(2)} au off`);
    }
  });
});

describe('planet positions at J2000', () => {
  // r = a(1 − e²) / (1 + e cos ν): the position and the angle describe the same
  // point on the same orbit
  test('x, y, z lie on the orbit at orbit.angle (conic equation, within 0.1 %)', () => {
    for (const { name, orbit, x, y, z } of PLANETS.filter(
      ({ parent }) => parent === 'sun'
    )) {
      const { a, e, angle } = orbit!;
      const expected = (a.value * (1 - e ** 2)) / (1 + e * Math.cos(angle));
      const r = Math.hypot(x!.value, y!.value, z!.value);

      assert.ok(
        Math.abs(r / expected - 1) < 0.001,
        `${name}: |x, y, z| = ${r.toFixed(4)} au, orbit at ν = ${angle} gives ${expected.toFixed(4)} au`
      );
    }
  });

  test('Earth is 0.983 au from the Sun, 2.5 days before perihelion', () => {
    const { orbit, x, y, z } = PLANETS.find((planet) => planet.id === 'earth')!;
    const { e, angle, period } = orbit!;
    // True to mean anomaly, in closed form
    const E = 2 * Math.atan(Math.sqrt((1 - e) / (1 + e)) * Math.tan(angle / 2));
    const M = (E - e * Math.sin(E) + 2 * Math.PI) % (2 * Math.PI);
    const daysToPerihelion =
      ((2 * Math.PI - M) / (2 * Math.PI)) * Math.abs(period.value);

    assert.equal(Math.hypot(x!.value, y!.value, z!.value).toFixed(3), '0.983');
    assert.equal(daysToPerihelion.toFixed(1), '2.5');
  });
});

describe('comet positions at J2000', () => {
  // Perihelion passages nearest J2000 (JD 2451545.0), from the osculating
  // elements at J2000 in JPL Horizons: days before J2000, or after if negative
  const PERIHELION_DAYS_BEFORE_J2000: Record<string, number> = {
    '1p-halley': 5068.81, // 1986-02-14
    'c-1995-o1-hale-bopp': 1005.5, // 1997-04-01
    '67p-churyumov-gerasimenko': -959.63, // 2002-08-18
    '2p-encke': -252.14, // 2000-09-09
    '9p-tempel-1': -1.12, // 2000-01-02
    '19p-borrelly': -622.26, // 2001-09-14
    '81p-wild-2': 971.07, // 1997-05-05
    '103p-hartley-2': 740.3, // 1997-12-22
    'c-2020-f3-neowise': -7489.18 // 2020-07-03
  };

  test('orbit.angle puts each comet at its perihelion time (within 2 % of its period)', () => {
    for (const { id, name, orbit } of COMETS) {
      const { e, angle, period } = orbit;
      const P = Math.abs(period.value);
      // True to mean anomaly, in closed form, then mean anomaly to time
      const E =
        2 * Math.atan(Math.sqrt((1 - e) / (1 + e)) * Math.tan(angle / 2));
      const M = (E - e * Math.sin(E) + 2 * Math.PI) % (2 * Math.PI);
      const since = (M / (2 * Math.PI)) * P;
      const expected = PERIHELION_DAYS_BEFORE_J2000[id];

      assert.ok(expected !== undefined, `${name}: no reference perihelion`);

      // A perihelion after J2000 is the next one: P minus the time since the last
      const actual = expected >= 0 ? since : since - P;

      assert.ok(
        Math.abs(actual - expected) < 0.02 * P,
        `${name}: orbit.angle gives a perihelion ${actual.toFixed(0)} days before J2000, expected ${expected}`
      );
    }
  });
});

describe('display sizes', () => {
  test('comets and asteroids have a positive drawing size', () => {
    for (const { name, display } of [...COMETS, ...ASTEROIDS]) {
      assert.ok((display?.size ?? 0) > 0, `${name}.display.size`);
    }
  });
});

describe('moons', () => {
  test('retrograde satellites are flagged retrograde, regular moons are not', () => {
    for (const moon of MOONS) {
      if (moon.category === 'retrograde satellite') {
        assert.equal(moon.orbit.retrograde, true, `${moon.name} is retrograde`);
      }

      if (moon.category === 'natural satellite') {
        assert.equal(
          moon.orbit.retrograde,
          undefined,
          `${moon.name} is prograde`
        );
      }
    }
  });
});

// Sidereal rotation rates in degrees a day, the prime meridian's Ẇ from the
// IAU (Archinal et al. 2018; the Moon from the 2009 report, Archinal et al.
// 2011), and light-curve periods in hours where it gives none
const IAU_ROTATION_RATE: Record<string, number> = {
  mercury: 6.1385108,
  venus: -1.4813688,
  mars: 350.891982443297,
  jupiter: 870.536,
  saturn: 810.7939024,
  uranus: -501.1600928,
  neptune: 541.1397757,
  ceres: 952.1532,
  pluto: 56.3625225,
  moon: 13.17635815,
  phobos: 1128.84475928,
  deimos: 285.16188899,
  io: 203.4889538,
  europa: 101.3747235,
  ganymede: 50.3176081,
  callisto: 21.5710715,
  amalthea: 722.631456,
  metis: 1221.2547301,
  thebe: 533.70041,
  titan: 22.5769768,
  enceladus: 262.7318996,
  rhea: 79.6900478,
  iapetus: 4.5379572,
  phoebe: 931.639,
  titania: -41.3514316,
  oberon: -26.7394932,
  miranda: -254.6906892,
  ariel: -142.8356681,
  umbriel: -86.8688923,
  triton: -61.2572637,
  proteus: 320.7654228,
  mimas: 381.994555,
  tethys: 190.6979085,
  dione: 131.5349316,
  charon: 56.3625225
};
const LIGHT_CURVE_HOURS: Record<string, number> = {
  himalia: 7.7819,
  nereid: 11.594,
  // Pluto's small moons, which spin chaotically (Weaver et al. 2016)
  styx: 3.24 * 24,
  nix: 1.829 * 24,
  kerberos: 5.31 * 24,
  hydra: 0.4295 * 24,
  // The dwarf planets the IAU gives no rate for
  eris: 15.771 * 24,
  haumea: 3.915341,
  makemake: 22.8266,
  gonggong: 44.81,
  quaoar: 17.6788,
  sedna: 10.273,
  // Synchronous with its orbit before DART (Naidu et al. 2024)
  dimorphos: 0.4967289 * 24
};
const SPINNING = [...PLANETS, ...MOONS];

describe('rotation', () => {
  test('every period is 360° over the IAU rate, or the light curve’s', () => {
    for (const { id, name, rotation } of SPINNING) {
      const rate = IAU_ROTATION_RATE[id];
      const hours = LIGHT_CURVE_HOURS[id];

      if (id === 'earth' || !rotation) continue;

      assert.equal(rotation.period.unit, 'd', `${name}.rotation.period.unit`);

      const expected = rate === undefined ? hours! / 24 : 360 / Math.abs(rate);

      assert.ok(
        Math.abs(rotation.period.value / expected - 1) <
          (rate === undefined ? 1e-5 : 1e-9),
        `${name}: ${rotation.period.value} d against ${expected} d`
      );
    }
  });

  test('Earth turns once in 23 h 56 m 4.0989 s, by the Earth rotation angle', () => {
    const { rotation } = PLANETS.find(({ id }) => id === 'earth')!;

    // The IERS: 1.0027378119113546 turns a day of UT1
    assert.ok(
      Math.abs(rotation!.period.value - 1 / 1.0027378119113546) < 1e-10
    );
    assert.equal((rotation!.period.value * 86_400).toFixed(4), '86164.0989');
  });

  test('gives every planet, and every moon the IAU or a light curve covers, a rotation', () => {
    const covered = new Set([
      'earth',
      ...Object.keys(IAU_ROTATION_RATE),
      ...Object.keys(LIGHT_CURVE_HOURS)
    ]);

    for (const { id, name, rotation } of SPINNING)
      assert.equal(rotation !== undefined, covered.has(id), name);
  });

  test('spins backwards for Venus, Uranus, Pluto and Triton only', () => {
    const backwards = SPINNING.filter(({ rotation }) => rotation?.retrograde)
      .map(({ id }) => id)
      .sort();

    assert.deepEqual(backwards, ['pluto', 'triton', 'uranus', 'venus']);
  });

  test('keeps a synchronous moon’s rotation equal to its orbit, in period and direction', () => {
    for (const { name, orbit, rotation } of MOONS) {
      if (!rotation?.synchronous) continue;

      // The orbital periods are rounded, to 0.3 % at most (Miranda's 1.41 d)
      assert.equal(orbit.period.unit, 'd');
      assert.ok(
        Math.abs(rotation.period.value / orbit.period.value - 1) < 3e-3,
        `${name}: ${rotation.period.value} d against ${orbit.period.value} d`
      );
      assert.equal(rotation.retrograde, orbit.retrograde, name);
    }
  });

  test('marks every moon that turns once an orbit as synchronous, and no other', () => {
    for (const { name, orbit, rotation } of MOONS) {
      if (!rotation) continue;

      const once =
        Math.abs(rotation.period.value / orbit.period.value - 1) < 0.01;

      assert.equal(rotation.synchronous === true, once, name);
    }
  });
});

// Sidereal rotation of the Sun, stars, asteroids and comets, in hours: 24 ×
// 360° over the IAU rate (Archinal et al. 2018) where it gives one, else the
// paper's period
const SMALL_BODY_IAU_RATE: Record<string, number> = {
  sun: 14.1844,
  '4-vesta': 1617.3329428,
  '433-eros': 1639.38864745,
  '2-pallas': 1105.8036,
  '511-davida': 1684.4193549,
  '52-europa': 1534.6472187,
  '67p-churyumov-gerasimenko': 696.543884683,
  '9p-tempel-1': 211.849,
  '25143-itokawa': 712.143,
  '21-lutetia': 1057.7515,
  '243-ida': 1864.628007,
  '951-gaspra': 1226.911485,
  '19p-borrelly': 324.3
};
const SMALL_BODY_HOURS: Record<string, number> = {
  vega: 0.71 * 24,
  altair: 7 + 46 / 60,
  'spica-a': (4.0145 / 2) * 24,
  'spica-b': (4.0145 / 1.5) * 24,
  'alpha-centauri-a': 28.8 * 24,
  'alpha-centauri-b': 36.2 * 24,
  'proxima-centauri': 83 * 24,
  betelgeuse: 31 * 365.25 * 24,
  polaris: 119 * 24,
  arcturus: 2 * 365.25 * 24,
  'barnards-star': 142 * 24,
  'trappist-1a': 3.295 * 24,
  '10-hygiea': 13.82559,
  '704-interamnia': 8.71234,
  '31-euphrosyne': 5.529595,
  '16-psyche': 4.195948,
  '3-juno': 7.20953091,
  '15-eunomia': 6.082753,
  '101955-bennu': 4.296061,
  '162173-ryugu': 7.63262,
  '2867-steins': 6.04681,
  '486958-arrokoth': 15.938,
  '65803-didymos': 2.26,
  '99942-apophis': 30.56,
  '1p-halley': 7.4 * 24,
  'c-1995-o1-hale-bopp': 11.34,
  '2p-encke': 11.083,
  '81p-wild-2': 13.5,
  '103p-hartley-2': 18.4,
  'c-2020-f3-neowise': 7.8
};
const HOURS_IN: Record<string, number> = { h: 1, d: 24, yr: 365.25 * 24 };
const SMALL_BODIES: (StarInterface | AsteroidInterface | CometInterface)[] = [
  ...STARS,
  ...ASTEROIDS,
  ...COMETS
];

describe('rotation of the Sun, stars, asteroids and comets', () => {
  test('every period is the IAU rate’s, or the paper’s', () => {
    for (const { id, name, rotation } of SMALL_BODIES) {
      const rate = SMALL_BODY_IAU_RATE[id];
      const expected =
        rate === undefined ? SMALL_BODY_HOURS[id] : (360 / rate) * 24;

      assert.equal(rotation !== undefined, expected !== undefined, name);

      if (!rotation || expected === undefined) continue;

      const hours = rotation.period.value * HOURS_IN[rotation.period.unit]!;

      // The stars' periods are rounded to their sources' 3 or 4 digits
      assert.ok(
        Math.abs(hours / expected - 1) < 2e-4,
        `${name}: ${hours} h against ${expected} h`
      );
    }
  });

  test('turns the Sun faster at its equator than at its poles, by Snodgrass & Ulrich', () => {
    const { rotation } = STARS.find(({ id }) => id === 'sun')!;
    const { period, equatorialPeriod, polarPeriod } = rotation!;
    // 14.71 − 2.39 sin²φ − 1.78 sin⁴φ degrees a day
    const equator = 360 / 14.71;
    const pole = 360 / (14.71 - 2.39 - 1.78);

    assert.ok(Math.abs(equatorialPeriod!.value - equator) < 5e-3);
    assert.ok(Math.abs(polarPeriod!.value - pole) < 5e-3);
    assert.ok(equatorialPeriod!.value < period.value);
    assert.ok(period.value < polarPeriod!.value);
  });

  test('spins every asteroid slower than the 2.2 h spin barrier', () => {
    for (const { name, rotation } of ASTEROIDS) {
      assert.equal(rotation?.period.unit, 'h', name);
      assert.ok(rotation!.period.value > 2.2, name);
    }
  });

  test('spins backwards against the Sun only where a measured pole says so', () => {
    const backwards = SMALL_BODIES.filter(
      ({ rotation }) => rotation?.retrograde
    )
      .map(({ id }) => id)
      .sort();

    assert.deepEqual(backwards, [
      '10-hygiea',
      '101955-bennu',
      '15-eunomia',
      '16-psyche',
      '162173-ryugu',
      '2-pallas',
      '243-ida',
      '25143-itokawa',
      '2867-steins',
      '65803-didymos',
      '99942-apophis'
    ]);
  });

  test('tumbles for Halley’s comet, Hartley 2 and Apophis only', () => {
    const tumbling = SMALL_BODIES.filter(({ rotation }) => rotation?.tumbling);

    assert.deepEqual(tumbling.map(({ id }) => id).sort(), [
      '103p-hartley-2',
      '1p-halley',
      '99942-apophis'
    ]);
  });
});

describe('stars', () => {
  test('gives Vega and Altair their measured equatorial radii', () => {
    // Monnier et al. 2012, Bouchaud et al. 2020, in nominal solar radii
    for (const [id, solarRadii] of [
      ['vega', 2.726],
      ['altair', 2.008]
    ] as const) {
      const { radius } = STARS.find((star) => star.id === id)!;

      assert.ok(Math.abs(radius!.value - solarRadii * 695_700) < 1, id);
    }
  });

  test('orbiting the galaxy use ly and Myr, with a galactic position', () => {
    for (const star of STARS.filter((s) => GALAXY_IDS.has(s.parent ?? ''))) {
      assert.equal(star.orbit?.a.unit, 'ly', `${star.name}.orbit.a`);
      assert.equal(star.orbit?.period.unit, 'Myr', `${star.name}.orbit.period`);

      for (const axis of ['x', 'y', 'z'] as const) {
        assert.equal(star[axis]?.unit, 'ly', `${star.name}.${axis}`);
      }
    }
  });

  test('orbiting a black hole use au and yr', () => {
    for (const star of STARS.filter((s) =>
      BLACK_HOLE_IDS.has(s.parent ?? '')
    )) {
      assert.equal(star.orbit?.a.unit, 'au', `${star.name}.orbit.a`);
      assert.equal(star.orbit?.period.unit, 'yr', `${star.name}.orbit.period`);
    }
  });

  // Days for close binaries such as Spica, years for wide ones
  test('orbiting within a system use au and d, yr or kyr', () => {
    for (const star of STARS.filter((s) => SYSTEM_IDS.has(s.parent ?? ''))) {
      if (!star.orbit) continue;

      assert.equal(star.orbit.a.unit, 'au', `${star.name}.orbit.a`);
      assert.ok(
        ['d', 'yr', 'kyr'].includes(star.orbit.period.unit),
        `${star.name}.orbit.period`
      );
    }
  });
});

// The S-stars' orbits on the sky: a in arcseconds, e, i, Ω, ω and the time of
// periapsis. S2's from GRAVITY Collaboration 2024, the others' from Gillessen
// et al. 2017. Masses and radii in M☉ and R☉ from Habibi et al. 2017
const S_STARS: Record<
  string,
  [number, number, number, number, number, number, number, number]
> = {
  s1: [0.595, 0.556, 119.14, 342.04, 122.3, 2001.8, 12.4, 5.19],
  s2: [0.12502, 0.88444, 134.67, 228.21, 66.279, 2018.3789, 13.6, 5.53],
  s4: [0.357, 0.3905, 80.33, 258.84, 290.8, 1957.4, 12.2, 5.23],
  s6: [0.6574, 0.84, 87.24, 85.07, 116.23, 2108.61, 9.2, 4.51],
  s8: [0.4047, 0.8031, 74.37, 315.43, 346.7, 1983.64, 13.2, 5.11],
  s9: [0.2724, 0.644, 82.41, 156.6, 150.6, 1976.71, 8.2, 3.89],
  s12: [0.2987, 0.8883, 33.56, 230.1, 317.9, 1995.59, 7.6, 4.07]
};

describe('Sagittarius A* and the S-stars', () => {
  const milkyWay = GALAXIES.find(({ id }) => id === 'milky-way')!;
  const sgrA = milkyWay.blackHole!;
  const sStars = STARS.filter(({ parent }) => parent === sgrA.id);

  test('gives Sagittarius A* its μ, its distance R₀ and the ring the EHT imaged', () => {
    const GM_SUN = STARS.find(({ id }) => id === 'sun')!.mu!;

    assert.equal(sgrA.id, 'sagittarius-a-star');
    assert.ok(Math.abs(sgrA.mu! / (GM_SUN * sgrA.mass.value) - 1) < 1e-12);
    assert.equal(sgrA.distance!.unit, 'ly');
    assert.ok(Math.abs(sgrA.distance!.value - 8275.9 * LY_PER_PC) < 0.01);
    // 51.8 μas (EHT 2022)
    assert.ok(
      Math.abs(sgrA.ringDiameter! - (51.8e-6 / 3600) * (Math.PI / 180)) < 1e-18
    );
  });

  test('has the S-stars with both a published orbit and a radius', () => {
    assert.deepEqual(
      sStars.map(({ id }) => id),
      Object.keys(S_STARS)
    );
  });

  test('matches each orbit, mass and radius to its source', () => {
    for (const { id, name, orbit, mass, radius } of sStars) {
      const [a, e, i, om, w, , m, r] = S_STARS[id]!;

      // The angular a at R₀, in au: 1″ at 1 pc is 1 au
      assert.ok(Math.abs(orbit!.a.value - a * 8275.9) < 0.1, `${name}.orbit.a`);
      assert.equal(orbit!.e, e, `${name}.orbit.e`);
      assert.deepEqual([orbit!.i, orbit!.om, orbit!.w], [i, om, w], name);
      assert.equal(mass?.value, m, `${name}.mass`);
      assert.equal(mass?.unit, 'M_sun', `${name}.mass`);
      assert.ok(Math.abs(radius.value - r * 695_700) < 1, `${name}.radius`);
    }
  });

  test('puts each star at its true anomaly at J2000, from its time of periapsis', () => {
    for (const { id, name, orbit } of sStars) {
      const { e, period, angle } = orbit!;
      const tP = S_STARS[id]![5];
      const M =
        ((((2 * Math.PI * (2000 - tP)) / period.value) % (2 * Math.PI)) +
          2 * Math.PI) %
        (2 * Math.PI);

      let E = e < 0.8 ? M : Math.PI;

      for (let k = 0; k < 100; k++)
        E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));

      const nu =
        (2 *
          Math.atan2(
            Math.sqrt(1 + e) * Math.sin(E / 2),
            Math.sqrt(1 - e) * Math.cos(E / 2)
          ) +
          2 * Math.PI) %
        (2 * Math.PI);

      assert.ok(Math.abs(angle - nu) < 1e-5, `${name}: ${angle} against ${nu}`);
    }
  });

  test('gives each period within 1 % of Kepler’s third law around Sagittarius A*', () => {
    for (const { name, orbit } of sStars) {
      const kepler = Math.sqrt(orbit!.a.value ** 3 / sgrA.mass.value);

      assert.ok(
        Math.abs(orbit!.period.value / kepler - 1) < 0.01,
        `${name}: ${orbit!.period.value} yr against ${kepler} yr`
      );
    }
  });

  test('brings S2 within 120 au of Sagittarius A*', () => {
    const { orbit } = sStars.find(({ id }) => id === 's2')!;
    const periapsis = orbit!.a.value * (1 - orbit!.e);

    assert.ok(Math.abs(periapsis - 119.6) < 0.1, `${periapsis} au`);
  });
});

describe('SYSTEMS', () => {
  test('have unique names, members and valid orbits', () => {
    assertUnique(
      'SYSTEMS',
      SYSTEMS.map((system) => system.name)
    );

    for (const system of SYSTEMS) {
      assert.match(system.id, ID, `${system.name}.id`);
      assert.ok(
        NODES.some((node) => node.parent === system.id),
        `${system.name} has no members`
      );

      if (system.orbit) assertValidOrbit(system.name, system.orbit);

      if (system.distance) {
        assert.equal(system.distance.unit, 'ly', `${system.name}.distance`);
        assert.ok(system.distance.value >= 0, `${system.name}.distance`);
      }
    }
  });

  // Members of a binary or multiple system orbit its barycenter in pairs
  const pairs = SYSTEMS.filter(
    (system) => system.kind === 'binary' || system.kind === 'multiple'
  ).map((system) => ({
    system,
    members: NODES.filter((node) => node.parent === system.id && node.orbit)
  }));

  test('binary and multiple systems hold exactly two orbiting members', () => {
    for (const { system, members } of pairs) {
      assert.equal(members.length, 2, `${system.name} members`);
    }
  });

  test('pair members share e, period and angle', () => {
    for (const { system, members } of pairs) {
      const [one, two] = members.map((member) => member.orbit!);

      assert.equal(one.e, two.e, `${system.name}: e`);
      assert.deepEqual(one.period, two.period, `${system.name}: period`);
      assert.equal(one.angle, two.angle, `${system.name}: angle`);
    }
  });

  test('pair members split their separation by mass ratio (a₁m₁ = a₂m₂, within 0.5 %)', () => {
    for (const { system, members } of pairs) {
      const [one, two] = members;
      const lhs = one.orbit!.a.value * massOf(one);
      const rhs = two.orbit!.a.value * massOf(two);

      assert.equal(one.orbit!.a.unit, two.orbit!.a.unit);
      assert.ok(
        Math.abs(lhs / rhs - 1) < 0.005,
        `${system.name}: ${one.name} ${lhs.toFixed(2)} vs ${two.name} ${rhs.toFixed(2)}`
      );
    }
  });

  // P² = (a₁ + a₂)³ / (m₁ + m₂) in years, au and solar masses
  test('pair periods match Kepler III (within 3 %)', () => {
    const AU: Record<string, number> = { au: 1 };
    const YEARS: Record<string, number> = {
      d: 1 / 365.25,
      yr: 1,
      kyr: 1e3,
      Myr: 1e6
    };

    for (const { system, members } of pairs) {
      const [one, two] = members;
      const separation =
        toUnit(one.orbit!.a.value, one.orbit!.a.unit, AU) +
        toUnit(two.orbit!.a.value, two.orbit!.a.unit, AU);
      const mass = massOf(one) + massOf(two);
      const period = Math.abs(
        toUnit(one.orbit!.period.value, one.orbit!.period.unit, YEARS)
      );
      const expected = Math.sqrt(separation ** 3 / mass);

      assert.ok(
        Math.abs(period / expected - 1) < 0.03,
        `${system.name}: |period| ${period} yr, expected ≈ ${expected.toFixed(1)} yr`
      );
    }
  });
});

describe('pair orientation', () => {
  // Where a pair gives its orientation, both members share the plane (i, om), and their
  // periapses point opposite ways
  const oriented = SYSTEMS.map((system) =>
    NODES.filter(
      (node) => node.parent === system.id && node.orbit?.w !== undefined
    )
  ).filter((members) => members.length > 0);

  test('both members carry w, 180° apart, with the same i and om', () => {
    assert.ok(oriented.length > 0, 'at least one oriented pair');

    for (const members of oriented) {
      const [one, two] = members.map((member) => member.orbit!);
      const label = members.map((member) => member.id).join(' and ');

      assert.equal(members.length, 2, label);
      assert.equal(one.i, two.i, `${label}: i`);
      assert.equal(one.om, two.om, `${label}: om`);
      assert.ok(
        Math.abs(((one.w! - two.w! + 360) % 360) - 180) < 1e-9,
        `${label}: w ${one.w} and ${two.w}`
      );
    }
  });
});

describe('mu', () => {
  const withMu = [...STARS, ...PLANETS, ...ASTEROIDS, ...MOONS].filter(
    (body) => body.mu !== undefined
  );
  const MU_BY_ID = new Map(withMu.map((body) => [body.id, body.mu!]));

  test('is positive and finite where given', () => {
    assert.ok(withMu.length > 30);

    for (const { name, mu } of withMu) {
      assert.ok(Number.isFinite(mu) && mu! > 0, `${name}.mu = ${mu}`);
    }
  });

  test("the Sun's mu matches its mass, through G (within 0.1 %)", () => {
    const sun = STARS.find((star) => star.id === 'sun')!;
    const SOLAR_MASS_KG = 1.98841e30;

    assert.ok(Math.abs(sun.mu! / (G_SI * SOLAR_MASS_KG) - 1) < 0.001);
  });

  // T = 2π √(a³ / μ), with μ the parent's, the moon's own and that of the
  // moons inside its orbit: Charon is an eighth of Pluto's mass, and Pluto's
  // small moons circle both. Catches a wrong a or period
  test('moon periods match Kepler III around their planet (within 2 %)', () => {
    for (const { name, parent, orbit } of MOONS) {
      const mu = MU_BY_ID.get(parent);

      assert.ok(mu, `${name}: parent ${parent} has a mu`);

      const inside = MOONS.filter(
        (moon) => moon.parent === parent && moon.orbit.a.value <= orbit.a.value
      ).reduce((sum, moon) => sum + (moon.mu ?? 0), 0);
      const a = orbit.a.value * AU_METERS;
      const expected =
        (2 * Math.PI * Math.sqrt(a ** 3 / (mu! + inside))) / 86_400;

      assert.ok(
        Math.abs(orbit.period.value / expected - 1) < 0.02,
        `${name}: period ${orbit.period.value} d, Kepler III gives ${expected.toFixed(3)} d`
      );
    }
  });

  test('planet periods match Kepler III around their star (within 1 %)', () => {
    for (const { name, parent, orbit } of PLANETS) {
      const mu = MU_BY_ID.get(parent!);

      assert.ok(mu, `${name}: parent ${parent} has a mu`);

      const a = orbit!.a.value * AU_METERS;
      const expected = (2 * Math.PI * Math.sqrt(a ** 3 / mu!)) / 86_400;

      assert.ok(
        Math.abs(orbit!.period.value / expected - 1) < 0.01,
        `${name}: period ${orbit!.period.value} d, Kepler III gives ${expected.toFixed(1)} d`
      );
    }
  });
});

describe('GALAXIES', () => {
  test('have unique names and ids, and valid sizes', () => {
    assertUnique(
      'GALAXIES',
      GALAXIES.map((galaxy) => galaxy.name)
    );
    assertUnique(
      'GALAXIES',
      GALAXIES.map((galaxy) => galaxy.id)
    );

    for (const galaxy of GALAXIES) {
      assert.equal(galaxy.diameter.unit, 'ly', `${galaxy.name}.diameter`);
      assert.equal(galaxy.distance.unit, 'ly', `${galaxy.name}.distance`);
      assert.ok(galaxy.diameter.value > 0, `${galaxy.name}.diameter`);
      assert.ok(galaxy.distance.value >= 0, `${galaxy.name}.distance`);
    }
  });

  test('are at their measured distances, in kpc', () => {
    // Cepheids for Andromeda (Li et al. 2021) and Triangulum (Breuval et al.
    // 2023), eclipsing binaries for the Magellanic Clouds (Pietrzyński et al.
    // 2019, Graczyk et al. 2020), Vasiliev & Belokurov 2020 for Sagittarius,
    // the EHT's 16.8 Mpc for M87 and red giants for Centaurus A (Harris et al.
    // 2010)
    const kpc: Record<string, number> = {
      'milky-way': 0,
      andromeda: 761,
      triangulum: 840,
      'large-magellanic-cloud': 49.59,
      'small-magellanic-cloud': 62.44,
      'sagittarius-dwarf': 26.5,
      m87: 16_800,
      'centaurus-a': 3800
    };

    for (const { id, name, distance } of GALAXIES)
      assert.ok(
        Math.abs(distance.value - kpc[id]! * 1000 * LY_PER_PC) < 1,
        `${name}: ${distance.value} ly`
      );
  });

  test('have their D25 diameters, from RC3 and their distances', () => {
    // log D25 in 0.1′ (RC3)
    const logD25: Record<string, number> = {
      andromeda: 3.28,
      triangulum: 2.85,
      'large-magellanic-cloud': 3.81,
      'small-magellanic-cloud': 3.5,
      m87: 1.92,
      'centaurus-a': 2.41
    };

    for (const { id, name, diameter, distance } of GALAXIES) {
      const log = logD25[id];

      if (log === undefined) continue;

      const radians = (10 ** log / 10 / 60) * (Math.PI / 180);

      assert.ok(
        Math.abs(diameter.value / (distance.value * radians) - 1) < 1e-3,
        `${name}: ${diameter.value} ly`
      );
    }

    // The Milky Way's, 26.8 kpc, from a model of its disk (Goodwin et al. 1998)
    const milkyWay = GALAXIES.find(({ id }) => id === 'milky-way')!;

    assert.ok(
      Math.abs(milkyWay.diameter.value - 26_800 * LY_PER_PC) < 10,
      `Milky Way: ${milkyWay.diameter.value} ly`
    );

    // Sagittarius has no D25 edge: its half-light diameter, 2 × 342′
    // (McConnachie 2012)
    const sagittarius = GALAXIES.find(({ id }) => id === 'sagittarius-dwarf')!;
    const halfLight = ((2 * 342) / 60) * (Math.PI / 180);

    assert.ok(
      Math.abs(
        sagittarius.diameter.value / (sagittarius.distance.value * halfLight) -
          1
      ) < 1e-3,
      `Sagittarius: ${sagittarius.diameter.value} ly`
    );
  });

  test('have a black hole of their measured mass, its radius 2GM/c², at the centre', () => {
    // GRAVITY Collaboration 2024 for Sagittarius A*, Bender et al. 2005 for
    // M31*, the EHT 2019 for M87* and Cappellari et al. 2009 for Centaurus A
    const masses: Record<string, number> = {
      'milky-way': 4.2996e6,
      andromeda: 1.4e8,
      m87: 6.5e9,
      'centaurus-a': 5.5e7
    };
    const GM_SUN = STARS.find(({ id }) => id === 'sun')!.mu!;

    for (const { id, name, blackHole } of GALAXIES) {
      assert.equal(blackHole?.mass.value, masses[id], name);

      if (!blackHole) continue;

      assert.equal(blackHole.mass.unit, 'M_sun', name);

      const radius =
        (2 * GM_SUN * blackHole.mass.value) /
        SPEED_OF_LIGHT_M_PER_S ** 2 /
        AU_METERS;

      assert.equal(blackHole.radius.unit, 'au', name);
      assert.ok(
        Math.abs(blackHole.radius.value / radius - 1) < 1e-3,
        `${name}: ${blackHole.radius.value} au against ${radius} au`
      );
      assert.deepEqual(
        [blackHole.x, blackHole.y, blackHole.z],
        [
          { value: 0, unit: 'au' },
          { value: 0, unit: 'au' },
          { value: 0, unit: 'au' }
        ],
        name
      );
    }
  });

  test('have their direction from the Sun, from NED’s right ascension and declination', () => {
    // NED’s J2000 positions, in degrees
    const radec: Record<string, [number, number]> = {
      andromeda: [10.68479292, 41.269065],
      triangulum: [23.46204167, 30.66022222],
      'large-magellanic-cloud': [80.89416667, -69.75611111],
      'small-magellanic-cloud': [13.18666667, -72.82861111],
      'sagittarius-dwarf': [283.83125, -30.545278],
      m87: [187.7059308, 12.39112326],
      'centaurus-a': [201.3650625, -43.01911278]
    };
    // ICRS to galactic (Hipparcos, ESA 1997, Vol. 1, §1.5.3)
    const AG = [
      [-0.0548755604, -0.8734370902, -0.4838350155],
      [0.4941094279, -0.44482963, 0.7469822445],
      [-0.867666149, -0.1980763734, 0.4559837762]
    ];
    const DEG = Math.PI / 180;

    for (const { id, name, direction } of GALAXIES) {
      const position = radec[id];

      if (!position) {
        assert.equal(direction, undefined, `${name}: the Sun is in it`);
        continue;
      }

      const [ra, dec] = position.map((angle) => angle * DEG) as [
        number,
        number
      ];
      const icrs = [
        Math.cos(dec) * Math.cos(ra),
        Math.cos(dec) * Math.sin(ra),
        Math.sin(dec)
      ];
      const [x, y, z] = AG.map((row) =>
        row.reduce((sum, value, index) => sum + value * icrs[index]!, 0)
      ) as [number, number, number];
      const l = (((Math.atan2(y, x) / DEG) % 360) + 360) % 360;
      const b = Math.asin(z) / DEG;

      assert.ok(direction, name);
      assert.ok(Math.abs(direction.l - l) < 1e-4, `${name}: l ${direction.l}`);
      assert.ok(Math.abs(direction.b - b) < 1e-4, `${name}: b ${direction.b}`);
    }
  });

  test('have their disks as measured, turned one way where the near side is known', () => {
    // inclination, receding position angle and near side, in degrees:
    // Corbelli et al. 2010, Kam et al. 2017, Luri et al. 2021 with van der
    // Marel & Kallivayalil 2014, and Di Teodoro et al. 2019
    const disks: Record<string, [number, number, number | undefined]> = {
      andromeda: [77.7, 38, 308],
      triangulum: [54, 201.3, undefined],
      'large-magellanic-cloud': [34.1, 309.9, 39.9],
      'small-magellanic-cloud': [51, 66, undefined]
    };

    for (const { id, name, disk } of GALAXIES) {
      const expected = disks[id];

      if (!expected) {
        assert.equal(disk, undefined, `${name} has no disk to turn`);
        continue;
      }

      const [inclination, positionAngle, nearSide] = expected;

      assert.deepEqual(
        [disk?.inclination, disk?.positionAngle, disk?.nearSide],
        [inclination, positionAngle, nearSide],
        name
      );
      assert.ok(inclination >= 0 && inclination <= 90, name);
      assert.ok(positionAngle >= 0 && positionAngle < 360, name);

      if (nearSide === undefined) continue;

      // The near side is across the minor axis, 90° from the major axis
      const apart = (((nearSide - positionAngle) % 360) + 360) % 360;

      assert.ok(
        Math.abs(apart - 90) < 1e-9 || Math.abs(apart - 270) < 1e-9,
        `${name}: ${apart}°`
      );
    }
  });

  test('have their motion from the Sun, and the Local Group’s across the sky', () => {
    // radial velocity in km/s, and proper motion in mas/yr
    const motions: Record<string, [number, [number, number] | undefined]> = {
      andromeda: [-300, [0.0489, -0.0369]],
      triangulum: [-180, [0.024, 0.003]],
      'large-magellanic-cloud': [262.2, [1.858, 0.385]],
      'small-magellanic-cloud': [145.6, [0.82, -1.21]],
      'sagittarius-dwarf': [142, [-2.69, -1.35]],
      m87: [1284, undefined],
      'centaurus-a': [547, undefined]
    };

    for (const { id, name, motion } of GALAXIES) {
      const expected = motions[id];

      if (!expected) {
        assert.equal(motion, undefined, `${name}: the Sun is in it`);
        continue;
      }

      const [radialVelocity, properMotion] = expected;

      assert.equal(motion?.radialVelocity, radialVelocity, name);
      assert.deepEqual(
        motion?.properMotion,
        properMotion && {
          rightAscension: properMotion[0],
          declination: properMotion[1]
        },
        name
      );
    }
  });

  test('gives M87* the 42 μas ring the EHT imaged, the first black hole seen', () => {
    const m87 = GALAXIES.find(({ id }) => id === 'm87')!;

    assert.ok(
      Math.abs(
        m87.blackHole!.ringDiameter! - (42e-6 / 3600) * (Math.PI / 180)
      ) < 1e-15
    );
  });
});

describe('the Sun in the Milky Way', () => {
  test('is as far from the centre as Sagittarius A*, 8275.9 pc (GRAVITY 2024)', () => {
    const sagittariusA = GALAXIES.find(
      ({ id }) => id === 'milky-way'
    )!.blackHole!;

    assert.deepEqual(SUN_GALACTOCENTRIC_DISTANCE, {
      value: 8275.9,
      unit: 'pc'
    });
    assert.ok(
      Math.abs(
        sagittariusA.distance!.value -
          SUN_GALACTOCENTRIC_DISTANCE.value * LY_PER_PC
      ) < 0.01,
      `${sagittariusA.distance!.value} ly`
    );
  });

  test('is 20.8 pc above its plane (Bennett & Bovy 2019)', () => {
    assert.deepEqual(SUN_HEIGHT_ABOVE_GALACTIC_PLANE, {
      value: 20.8,
      unit: 'pc'
    });
  });

  test('moves as Sagittarius A* seems to, reflected (Reid & Brunthaler 2020)', () => {
    // km/s per kpc·mas/yr
    const K = 4.740470463533348;
    const R0 = SUN_GALACTOCENTRIC_DISTANCE.value / 1000;

    assert.deepEqual(SUN_GALACTOCENTRIC_VELOCITY, {
      frame: 'galactocentric',
      x: 12.9,
      y: 251.51,
      z: 8.56
    });
    // Sagittarius A*: μl = −6.411, μb = −0.219 mas/yr. z differs a little,
    // from the plane's tilt
    assert.ok(Math.abs(SUN_GALACTOCENTRIC_VELOCITY.y - K * 6.411 * R0) < 0.01);
    assert.ok(Math.abs(SUN_GALACTOCENTRIC_VELOCITY.z - K * 0.219 * R0) < 0.05);
    // Its angular speed, 30.32 ± 0.27 km/s/kpc (Reid et al. 2019)
    assert.ok(Math.abs(SUN_GALACTOCENTRIC_VELOCITY.y / R0 - 30.32) < 0.27);
  });

  test('can’t be changed', () => {
    assert.ok(Object.isFrozen(SUN_GALACTOCENTRIC_DISTANCE));
    assert.ok(Object.isFrozen(SUN_HEIGHT_ABOVE_GALACTIC_PLANE));
    assert.ok(Object.isFrozen(SUN_GALACTOCENTRIC_VELOCITY));
  });
});

describe('ASTEROID_BELTS', () => {
  test('have unique names, ordered radii and valid opacity', () => {
    assertUnique(
      'ASTEROID_BELTS',
      ASTEROID_BELTS.map((belt) => belt.name)
    );

    for (const belt of ASTEROID_BELTS) {
      const { innerRadius, outerRadius } = belt;

      assert.equal(innerRadius.unit, 'au', `${belt.name}.innerRadius`);
      assert.equal(outerRadius.unit, innerRadius.unit, `${belt.name} radii`);
      assert.ok(innerRadius.value > 0, `${belt.name}.innerRadius`);
      assert.ok(innerRadius.value < outerRadius.value, `${belt.name} radii`);

      const { color = '', opacity = -1, density = -1 } = belt.display ?? {};

      assert.ok(opacity >= 0 && opacity <= 1, `${belt.name}.display.opacity`);
      assert.ok(density >= 0, `${belt.name}.display.density`);
      assert.match(color, COLOR, `${belt.name}.display.color`);
    }
  });
});

// IAU WGCCRE 2015 (Archinal et al. 2018), Tables 4 and 5
describe('reference ellipsoids', () => {
  const withEllipsoid = [...PLANETS, ...MOONS].filter((body) => body.ellipsoid);

  test('cover the planets, Pluto and the IAU’s large moons', () => {
    assert.deepEqual(withEllipsoid.map((body) => body.id).sort(), [
      'callisto',
      'charon',
      'deimos',
      'dione',
      'earth',
      'enceladus',
      'europa',
      'ganymede',
      'io',
      'jupiter',
      'mars',
      'mercury',
      'mimas',
      'moon',
      'neptune',
      'phobos',
      'pluto',
      'saturn',
      'tethys',
      'titan',
      'uranus',
      'venus'
    ]);
  });

  test('order the axes a >= b >= c > 0, in km', () => {
    for (const { name, ellipsoid } of withEllipsoid) {
      const a = ellipsoid!.equatorialRadius;
      const b = ellipsoid!.alongOrbitRadius ?? a;
      const c = ellipsoid!.polarRadius;

      for (const r of [a, b, c]) assert.equal(r.unit, 'km', name);

      assert.ok(a.value >= b.value && b.value >= c.value && c.value > 0, name);
    }
  });

  test('put the mean radius between the polar and equatorial radii', () => {
    for (const { name, radius, ellipsoid } of withEllipsoid) {
      const a = ellipsoid!.equatorialRadius.value;
      const c = ellipsoid!.polarRadius.value;

      assert.ok(
        radius.value >= c && radius.value <= a,
        `${name}: ${radius.value} km outside ${c}–${a} km`
      );
    }
  });

  test('use the IAU mean radii', () => {
    const iau: Record<string, number> = {
      mercury: 2439.4,
      venus: 6051.8,
      earth: 6371.0084,
      mars: 3389.5,
      jupiter: 69_911,
      saturn: 58_232,
      uranus: 25_362,
      neptune: 24_622,
      pluto: 1188.3,
      moon: 1737.4,
      phobos: 11.08,
      deimos: 6.2,
      io: 1821.49,
      europa: 1560.8,
      ganymede: 2631.2,
      callisto: 2410.3,
      enceladus: 252.1,
      titan: 2575,
      triton: 1352.6,
      mimas: 198.2,
      tethys: 531.1,
      dione: 561.4,
      charon: 606
    };

    for (const body of [...PLANETS, ...MOONS])
      if (body.id in iau)
        assert.equal(body.radius.value, iau[body.id], body.name);

    assert.equal(
      [...PLANETS, ...MOONS].filter((body) => body.id in iau).length,
      Object.keys(iau).length
    );
  });

  test('give WGS 84 its defined radius and flattening', () => {
    assert.equal(WGS84.equatorialRadius.value, 6_378_137);
    assert.equal(WGS84.equatorialRadius.unit, 'm');
    assert.equal(WGS84.inverseFlattening, 298.257223563);
    assert.equal(WGS84.polarRadius.value.toFixed(6), '6356752.314245');
    assert.ok(Object.isFrozen(WGS84) && Object.isFrozen(WGS84.polarRadius));
  });

  test('agree with WGS 84 for Earth to within a metre', () => {
    const earth = PLANETS.find((planet) => planet.id === 'earth')!.ellipsoid!;

    assert.ok(
      Math.abs(
        earth.equatorialRadius.value * 1000 - WGS84.equatorialRadius.value
      ) < 1
    );
    assert.ok(
      Math.abs(earth.polarRadius.value * 1000 - WGS84.polarRadius.value) < 1
    );
  });
});

// The bodies the IAU gives a rotation model for, from the 2015 report and, for
// Earth and the Moon, the 2009 one. Ceres, Pluto, Charon and the asteroids use
// the right-hand rule's positive pole, the others the north one
const IAU_POSITIVE_POLE = [
  'ceres',
  'pluto',
  'charon',
  '4-vesta',
  '433-eros',
  '2-pallas',
  '511-davida',
  '52-europa',
  '25143-itokawa',
  '21-lutetia',
  '243-ida',
  '951-gaspra',
  '2867-steins'
];
const IAU_NORTH_POLE = [
  'sun',
  'mercury',
  'venus',
  'earth',
  'mars',
  'jupiter',
  'saturn',
  'uranus',
  'neptune',
  ...Object.keys(IAU_ROTATION_RATE).filter(
    (id) =>
      ![
        'mercury',
        'venus',
        'mars',
        'jupiter',
        'saturn',
        'uranus',
        'neptune',
        'ceres',
        'pluto',
        'charon'
      ].includes(id)
  )
];
const ROTATING = [...PLANETS, ...MOONS, ...STARS, ...ASTEROIDS, ...COMETS];
const MODELLED = ROTATING.filter(({ rotation }) => rotation?.iau);
const RAD = Math.PI / 180;
// The pole's right ascension and declination, and the prime meridian, in
// degrees, `d` days from J2000
const orient = (model: IauRotationModelInterface, d: number) => {
  const T = d / 36_525;
  const sum = (
    terms: readonly IauPeriodicTermInterface[] | undefined,
    f: (angle: number) => number
  ) =>
    (terms ?? []).reduce(
      (total, { amplitude, phase, rate, acceleration = 0 }) =>
        total + amplitude * f((phase + rate * T + acceleration * T * T) * RAD),
      0
    );

  return [
    model.rightAscension +
      model.rightAscensionRate * T +
      sum(model.rightAscensionTerms, Math.sin),
    model.declination +
      model.declinationRate * T +
      sum(model.declinationTerms, Math.cos),
    model.primeMeridian +
      model.primeMeridianRate * d +
      (model.primeMeridianAcceleration ?? 0) * d * d +
      sum(model.primeMeridianTerms, Math.sin)
  ] as const;
};
const unit = (rightAscension: number, declination: number) => [
  Math.cos(declination * RAD) * Math.cos(rightAscension * RAD),
  Math.cos(declination * RAD) * Math.sin(rightAscension * RAD),
  Math.sin(declination * RAD)
];
const angleBetween = (a: number[], b: number[]) =>
  Math.acos(
    Math.max(-1, Math.min(1, a[0]! * b[0]! + a[1]! * b[1]! + a[2]! * b[2]!))
  ) / RAD;
const degreesApart = (a: number, b: number) =>
  Math.abs(((((a - b) % 360) + 540) % 360) - 180);

describe('IAU rotation models', () => {
  test('give a model to every body the IAU covers, and to no other', () => {
    assert.deepEqual(
      MODELLED.map(({ id }) => id).sort(),
      [...IAU_POSITIVE_POLE, ...IAU_NORTH_POLE].sort()
    );
  });

  test('use the positive pole for the dwarf planets, Charon and the asteroids, and the north pole for the rest', () => {
    for (const { id, name, rotation } of MODELLED)
      assert.equal(
        rotation!.iau!.pole,
        IAU_POSITIVE_POLE.includes(id) ? 'positive' : 'north',
        name
      );
  });

  test('turn the prime meridian at the rate the period comes from', () => {
    const rates: Record<string, number> = {
      ...IAU_ROTATION_RATE,
      ...SMALL_BODY_IAU_RATE,
      earth: 360.9856235,
      // Its period is Lamy et al.'s 6.04681 h, the IAU's rate a rounded 6.05 h
      '2867-steins': 1428.09917
    };

    for (const { id, name, rotation } of MODELLED)
      assert.equal(rotation!.iau!.primeMeridianRate, rates[id], name);
  });

  test('turn backwards under the north pole only for Venus, Uranus, its moons and Triton, and never under the positive pole', () => {
    const backwards = MODELLED.filter(
      ({ rotation }) => rotation!.iau!.primeMeridianRate < 0
    ).map(({ id }) => id);
    const uranian = MOONS.filter(({ parent }) => parent === 'uranus').map(
      ({ id }) => id
    );

    assert.deepEqual(
      backwards.sort(),
      ['venus', 'uranus', 'triton', ...uranian].sort()
    );

    for (const { name, rotation } of MODELLED)
      if (rotation!.iau!.primeMeridianRate < 0)
        assert.equal(rotation!.iau!.pole, 'north', name);
  });

  test('keep every periodic term non-zero, and an acceleration only on Phobos’s M5', () => {
    for (const { id, name, rotation } of MODELLED) {
      const { rightAscensionTerms, declinationTerms, primeMeridianTerms } =
        rotation!.iau!;

      for (const term of [
        ...(rightAscensionTerms ?? []),
        ...(declinationTerms ?? []),
        ...(primeMeridianTerms ?? [])
      ]) {
        assert.ok(term.amplitude !== 0, name);
        assert.ok(
          [term.amplitude, term.phase, term.rate].every(Number.isFinite),
          name
        );
        assert.equal(
          term.acceleration !== undefined,
          id === 'phobos' && term.phase === 189.6327156,
          name
        );
      }
    }
  });

  test('match the reports, with the 2019 correction for Phobos', () => {
    const iau = (id: string) =>
      MODELLED.find((body) => body.id === id)!.rotation!.iau!;

    assert.deepEqual(iau('saturn'), {
      pole: 'north',
      rightAscension: 40.589,
      rightAscensionRate: -0.036,
      declination: 83.537,
      declinationRate: -0.004,
      primeMeridian: 38.9,
      primeMeridianRate: 810.7939024
    });
    // W0 35.18774440 and −1.143 sin M5, not the 2015 report's 34.9964842535 and +1.143
    assert.equal(iau('phobos').primeMeridian, 35.1877444);
    assert.deepEqual(iau('phobos').primeMeridianTerms![4], {
      amplitude: -1.143,
      phase: 189.6327156,
      rate: 41_215_158.1842005,
      acceleration: 12.711923222
    });
    // W0 = 180° − the 2009 report's, for the positive pole (the 2011 erratum)
    assert.equal(iau('pluto').primeMeridian, 302.695);
    assert.equal(iau('charon').primeMeridian, 122.695);
    // 90° off in the reports before 2015
    assert.equal(iau('243-ida').declination, -87.12);
    // The 2009 report's, which the 2015 report dropped
    assert.equal(iau('moon').primeMeridianAcceleration, -1.4e-12);
    assert.equal(iau('earth').declinationRate, -0.557);
  });

  test('point the pole and prime meridian where NASA NAIF’s SPICE puts them', () => {
    // bodeul with pck00011.tpc: right ascension, declination and W in degrees,
    // at J2000 and 9500 days later
    const spice: Record<string, [number, number, number, number][]> = {
      mars: [
        [0, 317.680854, 52.886439, 176.63206],
        [9500, 317.653188, 52.870358, 50.464849]
      ],
      neptune: [
        [0, 299.333739, 42.950359, 249.996008],
        [9500, 299.499045, 42.960163, 277.751805]
      ],
      moon: [
        [0, 266.857733, 65.641103, 41.195264],
        [9500, 271.332793, 67.996641, 292.489009]
      ],
      phobos: [
        [0, 318.012874, 53.945409, 35.107352],
        [9500, 317.334354, 51.820027, 21.486211]
      ],
      triton: [
        [0, 298.450983, 20.302361, 297.017804],
        [9500, 304.176011, 20.639677, 109.926912]
      ],
      mimas: [
        [0, 41.275122, 85.048425, 3.749588],
        [9500, 49.80673, 82.390418, 67.804811]
      ],
      jupiter: [
        [0, 268.057204, 64.49581, 284.95],
        [9500, 268.057703, 64.49669, 96.95]
      ]
    };

    for (const [id, epochs] of Object.entries(spice)) {
      const model = MODELLED.find((body) => body.id === id)!.rotation!.iau!;

      for (const [d, rightAscension, declination, W] of epochs) {
        const [a, delta, w] = orient(model, d);

        assert.ok(degreesApart(a, rightAscension) < 1e-6, `${id} α at ${d}`);
        assert.ok(Math.abs(delta - declination) < 1e-6, `${id} δ at ${d}`);
        assert.ok(degreesApart(w, W) < 1e-6, `${id} W at ${d}`);
      }
    }
  });

  test('tilt the planets and Pluto as their IAU pole and orbit do, to 0.01°', () => {
    // The J2000 ecliptic's obliquity, from the ecliptic to the ICRF
    const epsilon = 23.43928 * RAD;
    const tilted = PLANETS.filter(({ rotation }) => rotation?.obliquity);

    assert.deepEqual(
      tilted.map(({ id }) => id),
      [
        'mercury',
        'venus',
        'earth',
        'mars',
        'jupiter',
        'saturn',
        'uranus',
        'neptune',
        'pluto'
      ]
    );

    for (const { name, orbit, rotation } of tilted) {
      const { i, om } = orbit!;
      const [a, delta] = orient(rotation!.iau!, 0);
      const spin = unit(a, delta).map(
        (value) => Math.sign(rotation!.iau!.primeMeridianRate) * value
      );
      const [x, y, z] = [
        Math.sin(i! * RAD) * Math.sin(om! * RAD),
        -Math.sin(i! * RAD) * Math.cos(om! * RAD),
        Math.cos(i! * RAD)
      ];
      const pole = [
        x,
        y * Math.cos(epsilon) - z * Math.sin(epsilon),
        y * Math.sin(epsilon) + z * Math.cos(epsilon)
      ];
      const obliquity = angleBetween(spin, pole);

      assert.ok(
        Math.abs(obliquity - rotation!.obliquity!) < 0.01,
        `${name}: ${rotation!.obliquity}° against ${obliquity}°`
      );
      assert.equal(
        rotation!.obliquity! > 90,
        rotation!.retrograde === true,
        name
      );
    }
  });

  test('tilt the Moon by NASA’s mean 6.68°, and no other moon', () => {
    assert.deepEqual(
      MOONS.filter(({ rotation }) => rotation?.obliquity !== undefined).map(
        ({ id, rotation }) => [id, rotation!.obliquity]
      ),
      [['moon', 6.68]]
    );
  });
});

// The Sun's G·M in au³/d², as JPL Horizons uses for heliocentric elements
const SUN_GM_AU3_PER_D2 = 2.959122082841195e-4;
const KM_PER_AU = AU_METERS / 1000;

describe('INTERSTELLAR_OBJECTS', () => {
  test('hold 1I, 2I and 3I, with the Minor Planet Center’s designations', () => {
    assert.deepEqual(
      INTERSTELLAR_OBJECTS.map(({ id, designation }) => [id, designation]),
      [
        ['1i-oumuamua', '1I/2017 U1'],
        ['2i-borisov', '2I/2019 Q4'],
        ['3i-atlas', '3I/2025 N1']
      ]
    );
  });

  test('call the ones with a coma interstellar comets', () => {
    for (const { id, type, category } of INTERSTELLAR_OBJECTS) {
      assert.equal(category, 'interstellar object', id);
      assert.equal(
        type,
        id === '1i-oumuamua' ? 'interstellar object' : 'interstellar comet',
        id
      );
    }
  });

  test('give every orbit e > 1, a negative a, and q = a(1 − e)', () => {
    for (const { name, orbit } of INTERSTELLAR_OBJECTS) {
      assert.ok(orbit.e > 1, name);
      assert.equal(orbit.a.unit, 'au', name);
      assert.ok(orbit.a.value < 0, name);
      assert.ok(
        Math.abs(orbit.q.value - orbit.a.value * (1 - orbit.e)) < 1e-9,
        `${name}: q ${orbit.q.value} against ${orbit.a.value * (1 - orbit.e)}`
      );
      assert.deepEqual(orbit.frame, { plane: 'ecliptic' }, name);
      assert.equal(orbit.retrograde === true, orbit.i > 90, name);
    }
  });

  test('put J2000 on the way in, within the asymptotes', () => {
    for (const { name, orbit } of INTERSTELLAR_OBJECTS) {
      const asymptote = Math.acos(-1 / orbit.e);

      assert.ok(orbit.angle < 0 && orbit.angle > -asymptote, name);
    }
  });

  test('pass perihelion when the J2000 true anomaly says, by M = e sinh F − F', () => {
    for (const { name, orbit } of INTERSTELLAR_OBJECTS) {
      const { e, angle } = orbit;
      const F =
        2 * Math.atanh(Math.sqrt((e - 1) / (e + 1)) * Math.tan(angle / 2));
      const M = e * Math.sinh(F) - F;
      const n = Math.sqrt(SUN_GM_AU3_PER_D2 / (-orbit.a.value) ** 3);
      // Days from perihelion to J2000 in TT, negative: the UTC clock added
      // five leap seconds in between, from the end of 2005 to the end of 2016
      const days = (+J2000_UTC - +orbit.periapsisTime - 5000) / 86_400_000;

      assert.ok(
        Math.abs(M / n - days) * 86_400 < 1,
        `${name}: ${M / n} d against ${days} d`
      );
    }
  });

  test('come in at about the speed the orbit gives, √(−μ/a)', () => {
    // excessSpeed is from the orbit around the barycentre, before the planets
    // and outgassing pulled: ʻOumuamua's differs most, by 0.1 km/s
    for (const { name, orbit } of INTERSTELLAR_OBJECTS) {
      const speed =
        (Math.sqrt(SUN_GM_AU3_PER_D2 / -orbit.a.value) * KM_PER_AU) / 86_400;

      assert.ok(
        Math.abs(speed - orbit.excessSpeed.value) < 0.15,
        `${name}: ${orbit.excessSpeed.value} km/s against ${speed} km/s`
      );
    }
  });

  test('match the published speeds and sizes', () => {
    const [oumuamua, borisov, atlas] = INTERSTELLAR_OBJECTS;

    // Bailer-Jones et al. 2018 and 2020, Seligman et al. 2025
    assert.deepEqual(oumuamua!.orbit.excessSpeed, {
      value: 26.39,
      unit: 'km/s'
    });
    assert.deepEqual(borisov!.orbit.excessSpeed, {
      value: 32.28,
      unit: 'km/s'
    });
    assert.ok(Math.abs(atlas!.orbit.excessSpeed.value - 57.942) < 0.049);
    // Trilling et al. 2018, Jewitt et al. 2020, Hui et al. 2026
    assert.deepEqual(
      INTERSTELLAR_OBJECTS.map(({ radius }) => radius),
      [
        { value: 0.07, unit: 'km' },
        { value: 0.4, unit: 'km' },
        { value: 1.3, unit: 'km' }
      ]
    );
    assert.deepEqual(oumuamua!.rotation, {
      period: { value: 8.67, unit: 'h' },
      tumbling: true
    });
    assert.ok(!borisov!.rotation && !atlas!.rotation);
  });

  test('have a positive drawing size', () => {
    for (const { name, display } of INTERSTELLAR_OBJECTS)
      assert.ok((display?.size ?? 0) > 0, name);
  });

  test('have JPL’s SPK-IDs, and were found on their one pass, ʻOumuamua on its way out', () => {
    const DAY_MS = SECONDS_PER_DAY * 1000;

    assert.deepEqual(
      INTERSTELLAR_OBJECTS.map(
        ({ observations }) => observations?.identifiers?.spkId
      ),
      [50788063, 1003639, 1004083]
    );

    for (const { id, name, orbit, observations } of INTERSTELLAR_OBJECTS) {
      const found = observations!.discovery!.date!.getTime();
      const perihelion = orbit.periapsisTime!.getTime();

      // ʻOumuamua 40 days after perihelion, the comets 100 and 120 days before
      assert.equal(found > perihelion, id === '1i-oumuamua', name);
      assert.ok(Math.abs(found - perihelion) < 125 * DAY_MS, name);
      assert.match(
        observations!.discovery!.facility!,
        /\([A-Z0-9]\d\d\)$/,
        name
      );
    }
  });

  test('carry JPL’s orbit solution, with A1, A2 and A3 in au/d²', () => {
    for (const { name, observations } of INTERSTELLAR_OBJECTS) {
      const solution = observations!.orbitSolution!;
      const { a1, a2, a3 } = solution.nonGravitational!;

      assert.equal(solution.source?.catalog, 'JPL SBDB', name);
      assert.equal(solution.epoch?.timeScale, 'TDB', name);
      assert.ok(solution.firstObservation! < solution.lastObservation!, name);
      // The arc runs from the first observation to the last, in days
      assert.equal(
        solution.observationArc!.value,
        (solution.lastObservation!.getTime() -
          solution.firstObservation!.getTime()) /
          (SECONDS_PER_DAY * 1000),
        name
      );

      for (const term of [a1, a2, a3]) {
        assert.equal(term?.unit, 'au/d2', name);
        assert.ok(term!.uncertainty!.plus > 0, name);
      }
    }
  });

  test('give ʻOumuamua’s push, its A1 in m/s²', () => {
    const { observations } = INTERSTELLAR_OBJECTS[0]!;
    const a1 = observations!.orbitSolution!.nonGravitational!.a1!;
    const push = observations!.anomalousAcceleration!;
    const perDaySquared = AU_METERS / SECONDS_PER_DAY ** 2;

    assert.equal(push.unit, 'm/s2');
    assert.ok(Math.abs(push.value / (a1.value * perDaySquared) - 1) < 1e-5);
    assert.ok(
      Math.abs(
        push.uncertainty!.plus / (a1.uncertainty!.plus * perDaySquared) - 1
      ) < 1e-4
    );
  });

  test('came from their radiants, along the orbit’s incoming asymptote (within 0.2°)', () => {
    // The J2000 ecliptic's tilt to the ICRS equator, as JPL's ecliptic frame
    const obliquity = ((84381.448 / 3600) * Math.PI) / 180;
    const rad = (degrees: number) => (degrees * Math.PI) / 180;

    for (const { name, orbit, observations } of INTERSTELLAR_OBJECTS) {
      const [i, om] = [rad(orbit.i), rad(orbit.om)];
      // Where the hyperbola starts, its true anomaly −arccos(−1/e)
      const u = rad(orbit.w) - Math.acos(-1 / orbit.e);
      const x =
        Math.cos(om) * Math.cos(u) - Math.sin(om) * Math.sin(u) * Math.cos(i);
      const y =
        Math.sin(om) * Math.cos(u) + Math.cos(om) * Math.sin(u) * Math.cos(i);
      const z = Math.sin(u) * Math.sin(i);
      const asymptote = [
        x,
        y * Math.cos(obliquity) - z * Math.sin(obliquity),
        y * Math.sin(obliquity) + z * Math.cos(obliquity)
      ];
      const { rightAscension, declination } = observations!.incomingRadiant!;
      const radiant = [
        Math.cos(rad(declination)) * Math.cos(rad(rightAscension)),
        Math.cos(rad(declination)) * Math.sin(rad(rightAscension)),
        Math.sin(rad(declination))
      ];
      const cos = asymptote.reduce(
        (sum, value, k) => sum + value * radiant[k]!,
        0
      );

      assert.ok(Math.acos(Math.min(1, cos)) < rad(0.2), name);
    }
  });
});

describe('rings', () => {
  const RINGED = PLANETS.filter(({ observations }) => observations?.rings);
  const ringsOf = (id: string) =>
    PLANETS.find((planet) => planet.id === id)!.observations!.rings!;

  test("start the Cassini Division and Huygens Gap at the B ring's edge", () => {
    const { rings, gaps = [] } = ringsOf('saturn');
    const edge = (list: typeof rings, name: string) =>
      list.find((feature) => feature.name === name)!;
    const b = edge(rings, 'B');
    const a = edge(rings, 'A');
    const cassini = edge(gaps, 'Cassini Division');

    assert.equal(cassini.innerRadius.value, b.outerRadius.value);
    assert.equal(cassini.outerRadius.value, a.innerRadius.value);
    assert.equal(
      edge(gaps, 'Huygens Gap').innerRadius.value,
      b.outerRadius.value
    );
  });

  test('belong to Jupiter, Saturn, Uranus and Neptune', () => {
    assert.deepEqual(
      RINGED.map(({ id }) => id),
      ['jupiter', 'saturn', 'uranus', 'neptune']
    );
  });

  test('run from the inside out, outside the planet, in km', () => {
    for (const { name, ellipsoid, observations } of RINGED) {
      const { rings, gaps = [] } = observations!.rings!;
      const equator = ellipsoid!.equatorialRadius.value;
      const outermost = Math.max(...rings.map((r) => r.outerRadius.value));

      assert.ok(rings.length > 0, name);
      assertUnique(`${name}'s rings`, [
        ...rings.map((r) => r.name),
        ...gaps.map((g) => g.name)
      ]);

      for (const list of [rings, gaps])
        for (const [i, { name: ring, innerRadius, outerRadius }] of [
          ...list.entries()
        ]) {
          assert.equal(innerRadius.unit, 'km', `${name} ${ring}`);
          assert.equal(outerRadius.unit, 'km', `${name} ${ring}`);
          assert.ok(innerRadius.value > equator, `${name} ${ring}`);
          assert.ok(innerRadius.value < outerRadius.value, `${name} ${ring}`);
          assert.ok(outerRadius.value <= outermost, `${name} ${ring}`);
          assert.ok(
            i === 0 || list[i - 1].innerRadius.value <= innerRadius.value,
            `${name} ${ring} is in order`
          );
        }
    }
  });

  test('credit every value to the PDS Rings Node or NASA NSSDCA', () => {
    for (const { name, observations } of RINGED) {
      const { rings, gaps = [] } = observations!.rings!;

      for (const feature of [...rings, ...gaps])
        for (const value of Object.values(feature))
          if (typeof value === 'object') {
            assert.match(value.source.catalog, /^(PDS|NSSDCA)$/, name);
            assert.match(value.source.url, /^https:\/\//, name);
          }
    }
  });

  test('give a range’s middle, and the range in its note', () => {
    const c = ringsOf('saturn').rings.find((r) => r.name === 'C')!;
    const epsilon = ringsOf('uranus').rings.find((r) => r.name === 'ε')!;

    assert.equal(c.normalOpticalDepth?.value, 0.2);
    assert.equal(c.normalOpticalDepth?.provenance, 'derived');
    assert.match(c.normalOpticalDepth?.note ?? '', /0\.05 to 0\.35/);
    assert.deepEqual(c.thickness, {
      value: 5,
      unit: 'm',
      source: {
        catalog: 'NSSDCA',
        url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/satringfact.html'
      }
    });
    // 51 149 km across, 20 to 96 km wide: 29 km either side
    assert.equal(epsilon.innerRadius.value, 51_120);
    assert.equal(epsilon.outerRadius.value, 51_178);
    assert.equal(epsilon.innerRadius.provenance, 'derived');
  });

  test('name only shepherds that orbit the planet, and every moon that feeds a ring', () => {
    for (const { id, observations } of RINGED)
      for (const shepherd of observations!.rings!.shepherdIds ?? [])
        assert.equal(NODE_BY_ID.get(shepherd)?.parent, id, shepherd);

    const sources = MOONS.filter(
      ({ observations }) => observations?.ringInteraction === 'source'
    );

    assert.deepEqual(sources.map(({ id }) => id).sort(), [
      'amalthea',
      'enceladus',
      'metis',
      'phoebe',
      'thebe'
    ]);

    for (const moon of sources)
      assert.ok(ringsOf(moon.parent).shepherdIds?.includes(moon.id), moon.id);
  });
});

describe('star observations', () => {
  // SIMBAD lists Spica as one star, so Spica B has only its letter
  const MEASURED = STARS.filter(
    ({ id, parent }) =>
      !['sun', 'spica-b'].includes(id) && parent !== 'sagittarius-a-star'
  );

  test('split every star’s type into its parts', () => {
    for (const { id, type, observations } of STARS) {
      const classification = observations!.spectralClassification!;

      assert.equal(classification.raw, type, id);
      assert.ok(type.startsWith(classification.spectralClass!), id);
    }
  });

  test('give every star but the Sun and the S-stars SIMBAD’s identifiers, unique', () => {
    for (const field of ['hip', 'hd', 'gaiaDr3', 'gaiaDr4'] as const)
      assertUnique(
        field,
        MEASURED.flatMap(({ observations }) =>
          observations?.identifiers?.[field] === undefined
            ? []
            : [String(observations.identifiers[field])]
        )
      );

    const spicaB = STARS.find(({ id }) => id === 'spica-b')!.observations!;

    assert.equal(spicaB.component, 'B');
    assert.equal(spicaB.identifiers ?? spicaB.astrometry, undefined);

    for (const { id, observations } of MEASURED) {
      const { hip, gaiaDr3 } = observations!.identifiers!;

      assert.ok(hip !== undefined || gaiaDr3 !== undefined, id);
    }
  });

  test('measure their parallax and proper motion, with error bars, in mas', () => {
    for (const { id, observations } of MEASURED) {
      const { direction, parallax, properMotion } = observations!.astrometry!;

      assert.ok(
        direction.rightAscension >= 0 && direction.rightAscension < 360,
        id
      );
      assert.ok(Math.abs(direction.declination) <= 90, id);
      assert.equal(parallax!.unit, 'mas', id);
      assert.ok(parallax!.value > parallax!.uncertainty!.plus, id);
      assert.ok(properMotion!.uncertainty!.rightAscension.plus > 0, id);
      assert.ok(properMotion!.uncertainty!.declination.plus > 0, id);
      assert.match(
        parallax!.source!.catalog,
        /^(Hipparcos|Gaia DR[34]|SIMBAD)$/,
        id
      );

      // A Gaia value needs that release's source ID: DR4 renumbers some stars
      if (parallax!.source!.catalog === 'Gaia DR4')
        assert.ok(observations!.identifiers!.gaiaDr4, id);

      if (parallax!.source!.catalog === 'Gaia DR3')
        assert.ok(observations!.identifiers!.gaiaDr3, id);
    }
  });

  test('put Proxima Centauri nearest, and Barnard’s Star fastest across the sky', () => {
    const by = (rank: (star: StarInterface) => number) =>
      [...MEASURED].sort((a, b) => rank(b) - rank(a))[0]!.id;
    const motion = ({ observations }: StarInterface) =>
      Math.hypot(
        observations!.astrometry!.properMotion!.rightAscension,
        observations!.astrometry!.properMotion!.declination
      );

    assert.equal(
      by(({ observations }) => observations!.astrometry!.parallax!.value),
      'proxima-centauri'
    );
    assert.equal(by(motion), 'barnards-star');
    // 10.40″ a year at Gaia DR4's epoch, J2017.5
    assert.equal(
      (
        motion(MEASURED.find(({ id }) => id === 'barnards-star')!) / 1000
      ).toFixed(2),
      '10.40'
    );
  });
  test('give the Sun the IAU’s nominal temperature, luminosity and gravity', () => {
    const sun = STARS.find(({ id }) => id === 'sun')!.observations!;
    // log g from the nominal GM☉ over the nominal radius, 695 700 km, in cgs
    const logG = Math.log10(
      (SOLAR_GM_NOMINAL_M3_PER_S2 / 695_700_000 ** 2) * 100
    );

    assert.equal(
      sun.effectiveTemperature!.value,
      SOLAR_EFFECTIVE_TEMPERATURE_NOMINAL_K
    );
    assert.deepEqual(
      [sun.luminosity!.value, sun.luminosity!.unit],
      [1, 'L_sun']
    );
    assert.equal(sun.logSurfaceGravity!.value, Number(logG.toFixed(3)));
    assert.equal(sun.metallicity!.value, 0);
  });

  test('give every star a temperature and, but Polaris, a luminosity, each from a paper’s DOI', () => {
    for (const { id, observations } of STARS) {
      const {
        effectiveTemperature,
        gravityDarkening,
        luminosity,
        logSurfaceGravity,
        metallicity
      } = observations!;

      assert.ok(effectiveTemperature ?? gravityDarkening, id);
      assert.equal(luminosity === undefined, id === 'polaris', id);

      for (const value of [
        effectiveTemperature,
        gravityDarkening?.pole,
        gravityDarkening?.equator,
        luminosity,
        logSurfaceGravity,
        metallicity
      ]) {
        if (!value) continue;

        assert.match(value.source!.reference!, /^10\.\d{4,}\//, id);
        assert.ok(!('unit' in value) || value.unit !== undefined, id);
      }
    }
  });

  test('meet L = (R/R☉)² (T/T☉)⁴ with each star’s radius', () => {
    for (const { id, parent, radius, observations } of STARS) {
      const { effectiveTemperature, luminosity } = observations!;

      if (!effectiveTemperature || !luminosity) continue;

      const stefanBoltzmann =
        (radius.value / 695_700) ** 2 *
        (effectiveTemperature.value / SOLAR_EFFECTIVE_TEMPERATURE_NOMINAL_K) **
          4;
      // The S-stars' radii aren't from Habibi et al., whose luminosities
      // are good to about 0.2 dex
      const tolerance = parent === 'sagittarius-a-star' ? 0.15 : 0.05;

      assert.ok(
        Math.abs(Math.log10(stefanBoltzmann / luminosity.value)) < tolerance,
        `${id}: ${stefanBoltzmann} vs ${luminosity.value} L☉`
      );
    }
  });

  test('convert a luminosity given as log L, error bars and all', () => {
    const vega = STARS.find(({ id }) => id === 'vega')!.observations!;
    const { value, uncertainty, provenance } = vega.luminosity!;

    // log L/L☉ = 1.6034 ± 0.0049 (Yoon et al. 2010)
    assert.ok(Math.abs(value / 10 ** 1.6034 - 1) < 1e-3);
    assert.ok(
      Math.abs(uncertainty!.plus / (10 ** 1.6083 - 10 ** 1.6034) - 1) < 0.02
    );
    assert.ok(
      Math.abs(uncertainty!.minus / (10 ** 1.6034 - 10 ** 1.5985) - 1) < 0.02
    );
    assert.equal(provenance, 'derived');
  });
  test('give the Sun the heliosphere the Voyagers crossed, nose first', () => {
    const sun = STARS.find(({ id }) => id === 'sun')!;
    const { astropause, upwind, crossings } = sun.observations!.astrosphere!;
    const rad = (degrees: number) => (degrees * Math.PI) / 180;
    // The angle between two ecliptic directions, in degrees
    const apart = (
      a: { eclipticLongitude: number; eclipticLatitude: number },
      b: { eclipticLongitude: number; eclipticLatitude: number }
    ) =>
      (Math.acos(
        Math.sin(rad(a.eclipticLatitude)) * Math.sin(rad(b.eclipticLatitude)) +
          Math.cos(rad(a.eclipticLatitude)) *
            Math.cos(rad(b.eclipticLatitude)) *
            Math.cos(rad(a.eclipticLongitude - b.eclipticLongitude))
      ) *
        180) /
      Math.PI;

    // Blunt upwind, drawn out downwind
    assert.ok(astropause!.nose!.value < astropause!.flank!.value);
    assert.ok(astropause!.flank!.value < astropause!.tail!.value);
    assert.equal(astropause!.tail!.limit, 'lower');

    assert.deepEqual(
      crossings!.map(({ probeId, boundary }) => `${probeId} ${boundary}`),
      [
        'voyager-1 termination shock',
        'voyager-2 termination shock',
        'voyager-1 astropause',
        'voyager-2 astropause'
      ]
    );

    for (const [i, crossing] of crossings!.entries()) {
      assert.equal(crossing.distance.unit, 'au');
      assert.match(crossing.distance.source!.reference!, /^10\./);
      // Both Voyagers head out within 60° of the nose
      assert.ok(apart(crossing.direction!, upwind!) < 60, crossing.probeId);
      assert.ok(i === 0 || crossings![i - 1]!.date < crossing.date);
    }

    for (const probeId of ['voyager-1', 'voyager-2']) {
      const [shock, pause] = crossings!.filter(
        (crossing) => crossing.probeId === probeId
      );

      assert.ok(shock!.distance.value < pause!.distance.value, probeId);
    }

    // Hidden until a renderer offers to show it
    assert.equal(sun.display!.astrosphere!.visibleByDefault, undefined);
  });
});

describe('ring display', () => {
  test('draws the rings only around the planets that have them', () => {
    for (const { id, display, observations } of PLANETS)
      assert.equal(
        display?.rings !== undefined,
        observations?.rings !== undefined,
        id
      );
  });

  test('makes them as opaque as their densest ring, 1 − e^−τ', () => {
    for (const { id, display, observations } of PLANETS) {
      if (!observations?.rings) continue;

      const tau = Math.max(
        ...observations.rings.rings.map(
          ({ normalOpticalDepth }) => normalOpticalDepth?.value ?? 0
        )
      );

      assert.equal(
        display!.rings!.opacity,
        Number((1 - Math.exp(-tau)).toPrecision(2)),
        id
      );
      assert.match(display!.rings!.color, /^#[0-9a-f]{6}$/, id);
    }
  });

  test('says why each ring colour and opacity is what it is', () => {
    for (const { id, display, observations } of PLANETS) {
      if (!observations?.rings) continue;

      const why = new Map(
        display!.derivation!.map(({ property, basis }) => [property, basis])
      );

      assert.equal(why.get('rings.opacity'), 'derived', id);
      // Only Saturn's rings have a true-colour image to take a colour from
      assert.equal(
        why.get('rings.color'),
        id === 'saturn' ? 'imagery' : 'assumed',
        id
      );
      assert.equal(display!.rings!.shadows, id === 'saturn' || undefined, id);
    }
  });
});

describe('masses and speeds', () => {
  test('give every star’s and black hole’s mass in M☉, and the excess speeds in km/s', () => {
    for (const { name, mass } of STARS)
      if (mass) {
        assert.equal(mass.unit, 'M_sun', name);
        assert.ok(mass.value > 0, name);
      }

    for (const { name, blackHole } of GALAXIES)
      if (blackHole) assert.equal(blackHole.mass.unit, 'M_sun', name);

    for (const { name, orbit } of INTERSTELLAR_OBJECTS)
      assert.equal(orbit.excessSpeed.unit, 'km/s', name);
  });
});

describe('the datasets apart from their observations', () => {
  test('carry no observations, and draw with nothing but hints', () => {
    for (const [label, bodies] of Object.entries({
      STARS: STAR_BODIES,
      PLANETS: PLANET_BODIES,
      MOONS: MOON_BODIES,
      INTERSTELLAR_OBJECTS: INTERSTELLAR_OBJECT_BODIES
    }))
      for (const body of bodies as readonly {
        id: string;
        observations?: unknown;
        display?: object;
      }[]) {
        assert.equal(body.observations, undefined, `${label} ${body.id}`);

        for (const group of Object.keys(body.display ?? {}))
          assert.ok(
            ['color', 'size', 'opacity', 'density'].includes(group),
            `${label} ${body.id}.display.${group}`
          );
      }
  });
});
