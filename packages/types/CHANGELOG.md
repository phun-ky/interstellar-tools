# Changelog

## [3.2.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%403.1.3...%40interstellar-tools%2Ftypes%403.2.0) (2026-12-16)

### Feature

* **constants:** take Proxima Centauri, Barnard's Star and TRAPPIST-1 astrometry from Gaia DR4 ([4967af1](https://github.com/phun-ky/interstellar-tools/commit/4967af125b7895ea2c479430708fa0e5617a6ae3)), closes [#475](https://github.com/phun-ky/interstellar-tools/issues/475)

## [3.1.3](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%403.1.2...%40interstellar-tools%2Ftypes%403.1.3) (2026-12-01)

### Bug

* **deps:** drop glob-bin, which pins a vulnerable glob (GHSA-qxr8-q827-836c) ([c1c20b5](https://github.com/phun-ky/interstellar-tools/commit/c1c20b583adb4d644b8b0ea8cea3f0ed15db7661))

## [3.1.2](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%403.1.1...%40interstellar-tools%2Ftypes%403.1.2) (2026-11-28)

### Bug

* 🐛 Correct type docs and type stateToElements' p as always given ([3fdd3fc](https://github.com/phun-ky/interstellar-tools/commit/3fdd3fc6d2fdc4039b15581c97add34d2a638805))

## [3.1.1](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%403.1.0...%40interstellar-tools%2Ftypes%403.1.1) (2026-11-27)

### Tasks

* 🤖 bump the minor-and-patch group across 1 directory with 3 updates ([c19c54c](https://github.com/phun-ky/interstellar-tools/commit/c19c54caf7469ae240484c008f6736110b823951))

### Bug

* 🐛 Keep a consistent with e near parabolic orbits, and honour edited elements ([2d7ac3b](https://github.com/phun-ky/interstellar-tools/commit/2d7ac3bc11b7196885d91e89068a7751aae2d38c))

## [3.1.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%403.0.1...%40interstellar-tools%2Ftypes%403.1.0) (2026-11-27)

### Feature

* 🎸 Support parabolic orbits (e = 1) in elementsToState and the state vector tools ([a6d2d8c](https://github.com/phun-ky/interstellar-tools/commit/a6d2d8c24a3e544d075f1174b81e058d986b22dd))

## [3.0.1](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%403.0.0...%40interstellar-tools%2Ftypes%403.0.1) (2026-11-16)

### Bug

* 🐛 publish the sources the source maps point at ([0b2500e](https://github.com/phun-ky/interstellar-tools/commit/0b2500efdfcd2cebc0324cbc7dc8e847bb1046f1))

## [3.0.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%402.12.0...%40interstellar-tools%2Ftypes%403.0.0) (2026-11-13)

### ⚠ BREAKING CHANGES

* engines.node is >=22.12.0 in every package, dropping
  Node 22.9 to 22.11.
* StarInterface.mass, BlackHoleInterface.mass and
  OpenOrbitInterface.excessSpeed are quantities with a unit, not numbers:
  read star.mass.value, blackHole.mass.value and orbit.excessSpeed.value.

### Tasks

* 🤖 Require Node 22.12 or later ([98324bd](https://github.com/phun-ky/interstellar-tools/commit/98324bdd410d21d668de8682ccea7fa6c4aa04db)), closes [#305](https://github.com/phun-ky/interstellar-tools/issues/305)

### Refactoring

* 💡 Give masses and excess speeds their units ([692679a](https://github.com/phun-ky/interstellar-tools/commit/692679a82534460e6337461c542a016652facbee))

## [2.12.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%402.11.0...%40interstellar-tools%2Ftypes%402.12.0) (2026-11-13)

### Feature

* 🎸 Type observations and drawing groups kept apart from the bodies ([b9e7a61](https://github.com/phun-ky/interstellar-tools/commit/b9e7a61252126b84aee71a99329b01693f0128a5)), references [#417](https://github.com/phun-ky/interstellar-tools/issues/417)

## [2.11.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%402.10.0...%40interstellar-tools%2Ftypes%402.11.0) (2026-11-12)

### Feature

* 🎸 Type a star's astrosphere, and how to draw it ([96c877a](https://github.com/phun-ky/interstellar-tools/commit/96c877a47f0288bb3eb4add1a2d81d74dbea1fd2))

## [2.10.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%402.9.0...%40interstellar-tools%2Ftypes%402.10.0) (2026-11-12)

### Feature

* 🎸 Group how a procedural renderer draws a body ([162b64c](https://github.com/phun-ky/interstellar-tools/commit/162b64ca4454000dcad9f6b63249437c5b5a956a))

## [2.9.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%402.8.0...%40interstellar-tools%2Ftypes%402.9.0) (2026-11-12)

### Feature

* 🎸 Type what is measured about each body ([99eee08](https://github.com/phun-ky/interstellar-tools/commit/99eee081e9f100b00e9786da9f180f5aee07058c))

## [2.8.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%402.7.0...%40interstellar-tools%2Ftypes%402.8.0) (2026-11-11)

### Feature

* 🎸 Type unit-carrying quantities beyond distance and time ([4fb30e1](https://github.com/phun-ky/interstellar-tools/commit/4fb30e109dbb7abd7492f3399a4b3b96181a3446))

## [2.7.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%402.6.0...%40interstellar-tools%2Ftypes%402.7.0) (2026-11-11)

### Feature

* 🎸 Type open orbits and interstellar objects ([b376bf6](https://github.com/phun-ky/interstellar-tools/commit/b376bf6a852d65cbeb5d44aeedcb33d1e78b587c)), references [#380](https://github.com/phun-ky/interstellar-tools/issues/380)

## [2.6.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%402.5.0...%40interstellar-tools%2Ftypes%402.6.0) (2026-11-11)

### Feature

* 🎸 Give rotations an axial tilt and an IAU rotation model ([6ace491](https://github.com/phun-ky/interstellar-tools/commit/6ace4911e39c9aea9c998c9e6510a40ff8c51687)), references [#362](https://github.com/phun-ky/interstellar-tools/issues/362)

## [2.5.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%402.4.0...%40interstellar-tools%2Ftypes%402.5.0) (2026-11-11)

### Feature

* 🎸 Give galaxies a disk and a motion, and add velocity and supergalactic types ([d5fd9e3](https://github.com/phun-ky/interstellar-tools/commit/d5fd9e3b54b46d40ddd27986ddec87968747f084)), references [#373](https://github.com/phun-ky/interstellar-tools/issues/373)

## [2.4.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%402.3.1...%40interstellar-tools%2Ftypes%402.4.0) (2026-11-11)

### Documentation

* ✏️ Centre the galactocentric frame where Astropy does ([125f74a](https://github.com/phun-ky/interstellar-tools/commit/125f74a92dc6c04144c5828b73d548d982739278)), references [#373](https://github.com/phun-ky/interstellar-tools/issues/373)

### Feature

* 🎸 Give galaxies a direction and a 3D position, centred on Sagittarius A* ([88aa641](https://github.com/phun-ky/interstellar-tools/commit/88aa641a8cf8cccb630461e40a6f2a44a1b601f3)), references [#373](https://github.com/phun-ky/interstellar-tools/issues/373)

### Refactoring

* 💡 Keep galaxies from the Sun, without a stored position ([ee84dcb](https://github.com/phun-ky/interstellar-tools/commit/ee84dcb66e433764bbbe6c8a1c4ebaf3819a6b07)), references [#373](https://github.com/phun-ky/interstellar-tools/issues/373)

## [2.3.1](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%402.3.0...%40interstellar-tools%2Ftypes%402.3.1) (2026-11-09)

### Bug

* 🐛 Measure a Laplace plane's node as JPL does ([e7429e9](https://github.com/phun-ky/interstellar-tools/commit/e7429e907d1692d8bd26677197ad5763a19ba7fa)), references [#372](https://github.com/phun-ky/interstellar-tools/issues/372)

## [2.3.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%402.2.0...%40interstellar-tools%2Ftypes%402.3.0) (2026-11-08)

### Feature

* 🎸 Say which plane an orbit is measured from, and give black holes a z ([b8e5e6e](https://github.com/phun-ky/interstellar-tools/commit/b8e5e6e5c83b7a110e2c4b0e4b676fa15a6b29b0)), references [#372](https://github.com/phun-ky/interstellar-tools/issues/372)

## [2.2.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%402.1.0...%40interstellar-tools%2Ftypes%402.2.0) (2026-11-08)

### Feature

* 🎸 Let moons orbit an asteroid, and weigh asteroids ([ffa6073](https://github.com/phun-ky/interstellar-tools/commit/ffa6073c4b19af90604c30894bb5882adbdbc5b1)), references [#371](https://github.com/phun-ky/interstellar-tools/issues/371)

## [2.1.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%402.0.0...%40interstellar-tools%2Ftypes%402.1.0) (2026-11-07)

### Feature

* 🎸 Let stars orbit a galaxy's black hole ([f642395](https://github.com/phun-ky/interstellar-tools/commit/f642395c8c9d43a81d219dabccb7cbe94a5d971d)), references [#370](https://github.com/phun-ky/interstellar-tools/issues/370)

## [2.0.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%401.19.0...%40interstellar-tools%2Ftypes%402.0.0) (2026-11-06)

### ⚠ BREAKING CHANGES

* GalaxyInterface's blackHole is optional. Check that it's
  there before reading it. See the migration guide.
* MeasureInterface is removed. Use DistanceInterface, which is
  identical.

### Bug

* 🐛 Make a galaxy's black hole optional ([b504c27](https://github.com/phun-ky/interstellar-tools/commit/b504c2769e945284c9c2d8c04e32d0cd102ee828)), references [#369](https://github.com/phun-ky/interstellar-tools/issues/369)

### Refactoring

* 💡 Remove MeasureInterface ([07a1ff2](https://github.com/phun-ky/interstellar-tools/commit/07a1ff2cf858f8379ce493d331687ac287764169))

## [1.19.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%401.18.0...%40interstellar-tools%2Ftypes%401.19.0) (2026-11-06)

### Feature

* 🎸 Add a rotation to stars, asteroids and comets ([b50a408](https://github.com/phun-ky/interstellar-tools/commit/b50a408dc4cfc020e1cce60fc3ca51ed26d41adc)), closes [#361](https://github.com/phun-ky/interstellar-tools/issues/361)

## [1.18.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%401.17.0...%40interstellar-tools%2Ftypes%401.18.0) (2026-11-05)

### Feature

* 🎸 Add a rotation to planets and moons ([ca32e6f](https://github.com/phun-ky/interstellar-tools/commit/ca32e6fc6f844ccb8cb7fe94e8e97e21aa84fef3)), references [#348](https://github.com/phun-ky/interstellar-tools/issues/348)

## [1.17.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%401.16.0...%40interstellar-tools%2Ftypes%401.17.0) (2026-11-05)

### Feature

* 🎸 Add the Moon position type ([a9f8dd8](https://github.com/phun-ky/interstellar-tools/commit/a9f8dd89f187f7f9ad96c0e8ac039ae34b9c4dfd)), references [#228](https://github.com/phun-ky/interstellar-tools/issues/228)

## [1.16.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%401.15.0...%40interstellar-tools%2Ftypes%401.16.0) (2026-11-05)

### Feature

* 🎸 Add the space weather and atmosphere types ([3b4cced](https://github.com/phun-ky/interstellar-tools/commit/3b4ccedc70a4cae007476249403403d383cd67e2)), references [#226](https://github.com/phun-ky/interstellar-tools/issues/226)

## [1.15.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%401.14.0...%40interstellar-tools%2Ftypes%401.15.0) (2026-11-05)

### Feature

* 🎸 Add the Lagrange points type ([ac7bf60](https://github.com/phun-ky/interstellar-tools/commit/ac7bf60afc821fcfc0cf2f075a43acb42c781d09)), references [#221](https://github.com/phun-ky/interstellar-tools/issues/221)

## [1.14.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%401.13.0...%40interstellar-tools%2Ftypes%401.14.0) (2026-11-05)

### Feature

* 🎸 Add the globe point type ([8a34d61](https://github.com/phun-ky/interstellar-tools/commit/8a34d6192488ea0a77f4ee8c7e7e8cb687ceb4d5)), references [#220](https://github.com/phun-ky/interstellar-tools/issues/220)

## [1.13.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%401.12.0...%40interstellar-tools%2Ftypes%401.13.0) (2026-11-05)

### Feature

* 🎸 Add the probe dataset types ([38cf0e5](https://github.com/phun-ky/interstellar-tools/commit/38cf0e5918ab2cea0980c43c152b39a0281133d6)), references [#218](https://github.com/phun-ky/interstellar-tools/issues/218)

## [1.12.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%401.11.0...%40interstellar-tools%2Ftypes%401.12.0) (2026-11-05)

### Feature

* 🎸 Add the TDB and GPS time scales and the ephemeris types ([50e6542](https://github.com/phun-ky/interstellar-tools/commit/50e65428d6deeb86873cbebaa4bfa2763d3fe710)), references [#217](https://github.com/phun-ky/interstellar-tools/issues/217)

## [1.11.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%401.10.0...%40interstellar-tools%2Ftypes%401.11.0) (2026-11-05)

### Feature

* 🎸 Add the OMM record and satellite dataset types ([ef0222a](https://github.com/phun-ky/interstellar-tools/commit/ef0222acb1590dd497cf2224189946307569eb84)), references [#216](https://github.com/phun-ky/interstellar-tools/issues/216)

## [1.10.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%401.9.0...%40interstellar-tools%2Ftypes%401.10.0) (2026-11-04)

### Feature

* 🎸 Add the Sun position and shadow types ([cf6cc2e](https://github.com/phun-ky/interstellar-tools/commit/cf6cc2efa93a8687f3e8f59844191518244056dc)), references [#215](https://github.com/phun-ky/interstellar-tools/issues/215)

## [1.9.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%401.8.0...%40interstellar-tools%2Ftypes%401.9.0) (2026-11-04)

### Feature

* 🎸 Add the satellite pass type ([10edb91](https://github.com/phun-ky/interstellar-tools/commit/10edb919df15a8394d7b33635beec292cab6b1a9))

## [1.8.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%401.7.0...%40interstellar-tools%2Ftypes%401.8.0) (2026-11-04)

### Feature

* 🎸 Add the look angles type for satellite tracking ([5076106](https://github.com/phun-ky/interstellar-tools/commit/50761066d63fccce9b235d4cb166c032449668fe))

## [1.7.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%401.6.0...%40interstellar-tools%2Ftypes%401.7.0) (2026-11-04)

### Feature

* 🎸 Add the mean elements type for TLEs and OMMs ([f45704f](https://github.com/phun-ky/interstellar-tools/commit/f45704fac2cff855e8fdee6374592974ec776fec))

## [1.6.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%401.5.1...%40interstellar-tools%2Ftypes%401.6.0) (2026-11-04)

### Tasks

* 🤖 Align with the shared repo brief decisions of 2026-10-23 ([645799b](https://github.com/phun-ky/interstellar-tools/commit/645799be19bebdb956ec6eca38269f037dd14cd1)), references [#237](https://github.com/phun-ky/interstellar-tools/issues/237)

### Feature

* 🎸 Add Julian dates and time scales to temporal ([f423242](https://github.com/phun-ky/interstellar-tools/commit/f423242db15227a8ba9f3e349b241f8623aa0ea8)), closes [#208](https://github.com/phun-ky/interstellar-tools/issues/208)

## [1.5.1](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%401.5.0...%40interstellar-tools%2Ftypes%401.5.1) (2026-11-03)

### Bug

* 🐛 Use the IAU mean radii for the planets and larger moons ([e91717d](https://github.com/phun-ky/interstellar-tools/commit/e91717d0c0bdc3131eb3eb38479e20665f586a78))

## [1.5.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%401.4.0...%40interstellar-tools%2Ftypes%401.5.0) (2026-11-03)

### Feature

* 🎸 Add imaging geometry to maps ([ea6a9e2](https://github.com/phun-ky/interstellar-tools/commit/ea6a9e24bf37cca3d7a42d9c33c42d25314ae027)), closes [#199](https://github.com/phun-ky/interstellar-tools/issues/199)

## [1.4.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%401.3.0...%40interstellar-tools%2Ftypes%401.4.0) (2026-11-03)

### Feature

* 🎸 Add reference ellipsoids for the planets and larger moons ([631009a](https://github.com/phun-ky/interstellar-tools/commit/631009a8ecd7f07bb51deff3341078006d33ae08)), closes [#183](https://github.com/phun-ky/interstellar-tools/issues/183)

## [1.3.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%401.2.0...%40interstellar-tools%2Ftypes%401.3.0) (2026-11-03)

### Feature

* 🎸 Add the circular restricted three-body problem and an RK4 integrator ([ef0d191](https://github.com/phun-ky/interstellar-tools/commit/ef0d191eff9422ec8fa709d023a871874deebb9b)), closes [#249](https://github.com/phun-ky/interstellar-tools/issues/249), references [#228](https://github.com/phun-ky/interstellar-tools/issues/228) [#221](https://github.com/phun-ky/interstellar-tools/issues/221)

## [1.2.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%401.1.0...%40interstellar-tools%2Ftypes%401.2.0) (2026-11-02)

### Feature

* 🎸 Convert between geodetic and body-fixed Cartesian coordinates ([34b29ad](https://github.com/phun-ky/interstellar-tools/commit/34b29ad0b95782e8dedcef8dda9a3e9a3cc3a699)), closes [#186](https://github.com/phun-ky/interstellar-tools/issues/186)

## [1.1.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%401.0.0...%40interstellar-tools%2Ftypes%401.1.0) (2026-11-02)

### Feature

* 🎸 Convert between state vectors and orbital elements ([50d6021](https://github.com/phun-ky/interstellar-tools/commit/50d6021da37271920216a13a9580f8ac8435191c)), closes [#243](https://github.com/phun-ky/interstellar-tools/issues/243)

## [1.0.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%400.64.0...%40interstellar-tools%2Ftypes%401.0.0) (2026-10-18)

## [0.64.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%400.63.0...%40interstellar-tools%2Ftypes%400.64.0) (2026-10-18)

### ⚠ BREAKING CHANGES

* belt radii are DistanceInterface values, CelestialBodiesType
  is CelestialBodyType[], and the id spica names the system; its stars are
  spica-a and spica-b. See the migration guide.

### Refactoring

* 💡 Get the datasets ready for 1.0 ([d2528ba](https://github.com/phun-ky/interstellar-tools/commit/d2528ba143d7418fec2148167a97e3a4a07039b3)), closes [#154](https://github.com/phun-ky/interstellar-tools/issues/154) [#155](https://github.com/phun-ky/interstellar-tools/issues/155) [#156](https://github.com/phun-ky/interstellar-tools/issues/156)

## [0.63.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%400.62.0...%40interstellar-tools%2Ftypes%400.63.0) (2026-10-18)

### ⚠ BREAKING CHANGES

* orbit.period is no longer negative for prograde orbits;
  read the direction from orbit.retrograde. i, w, om and q have new types,
  and planet x, y, z are optional. See the migration guide.

### Documentation

* ✏️ Fix the TimeStepInterface and DistanceInterface examples ([7a04290](https://github.com/phun-ky/interstellar-tools/commit/7a04290d14c322c73ff40e4ecb90feddd09c44e0))
* ✏️ Point the distance unit types to normalizeDistanceUnit ([2545ef2](https://github.com/phun-ky/interstellar-tools/commit/2545ef221cd0937301c34331f73951f3284d3a7c))

### Refactoring

* 💡 Give the orbit tree its final shape for 1.0 ([d93e992](https://github.com/phun-ky/interstellar-tools/commit/d93e992b9128047607281c0e5cdf087c4c861390)), closes [#149](https://github.com/phun-ky/interstellar-tools/issues/149)

## [0.62.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%400.61.2...%40interstellar-tools%2Ftypes%400.62.0) (2026-10-18)

### ⚠ BREAKING CHANGES

* color, size, opacity and density move from the top level of
  bodies and belts into display (body.display.color). miA, focus_x and
  orbitPath become display.semiMinorAxis, display.focusOffsetX and
  display.orbitPath.

### Refactoring

* 💡 Move everything about drawing into display ([c01bfeb](https://github.com/phun-ky/interstellar-tools/commit/c01bfeb51906b81d808b6908bcdfbf91b4ef6ba0)), closes [#153](https://github.com/phun-ky/interstellar-tools/issues/153)

## [0.61.2](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%400.61.1...%40interstellar-tools%2Ftypes%400.61.2) (2026-10-18)

### Bug

* 🐛 Store real true anomalies at J2000 for the comets ([175e924](https://github.com/phun-ky/interstellar-tools/commit/175e924545d3951574def97f03dcea4d2f1dec30)), closes [#150](https://github.com/phun-ky/interstellar-tools/issues/150)

## [0.61.1](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%400.61.0...%40interstellar-tools%2Ftypes%400.61.1) (2026-10-18)

### Documentation

* ✏️ Adopt the Developer Certificate of Origin ([44b4416](https://github.com/phun-ky/interstellar-tools/commit/44b44169efe1b77b6cc612e2b2bf0465a5c3e99c))

### Bug

* 🐛 Include the licence in every published package ([9b4a5fb](https://github.com/phun-ky/interstellar-tools/commit/9b4a5fb09b377159a87b675be57b5b89c3b12e6f))

## [0.61.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%400.60.1...%40interstellar-tools%2Ftypes%400.61.0) (2026-10-17)

### ⚠ BREAKING CHANGES

* `system` is replaced by `parent` (an id), and `a`, `e`,
  `period`, `angle` (plus `i`, `w`, `om`, `q` on comets and asteroids) move into
  `orbit`. `StarSystemInterface` is removed; `SystemInterface` becomes a
  barycenter node with `id`, `kind`, `parent`, `orbit` and `distance` (now a
  DistanceInterface) instead of `stars`. Stars lose `system` and constellation
  names, and gain optional `mass` (M☉). Asteroids and comets use their official
  designations as ids, e.g. `4-vesta` and `1p-halley`. `meanToEccentricAnomaly`
  and `computeAngle` take an orbit (`body.orbit`) instead of a body.

### Feature

* 🎸 Model orbits as a tree of parents and orbits ([3b1b62c](https://github.com/phun-ky/interstellar-tools/commit/3b1b62ca96ed79fecc3ae94f366fbaae1afab111))

## [0.60.1](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftypes%400.60.0...%40interstellar-tools%2Ftypes%400.60.1) (2026-10-16)

### Tasks

* 🤖 bump the minor-and-patch group with 3 updates ([9a417a3](https://github.com/phun-ky/interstellar-tools/commit/9a417a39c5016a9fab042871ff46556cc28bb6f0))
* 🤖 Sync the lockfile on release and upgrade to ESLint 10 ([72282d5](https://github.com/phun-ky/interstellar-tools/commit/72282d50dcfd9bf47550dfc9a85979e19babd26f))

### Documentation

* ✏️ Add an MCP guide for AI assistants, refresh the front page and link the docs site ([c21341f](https://github.com/phun-ky/interstellar-tools/commit/c21341f00384c8b187db92798727ddf5a9178d70))

### Bug

* 🐛 Point package homepages at the documentation site ([501217b](https://github.com/phun-ky/interstellar-tools/commit/501217b57b2d87d3d6462de8d3b50c06af97edce))

## [0.60.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.59.0...@interstellar-tools/types@0.60.0) (2026-10-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.59.0 ([b6b1e5e](https://github.com/phun-ky/interstellar-tools/commit/b6b1e5ee167b05f36685037082ea127dcdbb5bba))
* 🤖 @interstellar-tools/equations@0.59.0 ([7827019](https://github.com/phun-ky/interstellar-tools/commit/7827019b615137cb171c728e19941ee3425d2b68))
* 🤖 @interstellar-tools/temporal@0.59.0 ([71dab4c](https://github.com/phun-ky/interstellar-tools/commit/71dab4c56aba4144c2dbb92635c3ae2b93a7f692))
* 🤖 Pin @types/node to Node 24 and stop grouping major updates ([b7a2b4c](https://github.com/phun-ky/interstellar-tools/commit/b7a2b4c4a318b2d4e919dac407d22aaa746006a6)), closes [#97](https://github.com/phun-ky/interstellar-tools/issues/97)

## [0.59.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.58.0...@interstellar-tools/types@0.59.0) (2026-10-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.58.0 ([ce968d3](https://github.com/phun-ky/interstellar-tools/commit/ce968d3eb2196dee72580729d75bfff8c2893aaf))
* 🤖 @interstellar-tools/equations@0.58.0 ([71d82b2](https://github.com/phun-ky/interstellar-tools/commit/71d82b21f43a97cf5ac190ae3ba6108cf3318f57))
* 🤖 @interstellar-tools/temporal@0.58.0 ([d81ce14](https://github.com/phun-ky/interstellar-tools/commit/d81ce140abbeddf226ade5cf0fb05256793b20e0))
* 🤖 bump katex from 0.18.2 to 0.18.10 ([e010086](https://github.com/phun-ky/interstellar-tools/commit/e0100860aadc277b02e6a48ad9c1184af69a731a))

## [0.58.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.57.0...@interstellar-tools/types@0.58.0) (2026-10-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.57.0 ([6f8f5dc](https://github.com/phun-ky/interstellar-tools/commit/6f8f5dc23c7cfaca37d0ade765273d89959f6128))
* 🤖 @interstellar-tools/equations@0.57.0 ([a02397c](https://github.com/phun-ky/interstellar-tools/commit/a02397cf305708f8955fd81c9b88c75054ffbf96))
* 🤖 @interstellar-tools/temporal@0.57.0 ([032ce04](https://github.com/phun-ky/interstellar-tools/commit/032ce04e32172dcfac23d31370162af0d6acb26d))

### Bug

* 🐛 Patch vulnerable dev dependencies via overrides ([d1a100a](https://github.com/phun-ky/interstellar-tools/commit/d1a100a416f28c42dd8cf9a81326bd1ec5f62a21))

## [0.57.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.56.0...@interstellar-tools/types@0.57.0) (2026-10-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.56.0 ([4722637](https://github.com/phun-ky/interstellar-tools/commit/47226373bf3d242ceedb642a7838071c5e61057b))
* 🤖 @interstellar-tools/equations@0.56.0 ([7e1abd7](https://github.com/phun-ky/interstellar-tools/commit/7e1abd72660e21d41a5088f300f9bb1ab7e4e114))
* 🤖 @interstellar-tools/temporal@0.56.0 ([c5ab3cd](https://github.com/phun-ky/interstellar-tools/commit/c5ab3cd07ebaff408d5fd4bb4b6a51934ff3d91b))

## [0.56.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.55.0...@interstellar-tools/types@0.56.0) (2026-10-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.55.0 ([3e29292](https://github.com/phun-ky/interstellar-tools/commit/3e292929c7bbba7ec7386ff6aafa5ac10affc6db))
* 🤖 @interstellar-tools/equations@0.55.0 ([fda071f](https://github.com/phun-ky/interstellar-tools/commit/fda071f55d877f402110c13ad92659da468f2e8e))
* 🤖 @interstellar-tools/temporal@0.55.0 ([c29cdb9](https://github.com/phun-ky/interstellar-tools/commit/c29cdb9f9378af882cc54297e7f15a29eae1961f))

### Bug

* 🐛 Make solveKepler correct for any finite M and return [0, 2π) ([eef9816](https://github.com/phun-ky/interstellar-tools/commit/eef9816fdc2f48581cbfaf6ce6498b662b918519))
* 🐛 Make the Newton-Raphson and high-eccentricity Kepler solvers robust ([0c31029](https://github.com/phun-ky/interstellar-tools/commit/0c310298770cb5beab9f95ac704007d6e2da16b3))

## [0.55.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.54.0...@interstellar-tools/types@0.55.0) (2026-10-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.54.0 ([a9c2691](https://github.com/phun-ky/interstellar-tools/commit/a9c269143bbc65da6b18e9629a25da23f8c3f560))
* 🤖 @interstellar-tools/equations@0.54.0 ([fc94458](https://github.com/phun-ky/interstellar-tools/commit/fc94458cc55e0b3c32becc076c5d17349f566213))
* 🤖 @interstellar-tools/temporal@0.54.0 ([4f017c8](https://github.com/phun-ky/interstellar-tools/commit/4f017c8d9963093a4fe9b6eab460f79d71f1d28f))

### Bug

* 🐛 Correct constants data errors and add sanity tests ([f6eca61](https://github.com/phun-ky/interstellar-tools/commit/f6eca61db95452c00bf725e3b1fb1bed761f0729))

## [0.54.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.53.0...@interstellar-tools/types@0.54.0) (2026-10-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.53.0 ([422d566](https://github.com/phun-ky/interstellar-tools/commit/422d5660cd4395518d2c15e4a4f39255657cf12f))
* 🤖 @interstellar-tools/equations@0.53.0 ([009c0bd](https://github.com/phun-ky/interstellar-tools/commit/009c0bd4de659f9a6bccb08822edf523437cd135))
* 🤖 @interstellar-tools/temporal@0.53.0 ([69ff0a6](https://github.com/phun-ky/interstellar-tools/commit/69ff0a628a432bd7b95ba3e0a0a00950458b7f80))

## [0.53.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.52.0...@interstellar-tools/types@0.53.0) (2026-10-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.52.0 ([029744e](https://github.com/phun-ky/interstellar-tools/commit/029744ea33ef814d567bdc973b813d679e92cbf4))
* 🤖 @interstellar-tools/equations@0.52.0 ([88fb247](https://github.com/phun-ky/interstellar-tools/commit/88fb24780f80cc2e6ad2c6aa89344337b251b83f))
* 🤖 @interstellar-tools/temporal@0.52.0 ([81aac90](https://github.com/phun-ky/interstellar-tools/commit/81aac9086a072b524d1954216eccecf645eb9b1c))

## [0.52.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.51.0...@interstellar-tools/types@0.52.0) (2026-10-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.51.0 ([ea27a8f](https://github.com/phun-ky/interstellar-tools/commit/ea27a8fe56586d0a5b0af8e72b1079058df16c97))
* 🤖 @interstellar-tools/equations@0.51.0 ([5381363](https://github.com/phun-ky/interstellar-tools/commit/53813631c414692e92dc16164ef307a695f280ba))
* 🤖 @interstellar-tools/temporal@0.51.0 ([e60cdf9](https://github.com/phun-ky/interstellar-tools/commit/e60cdf919cafdd179e13bae1c06ccc43dee90aed))

## [0.51.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.50.0...@interstellar-tools/types@0.51.0) (2026-10-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.50.0 ([05a2819](https://github.com/phun-ky/interstellar-tools/commit/05a2819d9793996d0beb0d742d89ac18e08d5c24))
* 🤖 @interstellar-tools/equations@0.50.0 ([9f2e79c](https://github.com/phun-ky/interstellar-tools/commit/9f2e79cdd14ebf2c8cc68de6ad32d574ed1339f1))
* 🤖 @interstellar-tools/temporal@0.50.0 ([2c41eb4](https://github.com/phun-ky/interstellar-tools/commit/2c41eb424a72b0db4a6c62071970f9ac1a50ebc0))

## [0.50.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.49.0...@interstellar-tools/types@0.50.0) (2026-10-07)

### Tasks

* 🤖 reinstall ([57bd975](https://github.com/phun-ky/interstellar-tools/commit/57bd9753408ed602863de35bf51bcdae892f1d78))

### Documentation

* ✏️ Update paths for examples ([de17beb](https://github.com/phun-ky/interstellar-tools/commit/de17beb7b01a35a29a6e0d0b415ce5651f6e39e7))

### Bug

* 🐛 Keep sibling dep ranges in sync with local versions ([1c75de5](https://github.com/phun-ky/interstellar-tools/commit/1c75de5bf1a4c7767cecb0d43bdc7ac4be47902e))
* 🐛 Make packages load in Node with NodeNext resolution ([dfa24a2](https://github.com/phun-ky/interstellar-tools/commit/dfa24a2abe87ac6808bc3bd2211fb1dcea30e9cc))

## [0.49.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.48.0...@interstellar-tools/types@0.49.0) (2026-08-08)

### Tasks

* 🤖 @interstellar-tools/constants@0.49.0 ([f581afb](https://github.com/phun-ky/interstellar-tools/commit/f581afbe908fe0de2262f0304a439072e7f142e1))
* 🤖 @interstellar-tools/equations@0.49.0 ([77b7771](https://github.com/phun-ky/interstellar-tools/commit/77b77718f7acdc67734aebc41e8d550042678e68))
* 🤖 @interstellar-tools/temporal@0.49.0 ([674fd7e](https://github.com/phun-ky/interstellar-tools/commit/674fd7e69cdd33ca5ac6a6497db8b7e39d3154f5))
* 🤖 bump postcss from 8.5.14 to 8.5.26 ([d02d115](https://github.com/phun-ky/interstellar-tools/commit/d02d11518fc798c1fb43751414c39dea249c2871))

## [0.48.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.47.0...@interstellar-tools/types@0.48.0) (2026-08-08)

### Tasks

* 🤖 @interstellar-tools/constants@0.48.0 ([6f5eb12](https://github.com/phun-ky/interstellar-tools/commit/6f5eb12531b9532cce64ac42c5f1bf1b69089305))
* 🤖 @interstellar-tools/equations@0.48.0 ([2a9e24a](https://github.com/phun-ky/interstellar-tools/commit/2a9e24a514bef8b7a552ba0eb2f46659c4297ff4))
* 🤖 @interstellar-tools/temporal@0.48.0 ([043953a](https://github.com/phun-ky/interstellar-tools/commit/043953a9d3375232fa95d243bc48327569815b45))
* 🤖 bump mermaid from 11.15.0 to 11.16.1 ([db72bab](https://github.com/phun-ky/interstellar-tools/commit/db72bab359cd161a2c8b98d1e1b2c9b419651c46))

## [0.47.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.46.0...@interstellar-tools/types@0.47.0) (2026-05-19)

### Tasks

* 🤖 @interstellar-tools/constants@0.47.0 ([611adf6](https://github.com/phun-ky/interstellar-tools/commit/611adf6b2675ac05544ea3f37c0ffed4cde1aae7))
* 🤖 @interstellar-tools/equations@0.47.0 ([4fc5e6b](https://github.com/phun-ky/interstellar-tools/commit/4fc5e6b63893aee6bff1e1bcfb247acb27c12df0))
* 🤖 @interstellar-tools/temporal@0.47.0 ([fe25aad](https://github.com/phun-ky/interstellar-tools/commit/fe25aad3cca18dc1d1193653f1fb5f18238a7da1))
* 🤖 bump the minor-and-patch group with 2 updates ([f6c5ae8](https://github.com/phun-ky/interstellar-tools/commit/f6c5ae8bcfc7b65d9cb1f196ac7f1299175eaa0f))

## [0.46.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.45.0...@interstellar-tools/types@0.46.0) (2026-05-13)

### Tasks

* 🤖 @interstellar-tools/constants@0.46.0 ([d6832d2](https://github.com/phun-ky/interstellar-tools/commit/d6832d2f561f8044c2d09801b93f5ddbe9998b84))
* 🤖 @interstellar-tools/equations@0.46.0 ([d10885e](https://github.com/phun-ky/interstellar-tools/commit/d10885eb2985d232df213db8e70f69e8adadd41c))
* 🤖 @interstellar-tools/temporal@0.46.0 ([d5b0af2](https://github.com/phun-ky/interstellar-tools/commit/d5b0af26887024ca43207a6d987330e2dd254370))
* 🤖 bump the minor-and-patch group across 1 directory with 5 updates ([c24a5af](https://github.com/phun-ky/interstellar-tools/commit/c24a5afca3feb34a43f86781806af8a66cf85593))

## [0.45.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.44.0...@interstellar-tools/types@0.45.0) (2026-05-13)

### Tasks

* 🤖 @interstellar-tools/constants@0.45.0 ([662e9bf](https://github.com/phun-ky/interstellar-tools/commit/662e9bf3634bda32530c1884ae3a2e0189075be2))
* 🤖 @interstellar-tools/equations@0.45.0 ([77178ae](https://github.com/phun-ky/interstellar-tools/commit/77178ae693f6c935e654f1a67edd22c447239ed0))
* 🤖 @interstellar-tools/temporal@0.45.0 ([3b3cb54](https://github.com/phun-ky/interstellar-tools/commit/3b3cb54ad06833ac0fc96dcd1274620312573291))
* 🤖 bump flatted from 3.3.3 to 3.4.2 ([f367306](https://github.com/phun-ky/interstellar-tools/commit/f367306802e3776cc0091323f054eee9c2c23aee))

## [0.44.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.43.0...@interstellar-tools/types@0.44.0) (2026-05-13)

### Tasks

* 🤖 @interstellar-tools/constants@0.44.0 ([8d37c88](https://github.com/phun-ky/interstellar-tools/commit/8d37c88c779894ab58ce821cef5b4c7eafcb713d))
* 🤖 @interstellar-tools/equations@0.44.0 ([8b43075](https://github.com/phun-ky/interstellar-tools/commit/8b43075f3e1d364a6d1a84bfdf0f861afca6ff71))
* 🤖 @interstellar-tools/temporal@0.44.0 ([5d989d1](https://github.com/phun-ky/interstellar-tools/commit/5d989d1df4eb16d24b5e6dba0f7a3814938219ec))
* 🤖 bump dompurify from 3.3.2 to 3.4.2 ([70a608f](https://github.com/phun-ky/interstellar-tools/commit/70a608f02bb11a7dea7ee8e31043272b26c472b1))

## [0.43.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.42.0...@interstellar-tools/types@0.43.0) (2026-05-11)

### Tasks

* 🤖 @interstellar-tools/constants@0.43.0 ([c411d57](https://github.com/phun-ky/interstellar-tools/commit/c411d57dea8ea28b0d27a97cf0fe3b206f707b35))
* 🤖 @interstellar-tools/equations@0.43.0 ([cdca7d9](https://github.com/phun-ky/interstellar-tools/commit/cdca7d92bc7823c2e382c44acb3af154538b58c8))
* 🤖 @interstellar-tools/temporal@0.43.0 ([8c0bfb7](https://github.com/phun-ky/interstellar-tools/commit/8c0bfb72eec0466a6b38836bf0731a707c41ff78))
* 🤖 bump postcss from 8.5.6 to 8.5.14 ([11c0843](https://github.com/phun-ky/interstellar-tools/commit/11c0843047b3504b0af57b72305a0988b3b91db4))

## [0.42.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.41.0...@interstellar-tools/types@0.42.0) (2026-05-11)

### Tasks

* 🤖 @interstellar-tools/constants@0.42.0 ([7196a7d](https://github.com/phun-ky/interstellar-tools/commit/7196a7d1da3e7c0f70117a7a1ddb38379bb41c34))
* 🤖 @interstellar-tools/equations@0.42.0 ([603417a](https://github.com/phun-ky/interstellar-tools/commit/603417a5ab8ac17a59f588521ec94811571d5609))
* 🤖 @interstellar-tools/temporal@0.42.0 ([7b0502d](https://github.com/phun-ky/interstellar-tools/commit/7b0502dd7ce3cf428b8c3377819a2905adcd12cb))
* 🤖 bump ip-address from 10.1.0 to 10.2.0 ([f610368](https://github.com/phun-ky/interstellar-tools/commit/f610368c7e7e8a2ff71d52700832c1584cbef5e7))

## [0.41.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.40.0...@interstellar-tools/types@0.41.0) (2026-04-14)

### Tasks

* 🤖 @interstellar-tools/constants@0.41.0 ([049cab1](https://github.com/phun-ky/interstellar-tools/commit/049cab15455ce97028faec416406b4bde8c8de72))
* 🤖 @interstellar-tools/equations@0.41.0 ([3cacddd](https://github.com/phun-ky/interstellar-tools/commit/3cacdddb03f0d801a716cdca7e1ea8a27a469af7))
* 🤖 @interstellar-tools/temporal@0.41.0 ([b5c375f](https://github.com/phun-ky/interstellar-tools/commit/b5c375fd3f8a76ce96e506655c3d62b1b7952ab7))
* 🤖 bump lodash-es from 4.17.23 to 4.18.1 ([fdf7ab9](https://github.com/phun-ky/interstellar-tools/commit/fdf7ab9a7fd84adcfcc044a2ce8a43a45235acb7))

## [0.40.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.39.0...@interstellar-tools/types@0.40.0) (2026-04-14)

### Tasks

* 🤖 @interstellar-tools/constants@0.40.0 ([4d51019](https://github.com/phun-ky/interstellar-tools/commit/4d51019890d2d750c44388d074f1173f6704d441))
* 🤖 @interstellar-tools/equations@0.40.0 ([b52bf40](https://github.com/phun-ky/interstellar-tools/commit/b52bf40502935846e03c35cbdb1ec21ec4636f4c))
* 🤖 @interstellar-tools/temporal@0.40.0 ([5164532](https://github.com/phun-ky/interstellar-tools/commit/5164532ed3d019f36336cb3b8377bb10792e3f21))
* 🤖 bump basic-ftp from 5.2.0 to 5.2.2 ([5a7fece](https://github.com/phun-ky/interstellar-tools/commit/5a7fececb17edce42145f22c5712e52507d19320))

## [0.39.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.38.0...@interstellar-tools/types@0.39.0) (2026-04-14)

### Tasks

* 🤖 @interstellar-tools/constants@0.39.0 ([9263204](https://github.com/phun-ky/interstellar-tools/commit/926320491c2cb91b9d4b7a596a5406b347628396))
* 🤖 @interstellar-tools/equations@0.39.0 ([e51a932](https://github.com/phun-ky/interstellar-tools/commit/e51a93275642c30c5724054ac5b3521cb10fd8ca))
* 🤖 @interstellar-tools/temporal@0.39.0 ([639c731](https://github.com/phun-ky/interstellar-tools/commit/639c731ce3a3702bc0cbb455800a283c77227cf5))
* 🤖 bump defu from 6.1.4 to 6.1.7 ([861658c](https://github.com/phun-ky/interstellar-tools/commit/861658cd9b696bc065a7d61177bed553017dd09d))

## [0.38.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.37.0...@interstellar-tools/types@0.38.0) (2026-04-14)

### Tasks

* 🤖 @interstellar-tools/constants@0.38.0 ([e95f780](https://github.com/phun-ky/interstellar-tools/commit/e95f78020f0951c692ad8e4bad27184ce53496c1))
* 🤖 @interstellar-tools/equations@0.38.0 ([c85a9ce](https://github.com/phun-ky/interstellar-tools/commit/c85a9ceaef159a55c48d15a48b0af514f3cda345))
* 🤖 @interstellar-tools/temporal@0.38.0 ([a45a918](https://github.com/phun-ky/interstellar-tools/commit/a45a918a3b642f817613a432f276a04097b17ea4))
* 🤖 bump lodash from 4.17.23 to 4.18.1 ([d43e8d0](https://github.com/phun-ky/interstellar-tools/commit/d43e8d0ba576a6e2a84952e46339e3409676af32))

## [0.37.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.36.0...@interstellar-tools/types@0.37.0) (2026-04-14)

### Tasks

* 🤖 @interstellar-tools/constants@0.37.0 ([2b6ab7c](https://github.com/phun-ky/interstellar-tools/commit/2b6ab7c45fd1702aefd8efced2ec829b43a8c305))
* 🤖 @interstellar-tools/equations@0.37.0 ([42a3b93](https://github.com/phun-ky/interstellar-tools/commit/42a3b9357ae726cca0159901621cf9fd5a50c2f1))
* 🤖 @interstellar-tools/temporal@0.37.0 ([06d1999](https://github.com/phun-ky/interstellar-tools/commit/06d19991527e6be07979047588af45d4e81081a5))
* 🤖 bump the minor-and-patch group across 1 directory with 4 updates ([ecde2a3](https://github.com/phun-ky/interstellar-tools/commit/ecde2a35755607e2eec6a7972e894392560c422d))

## [0.36.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.35.0...@interstellar-tools/types@0.36.0) (2026-04-01)

### Tasks

* 🤖 @interstellar-tools/constants@0.36.0 ([04fc911](https://github.com/phun-ky/interstellar-tools/commit/04fc911e32aa7dc1a81a7942170b1e8f2e858840))
* 🤖 @interstellar-tools/equations@0.36.0 ([ca148d1](https://github.com/phun-ky/interstellar-tools/commit/ca148d1301c7f76977dde14f4c30c06e9eeac30f))
* 🤖 @interstellar-tools/temporal@0.36.0 ([f6fd587](https://github.com/phun-ky/interstellar-tools/commit/f6fd58705f1043d235d8d6c1c0ab9c9516ebba3c))
* 🤖 bump vitepress-plugin-group-icons in the minor-and-patch group ([6e8eb09](https://github.com/phun-ky/interstellar-tools/commit/6e8eb0983a3288ba43046fb05527cac13c639875))

## [0.35.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.34.0...@interstellar-tools/types@0.35.0) (2026-03-29)

### Tasks

* 🤖 @interstellar-tools/constants@0.35.0 ([8b6a67a](https://github.com/phun-ky/interstellar-tools/commit/8b6a67af819a3b3e33d4c270d681b527de7ee98b))
* 🤖 @interstellar-tools/equations@0.35.0 ([ad91662](https://github.com/phun-ky/interstellar-tools/commit/ad91662e7851220975cd7836b1b8a7379681c639))
* 🤖 @interstellar-tools/temporal@0.35.0 ([833c623](https://github.com/phun-ky/interstellar-tools/commit/833c623ff9882ff8a1b7a776a2a68db93462535d))
* 🤖 bump typescript from 5.9.3 to 6.0.2 in the major-updates group ([5567580](https://github.com/phun-ky/interstellar-tools/commit/5567580f6de43bb2021e544cde1d31d736880bea))

## [0.34.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.33.0...@interstellar-tools/types@0.34.0) (2026-03-27)

### Tasks

* 🤖 @interstellar-tools/constants@0.34.0 ([730a922](https://github.com/phun-ky/interstellar-tools/commit/730a922f00247545ddf681db55e7efe6b90a5e10))
* 🤖 @interstellar-tools/equations@0.34.0 ([97da4e2](https://github.com/phun-ky/interstellar-tools/commit/97da4e236b2cf8ec39428c5a7d64e356ca1cc1de))
* 🤖 @interstellar-tools/temporal@0.34.0 ([c5c4e85](https://github.com/phun-ky/interstellar-tools/commit/c5c4e85e2edfc117d94a42106ce938898dac6bd1))
* 🤖 bump handlebars from 4.7.8 to 4.7.9 ([54ca5f4](https://github.com/phun-ky/interstellar-tools/commit/54ca5f454ef030147261ff7c71833d7915346264))

## [0.33.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.32.0...@interstellar-tools/types@0.33.0) (2026-03-27)

### Tasks

* 🤖 @interstellar-tools/constants@0.33.0 ([dfde465](https://github.com/phun-ky/interstellar-tools/commit/dfde465624c953bb9a8f05eb2cf0cad4a8124b24))
* 🤖 @interstellar-tools/equations@0.33.0 ([ac1017d](https://github.com/phun-ky/interstellar-tools/commit/ac1017ddde4849d664a5a0c2391ca8fcd59fd30e))
* 🤖 @interstellar-tools/temporal@0.33.0 ([b65b97c](https://github.com/phun-ky/interstellar-tools/commit/b65b97c594dcd9625a20ad943a735c4599d3aedd))
* 🤖 bump the minor-and-patch group across 1 directory with 3 updates ([ef81fe1](https://github.com/phun-ky/interstellar-tools/commit/ef81fe1b92579869f39f6f2304a00547fc169fb1))

## [0.32.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.31.0...@interstellar-tools/types@0.32.0) (2026-03-26)

### Tasks

* 🤖 @interstellar-tools/constants@0.32.0 ([5064fa7](https://github.com/phun-ky/interstellar-tools/commit/5064fa7e6c37fbbd9f907e4c5cf5f917aa3fbd62))
* 🤖 @interstellar-tools/equations@0.32.0 ([cacd2f9](https://github.com/phun-ky/interstellar-tools/commit/cacd2f9d849ea52deb0eecd16f193353994a745d))
* 🤖 @interstellar-tools/temporal@0.32.0 ([a4ebc6d](https://github.com/phun-ky/interstellar-tools/commit/a4ebc6d5149d12dcc0fffff776c538dfc852054e))
* 🤖 bump picomatch ([61d4c56](https://github.com/phun-ky/interstellar-tools/commit/61d4c561a4621ff4528057d7e39ba9949ebfcb11))

## [0.31.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.30.0...@interstellar-tools/types@0.31.0) (2026-03-17)

### Tasks

* 🤖 @interstellar-tools/constants@0.31.0 ([2f0fc18](https://github.com/phun-ky/interstellar-tools/commit/2f0fc1895abba2017439ed1278d226c293364472))
* 🤖 @interstellar-tools/equations@0.31.0 ([9bdb534](https://github.com/phun-ky/interstellar-tools/commit/9bdb534c38223557789e7d0ab36618c0e08ac522))
* 🤖 @interstellar-tools/temporal@0.31.0 ([c179b89](https://github.com/phun-ky/interstellar-tools/commit/c179b8955ebdb0b3a5193acccb90eb8b45b6d5aa))
* 🤖 bump the minor-and-patch group with 2 updates ([eb5efb0](https://github.com/phun-ky/interstellar-tools/commit/eb5efb0bf6cfe9420233afa0e5b3580a4a03e08b))

## [0.30.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.29.0...@interstellar-tools/types@0.30.0) (2026-03-13)

### Tasks

* 🤖 @interstellar-tools/constants@0.30.0 ([e2316dd](https://github.com/phun-ky/interstellar-tools/commit/e2316dd3d006120c7718b6eb896d6b884c1e3db3))
* 🤖 @interstellar-tools/equations@0.30.0 ([5d3551e](https://github.com/phun-ky/interstellar-tools/commit/5d3551e601f86bf414bbbb89f0c886fae51ded7e))
* 🤖 @interstellar-tools/temporal@0.30.0 ([abc57c6](https://github.com/phun-ky/interstellar-tools/commit/abc57c68c214e190fa450f7e27020759ff318c8b))
* 🤖 bump dompurify from 3.3.1 to 3.3.2 ([c72e827](https://github.com/phun-ky/interstellar-tools/commit/c72e82742eaaad749ebc676ed858d35f025e4634))

## [0.29.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.28.0...@interstellar-tools/types@0.29.0) (2026-03-10)

### Tasks

* 🤖 @interstellar-tools/constants@0.29.0 ([4075d2b](https://github.com/phun-ky/interstellar-tools/commit/4075d2be43a361277b85b6475d1bf69314cc4bbb))
* 🤖 @interstellar-tools/equations@0.29.0 ([254e39d](https://github.com/phun-ky/interstellar-tools/commit/254e39da4ed53aefa300d9e0a4fb6176b9390be0))
* 🤖 @interstellar-tools/temporal@0.29.0 ([8579a1f](https://github.com/phun-ky/interstellar-tools/commit/8579a1fb7218341376b72f35f3af1c210200b1a6))
* 🤖 bump the minor-and-patch group with 4 updates ([ea3e793](https://github.com/phun-ky/interstellar-tools/commit/ea3e793528336be5615fde69e0c6cac79b940865))

## [0.28.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.27.0...@interstellar-tools/types@0.28.0) (2026-03-03)

### Tasks

* 🤖 @interstellar-tools/constants@0.28.0 ([486bc97](https://github.com/phun-ky/interstellar-tools/commit/486bc97f8ad7c2195eb42559ebae8a0ce6bdbd40))
* 🤖 @interstellar-tools/equations@0.28.0 ([db7a965](https://github.com/phun-ky/interstellar-tools/commit/db7a965afc9d3e1ebd5c0255104c88b96c2881e1))
* 🤖 @interstellar-tools/temporal@0.28.0 ([c597965](https://github.com/phun-ky/interstellar-tools/commit/c59796596cee383f14ba21136efffc2ff66fbe0e))
* 🤖 bump the minor-and-patch group with 2 updates ([1598549](https://github.com/phun-ky/interstellar-tools/commit/159854972501247996acc6e069c0159b6a1f5032))

## [0.27.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.26.0...@interstellar-tools/types@0.27.0) (2026-03-02)

### Tasks

* 🤖 @interstellar-tools/constants@0.27.0 ([359a4d1](https://github.com/phun-ky/interstellar-tools/commit/359a4d11bd2a01bdb3bd479454a9602a4e94c350))
* 🤖 @interstellar-tools/equations@0.27.0 ([abec4ab](https://github.com/phun-ky/interstellar-tools/commit/abec4abd1538f6d02dc68477b768c8b74f6bb023))
* 🤖 @interstellar-tools/temporal@0.27.0 ([1815d76](https://github.com/phun-ky/interstellar-tools/commit/1815d765f3254eae98256154fc7a2823cfe7c272))
* 🤖 bump minimatch from 3.1.2 to 3.1.5 ([3a83d80](https://github.com/phun-ky/interstellar-tools/commit/3a83d8001bbcefa7c14643d9dbf0fd9745b2605c))

## [0.26.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.25.0...@interstellar-tools/types@0.26.0) (2026-03-02)

### Tasks

* 🤖 @interstellar-tools/constants@0.26.0 ([8a7c03d](https://github.com/phun-ky/interstellar-tools/commit/8a7c03dbc114072831624a077166ca628fb6427b))
* 🤖 @interstellar-tools/equations@0.26.0 ([c301ab2](https://github.com/phun-ky/interstellar-tools/commit/c301ab267b902643686301e07e1cda21194e5f60))
* 🤖 @interstellar-tools/temporal@0.26.0 ([faf3448](https://github.com/phun-ky/interstellar-tools/commit/faf3448f77e5be390f34adad28aacec8fe097980))
* 🤖 bump basic-ftp from 5.1.0 to 5.2.0 ([f4d6e3b](https://github.com/phun-ky/interstellar-tools/commit/f4d6e3bd1fb38ca1219927d41a724c781fef3a8b))

## [0.25.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.24.0...@interstellar-tools/types@0.25.0) (2026-03-02)

### Tasks

* 🤖 @interstellar-tools/constants@0.25.0 ([097b86c](https://github.com/phun-ky/interstellar-tools/commit/097b86c3fa190ba636acdbccb614a9309bbade71))
* 🤖 @interstellar-tools/equations@0.25.0 ([82e7bf1](https://github.com/phun-ky/interstellar-tools/commit/82e7bf131351b770750d8ffabe160d8a572ac0e9))
* 🤖 @interstellar-tools/temporal@0.25.0 ([c9c5c70](https://github.com/phun-ky/interstellar-tools/commit/c9c5c70d9c3013c4cd3388880e55fd8d76b85259))
* 🤖 bump rollup from 4.55.1 to 4.59.0 ([7e95026](https://github.com/phun-ky/interstellar-tools/commit/7e950269918a7c64c19d1892e6dc361a10286524))

## [0.24.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.23.0...@interstellar-tools/types@0.24.0) (2026-02-24)

### Tasks

* 🤖 @interstellar-tools/constants@0.24.0 ([d17f4c5](https://github.com/phun-ky/interstellar-tools/commit/d17f4c545ba92a7338ac31648fda61a9f3f8fb8f))
* 🤖 @interstellar-tools/equations@0.24.0 ([12bfc8e](https://github.com/phun-ky/interstellar-tools/commit/12bfc8ebeb11d318077c4aa4c6adb326424ea1b3))
* 🤖 @interstellar-tools/temporal@0.24.0 ([a02f86c](https://github.com/phun-ky/interstellar-tools/commit/a02f86c5eb337403dee67ca576427d9561651dfe))
* 🤖 bump the minor-and-patch group with 3 updates ([723704b](https://github.com/phun-ky/interstellar-tools/commit/723704ba5a4893516a2c36126425bfdf24737123))

## [0.23.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.22.0...@interstellar-tools/types@0.23.0) (2026-02-17)

### Tasks

* 🤖 @interstellar-tools/constants@0.23.0 ([89ccfd3](https://github.com/phun-ky/interstellar-tools/commit/89ccfd38e29ad71444c5b3d5c558a9cb6c9ddee7))
* 🤖 @interstellar-tools/equations@0.23.0 ([05d3e59](https://github.com/phun-ky/interstellar-tools/commit/05d3e598438e59ff0542ca0c020d74064167998b))
* 🤖 @interstellar-tools/temporal@0.23.0 ([c87c90b](https://github.com/phun-ky/interstellar-tools/commit/c87c90bb835e5b7b15839add2c1777587e488292))
* 🤖 bump the minor-and-patch group with 10 updates ([7e405f1](https://github.com/phun-ky/interstellar-tools/commit/7e405f1228e9abc7441dbe23712b1bc0ca393ef1))

## [0.22.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.21.0...@interstellar-tools/types@0.22.0) (2026-01-27)

### Tasks

* 🤖 @interstellar-tools/constants@0.22.0 ([03466ec](https://github.com/phun-ky/interstellar-tools/commit/03466ec45cd6baecaccf25521a8a0b3713a046b9))
* 🤖 @interstellar-tools/equations@0.22.0 ([06c757d](https://github.com/phun-ky/interstellar-tools/commit/06c757d3956db6092afe54b6ce569a5792838a05))
* 🤖 @interstellar-tools/temporal@0.22.0 ([577e9f8](https://github.com/phun-ky/interstellar-tools/commit/577e9f847d65fef811744af1f09121cccd065e75))
* 🤖 bump lodash from 4.17.21 to 4.17.23 ([f2648d1](https://github.com/phun-ky/interstellar-tools/commit/f2648d114bbb145206d91541e6a0ccea28161d90))

## [0.21.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.20.0...@interstellar-tools/types@0.21.0) (2026-01-13)

### Tasks

* 🤖 @interstellar-tools/constants@0.21.0 ([6322302](https://github.com/phun-ky/interstellar-tools/commit/63223028829c50cdf4c785a1fce880c73006cbf8))
* 🤖 @interstellar-tools/equations@0.21.0 ([19d208c](https://github.com/phun-ky/interstellar-tools/commit/19d208c76b530d857ebe622841af4f60709a4354))
* 🤖 @interstellar-tools/temporal@0.21.0 ([972e077](https://github.com/phun-ky/interstellar-tools/commit/972e07731b933d38d1c4f3b4c3eeb32e8801aff5))
* 🤖 bump the minor-and-patch group with 4 updates ([3022108](https://github.com/phun-ky/interstellar-tools/commit/30221087a4004b3d191cfdd6a4fb4da1f9093604))

## [0.20.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.19.0...@interstellar-tools/types@0.20.0) (2026-01-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.20.0 ([c445013](https://github.com/phun-ky/interstellar-tools/commit/c445013524622e9ea279ba08be56c7f105a9c969))
* 🤖 @interstellar-tools/equations@0.20.0 ([5c99487](https://github.com/phun-ky/interstellar-tools/commit/5c99487412e03bea2b52b702fffd067d224d5ffc))
* 🤖 @interstellar-tools/temporal@0.20.0 ([f42e730](https://github.com/phun-ky/interstellar-tools/commit/f42e730e33c3d96700ccfe3c2a04ff68d0f27a16))
* 🤖 bump preact from 10.28.1 to 10.28.2 ([11b0de8](https://github.com/phun-ky/interstellar-tools/commit/11b0de8364aa3d26a095c5ccd682b328cf9f5d0e))

## [0.19.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.18.0...@interstellar-tools/types@0.19.0) (2026-01-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.19.0 ([82d5952](https://github.com/phun-ky/interstellar-tools/commit/82d59525ed67d9213970f914af57fbb98de702a1))
* 🤖 @interstellar-tools/equations@0.19.0 ([70fa954](https://github.com/phun-ky/interstellar-tools/commit/70fa954c0fb5df3750826ce3872b5169aee523ee))
* 🤖 @interstellar-tools/temporal@0.19.0 ([2e2b202](https://github.com/phun-ky/interstellar-tools/commit/2e2b202d229dd2bbf051e778ac4539b838609d43))
* 🤖 Do not include comments in coverage ([e599687](https://github.com/phun-ky/interstellar-tools/commit/e5996878f25f6a62192e1435487d8378a3190736))
* 🤖 Update todo ([8ff6c35](https://github.com/phun-ky/interstellar-tools/commit/8ff6c3506afb90bb244b991702846dcfff79904e))

### Feature

* 🎸 Add more equations and documentation ([75ffd0a](https://github.com/phun-ky/interstellar-tools/commit/75ffd0a3d8eb0e1d3d2e2cb42c80a6c8cf3c004a))

### Refactoring

* 💡 Inclusive interval ([2a8e956](https://github.com/phun-ky/interstellar-tools/commit/2a8e956be49ecf6d2e1ee5c8c791ab3ca025242e))

## [0.18.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.17.0...@interstellar-tools/types@0.18.0) (2026-01-06)

### Tasks

* 🤖 @interstellar-tools/constants@0.18.0 ([cd682e3](https://github.com/phun-ky/interstellar-tools/commit/cd682e37825b6ef0f3057f275d663cc8a87152bd))
* 🤖 @interstellar-tools/equations@0.18.0 ([1ec1297](https://github.com/phun-ky/interstellar-tools/commit/1ec12972218c75d9a87bf3cd75d5ab093ec6d61b))
* 🤖 @interstellar-tools/temporal@0.18.0 ([56484ac](https://github.com/phun-ky/interstellar-tools/commit/56484aca48842ed5731d85ca41109e8409289196))
* 🤖 bump the major-updates group across 1 directory with 3 updates ([8720153](https://github.com/phun-ky/interstellar-tools/commit/8720153d4e590f6b4ddc7bee7b269187a2cddc9b))
* 🤖 Replace `glob` with `glob-bin` ([dce3219](https://github.com/phun-ky/interstellar-tools/commit/dce32194f5ddd8f18b28382658e6428ec028849d))

## [0.17.0](///compare/@interstellar-tools/types@0.16.0...@interstellar-tools/types@0.17.0) (2026-01-05)

## [0.16.0](///compare/@interstellar-tools/types@0.15.0...@interstellar-tools/types@0.16.0) (2026-01-05)

### Features

* 🎸 Add more equations 045816e

## [0.15.0](///compare/@interstellar-tools/types@0.14.0...@interstellar-tools/types@0.15.0) (2025-12-13)

## [0.14.0](///compare/@interstellar-tools/types@0.13.0...@interstellar-tools/types@0.14.0) (2025-12-02)

## [0.13.0](///compare/@interstellar-tools/types@0.12.0...@interstellar-tools/types@0.13.0) (2025-12-02)

## [0.12.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.11.0...@interstellar-tools/types@0.12.0) (2025-11-25)

### Tasks

* 🤖 @interstellar-tools/constants@0.12.0 ([e78ecfa](https://github.com/phun-ky/interstellar-tools/commit/e78ecfabe2c7ce9fd60e5125114a3414e27a4835))
* 🤖 @interstellar-tools/equations@0.12.0 ([983446a](https://github.com/phun-ky/interstellar-tools/commit/983446a3358885bb93a7a8e7983c0057dd6580b5))
* 🤖 @interstellar-tools/temporal@0.12.0 ([ec2c8c5](https://github.com/phun-ky/interstellar-tools/commit/ec2c8c56554d1cfc8b9c3414bb028dbf246bdabc))

## [0.11.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.10.0...@interstellar-tools/types@0.11.0) (2025-11-25)

### Tasks

* 🤖 @interstellar-tools/constants@0.11.0 ([0e731df](https://github.com/phun-ky/interstellar-tools/commit/0e731df8698fc988387c13c2dded07e477e0a538))
* 🤖 @interstellar-tools/equations@0.11.0 ([86841ce](https://github.com/phun-ky/interstellar-tools/commit/86841ce9df874a187022334b8b3c8f18949985d5))
* 🤖 @interstellar-tools/temporal@0.11.0 ([6b99b77](https://github.com/phun-ky/interstellar-tools/commit/6b99b77366a16bbec960d9f67a81ab2d2a34b924))
* 🤖 Add more headings to table of contents ([a3d3f44](https://github.com/phun-ky/interstellar-tools/commit/a3d3f4417e654c75bcb74001a4c739e7824c79f6))
* 🤖 Ignore documentation from coverage ([e2bd882](https://github.com/phun-ky/interstellar-tools/commit/e2bd88241ec1516938fe02603a58bfab94bb6b89))
* 🤖 trying to fix labels ([c39c0fc](https://github.com/phun-ky/interstellar-tools/commit/c39c0fc9945f00e6ec6f0aa6eaf6f35f587a2fe9))
* 🤖 update deps ([f8b0744](https://github.com/phun-ky/interstellar-tools/commit/f8b0744055f31244871723e5b6babab6dd514507))
* 🤖 Update todo ([0c627f2](https://github.com/phun-ky/interstellar-tools/commit/0c627f25b1bde133d3b97931c6363645d097a039))

### Documentation

* ✏️ Add more usage documentation ([4bd8b4b](https://github.com/phun-ky/interstellar-tools/commit/4bd8b4b2bfc5b90caa21ea49d3b5cb1d5cb8b9e8))
* ✏️ Add usage documentation for `oberthEnergyGain` ([7bdf6e2](https://github.com/phun-ky/interstellar-tools/commit/7bdf6e25d8b2bb29887911f3ddd233bf23eac036))
* ✏️ Regenerate docs ([7bce033](https://github.com/phun-ky/interstellar-tools/commit/7bce0338e04da33607fc8a944177e457134e40b5))
* ✏️ Regenerate documentation ([88935b7](https://github.com/phun-ky/interstellar-tools/commit/88935b751261461ce59c30273e565d058aae50f1))
* ✏️ Regenerate documentation ([5462dfd](https://github.com/phun-ky/interstellar-tools/commit/5462dfd597336dd4aa57edc1e894b564d387586b))

### Feature

* 🎸 Add `combineBurnsDeltaV` ([0503b23](https://github.com/phun-ky/interstellar-tools/commit/0503b236b3a22f091d0904f42ae562f138ec08a3))
* 🎸 Add `oberthEnergyGain` ([a7e1e30](https://github.com/phun-ky/interstellar-tools/commit/a7e1e3029f477bdcd93a68f118266bdac9074755))
* 🎸 Add planeChangeDeltaV function ([fcddcd6](https://github.com/phun-ky/interstellar-tools/commit/fcddcd6cf8894a6965ae04c7c30d1373c63b03a0))

### Refactoring

* 💡 Use a better color for katex ([f7ec493](https://github.com/phun-ky/interstellar-tools/commit/f7ec49393ac3c1d0725bd8f7eba63e899b1c0007))

## [0.10.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.9.0...@interstellar-tools/types@0.10.0) (2025-11-20)

### Tasks

* 🤖 @interstellar-tools/constants@0.10.0 ([130f252](https://github.com/phun-ky/interstellar-tools/commit/130f25252304705d141a32ac385566350678bc32))
* 🤖 @interstellar-tools/equations@0.10.0 ([5404a53](https://github.com/phun-ky/interstellar-tools/commit/5404a53bb67778cf8c9c6bbf36d26c569996a7de))
* 🤖 @interstellar-tools/temporal@0.10.0 ([9e892e6](https://github.com/phun-ky/interstellar-tools/commit/9e892e6f5efa5b457175c943ce22da8555eee563))
* 🤖 Update todo ([d734219](https://github.com/phun-ky/interstellar-tools/commit/d734219d923d9bbfc60b60791b93dce14d0e8a6b))

### Documentation

* ✏️ Regenerate documentation ([ae9beb0](https://github.com/phun-ky/interstellar-tools/commit/ae9beb0294d08cf944c54ddef688e7c1eac7516a))

### Feature

* 🎸 add Hohmann transfer + tests ([8e4fe75](https://github.com/phun-ky/interstellar-tools/commit/8e4fe75a07b42cadc88954820349dccaa19bbbc8))

### Refactoring

* 💡 Add navigation for usage ([bf0cb4d](https://github.com/phun-ky/interstellar-tools/commit/bf0cb4df9fbee6ac7f27715b48361b0a21b914d7))

## [0.9.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.8.0...@interstellar-tools/types@0.9.0) (2025-11-18)

### Tasks

* 🤖 @interstellar-tools/constants@0.9.0 ([f3e06b6](https://github.com/phun-ky/interstellar-tools/commit/f3e06b6776175743404f5e2b4add122a2250d2e4))
* 🤖 @interstellar-tools/equations@0.9.0 ([0c97ab8](https://github.com/phun-ky/interstellar-tools/commit/0c97ab8d359c976d6a8a6aed1b09d86d90a35a8c))
* 🤖 @interstellar-tools/temporal@0.9.0 ([f95b4e6](https://github.com/phun-ky/interstellar-tools/commit/f95b4e67356e916cda85c1febf87ef199e571f85))

### Documentation

* ✏️ Regenerate documentation ([d4bcf19](https://github.com/phun-ky/interstellar-tools/commit/d4bcf191574a1b49864af01b0f45d8819fad6c43))
* ✏️ Update readme and about ([40bab88](https://github.com/phun-ky/interstellar-tools/commit/40bab888a1aa9b35573496c2dc9e9f669bce6a29))

## [0.8.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.7.0...@interstellar-tools/types@0.8.0) (2025-11-18)

### Tasks

* 🤖 @interstellar-tools/constants@0.8.0 ([1ee9745](https://github.com/phun-ky/interstellar-tools/commit/1ee9745dff2ec9611ee897fa4d91f1b6c04debef))
* 🤖 @interstellar-tools/equations@0.8.0 ([4972be7](https://github.com/phun-ky/interstellar-tools/commit/4972be7d715875d4b7ed6f340ad610ddf6e25a1b))
* 🤖 @interstellar-tools/temporal@0.8.0 ([a02d6e8](https://github.com/phun-ky/interstellar-tools/commit/a02d6e8c81103f2850eef311a9656b612a4d9664))
* 🤖 bump glob from 11.0.3 to 11.1.0 ([a46ab7b](https://github.com/phun-ky/interstellar-tools/commit/a46ab7baf5200c5988be17bd5c3c300b154837a2))

## [0.7.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.6.0...@interstellar-tools/types@0.7.0) (2025-11-17)

### Tasks

* 🤖 @interstellar-tools/constants@0.7.0 ([f036954](https://github.com/phun-ky/interstellar-tools/commit/f03695451dcf443f4bba8bdfcf8421fcb39f2288))
* 🤖 @interstellar-tools/equations@0.7.0 ([83644cb](https://github.com/phun-ky/interstellar-tools/commit/83644cba56856918b68e7c22243a923ca25b9cf2))
* 🤖 @interstellar-tools/temporal@0.7.0 ([07acfd1](https://github.com/phun-ky/interstellar-tools/commit/07acfd1fbce67c4b0fdcd4a030a20e6498698933))
* 🤖 Update TODO ([5777b24](https://github.com/phun-ky/interstellar-tools/commit/5777b24a804cf4359280008d250ef791de49015c))

### Documentation

* ✏️ Regenerate the documentation ([153a4f1](https://github.com/phun-ky/interstellar-tools/commit/153a4f163f98873b26bc1ee51c9e28bac00873fe))

### Feature

* 🎸 Add flightPathAngleFromTrueAnomaly (γ from ν,e) ([c68df74](https://github.com/phun-ky/interstellar-tools/commit/c68df7479273204439f6de8025488b1bed3f54c1))

### Bug

* 🐛 Add missing export ([e71c473](https://github.com/phun-ky/interstellar-tools/commit/e71c4737f2940e8dc1d4b7896dd25a9b6afe17df))

### Refactoring

* 💡 Refine the type for Radians ([0bd6eda](https://github.com/phun-ky/interstellar-tools/commit/0bd6edadbc73b90598cd08a1edb08b71b989d534))
* 💡 Robust solveKeplerBisection + tests ([40b5596](https://github.com/phun-ky/interstellar-tools/commit/40b559633c3f7a525120a836a57a9115d4822708))

## [0.6.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.5.0...@interstellar-tools/types@0.6.0) (2025-11-17)

### Tasks

* 🤖 @interstellar-tools/constants@0.6.0 ([fa437a4](https://github.com/phun-ky/interstellar-tools/commit/fa437a4b81880654656b07bee7ef96cf5ff1ae82))
* 🤖 @interstellar-tools/equations@0.6.0 ([6519984](https://github.com/phun-ky/interstellar-tools/commit/65199846942b875d80d2557f62f38504cdda1d7c))
* 🤖 @interstellar-tools/temporal@0.6.0 ([6defbba](https://github.com/phun-ky/interstellar-tools/commit/6defbbaf3c234d39a3305564c82085774727c16c))
* 🤖 Add scripts to generate documentation partials ([40f7978](https://github.com/phun-ky/interstellar-tools/commit/40f79785204080aa51e6ac5cd00a7402ef563cb5))
* 🤖 Make sure we can reference types in constants ([5116664](https://github.com/phun-ky/interstellar-tools/commit/511666434e4933c34fdaa0091d081121ef509832))
* 🤖 Update dependencies ([cf34854](https://github.com/phun-ky/interstellar-tools/commit/cf34854021583320af02acb14e96d29ec3c9afeb))

### Documentation

* ✏️ Add warning to equatinos to let users know YMMV ([070dde2](https://github.com/phun-ky/interstellar-tools/commit/070dde2b032b7a1ba261af1781141ac24afe2a8c))
* ✏️ Regenerate docs ([608dc7b](https://github.com/phun-ky/interstellar-tools/commit/608dc7b8f05ebb7ebbfbc4c62613e1ccdf458f9d))
* ✏️ Some adjustments to jsdoc ([8afccb4](https://github.com/phun-ky/interstellar-tools/commit/8afccb4c7410fc7575141b671563dde10d6a6609))
* ✏️ Use correct tense ([c5151ee](https://github.com/phun-ky/interstellar-tools/commit/c5151eeb3ced5644825bc7219f6cc964acd40938))

### Feature

* 🎸 Add datasets for celestial bodies to constants ([ea0a869](https://github.com/phun-ky/interstellar-tools/commit/ea0a86937873dd87778d2639a79625d7c05309a7))

### Bug

* 🐛 Add missing export ([6e99843](https://github.com/phun-ky/interstellar-tools/commit/6e9984380d54de3ea30862ebc94b39dc0cd8312c))

### Refactoring

* 💡 Adjust table styling ([1edba1d](https://github.com/phun-ky/interstellar-tools/commit/1edba1d941da39a9f8403706e55af638e235f85c))

## [0.5.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.4.0...@interstellar-tools/types@0.5.0) (2025-11-16)

### Tasks

* 🤖 @interstellar-tools/constants@0.5.0 ([c3bf524](https://github.com/phun-ky/interstellar-tools/commit/c3bf524ff0aa1c2f8a43f3765ecf4b78029e5731))
* 🤖 @interstellar-tools/equations@0.5.0 ([3d23750](https://github.com/phun-ky/interstellar-tools/commit/3d23750c59616cef3aaa15e8ec8cef75e1bc047d))
* 🤖 @interstellar-tools/temporal@0.5.0 ([89c0887](https://github.com/phun-ky/interstellar-tools/commit/89c088772797424ffc288823664a8da9cf44f500))
* 🤖 bump js-yaml from 4.1.0 to 4.1.1 ([2f30a48](https://github.com/phun-ky/interstellar-tools/commit/2f30a48a272a12124b13b89afc699bff9786b8a9))

## [0.4.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.3.0...@interstellar-tools/types@0.4.0) (2025-11-16)

### Tasks

* 🤖 @interstellar-tools/constants@0.4.0 ([e9ed1a2](https://github.com/phun-ky/interstellar-tools/commit/e9ed1a26925bee39b50f4f1067d7bf4586a79eb8))
* 🤖 @interstellar-tools/equations@0.4.0 ([167323b](https://github.com/phun-ky/interstellar-tools/commit/167323b927ff3af7ea2792487ae005414ac70c8f))
* 🤖 @interstellar-tools/temporal@0.4.0 ([4a10117](https://github.com/phun-ky/interstellar-tools/commit/4a10117cb9f8e67430d11608a34622a5b19b67b6))

### Documentation

* ✏️ Dead links are no more, updated documentation ([f95c6a1](https://github.com/phun-ky/interstellar-tools/commit/f95c6a11463bbfce51022f567a5a6fa9f23f0f18))

## [0.3.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.2.0...@interstellar-tools/types@0.3.0) (2025-11-14)

### Tasks

* 🤖 @interstellar-tools/constants@0.3.0 ([743eb04](https://github.com/phun-ky/interstellar-tools/commit/743eb0490e921bbce2bea1cec22984c180f19b44))
* 🤖 @interstellar-tools/equations@0.3.0 ([7e924d7](https://github.com/phun-ky/interstellar-tools/commit/7e924d71d80badf11003598de78c8e72d430942e))
* 🤖 @interstellar-tools/temporal@0.3.0 ([f2dae12](https://github.com/phun-ky/interstellar-tools/commit/f2dae12c29c605a0e3016055b727ee416bf1d074))
* 🤖 Delete files that is now in `.gitignore` ([cbb43f7](https://github.com/phun-ky/interstellar-tools/commit/cbb43f7de01ac00540c06aef4517b20aa9258280))
* 🤖 reinstall ([42dcb41](https://github.com/phun-ky/interstellar-tools/commit/42dcb41aa11952e7ae11e5dfab33d12aed80310d))
* 🤖 Update dependencies ([7f69ef1](https://github.com/phun-ky/interstellar-tools/commit/7f69ef1cdcae94524fd5860b2f8dc549143e8207))
* 🤖 Update todo ([5089b31](https://github.com/phun-ky/interstellar-tools/commit/5089b3130a0ee1ffa8dc20db5c1543ac645aa77b))

### Documentation

* ✏️ Add link to visVivaSpeed in circularSpeed ([f55d03c](https://github.com/phun-ky/interstellar-tools/commit/f55d03c861ebe7d658e4929a7e80e2ab39137acb))
* ✏️ Update and refactor/regroup documentation ([107c209](https://github.com/phun-ky/interstellar-tools/commit/107c209c16b4c15029eb686f4ffaf5387abe70ca))
* ✏️ Update documentation ([b6b46ae](https://github.com/phun-ky/interstellar-tools/commit/b6b46ae674ac82d6d04d8f8b695eda2d05bbfb0a))
* ✏️ Update link in example ([688a1e1](https://github.com/phun-ky/interstellar-tools/commit/688a1e188ddfe8b8f6478a12c534eb7fde80a55a))
* ✏️ Use group instead of categories ([37c1f0c](https://github.com/phun-ky/interstellar-tools/commit/37c1f0c5cb56904a97ffcb9c7a1a891e226d923a))

### Feature

* 🎸 Add function for specificAngularMomentum equation ([e0ff3c2](https://github.com/phun-ky/interstellar-tools/commit/e0ff3c263a77605d7fd0ba3b01a73c6b7b851777))
* 🎸 Add function for the periApoapsisRadii equation ([6f23892](https://github.com/phun-ky/interstellar-tools/commit/6f238923e7cd3811eb231103468f717080a78b27))
* 🎸 Add new equation for escape speed ([b2fa558](https://github.com/phun-ky/interstellar-tools/commit/b2fa558011d845407b14fe9ca9a4a4435ef00b52))

### Refactoring

* 💡 Move equations in categorized folders ([1d7c8e3](https://github.com/phun-ky/interstellar-tools/commit/1d7c8e336328d001e8362f0e65354a600f806e0a))
* 💡 Recategorize the equations ([b02ea21](https://github.com/phun-ky/interstellar-tools/commit/b02ea2173dfc5458d23ba8e154f315c6eecf3261))
* 💡 Rename categories ([d5c1919](https://github.com/phun-ky/interstellar-tools/commit/d5c19194675a2e74ef04d5905c0d6763b157a7a4))
* 💡 Rename test files ([39d50d3](https://github.com/phun-ky/interstellar-tools/commit/39d50d364df57cdc50a72d036a7e6f36f9c94df6))

## [0.2.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.1.2...@interstellar-tools/types@0.2.0) (2025-11-13)

### Tasks

* 🤖 @interstellar-tools/constants@0.2.0 ([968219a](https://github.com/phun-ky/interstellar-tools/commit/968219a6358dde9ae49d7f5f690b6cc603f2b07a))
* 🤖 @interstellar-tools/equations@0.2.0 ([eb5067b](https://github.com/phun-ky/interstellar-tools/commit/eb5067b0052adfea1396a4a3085a04d148c57ac0))
* 🤖 @interstellar-tools/temporal@0.2.0 ([c2436e7](https://github.com/phun-ky/interstellar-tools/commit/c2436e7b2a486e25b6f9220c42b40cc94c09e062))
* 🤖 A little todo-list to help development ([885e41f](https://github.com/phun-ky/interstellar-tools/commit/885e41f01bb4de165b258a59db559410648cea89))
* 🤖 Update deps ([5ff82c7](https://github.com/phun-ky/interstellar-tools/commit/5ff82c7a8b3b4e58b919374462351384862caf4e))

### Documentation

* ✏️ Typo ([1886ca2](https://github.com/phun-ky/interstellar-tools/commit/1886ca28354493bccddcefd4d844e99800b87d3e))
* ✏️ Update documentation ([8b6cb24](https://github.com/phun-ky/interstellar-tools/commit/8b6cb24238a626e53487d5601c5eecacef466536))
* ✏️ Use links for global error objects ([81bc140](https://github.com/phun-ky/interstellar-tools/commit/81bc1409caa9cc4ef0b36345fa653b97f75377ce))

### Feature

* 🎸 Add new equation functions for core dynamics ([a7d9bd8](https://github.com/phun-ky/interstellar-tools/commit/a7d9bd8985c546816242efd2b9b8372d288dc5e5))

## [0.1.2](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/types@0.1.1...@interstellar-tools/types@0.1.2) (2025-11-13)

### Tasks

* 🤖 @interstellar-tools/constants@0.1.2 ([a1af7fb](https://github.com/phun-ky/interstellar-tools/commit/a1af7fba4c88ce880f24aac2e8981727c034aa74))
* 🤖 @interstellar-tools/equations@0.1.2 ([64b6a2b](https://github.com/phun-ky/interstellar-tools/commit/64b6a2b8fb74470dfda9ad09fb1eed5382ec9f6a))
* 🤖 @interstellar-tools/temporal@0.1.2 ([5319913](https://github.com/phun-ky/interstellar-tools/commit/531991338e26c78b4865ccfdbc8029ff4b47bfc0))
* 🤖 publish ([751aa76](https://github.com/phun-ky/interstellar-tools/commit/751aa76c9089c583379f1a8abd816435ed2614a7))

### Documentation

* ✏️ Change route property for typedoc ([3c55d39](https://github.com/phun-ky/interstellar-tools/commit/3c55d39665661bc02c4d18db9f2633669492723a))
* ✏️ Remove redundant yarn install information ([f613425](https://github.com/phun-ky/interstellar-tools/commit/f613425043c94828d8fadf35a707105a661f469f))

## 0.1.1 (2025-11-13)

### Tasks

* 🤖 @interstellar-tools/constants@0.1.1 ([bc432e4](https://github.com/phun-ky/interstellar-tools/commit/bc432e435653a1dd4df198008bbddf0ed484a85b))
* 🤖 @interstellar-tools/equations@0.1.1 ([bb1e83f](https://github.com/phun-ky/interstellar-tools/commit/bb1e83f60a5751196b162edd9f6fab5a8688850d))
* 🤖 @interstellar-tools/temporal@0.1.1 ([4cf2521](https://github.com/phun-ky/interstellar-tools/commit/4cf2521d3b9f06cd390fcdfb7055d1275817cf8f))
* 🤖 Trying to fix publish ([61f8695](https://github.com/phun-ky/interstellar-tools/commit/61f8695341d00f6ef7d231a7e105d43d667ebbd5))
* 🤖 Update `.gitignore` ([04c1866](https://github.com/phun-ky/interstellar-tools/commit/04c18664325f7ed79d7ec192eec51b811588c27b))
* failed publish ([4ec7bd5](https://github.com/phun-ky/interstellar-tools/commit/4ec7bd500e05dd91ee0f45b6155853c839cac9df))
* Initial commit ([c81d1e7](https://github.com/phun-ky/interstellar-tools/commit/c81d1e7bc9086d7cd097d8acf28549a0f9d3aced))
* install deps ([4458019](https://github.com/phun-ky/interstellar-tools/commit/445801997e2dfb6c09d5eefc8b4e547254195a03))

### Feature

* 🎸 Added constants, types, equations and temporal ([0b05037](https://github.com/phun-ky/interstellar-tools/commit/0b050376672bfe72b3168e69df04d4591291dbc8))
