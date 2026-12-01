# Changelog

## [2.3.1](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%402.3.0...%40interstellar-tools%2Fequations%402.3.1) (2026-12-01)

### Documentation

* guide and tutorial steps for line of sight, shadows, profiles and the Sun ([6e79a89](https://github.com/phun-ky/interstellar-tools/commit/6e79a899d41d77c9fbb3b66474114893c0763b79)), references [#467](https://github.com/phun-ky/interstellar-tools/issues/467)

### Bug

* **deps:** drop glob-bin, which pins a vulnerable glob (GHSA-qxr8-q827-836c) ([c1c20b5](https://github.com/phun-ky/interstellar-tools/commit/c1c20b583adb4d644b8b0ea8cea3f0ed15db7661))

## [2.3.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%402.2.4...%40interstellar-tools%2Fequations%402.3.0) (2026-12-01)

### Feature

* **equations:** add sunInSky, the Sun's elevation and azimuth at a place ([88315ca](https://github.com/phun-ky/interstellar-tools/commit/88315ca368717cabd010506d7f86f16b25639daf)), references [#467](https://github.com/phun-ky/interstellar-tools/issues/467)

### Bug

* correct sunInSky opposite the Sun and the viewshed beside gaps ([f6c3397](https://github.com/phun-ky/interstellar-tools/commit/f6c3397f093117b1419f6e1ecc082e60251a162f)), references [#467](https://github.com/phun-ky/interstellar-tools/issues/467)

## [2.2.4](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%402.2.3...%40interstellar-tools%2Fequations%402.2.4) (2026-11-28)

### Bug

* 🐛 Correct type docs and type stateToElements' p as always given ([3fdd3fc](https://github.com/phun-ky/interstellar-tools/commit/3fdd3fc6d2fdc4039b15581c97add34d2a638805))

## [2.2.3](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%402.2.2...%40interstellar-tools%2Fequations%402.2.3) (2026-11-28)

### Bug

* 🐛 Make keplerPropagate accurate from far out on open orbits ([ccd55ab](https://github.com/phun-ky/interstellar-tools/commit/ccd55abb5d0ce8f0f7f10198cd958137e3e0d3c7))

## [2.2.2](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%402.2.1...%40interstellar-tools%2Fequations%402.2.2) (2026-11-27)

### Bug

* 🐛 Stop rk45Integrate at t1 when rounding lands a step on it ([3e20e4a](https://github.com/phun-ky/interstellar-tools/commit/3e20e4a2e3ded6ac873af35394648d9f9128bc87))

## [2.2.1](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%402.2.0...%40interstellar-tools%2Fequations%402.2.1) (2026-11-27)

### Tasks

* 🤖 Write coverage floors as whole numbers ([9a21549](https://github.com/phun-ky/interstellar-tools/commit/9a21549ded6dd096dcd964ab3f9c70fe3bf87b79))

### Bug

* 🐛 Keep a consistent with e near parabolic orbits, and honour edited elements ([2d7ac3b](https://github.com/phun-ky/interstellar-tools/commit/2d7ac3bc11b7196885d91e89068a7751aae2d38c))

## [2.2.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%402.1.0...%40interstellar-tools%2Fequations%402.2.0) (2026-11-27)

### Tasks

* 🤖 bump the minor-and-patch group across 1 directory with 3 updates ([c19c54c](https://github.com/phun-ky/interstellar-tools/commit/c19c54caf7469ae240484c008f6736110b823951))

### Feature

* 🎸 Propagate two-body state vectors on any conic with keplerPropagate ([7465d68](https://github.com/phun-ky/interstellar-tools/commit/7465d6881b51b7aaee73644ceaf39dbcebb6166c))

## [2.1.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%402.0.1...%40interstellar-tools%2Fequations%402.1.0) (2026-11-27)

### Feature

* 🎸 Support parabolic orbits (e = 1) in elementsToState and the state vector tools ([a6d2d8c](https://github.com/phun-ky/interstellar-tools/commit/a6d2d8c24a3e544d075f1174b81e058d986b22dd))

### Markup, white-space, formatting, missing semi-colons...

* 💄 lint the tests for eslint-config-phun-ky 3 ([7d31626](https://github.com/phun-ky/interstellar-tools/commit/7d3162678bce67e379cbe5791b346328d660c584))

## [2.0.1](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%402.0.0...%40interstellar-tools%2Fequations%402.0.1) (2026-11-16)

### Bug

* 🐛 publish the sources the source maps point at ([0b2500e](https://github.com/phun-ky/interstellar-tools/commit/0b2500efdfcd2cebc0324cbc7dc8e847bb1046f1))

## [2.0.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.25.0...%40interstellar-tools%2Fequations%402.0.0) (2026-11-13)

### ⚠ BREAKING CHANGES

* engines.node is >=22.12.0 in every package, dropping
  Node 22.9 to 22.11.

### Tasks

* 🤖 @interstellar-tools/constants@3.0.0 ([5d98738](https://github.com/phun-ky/interstellar-tools/commit/5d98738795aae62f392cdd70fefd01c39ebd4ae2))
* 🤖 @interstellar-tools/temporal@2.0.0 ([a837776](https://github.com/phun-ky/interstellar-tools/commit/a837776ed48a8ac81853cbee9090364dca92293e))
* 🤖 @interstellar-tools/types@3.0.0 ([3c8ddc0](https://github.com/phun-ky/interstellar-tools/commit/3c8ddc0caa8852c508e51a7607b8c67866de1d92))
* 🤖 Require Node 22.12 or later ([98324bd](https://github.com/phun-ky/interstellar-tools/commit/98324bdd410d21d668de8682ccea7fa6c4aa04db)), closes [#305](https://github.com/phun-ky/interstellar-tools/issues/305)

## [1.25.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.24.0...%40interstellar-tools%2Fequations%401.25.0) (2026-11-12)

### Feature

* 🎸 Convert any quantity between units of its kind ([4309431](https://github.com/phun-ky/interstellar-tools/commit/4309431bbce57ff0f08963eb4514960a01751a9f))

## [1.24.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.23.1...%40interstellar-tools%2Fequations%401.24.0) (2026-11-11)

### Feature

* 🎸 Orient a body, tilt its axis and find its subsolar point ([ea19c76](https://github.com/phun-ky/interstellar-tools/commit/ea19c762c37679f8c548108ddb4794cb515da643)), closes [#362](https://github.com/phun-ky/interstellar-tools/issues/362)

## [1.23.1](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.23.0...%40interstellar-tools%2Fequations%401.23.1) (2026-11-11)

### Bug

* 🐛 Turn bodyFixedFromInertialDcmIAU the IAU's way ([c2dc5d8](https://github.com/phun-ky/interstellar-tools/commit/c2dc5d8f792502fc29ece89d23ae198bfde35aab)), references [#362](https://github.com/phun-ky/interstellar-tools/issues/362)

## [1.23.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.22.0...%40interstellar-tools%2Fequations%401.23.0) (2026-11-11)

### Feature

* 🎸 Set galaxies moving, turn their disks, and add supergalactic coordinates ([577cfa8](https://github.com/phun-ky/interstellar-tools/commit/577cfa8889d273eba86bf2e4593d9c4212f354e4)), closes [#373](https://github.com/phun-ky/interstellar-tools/issues/373)

## [1.22.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.21.0...%40interstellar-tools%2Fequations%401.22.0) (2026-11-11)

### Feature

* 🎸 Convert between equatorial and galactic coordinates, and back from galactocentric ([0d62a14](https://github.com/phun-ky/interstellar-tools/commit/0d62a14372577e8dbd7cd7994ec1b0944edda704)), references [#373](https://github.com/phun-ky/interstellar-tools/issues/373)

## [1.21.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.20.0...%40interstellar-tools%2Fequations%401.21.0) (2026-11-11)

### Feature

* 🎸 Place galaxies around the Milky Way's centre with galactocentricPosition ([9e31400](https://github.com/phun-ky/interstellar-tools/commit/9e31400561220dcb6b730983eeacabc72104b38b)), references [#373](https://github.com/phun-ky/interstellar-tools/issues/373)

## [1.20.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.19.1...%40interstellar-tools%2Fequations%401.20.0) (2026-11-10)

### Feature

* 🎸 Place any dataset orbit in 3D on a date, with stateAt ([3f5c2dc](https://github.com/phun-ky/interstellar-tools/commit/3f5c2dc71f71be5a23c91409b48e2a6fefdb1b93)), closes [#372](https://github.com/phun-ky/interstellar-tools/issues/372), references [#373](https://github.com/phun-ky/interstellar-tools/issues/373)

## [1.19.1](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.19.0...%40interstellar-tools%2Fequations%401.19.1) (2026-11-06)

### Tasks

* 🤖 @interstellar-tools/constants@2.0.0 ([af86987](https://github.com/phun-ky/interstellar-tools/commit/af869875bd0c3bae6f830617e7d18a00e8de59ea))
* 🤖 @interstellar-tools/types@2.0.0 ([cc37776](https://github.com/phun-ky/interstellar-tools/commit/cc37776a8197c18bc99838172c4565abf60a7ee0))

### Documentation

* ✏️ Add a Learn page on days on other worlds and Mars time ([b5412d0](https://github.com/phun-ky/interstellar-tools/commit/b5412d09cd4c73d1ad5b73ab53b20b542e2d1b15)), closes [#351](https://github.com/phun-ky/interstellar-tools/issues/351)

### Adding missing tests

* 💍 Escape every regex character in the Learn page's table rows ([a05a1ab](https://github.com/phun-ky/interstellar-tools/commit/a05a1ab7179d6bb478a6697fb2a0e7fff62b126a))

## [1.19.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.18.0...%40interstellar-tools%2Fequations%401.19.0) (2026-11-05)

### Documentation

* ✏️ Link the PLANETS and MOONS datasets from solarDayLength ([5e50953](https://github.com/phun-ky/interstellar-tools/commit/5e50953640d4211914308d8e24f75206f055f8e5))

### Feature

* 🎸 Find the length of a solar day from rotation and orbit ([dbee3df](https://github.com/phun-ky/interstellar-tools/commit/dbee3df7b5f8f118ab1903ec3bb22cc3dc30342b)), closes [#349](https://github.com/phun-ky/interstellar-tools/issues/349)

## [1.18.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.17.0...%40interstellar-tools%2Fequations%401.18.0) (2026-11-05)

### Feature

* 🎸 Add the forces and integrator for numerical propagation ([51fb140](https://github.com/phun-ky/interstellar-tools/commit/51fb140323ce5efe858a179534dbe66816648fe9)), references [#228](https://github.com/phun-ky/interstellar-tools/issues/228)

## [1.17.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.16.0...%40interstellar-tools%2Fequations%401.17.0) (2026-11-05)

### Feature

* 🎸 Estimate orbit decay and satellite lifetime ([da90ecf](https://github.com/phun-ky/interstellar-tools/commit/da90ecfd7fbef708dcce39f59d0f30bea437e098)), closes [#227](https://github.com/phun-ky/interstellar-tools/issues/227)

## [1.16.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.15.0...%40interstellar-tools%2Fequations%401.16.0) (2026-11-05)

### Feature

* 🎸 Model the atmosphere with NRLMSISE-00 ([b3e5f3e](https://github.com/phun-ky/interstellar-tools/commit/b3e5f3e35c41a95c7d1f6024269ed71b6a7c0a70)), closes [#226](https://github.com/phun-ky/interstellar-tools/issues/226)

## [1.15.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.14.0...%40interstellar-tools%2Fequations%401.15.0) (2026-11-05)

### Feature

* 🎸 Estimate the atmosphere's density with the exponential model ([79df918](https://github.com/phun-ky/interstellar-tools/commit/79df918dacae80fae41ca9e6630fdd2d51f96375)), references [#226](https://github.com/phun-ky/interstellar-tools/issues/226)

## [1.14.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.13.0...%40interstellar-tools%2Fequations%401.14.0) (2026-11-05)

### Feature

* 🎸 Design sun-synchronous, repeat ground track and frozen orbits ([34bae1d](https://github.com/phun-ky/interstellar-tools/commit/34bae1d99e20355059747a8f5e1c4119d8b9bc0f)), closes [#229](https://github.com/phun-ky/interstellar-tools/issues/229)

## [1.13.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.12.0...%40interstellar-tools%2Fequations%401.13.0) (2026-11-05)

### Feature

* 🎸 Find the Lagrange points of two bodies ([a42794f](https://github.com/phun-ky/interstellar-tools/commit/a42794f44ad8cae8875dd4980d997d8b511c6799)), closes [#221](https://github.com/phun-ky/interstellar-tools/issues/221)

## [1.12.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.11.1...%40interstellar-tools%2Fequations%401.12.0) (2026-11-04)

### Feature

* 🎸 Find the Sun's position ([031afb9](https://github.com/phun-ky/interstellar-tools/commit/031afb9ad9c100bd5ef76186d82239b3db5976fa)), references [#215](https://github.com/phun-ky/interstellar-tools/issues/215)

## [1.11.1](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.11.0...%40interstellar-tools%2Fequations%401.11.1) (2026-11-04)

### Bug

* 🐛 Require the sibling versions that hold the APIs each package uses ([c42d4eb](https://github.com/phun-ky/interstellar-tools/commit/c42d4ebcf7eafa745ddf1e71e0313b8c68a5a49c))

## [1.11.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.10.0...%40interstellar-tools%2Fequations%401.11.0) (2026-11-04)

### Tasks

* 🤖 Align with the shared repo brief decisions of 2026-10-23 ([645799b](https://github.com/phun-ky/interstellar-tools/commit/645799be19bebdb956ec6eca38269f037dd14cd1)), references [#237](https://github.com/phun-ky/interstellar-tools/issues/237)

### Documentation

* ✏️ Add guide pages for geodesy and maps ([88bdf17](https://github.com/phun-ky/interstellar-tools/commit/88bdf17c1afca9965197985d3d531addc1fe218c)), closes [#201](https://github.com/phun-ky/interstellar-tools/issues/201)

### Feature

* 🎸 Add the Earth rotation angle and sidereal time to equations ([34e1bcc](https://github.com/phun-ky/interstellar-tools/commit/34e1bccd2eb4e70e6f1eb29b0da78b789cfe7101)), closes [#209](https://github.com/phun-ky/interstellar-tools/issues/209)

## [1.10.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.9.0...%40interstellar-tools%2Fequations%401.10.0) (2026-11-04)

### Feature

* 🎸 Add the height above a sphere and above an ellipsoid to equations ([47e7161](https://github.com/phun-ky/interstellar-tools/commit/47e71617b9804f3d860a8bc784ed4bfb253e0abb)), closes [#187](https://github.com/phun-ky/interstellar-tools/issues/187)

## [1.9.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.8.1...%40interstellar-tools%2Fequations%401.9.0) (2026-11-04)

### Feature

* 🎸 Add the area of a polygon on a sphere to equations ([3c65537](https://github.com/phun-ky/interstellar-tools/commit/3c65537ed51ac65e8c5d76845cc2117d3504810f)), closes [#189](https://github.com/phun-ky/interstellar-tools/issues/189)

## [1.8.1](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.8.0...%40interstellar-tools%2Fequations%401.8.1) (2026-11-03)

### Bug

* 🐛 Make solveLambert throw instead of returning NaN or imprecise answers ([b22186b](https://github.com/phun-ky/interstellar-tools/commit/b22186b7be877987afe499e41d565dea6fd57c4f))

## [1.8.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.7.0...%40interstellar-tools%2Fequations%401.8.0) (2026-11-03)

### Documentation

* ✏️ Add Apollo 11 chapter III, Down to the surface ([ae17981](https://github.com/phun-ky/interstellar-tools/commit/ae17981e57069ac5cb5692d25e886800007d366d))

### Feature

* 🎸 Solve Lambert's problem ([13272f1](https://github.com/phun-ky/interstellar-tools/commit/13272f11548c58c63c5ce58e6b3ba76a69d66e74)), closes [#248](https://github.com/phun-ky/interstellar-tools/issues/248)

## [1.7.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.6.0...%40interstellar-tools%2Fequations%401.7.0) (2026-11-03)

### Feature

* 🎸 Add reference ellipsoids for the planets and larger moons ([631009a](https://github.com/phun-ky/interstellar-tools/commit/631009a8ecd7f07bb51deff3341078006d33ae08)), closes [#183](https://github.com/phun-ky/interstellar-tools/issues/183)

## [1.6.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.5.0...%40interstellar-tools%2Fequations%401.6.0) (2026-11-03)

### Documentation

* ✏️ Add chapter I of the Apollo 11 tutorial: leaving Earth ([328c6d4](https://github.com/phun-ky/interstellar-tools/commit/328c6d4370ce2faf683b92d4878e66a6d80f4fac)), references [#252](https://github.com/phun-ky/interstellar-tools/issues/252) [#265](https://github.com/phun-ky/interstellar-tools/issues/265)

### Feature

* 🎸 Add radii of curvature, central angles and great-circle distance ([4302261](https://github.com/phun-ky/interstellar-tools/commit/43022619076416482cb9ed80a08c4f04d0159f46)), closes [#185](https://github.com/phun-ky/interstellar-tools/issues/185) [#184](https://github.com/phun-ky/interstellar-tools/issues/184)
* 🎸 Add the circular restricted three-body problem and an RK4 integrator ([ef0d191](https://github.com/phun-ky/interstellar-tools/commit/ef0d191eff9422ec8fa709d023a871874deebb9b)), closes [#249](https://github.com/phun-ky/interstellar-tools/issues/249), references [#228](https://github.com/phun-ky/interstellar-tools/issues/228) [#221](https://github.com/phun-ky/interstellar-tools/issues/221)
* 🎸 Add the distance to the horizon ([9645fbc](https://github.com/phun-ky/interstellar-tools/commit/9645fbcb235595003b687f8bd4f336c11528d781)), closes [#188](https://github.com/phun-ky/interstellar-tools/issues/188)

## [1.5.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.4.0...%40interstellar-tools%2Fequations%401.5.0) (2026-11-02)

### Documentation

* ✏️ Add chapter II of the Apollo 11 tutorial: coasting to the Moon ([d921fc4](https://github.com/phun-ky/interstellar-tools/commit/d921fc4de33ee26fc016cfe1c65738a1e4ea3844)), references [#252](https://github.com/phun-ky/interstellar-tools/issues/252)
* ✏️ Add chapter IV of the Apollo 11 tutorial: lunar orbit rendezvous ([2f3df8a](https://github.com/phun-ky/interstellar-tools/commit/2f3df8ad8a11ad74564385532e7024a7ed3ab84d)), references [#252](https://github.com/phun-ky/interstellar-tools/issues/252)
* ✏️ Add chapter V of the Apollo 11 tutorial: coming home ([c8d1253](https://github.com/phun-ky/interstellar-tools/commit/c8d125398db782e21e6a1680293d47b1fd3baabb)), references [#252](https://github.com/phun-ky/interstellar-tools/issues/252)

### Feature

* 🎸 Convert between geodetic and body-fixed Cartesian coordinates ([34b29ad](https://github.com/phun-ky/interstellar-tools/commit/34b29ad0b95782e8dedcef8dda9a3e9a3cc3a699)), closes [#186](https://github.com/phun-ky/interstellar-tools/issues/186)

## [1.4.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.3.0...%40interstellar-tools%2Fequations%401.4.0) (2026-11-02)

### Feature

* 🎸 Add atmospheric entry: ballistic coefficient, deceleration, heating and parachutes ([a52fc12](https://github.com/phun-ky/interstellar-tools/commit/a52fc12f09927297467b276cd1232b506345d498)), closes [#250](https://github.com/phun-ky/interstellar-tools/issues/250) [#251](https://github.com/phun-ky/interstellar-tools/issues/251)

## [1.3.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.2.0...%40interstellar-tools%2Fequations%401.3.0) (2026-11-02)

### Feature

* 🎸 Add the Clohessy–Wiltshire solution and rendezvous targeting ([c57bfff](https://github.com/phun-ky/interstellar-tools/commit/c57bfffa3d751171b17e3fb7fe65bce2493d5622)), closes [#247](https://github.com/phun-ky/interstellar-tools/issues/247)

## [1.2.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.1.0...%40interstellar-tools%2Fequations%401.2.0) (2026-11-02)

### Feature

* 🎸 Add hyperbolic trajectories: shape, anomaly and time of flight ([ecea9e9](https://github.com/phun-ky/interstellar-tools/commit/ecea9e9dfa5f201d7d8ed3a71b2aa969630b7c43)), closes [#244](https://github.com/phun-ky/interstellar-tools/issues/244)

## [1.1.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%401.0.0...%40interstellar-tools%2Fequations%401.1.0) (2026-11-02)

### Documentation

* ✏️ Say that the launch geometry functions take geocentric latitudes ([c86fd90](https://github.com/phun-ky/interstellar-tools/commit/c86fd90ba671dd1604d54c82cf264db5a89198c5))
* ✏️ Start the Apollo 11 tutorial with the hub and the LOR prologue ([d38f1f3](https://github.com/phun-ky/interstellar-tools/commit/d38f1f34ba05d39cfaf3a3e6065fcc8bc0028298)), references [#252](https://github.com/phun-ky/interstellar-tools/issues/252)
* ✏️ Use initialMassForDeltaV in the LOR prologue ([f08dd04](https://github.com/phun-ky/interstellar-tools/commit/f08dd04b164114ff70d08f1c4acc84d9f72a12b8)), references [#246](https://github.com/phun-ky/interstellar-tools/issues/246)

### Feature

* 🎸 Add launch site geometry: rotation speed, azimuth and inclination ([b5f1866](https://github.com/phun-ky/interstellar-tools/commit/b5f18669a064e77a7ab42ede4769531e2680ff0a)), closes [#245](https://github.com/phun-ky/interstellar-tools/issues/245)
* 🎸 Add rocket performance: mass flow, burn time, thrust-to-weight and gravity loss ([ca54ed8](https://github.com/phun-ky/interstellar-tools/commit/ca54ed89e89d5da0c4e38bbdb8198150ef6fab7a)), closes [#246](https://github.com/phun-ky/interstellar-tools/issues/246)
* 🎸 Convert between state vectors and orbital elements ([50d6021](https://github.com/phun-ky/interstellar-tools/commit/50d6021da37271920216a13a9580f8ac8435191c)), closes [#243](https://github.com/phun-ky/interstellar-tools/issues/243)

## [1.0.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%400.64.2...%40interstellar-tools%2Fequations%401.0.0) (2026-10-18)

### Tasks

* 🤖 @interstellar-tools/constants@1.0.0 ([513bcee](https://github.com/phun-ky/interstellar-tools/commit/513bcee2b20688f9825048ab73fbef7f78bc66ab))
* 🤖 @interstellar-tools/temporal@1.0.0 ([7a7c5f4](https://github.com/phun-ky/interstellar-tools/commit/7a7c5f4aee4140a61a6a8b0e05c0132c16f4b11e))
* 🤖 @interstellar-tools/types@1.0.0 ([bffb5b0](https://github.com/phun-ky/interstellar-tools/commit/bffb5b0f759a20756546ab0dbbc3673fb9d0b172))

## [0.64.2](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%400.64.1...%40interstellar-tools%2Fequations%400.64.2) (2026-10-18)

### Tasks

* 🤖 @interstellar-tools/constants@0.64.0 ([1c9dd4b](https://github.com/phun-ky/interstellar-tools/commit/1c9dd4b9fb1ebcabd1f0e9fc35dd503fe85bd636))
* 🤖 @interstellar-tools/types@0.64.0 ([9db7544](https://github.com/phun-ky/interstellar-tools/commit/9db75443da1efc3de6b47d06e4413e463863168d))

## [0.64.1](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%400.64.0...%40interstellar-tools%2Fequations%400.64.1) (2026-10-18)

### Documentation

* ✏️ Describe the period as a positive duration in the anomaly functions ([d2d50c8](https://github.com/phun-ky/interstellar-tools/commit/d2d50c8edbcb185fb049b6f878200a5c66eae813))

### Adding missing tests

* 💍 Give the comet in the computeAngle test a q with a unit ([b4be9a8](https://github.com/phun-ky/interstellar-tools/commit/b4be9a8b12d68062e03a69c0a947aaedb227d068))

## [0.64.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%400.63.2...%40interstellar-tools%2Fequations%400.64.0) (2026-10-18)

### Feature

* 🎸 Add convertDistanceUnit and normalizeDistanceUnit ([23c6fb6](https://github.com/phun-ky/interstellar-tools/commit/23c6fb6126bd165f61bdcf2d0c4027509d3a5775)), closes [#168](https://github.com/phun-ky/interstellar-tools/issues/168)

## [0.63.2](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%400.63.1...%40interstellar-tools%2Fequations%400.63.2) (2026-10-18)

## [0.63.1](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%400.63.0...%40interstellar-tools%2Fequations%400.63.1) (2026-10-18)

## [0.63.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%400.62.0...%40interstellar-tools%2Fequations%400.63.0) (2026-10-18)

### Feature

* 🎸 Add meanAnomalyAt and trueAnomalyAt to find a body at a date ([252dd3a](https://github.com/phun-ky/interstellar-tools/commit/252dd3ac244f95681e2ed31cec6cd670ff1f9a83)), closes [#152](https://github.com/phun-ky/interstellar-tools/issues/152)

### Bug

* 🐛 Let advanceMeanAnomaly move any span of time, forwards or back ([eab4817](https://github.com/phun-ky/interstellar-tools/commit/eab481709f01e1f58ef21a5eb408f9b6bf430b49))

## [0.62.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%400.61.1...%40interstellar-tools%2Fequations%400.62.0) (2026-10-18)

### ⚠ BREAKING CHANGES

* meanMotion(mu, a) is now meanMotion(a, mu), and
  hyperbolicPeriapsisSpeed(vInfinity, mu, rp) is now
  hyperbolicPeriapsisSpeed(vInfinity, rp, mu).

### Refactoring

* 💡 Put mu last in meanMotion and hyperbolicPeriapsisSpeed ([0290b9e](https://github.com/phun-ky/interstellar-tools/commit/0290b9e8ce2ddb639c74b17d30dc4a1129945c5f)), closes [#151](https://github.com/phun-ky/interstellar-tools/issues/151)

## [0.61.1](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%400.61.0...%40interstellar-tools%2Fequations%400.61.1) (2026-10-18)

### Documentation

* ✏️ Add "In practice" boxes to the orbit equations ([97e607b](https://github.com/phun-ky/interstellar-tools/commit/97e607becd146abbf37a3013d9d0d6377d3a2f24))
* ✏️ Adopt the Developer Certificate of Origin ([44b4416](https://github.com/phun-ky/interstellar-tools/commit/44b44169efe1b77b6cc612e2b2bf0465a5c3e99c))
* ✏️ Use PLANETS in the "Where is Earth today?" tutorial ([948a847](https://github.com/phun-ky/interstellar-tools/commit/948a84796398f2426d564725bd6ee40d0eecb9be))

### Bug

* 🐛 Include the licence in every published package ([9b4a5fb](https://github.com/phun-ky/interstellar-tools/commit/9b4a5fb09b377159a87b675be57b5b89c3b12e6f))

## [0.61.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%400.60.2...%40interstellar-tools%2Fequations%400.61.0) (2026-10-17)

### ⚠ BREAKING CHANGES

* `system` is replaced by `parent` (an id), and `a`, `e`,
  `period`, `angle` (plus `i`, `w`, `om`, `q` on comets and asteroids) move into
  `orbit`. `StarSystemInterface` is removed; `SystemInterface` becomes a
  barycenter node with `id`, `kind`, `parent`, `orbit` and `distance` (now a
  DistanceInterface) instead of `stars`. Stars lose `system` and constellation
  names, and gain optional `mass` (M☉). Asteroids and comets use their official
  designations as ids, e.g. `4-vesta` and `1p-halley`. `meanToEccentricAnomaly`
  and `computeAngle` take an orbit (`body.orbit`) instead of a body.
* meanToEccentricAnomaly is renamed to advanceMeanAnomaly,
  with the same arguments.

### Documentation

* ✏️ Match the computeAngle documentation to the function ([e02ad23](https://github.com/phun-ky/interstellar-tools/commit/e02ad235ffb0a37bc815ba056661bea539c9c4ed))

### Feature

* 🎸 Model orbits as a tree of parents and orbits ([3b1b62c](https://github.com/phun-ky/interstellar-tools/commit/3b1b62ca96ed79fecc3ae94f366fbaae1afab111))

### Bug

* 🐛 Convert the time step to days in meanToEccentricAnomaly ([9fe0e51](https://github.com/phun-ky/interstellar-tools/commit/9fe0e51b76a03b296a6572311cd99d08ad7e0186))

### Refactoring

* 💡 Rename meanToEccentricAnomaly to advanceMeanAnomaly ([24cba57](https://github.com/phun-ky/interstellar-tools/commit/24cba573df6c9c683343df049f6882ef45133bb0))

### Adding missing tests

* 💍 Add property-based tests with fast-check ([c06f57d](https://github.com/phun-ky/interstellar-tools/commit/c06f57d3cfb336eb6c129ce131fb20c7e37474f0))

## [0.60.2](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%400.60.1...%40interstellar-tools%2Fequations%400.60.2) (2026-10-16)

### Bug

* 🐛 Point package homepages at the documentation site ([501217b](https://github.com/phun-ky/interstellar-tools/commit/501217b57b2d87d3d6462de8d3b50c06af97edce))

## [0.60.1](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Fequations%400.60.0...%40interstellar-tools%2Fequations%400.60.1) (2026-10-16)

### Tasks

* 🤖 bump the minor-and-patch group with 3 updates ([9a417a3](https://github.com/phun-ky/interstellar-tools/commit/9a417a39c5016a9fab042871ff46556cc28bb6f0))
* 🤖 Sync the lockfile on release and upgrade to ESLint 10 ([72282d5](https://github.com/phun-ky/interstellar-tools/commit/72282d50dcfd9bf47550dfc9a85979e19babd26f))

### Documentation

* ✏️ Add an MCP guide for AI assistants, refresh the front page and link the docs site ([c21341f](https://github.com/phun-ky/interstellar-tools/commit/c21341f00384c8b187db92798727ddf5a9178d70))

### Bug

* 🐛 Export periApoapsisRadii and j2ArgumentOfPerigeeRate from equations ([ef30501](https://github.com/phun-ky/interstellar-tools/commit/ef30501194860da289069b33f28cbb8f11a352ad))

## [0.60.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.59.0...@interstellar-tools/equations@0.60.0) (2026-10-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.60.0 ([1b13e22](https://github.com/phun-ky/interstellar-tools/commit/1b13e229321ad32d4735b559d436f647cbf71b12))
* 🤖 @interstellar-tools/temporal@0.60.0 ([f0728c7](https://github.com/phun-ky/interstellar-tools/commit/f0728c7a444b063e3d6c88ac63a556a7a7071858))
* 🤖 @interstellar-tools/types@0.60.0 ([ff0ff79](https://github.com/phun-ky/interstellar-tools/commit/ff0ff79e79b5bc7e4ec511acff1ee19f8fe1a73e))
* 🤖 Pin @types/node to Node 24 and stop grouping major updates ([b7a2b4c](https://github.com/phun-ky/interstellar-tools/commit/b7a2b4c4a318b2d4e919dac407d22aaa746006a6)), closes [#97](https://github.com/phun-ky/interstellar-tools/issues/97)

## [0.59.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.58.0...@interstellar-tools/equations@0.59.0) (2026-10-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.59.0 ([b6b1e5e](https://github.com/phun-ky/interstellar-tools/commit/b6b1e5ee167b05f36685037082ea127dcdbb5bba))
* 🤖 @interstellar-tools/temporal@0.59.0 ([71dab4c](https://github.com/phun-ky/interstellar-tools/commit/71dab4c56aba4144c2dbb92635c3ae2b93a7f692))
* 🤖 @interstellar-tools/types@0.59.0 ([ced19a0](https://github.com/phun-ky/interstellar-tools/commit/ced19a06bf9a7fa5c8d1829fa7f8f19308595875))
* 🤖 bump katex from 0.18.2 to 0.18.10 ([e010086](https://github.com/phun-ky/interstellar-tools/commit/e0100860aadc277b02e6a48ad9c1184af69a731a))

## [0.58.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.57.0...@interstellar-tools/equations@0.58.0) (2026-10-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.58.0 ([ce968d3](https://github.com/phun-ky/interstellar-tools/commit/ce968d3eb2196dee72580729d75bfff8c2893aaf))
* 🤖 @interstellar-tools/temporal@0.58.0 ([d81ce14](https://github.com/phun-ky/interstellar-tools/commit/d81ce140abbeddf226ade5cf0fb05256793b20e0))
* 🤖 @interstellar-tools/types@0.58.0 ([683deed](https://github.com/phun-ky/interstellar-tools/commit/683deed811798731a65495bdc33270d50d29b73d))

### Bug

* 🐛 Patch vulnerable dev dependencies via overrides ([d1a100a](https://github.com/phun-ky/interstellar-tools/commit/d1a100a416f28c42dd8cf9a81326bd1ec5f62a21))

## [0.57.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.56.0...@interstellar-tools/equations@0.57.0) (2026-10-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.57.0 ([6f8f5dc](https://github.com/phun-ky/interstellar-tools/commit/6f8f5dc23c7cfaca37d0ade765273d89959f6128))
* 🤖 @interstellar-tools/temporal@0.57.0 ([032ce04](https://github.com/phun-ky/interstellar-tools/commit/032ce04e32172dcfac23d31370162af0d6acb26d))
* 🤖 @interstellar-tools/types@0.57.0 ([0878868](https://github.com/phun-ky/interstellar-tools/commit/08788683a50ddb4cf7cc9f7933f260ba666d5804))

## [0.56.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.55.0...@interstellar-tools/equations@0.56.0) (2026-10-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.56.0 ([4722637](https://github.com/phun-ky/interstellar-tools/commit/47226373bf3d242ceedb642a7838071c5e61057b))
* 🤖 @interstellar-tools/temporal@0.56.0 ([c5ab3cd](https://github.com/phun-ky/interstellar-tools/commit/c5ab3cd07ebaff408d5fd4bb4b6a51934ff3d91b))
* 🤖 @interstellar-tools/types@0.56.0 ([9288e83](https://github.com/phun-ky/interstellar-tools/commit/9288e8395dd68c20cdf578d8809e2edfd23a2358))

### Bug

* 🐛 Make solveKepler correct for any finite M and return [0, 2π) ([eef9816](https://github.com/phun-ky/interstellar-tools/commit/eef9816fdc2f48581cbfaf6ce6498b662b918519))
* 🐛 Make the Newton-Raphson and high-eccentricity Kepler solvers robust ([0c31029](https://github.com/phun-ky/interstellar-tools/commit/0c310298770cb5beab9f95ac704007d6e2da16b3))

## [0.55.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.54.0...@interstellar-tools/equations@0.55.0) (2026-10-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.55.0 ([3e29292](https://github.com/phun-ky/interstellar-tools/commit/3e292929c7bbba7ec7386ff6aafa5ac10affc6db))
* 🤖 @interstellar-tools/temporal@0.55.0 ([c29cdb9](https://github.com/phun-ky/interstellar-tools/commit/c29cdb9f9378af882cc54297e7f15a29eae1961f))
* 🤖 @interstellar-tools/types@0.55.0 ([2233ee5](https://github.com/phun-ky/interstellar-tools/commit/2233ee59bc7a6eb0e45ba27974cea9c1773af486))

### Bug

* 🐛 Correct constants data errors and add sanity tests ([f6eca61](https://github.com/phun-ky/interstellar-tools/commit/f6eca61db95452c00bf725e3b1fb1bed761f0729))

## [0.54.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.53.0...@interstellar-tools/equations@0.54.0) (2026-10-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.54.0 ([a9c2691](https://github.com/phun-ky/interstellar-tools/commit/a9c269143bbc65da6b18e9629a25da23f8c3f560))
* 🤖 @interstellar-tools/temporal@0.54.0 ([4f017c8](https://github.com/phun-ky/interstellar-tools/commit/4f017c8d9963093a4fe9b6eab460f79d71f1d28f))
* 🤖 @interstellar-tools/types@0.54.0 ([73aa223](https://github.com/phun-ky/interstellar-tools/commit/73aa223bcc6216c4b07b4a174d849968cc9d8a11))

## [0.53.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.52.0...@interstellar-tools/equations@0.53.0) (2026-10-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.53.0 ([422d566](https://github.com/phun-ky/interstellar-tools/commit/422d5660cd4395518d2c15e4a4f39255657cf12f))
* 🤖 @interstellar-tools/temporal@0.53.0 ([69ff0a6](https://github.com/phun-ky/interstellar-tools/commit/69ff0a628a432bd7b95ba3e0a0a00950458b7f80))
* 🤖 @interstellar-tools/types@0.53.0 ([cf3a8ac](https://github.com/phun-ky/interstellar-tools/commit/cf3a8ac9625d1f9931094874624c9d9dec4b1329))

## [0.52.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.51.0...@interstellar-tools/equations@0.52.0) (2026-10-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.52.0 ([029744e](https://github.com/phun-ky/interstellar-tools/commit/029744ea33ef814d567bdc973b813d679e92cbf4))
* 🤖 @interstellar-tools/temporal@0.52.0 ([81aac90](https://github.com/phun-ky/interstellar-tools/commit/81aac9086a072b524d1954216eccecf645eb9b1c))
* 🤖 @interstellar-tools/types@0.52.0 ([ef731a9](https://github.com/phun-ky/interstellar-tools/commit/ef731a94a1009f81e274cacc21bb9d8722ef52f5))

## [0.51.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.50.0...@interstellar-tools/equations@0.51.0) (2026-10-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.51.0 ([ea27a8f](https://github.com/phun-ky/interstellar-tools/commit/ea27a8fe56586d0a5b0af8e72b1079058df16c97))
* 🤖 @interstellar-tools/temporal@0.51.0 ([e60cdf9](https://github.com/phun-ky/interstellar-tools/commit/e60cdf919cafdd179e13bae1c06ccc43dee90aed))
* 🤖 @interstellar-tools/types@0.51.0 ([31f82ce](https://github.com/phun-ky/interstellar-tools/commit/31f82ce281fcc1261f5af704be0dd52a005c6841))

## [0.50.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.49.0...@interstellar-tools/equations@0.50.0) (2026-10-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.50.0 ([05a2819](https://github.com/phun-ky/interstellar-tools/commit/05a2819d9793996d0beb0d742d89ac18e08d5c24))
* 🤖 @interstellar-tools/temporal@0.49.0 ([674fd7e](https://github.com/phun-ky/interstellar-tools/commit/674fd7e69cdd33ca5ac6a6497db8b7e39d3154f5))
* 🤖 @interstellar-tools/temporal@0.50.0 ([2c41eb4](https://github.com/phun-ky/interstellar-tools/commit/2c41eb424a72b0db4a6c62071970f9ac1a50ebc0))
* 🤖 @interstellar-tools/types@0.49.0 ([7e41f27](https://github.com/phun-ky/interstellar-tools/commit/7e41f27a759cec85034f9902ac02b4f9d9e9caa2))
* 🤖 @interstellar-tools/types@0.50.0 ([e43429b](https://github.com/phun-ky/interstellar-tools/commit/e43429b3cc5fb3c0cb633a3781be63209761e92c))
* 🤖 reinstall ([57bd975](https://github.com/phun-ky/interstellar-tools/commit/57bd9753408ed602863de35bf51bcdae892f1d78))

### Documentation

* ✏️ Update paths for examples ([de17beb](https://github.com/phun-ky/interstellar-tools/commit/de17beb7b01a35a29a6e0d0b415ce5651f6e39e7))

### Bug

* 🐛 Keep sibling dep ranges in sync with local versions ([1c75de5](https://github.com/phun-ky/interstellar-tools/commit/1c75de5bf1a4c7767cecb0d43bdc7ac4be47902e))
* 🐛 Make packages load in Node with NodeNext resolution ([dfa24a2](https://github.com/phun-ky/interstellar-tools/commit/dfa24a2abe87ac6808bc3bd2211fb1dcea30e9cc))

## [0.49.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.48.0...@interstellar-tools/equations@0.49.0) (2026-08-08)

### Tasks

* 🤖 @interstellar-tools/constants@0.49.0 ([f581afb](https://github.com/phun-ky/interstellar-tools/commit/f581afbe908fe0de2262f0304a439072e7f142e1))
* 🤖 @interstellar-tools/temporal@0.48.0 ([043953a](https://github.com/phun-ky/interstellar-tools/commit/043953a9d3375232fa95d243bc48327569815b45))
* 🤖 @interstellar-tools/types@0.48.0 ([7e9abcc](https://github.com/phun-ky/interstellar-tools/commit/7e9abcc475499965a0c1f5304e091e44ed145421))
* 🤖 bump postcss from 8.5.14 to 8.5.26 ([d02d115](https://github.com/phun-ky/interstellar-tools/commit/d02d11518fc798c1fb43751414c39dea249c2871))

## [0.48.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.47.0...@interstellar-tools/equations@0.48.0) (2026-08-08)

### Tasks

* 🤖 @interstellar-tools/constants@0.48.0 ([6f5eb12](https://github.com/phun-ky/interstellar-tools/commit/6f5eb12531b9532cce64ac42c5f1bf1b69089305))
* 🤖 @interstellar-tools/temporal@0.47.0 ([fe25aad](https://github.com/phun-ky/interstellar-tools/commit/fe25aad3cca18dc1d1193653f1fb5f18238a7da1))
* 🤖 @interstellar-tools/types@0.47.0 ([1a23370](https://github.com/phun-ky/interstellar-tools/commit/1a23370d9d2d761bd2cd26b023cd855e8690bbfd))
* 🤖 bump mermaid from 11.15.0 to 11.16.1 ([db72bab](https://github.com/phun-ky/interstellar-tools/commit/db72bab359cd161a2c8b98d1e1b2c9b419651c46))

## [0.47.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.46.0...@interstellar-tools/equations@0.47.0) (2026-05-19)

### Tasks

* 🤖 @interstellar-tools/constants@0.47.0 ([611adf6](https://github.com/phun-ky/interstellar-tools/commit/611adf6b2675ac05544ea3f37c0ffed4cde1aae7))
* 🤖 @interstellar-tools/temporal@0.46.0 ([d5b0af2](https://github.com/phun-ky/interstellar-tools/commit/d5b0af26887024ca43207a6d987330e2dd254370))
* 🤖 @interstellar-tools/types@0.46.0 ([e2dc2ff](https://github.com/phun-ky/interstellar-tools/commit/e2dc2ff26740a06011296deb7011a322f806f842))
* 🤖 bump the minor-and-patch group with 2 updates ([f6c5ae8](https://github.com/phun-ky/interstellar-tools/commit/f6c5ae8bcfc7b65d9cb1f196ac7f1299175eaa0f))

## [0.46.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.45.0...@interstellar-tools/equations@0.46.0) (2026-05-13)

### Tasks

* 🤖 @interstellar-tools/constants@0.46.0 ([d6832d2](https://github.com/phun-ky/interstellar-tools/commit/d6832d2f561f8044c2d09801b93f5ddbe9998b84))
* 🤖 @interstellar-tools/temporal@0.45.0 ([3b3cb54](https://github.com/phun-ky/interstellar-tools/commit/3b3cb54ad06833ac0fc96dcd1274620312573291))
* 🤖 @interstellar-tools/types@0.45.0 ([f899457](https://github.com/phun-ky/interstellar-tools/commit/f899457ebdd25fd06bba1119c7064df7905db6e0))
* 🤖 bump the minor-and-patch group across 1 directory with 5 updates ([c24a5af](https://github.com/phun-ky/interstellar-tools/commit/c24a5afca3feb34a43f86781806af8a66cf85593))

## [0.45.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.44.0...@interstellar-tools/equations@0.45.0) (2026-05-13)

### Tasks

* 🤖 @interstellar-tools/constants@0.45.0 ([662e9bf](https://github.com/phun-ky/interstellar-tools/commit/662e9bf3634bda32530c1884ae3a2e0189075be2))
* 🤖 @interstellar-tools/temporal@0.44.0 ([5d989d1](https://github.com/phun-ky/interstellar-tools/commit/5d989d1df4eb16d24b5e6dba0f7a3814938219ec))
* 🤖 @interstellar-tools/types@0.44.0 ([f0c4ebd](https://github.com/phun-ky/interstellar-tools/commit/f0c4ebd2b297210aca2389795c1268ab8304a489))
* 🤖 bump flatted from 3.3.3 to 3.4.2 ([f367306](https://github.com/phun-ky/interstellar-tools/commit/f367306802e3776cc0091323f054eee9c2c23aee))

## [0.44.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.43.0...@interstellar-tools/equations@0.44.0) (2026-05-13)

### Tasks

* 🤖 @interstellar-tools/constants@0.44.0 ([8d37c88](https://github.com/phun-ky/interstellar-tools/commit/8d37c88c779894ab58ce821cef5b4c7eafcb713d))
* 🤖 @interstellar-tools/temporal@0.43.0 ([8c0bfb7](https://github.com/phun-ky/interstellar-tools/commit/8c0bfb72eec0466a6b38836bf0731a707c41ff78))
* 🤖 @interstellar-tools/types@0.43.0 ([63a9248](https://github.com/phun-ky/interstellar-tools/commit/63a9248683fe42a976dbfd60b380ec6d2c912fed))
* 🤖 bump dompurify from 3.3.2 to 3.4.2 ([70a608f](https://github.com/phun-ky/interstellar-tools/commit/70a608f02bb11a7dea7ee8e31043272b26c472b1))

## [0.43.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.42.0...@interstellar-tools/equations@0.43.0) (2026-05-11)

### Tasks

* 🤖 @interstellar-tools/constants@0.43.0 ([c411d57](https://github.com/phun-ky/interstellar-tools/commit/c411d57dea8ea28b0d27a97cf0fe3b206f707b35))
* 🤖 @interstellar-tools/temporal@0.42.0 ([7b0502d](https://github.com/phun-ky/interstellar-tools/commit/7b0502dd7ce3cf428b8c3377819a2905adcd12cb))
* 🤖 @interstellar-tools/types@0.42.0 ([9d6d795](https://github.com/phun-ky/interstellar-tools/commit/9d6d79505168ab1e4ead37463fcff5776a09d4a9))
* 🤖 bump postcss from 8.5.6 to 8.5.14 ([11c0843](https://github.com/phun-ky/interstellar-tools/commit/11c0843047b3504b0af57b72305a0988b3b91db4))

## [0.42.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.41.0...@interstellar-tools/equations@0.42.0) (2026-05-11)

### Tasks

* 🤖 @interstellar-tools/constants@0.42.0 ([7196a7d](https://github.com/phun-ky/interstellar-tools/commit/7196a7d1da3e7c0f70117a7a1ddb38379bb41c34))
* 🤖 @interstellar-tools/temporal@0.41.0 ([b5c375f](https://github.com/phun-ky/interstellar-tools/commit/b5c375fd3f8a76ce96e506655c3d62b1b7952ab7))
* 🤖 @interstellar-tools/types@0.41.0 ([eed53dc](https://github.com/phun-ky/interstellar-tools/commit/eed53dc9fb37bebc2ef534b88614ee91525d0370))
* 🤖 bump ip-address from 10.1.0 to 10.2.0 ([f610368](https://github.com/phun-ky/interstellar-tools/commit/f610368c7e7e8a2ff71d52700832c1584cbef5e7))

## [0.41.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.40.0...@interstellar-tools/equations@0.41.0) (2026-04-14)

### Tasks

* 🤖 @interstellar-tools/constants@0.41.0 ([049cab1](https://github.com/phun-ky/interstellar-tools/commit/049cab15455ce97028faec416406b4bde8c8de72))
* 🤖 @interstellar-tools/temporal@0.40.0 ([5164532](https://github.com/phun-ky/interstellar-tools/commit/5164532ed3d019f36336cb3b8377bb10792e3f21))
* 🤖 @interstellar-tools/types@0.40.0 ([3a328b5](https://github.com/phun-ky/interstellar-tools/commit/3a328b55b9e3d57b803f2a10c8eefa20a735a9ed))
* 🤖 bump lodash-es from 4.17.23 to 4.18.1 ([fdf7ab9](https://github.com/phun-ky/interstellar-tools/commit/fdf7ab9a7fd84adcfcc044a2ce8a43a45235acb7))

## [0.40.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.39.0...@interstellar-tools/equations@0.40.0) (2026-04-14)

### Tasks

* 🤖 @interstellar-tools/constants@0.40.0 ([4d51019](https://github.com/phun-ky/interstellar-tools/commit/4d51019890d2d750c44388d074f1173f6704d441))
* 🤖 @interstellar-tools/temporal@0.39.0 ([639c731](https://github.com/phun-ky/interstellar-tools/commit/639c731ce3a3702bc0cbb455800a283c77227cf5))
* 🤖 @interstellar-tools/types@0.39.0 ([2848ab2](https://github.com/phun-ky/interstellar-tools/commit/2848ab2f7428e4498cb62fbbb1a37969c36605d2))
* 🤖 bump basic-ftp from 5.2.0 to 5.2.2 ([5a7fece](https://github.com/phun-ky/interstellar-tools/commit/5a7fececb17edce42145f22c5712e52507d19320))

## [0.39.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.38.0...@interstellar-tools/equations@0.39.0) (2026-04-14)

### Tasks

* 🤖 @interstellar-tools/constants@0.39.0 ([9263204](https://github.com/phun-ky/interstellar-tools/commit/926320491c2cb91b9d4b7a596a5406b347628396))
* 🤖 @interstellar-tools/temporal@0.38.0 ([a45a918](https://github.com/phun-ky/interstellar-tools/commit/a45a918a3b642f817613a432f276a04097b17ea4))
* 🤖 @interstellar-tools/types@0.38.0 ([fa7cc3f](https://github.com/phun-ky/interstellar-tools/commit/fa7cc3fe8f568d92de127f89f89b245ec9090bae))
* 🤖 bump defu from 6.1.4 to 6.1.7 ([861658c](https://github.com/phun-ky/interstellar-tools/commit/861658cd9b696bc065a7d61177bed553017dd09d))

## [0.38.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.37.0...@interstellar-tools/equations@0.38.0) (2026-04-14)

### Tasks

* 🤖 @interstellar-tools/constants@0.38.0 ([e95f780](https://github.com/phun-ky/interstellar-tools/commit/e95f78020f0951c692ad8e4bad27184ce53496c1))
* 🤖 @interstellar-tools/temporal@0.37.0 ([06d1999](https://github.com/phun-ky/interstellar-tools/commit/06d19991527e6be07979047588af45d4e81081a5))
* 🤖 @interstellar-tools/types@0.37.0 ([3789387](https://github.com/phun-ky/interstellar-tools/commit/3789387a4f87a2655e24654a6c2af65c481ea2d7))
* 🤖 bump lodash from 4.17.23 to 4.18.1 ([d43e8d0](https://github.com/phun-ky/interstellar-tools/commit/d43e8d0ba576a6e2a84952e46339e3409676af32))

## [0.37.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.36.0...@interstellar-tools/equations@0.37.0) (2026-04-14)

### Tasks

* 🤖 @interstellar-tools/constants@0.37.0 ([2b6ab7c](https://github.com/phun-ky/interstellar-tools/commit/2b6ab7c45fd1702aefd8efced2ec829b43a8c305))
* 🤖 @interstellar-tools/temporal@0.36.0 ([f6fd587](https://github.com/phun-ky/interstellar-tools/commit/f6fd58705f1043d235d8d6c1c0ab9c9516ebba3c))
* 🤖 @interstellar-tools/types@0.36.0 ([0a70dcb](https://github.com/phun-ky/interstellar-tools/commit/0a70dcbb861bd642074e28da9be4212b29c7aedb))
* 🤖 bump the minor-and-patch group across 1 directory with 4 updates ([ecde2a3](https://github.com/phun-ky/interstellar-tools/commit/ecde2a35755607e2eec6a7972e894392560c422d))

## [0.36.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.35.0...@interstellar-tools/equations@0.36.0) (2026-04-01)

### Tasks

* 🤖 @interstellar-tools/constants@0.36.0 ([04fc911](https://github.com/phun-ky/interstellar-tools/commit/04fc911e32aa7dc1a81a7942170b1e8f2e858840))
* 🤖 @interstellar-tools/temporal@0.35.0 ([833c623](https://github.com/phun-ky/interstellar-tools/commit/833c623ff9882ff8a1b7a776a2a68db93462535d))
* 🤖 @interstellar-tools/types@0.35.0 ([70301af](https://github.com/phun-ky/interstellar-tools/commit/70301afcd792f24cb24eb3127cd8ae84216e38db))
* 🤖 bump vitepress-plugin-group-icons in the minor-and-patch group ([6e8eb09](https://github.com/phun-ky/interstellar-tools/commit/6e8eb0983a3288ba43046fb05527cac13c639875))

## [0.35.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.34.0...@interstellar-tools/equations@0.35.0) (2026-03-29)

### Tasks

* 🤖 @interstellar-tools/constants@0.35.0 ([8b6a67a](https://github.com/phun-ky/interstellar-tools/commit/8b6a67af819a3b3e33d4c270d681b527de7ee98b))
* 🤖 @interstellar-tools/temporal@0.34.0 ([c5c4e85](https://github.com/phun-ky/interstellar-tools/commit/c5c4e85e2edfc117d94a42106ce938898dac6bd1))
* 🤖 @interstellar-tools/types@0.34.0 ([e5fdc2a](https://github.com/phun-ky/interstellar-tools/commit/e5fdc2ab7a776e375c8f6b68d398625796ba7da6))
* 🤖 bump typescript from 5.9.3 to 6.0.2 in the major-updates group ([5567580](https://github.com/phun-ky/interstellar-tools/commit/5567580f6de43bb2021e544cde1d31d736880bea))

## [0.34.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.33.0...@interstellar-tools/equations@0.34.0) (2026-03-27)

### Tasks

* 🤖 @interstellar-tools/constants@0.34.0 ([730a922](https://github.com/phun-ky/interstellar-tools/commit/730a922f00247545ddf681db55e7efe6b90a5e10))
* 🤖 @interstellar-tools/temporal@0.33.0 ([b65b97c](https://github.com/phun-ky/interstellar-tools/commit/b65b97c594dcd9625a20ad943a735c4599d3aedd))
* 🤖 @interstellar-tools/types@0.33.0 ([fa6ca23](https://github.com/phun-ky/interstellar-tools/commit/fa6ca2334631eba7593a745aed4dc7c546c92daa))
* 🤖 bump handlebars from 4.7.8 to 4.7.9 ([54ca5f4](https://github.com/phun-ky/interstellar-tools/commit/54ca5f454ef030147261ff7c71833d7915346264))

## [0.33.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.32.0...@interstellar-tools/equations@0.33.0) (2026-03-27)

### Tasks

* 🤖 @interstellar-tools/constants@0.33.0 ([dfde465](https://github.com/phun-ky/interstellar-tools/commit/dfde465624c953bb9a8f05eb2cf0cad4a8124b24))
* 🤖 @interstellar-tools/temporal@0.32.0 ([a4ebc6d](https://github.com/phun-ky/interstellar-tools/commit/a4ebc6d5149d12dcc0fffff776c538dfc852054e))
* 🤖 @interstellar-tools/types@0.32.0 ([d5a996a](https://github.com/phun-ky/interstellar-tools/commit/d5a996a11fbf8b583eea5cfdce7ba6e8b3779e28))
* 🤖 bump the minor-and-patch group across 1 directory with 3 updates ([ef81fe1](https://github.com/phun-ky/interstellar-tools/commit/ef81fe1b92579869f39f6f2304a00547fc169fb1))

## [0.32.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.31.0...@interstellar-tools/equations@0.32.0) (2026-03-26)

### Tasks

* 🤖 @interstellar-tools/constants@0.32.0 ([5064fa7](https://github.com/phun-ky/interstellar-tools/commit/5064fa7e6c37fbbd9f907e4c5cf5f917aa3fbd62))
* 🤖 @interstellar-tools/temporal@0.31.0 ([c179b89](https://github.com/phun-ky/interstellar-tools/commit/c179b8955ebdb0b3a5193acccb90eb8b45b6d5aa))
* 🤖 @interstellar-tools/types@0.31.0 ([3156059](https://github.com/phun-ky/interstellar-tools/commit/315605955fc283b7d2a27a70d87b968a11eef31d))
* 🤖 bump picomatch ([61d4c56](https://github.com/phun-ky/interstellar-tools/commit/61d4c561a4621ff4528057d7e39ba9949ebfcb11))

## [0.31.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.30.0...@interstellar-tools/equations@0.31.0) (2026-03-17)

### Tasks

* 🤖 @interstellar-tools/constants@0.31.0 ([2f0fc18](https://github.com/phun-ky/interstellar-tools/commit/2f0fc1895abba2017439ed1278d226c293364472))
* 🤖 @interstellar-tools/temporal@0.30.0 ([abc57c6](https://github.com/phun-ky/interstellar-tools/commit/abc57c68c214e190fa450f7e27020759ff318c8b))
* 🤖 @interstellar-tools/types@0.30.0 ([bb2aa31](https://github.com/phun-ky/interstellar-tools/commit/bb2aa3164465bf8b582215be4f0da30456e0d63e))
* 🤖 bump the minor-and-patch group with 2 updates ([eb5efb0](https://github.com/phun-ky/interstellar-tools/commit/eb5efb0bf6cfe9420233afa0e5b3580a4a03e08b))

## [0.30.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.29.0...@interstellar-tools/equations@0.30.0) (2026-03-13)

### Tasks

* 🤖 @interstellar-tools/constants@0.30.0 ([e2316dd](https://github.com/phun-ky/interstellar-tools/commit/e2316dd3d006120c7718b6eb896d6b884c1e3db3))
* 🤖 @interstellar-tools/temporal@0.29.0 ([8579a1f](https://github.com/phun-ky/interstellar-tools/commit/8579a1fb7218341376b72f35f3af1c210200b1a6))
* 🤖 @interstellar-tools/types@0.29.0 ([1579920](https://github.com/phun-ky/interstellar-tools/commit/1579920fbd329392c219368d7275f8f0a0b17c58))
* 🤖 bump dompurify from 3.3.1 to 3.3.2 ([c72e827](https://github.com/phun-ky/interstellar-tools/commit/c72e82742eaaad749ebc676ed858d35f025e4634))

## [0.29.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.28.0...@interstellar-tools/equations@0.29.0) (2026-03-10)

### Tasks

* 🤖 @interstellar-tools/constants@0.29.0 ([4075d2b](https://github.com/phun-ky/interstellar-tools/commit/4075d2be43a361277b85b6475d1bf69314cc4bbb))
* 🤖 @interstellar-tools/temporal@0.28.0 ([c597965](https://github.com/phun-ky/interstellar-tools/commit/c59796596cee383f14ba21136efffc2ff66fbe0e))
* 🤖 @interstellar-tools/types@0.28.0 ([8699bb8](https://github.com/phun-ky/interstellar-tools/commit/8699bb82888f15107a41a20b52a00f91fb392db3))
* 🤖 bump the minor-and-patch group with 4 updates ([ea3e793](https://github.com/phun-ky/interstellar-tools/commit/ea3e793528336be5615fde69e0c6cac79b940865))

## [0.28.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.27.0...@interstellar-tools/equations@0.28.0) (2026-03-03)

### Tasks

* 🤖 @interstellar-tools/constants@0.28.0 ([486bc97](https://github.com/phun-ky/interstellar-tools/commit/486bc97f8ad7c2195eb42559ebae8a0ce6bdbd40))
* 🤖 @interstellar-tools/temporal@0.27.0 ([1815d76](https://github.com/phun-ky/interstellar-tools/commit/1815d765f3254eae98256154fc7a2823cfe7c272))
* 🤖 @interstellar-tools/types@0.27.0 ([dea3b1c](https://github.com/phun-ky/interstellar-tools/commit/dea3b1cc0f156a71e5ac762709b0f4663ae92196))
* 🤖 bump the minor-and-patch group with 2 updates ([1598549](https://github.com/phun-ky/interstellar-tools/commit/159854972501247996acc6e069c0159b6a1f5032))

## [0.27.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.26.0...@interstellar-tools/equations@0.27.0) (2026-03-02)

### Tasks

* 🤖 @interstellar-tools/constants@0.27.0 ([359a4d1](https://github.com/phun-ky/interstellar-tools/commit/359a4d11bd2a01bdb3bd479454a9602a4e94c350))
* 🤖 @interstellar-tools/temporal@0.26.0 ([faf3448](https://github.com/phun-ky/interstellar-tools/commit/faf3448f77e5be390f34adad28aacec8fe097980))
* 🤖 @interstellar-tools/types@0.26.0 ([85617ee](https://github.com/phun-ky/interstellar-tools/commit/85617ee227a5ece534ae04b51c79e6f1c3e838f0))
* 🤖 bump minimatch from 3.1.2 to 3.1.5 ([3a83d80](https://github.com/phun-ky/interstellar-tools/commit/3a83d8001bbcefa7c14643d9dbf0fd9745b2605c))

## [0.26.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.25.0...@interstellar-tools/equations@0.26.0) (2026-03-02)

### Tasks

* 🤖 @interstellar-tools/constants@0.26.0 ([8a7c03d](https://github.com/phun-ky/interstellar-tools/commit/8a7c03dbc114072831624a077166ca628fb6427b))
* 🤖 @interstellar-tools/temporal@0.25.0 ([c9c5c70](https://github.com/phun-ky/interstellar-tools/commit/c9c5c70d9c3013c4cd3388880e55fd8d76b85259))
* 🤖 @interstellar-tools/types@0.25.0 ([6a280ae](https://github.com/phun-ky/interstellar-tools/commit/6a280aef5a5d5a69e68af6c47b7c966eb62bd320))
* 🤖 bump basic-ftp from 5.1.0 to 5.2.0 ([f4d6e3b](https://github.com/phun-ky/interstellar-tools/commit/f4d6e3bd1fb38ca1219927d41a724c781fef3a8b))

## [0.25.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.24.0...@interstellar-tools/equations@0.25.0) (2026-03-02)

### Tasks

* 🤖 @interstellar-tools/constants@0.25.0 ([097b86c](https://github.com/phun-ky/interstellar-tools/commit/097b86c3fa190ba636acdbccb614a9309bbade71))
* 🤖 @interstellar-tools/temporal@0.24.0 ([a02f86c](https://github.com/phun-ky/interstellar-tools/commit/a02f86c5eb337403dee67ca576427d9561651dfe))
* 🤖 @interstellar-tools/types@0.24.0 ([a060439](https://github.com/phun-ky/interstellar-tools/commit/a0604392555a17e6c4e06e55cb30ccd07be90237))
* 🤖 bump rollup from 4.55.1 to 4.59.0 ([7e95026](https://github.com/phun-ky/interstellar-tools/commit/7e950269918a7c64c19d1892e6dc361a10286524))

## [0.24.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.23.0...@interstellar-tools/equations@0.24.0) (2026-02-24)

### Tasks

* 🤖 @interstellar-tools/constants@0.24.0 ([d17f4c5](https://github.com/phun-ky/interstellar-tools/commit/d17f4c545ba92a7338ac31648fda61a9f3f8fb8f))
* 🤖 @interstellar-tools/temporal@0.23.0 ([c87c90b](https://github.com/phun-ky/interstellar-tools/commit/c87c90bb835e5b7b15839add2c1777587e488292))
* 🤖 @interstellar-tools/types@0.23.0 ([0a84282](https://github.com/phun-ky/interstellar-tools/commit/0a84282a8bcfa05f17b92ba193a983caae797a41))
* 🤖 bump the minor-and-patch group with 3 updates ([723704b](https://github.com/phun-ky/interstellar-tools/commit/723704ba5a4893516a2c36126425bfdf24737123))

## [0.23.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.22.0...@interstellar-tools/equations@0.23.0) (2026-02-17)

### Tasks

* 🤖 @interstellar-tools/constants@0.23.0 ([89ccfd3](https://github.com/phun-ky/interstellar-tools/commit/89ccfd38e29ad71444c5b3d5c558a9cb6c9ddee7))
* 🤖 @interstellar-tools/temporal@0.22.0 ([577e9f8](https://github.com/phun-ky/interstellar-tools/commit/577e9f847d65fef811744af1f09121cccd065e75))
* 🤖 @interstellar-tools/types@0.22.0 ([2ddb482](https://github.com/phun-ky/interstellar-tools/commit/2ddb482aa7d0ec3d3a74d2e1d41cadc7c4af4a6a))
* 🤖 bump the minor-and-patch group with 10 updates ([7e405f1](https://github.com/phun-ky/interstellar-tools/commit/7e405f1228e9abc7441dbe23712b1bc0ca393ef1))

## [0.22.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.21.0...@interstellar-tools/equations@0.22.0) (2026-01-27)

### Tasks

* 🤖 @interstellar-tools/constants@0.22.0 ([03466ec](https://github.com/phun-ky/interstellar-tools/commit/03466ec45cd6baecaccf25521a8a0b3713a046b9))
* 🤖 @interstellar-tools/temporal@0.21.0 ([972e077](https://github.com/phun-ky/interstellar-tools/commit/972e07731b933d38d1c4f3b4c3eeb32e8801aff5))
* 🤖 @interstellar-tools/types@0.21.0 ([55819ae](https://github.com/phun-ky/interstellar-tools/commit/55819aeaad12a9eedd0afa27604fc95146b75b4e))
* 🤖 bump lodash from 4.17.21 to 4.17.23 ([f2648d1](https://github.com/phun-ky/interstellar-tools/commit/f2648d114bbb145206d91541e6a0ccea28161d90))

## [0.21.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.20.0...@interstellar-tools/equations@0.21.0) (2026-01-13)

### Tasks

* 🤖 @interstellar-tools/constants@0.21.0 ([6322302](https://github.com/phun-ky/interstellar-tools/commit/63223028829c50cdf4c785a1fce880c73006cbf8))
* 🤖 @interstellar-tools/temporal@0.20.0 ([f42e730](https://github.com/phun-ky/interstellar-tools/commit/f42e730e33c3d96700ccfe3c2a04ff68d0f27a16))
* 🤖 @interstellar-tools/types@0.20.0 ([e7d5caa](https://github.com/phun-ky/interstellar-tools/commit/e7d5caa0197ff2dbc7a38f07bc927447f6ec62fa))
* 🤖 bump the minor-and-patch group with 4 updates ([3022108](https://github.com/phun-ky/interstellar-tools/commit/30221087a4004b3d191cfdd6a4fb4da1f9093604))

## [0.20.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.19.0...@interstellar-tools/equations@0.20.0) (2026-01-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.20.0 ([c445013](https://github.com/phun-ky/interstellar-tools/commit/c445013524622e9ea279ba08be56c7f105a9c969))
* 🤖 @interstellar-tools/temporal@0.19.0 ([2e2b202](https://github.com/phun-ky/interstellar-tools/commit/2e2b202d229dd2bbf051e778ac4539b838609d43))
* 🤖 @interstellar-tools/types@0.19.0 ([5e33b85](https://github.com/phun-ky/interstellar-tools/commit/5e33b857fcd6042334e484dede35093d574f6921))
* 🤖 bump preact from 10.28.1 to 10.28.2 ([11b0de8](https://github.com/phun-ky/interstellar-tools/commit/11b0de8364aa3d26a095c5ccd682b328cf9f5d0e))

## [0.19.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.18.0...@interstellar-tools/equations@0.19.0) (2026-01-07)

### Tasks

* 🤖 @interstellar-tools/constants@0.19.0 ([82d5952](https://github.com/phun-ky/interstellar-tools/commit/82d59525ed67d9213970f914af57fbb98de702a1))
* 🤖 @interstellar-tools/temporal@0.18.0 ([56484ac](https://github.com/phun-ky/interstellar-tools/commit/56484aca48842ed5731d85ca41109e8409289196))
* 🤖 @interstellar-tools/types@0.18.0 ([079e297](https://github.com/phun-ky/interstellar-tools/commit/079e297432574505029c4778a38f2852dffc7694))
* 🤖 Do not include comments in coverage ([e599687](https://github.com/phun-ky/interstellar-tools/commit/e5996878f25f6a62192e1435487d8378a3190736))
* 🤖 Update todo ([8ff6c35](https://github.com/phun-ky/interstellar-tools/commit/8ff6c3506afb90bb244b991702846dcfff79904e))

### Feature

* 🎸 Add more equations and documentation ([75ffd0a](https://github.com/phun-ky/interstellar-tools/commit/75ffd0a3d8eb0e1d3d2e2cb42c80a6c8cf3c004a))

### Refactoring

* 💡 Inclusive interval ([2a8e956](https://github.com/phun-ky/interstellar-tools/commit/2a8e956be49ecf6d2e1ee5c8c791ab3ca025242e))

## [0.18.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.17.0...@interstellar-tools/equations@0.18.0) (2026-01-06)

### Tasks

* 🤖 @interstellar-tools/constants@0.18.0 ([cd682e3](https://github.com/phun-ky/interstellar-tools/commit/cd682e37825b6ef0f3057f275d663cc8a87152bd))
* 🤖 @interstellar-tools/temporal@0.17.0 ([4c8c4bf](https://github.com/phun-ky/interstellar-tools/commit/4c8c4bf185c75848b0cc951288693508e91df773))
* 🤖 @interstellar-tools/types@0.17.0 ([5a0ebe3](https://github.com/phun-ky/interstellar-tools/commit/5a0ebe3ee840ccf8df23535a38073f01a030d8dc))
* 🤖 bump the major-updates group across 1 directory with 3 updates ([8720153](https://github.com/phun-ky/interstellar-tools/commit/8720153d4e590f6b4ddc7bee7b269187a2cddc9b))
* 🤖 Replace `glob` with `glob-bin` ([dce3219](https://github.com/phun-ky/interstellar-tools/commit/dce32194f5ddd8f18b28382658e6428ec028849d))

## [0.17.0](///compare/@interstellar-tools/equations@0.16.0...@interstellar-tools/equations@0.17.0) (2026-01-05)

## [0.16.0](///compare/@interstellar-tools/equations@0.15.0...@interstellar-tools/equations@0.16.0) (2026-01-05)

### Features

* 🎸 Add more equations 045816e

## [0.15.0](///compare/@interstellar-tools/equations@0.14.0...@interstellar-tools/equations@0.15.0) (2025-12-13)

## [0.14.0](///compare/@interstellar-tools/equations@0.13.0...@interstellar-tools/equations@0.14.0) (2025-12-02)

## [0.13.0](///compare/@interstellar-tools/equations@0.12.0...@interstellar-tools/equations@0.13.0) (2025-12-02)

## [0.12.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.11.0...@interstellar-tools/equations@0.12.0) (2025-11-25)

### Tasks

* 🤖 @interstellar-tools/constants@0.12.0 ([e78ecfa](https://github.com/phun-ky/interstellar-tools/commit/e78ecfabe2c7ce9fd60e5125114a3414e27a4835))
* 🤖 @interstellar-tools/temporal@0.11.0 ([6b99b77](https://github.com/phun-ky/interstellar-tools/commit/6b99b77366a16bbec960d9f67a81ab2d2a34b924))
* 🤖 @interstellar-tools/types@0.11.0 ([c2b82c8](https://github.com/phun-ky/interstellar-tools/commit/c2b82c8a41405ced81608122b4fe49b5b84143ba))

## [0.11.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.10.0...@interstellar-tools/equations@0.11.0) (2025-11-25)

### Tasks

* 🤖 @interstellar-tools/constants@0.11.0 ([0e731df](https://github.com/phun-ky/interstellar-tools/commit/0e731df8698fc988387c13c2dded07e477e0a538))
* 🤖 @interstellar-tools/temporal@0.10.0 ([9e892e6](https://github.com/phun-ky/interstellar-tools/commit/9e892e6f5efa5b457175c943ce22da8555eee563))
* 🤖 @interstellar-tools/types@0.10.0 ([d51575b](https://github.com/phun-ky/interstellar-tools/commit/d51575bf782f1fe29e78baf447858d342d7dd8d8))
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

## [0.10.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.9.0...@interstellar-tools/equations@0.10.0) (2025-11-20)

### Tasks

* 🤖 @interstellar-tools/constants@0.10.0 ([130f252](https://github.com/phun-ky/interstellar-tools/commit/130f25252304705d141a32ac385566350678bc32))
* 🤖 @interstellar-tools/temporal@0.9.0 ([f95b4e6](https://github.com/phun-ky/interstellar-tools/commit/f95b4e67356e916cda85c1febf87ef199e571f85))
* 🤖 @interstellar-tools/types@0.9.0 ([34f11da](https://github.com/phun-ky/interstellar-tools/commit/34f11da13f26c735896e76d6ed881b557fe5a8fa))
* 🤖 Update todo ([d734219](https://github.com/phun-ky/interstellar-tools/commit/d734219d923d9bbfc60b60791b93dce14d0e8a6b))

### Documentation

* ✏️ Regenerate documentation ([ae9beb0](https://github.com/phun-ky/interstellar-tools/commit/ae9beb0294d08cf944c54ddef688e7c1eac7516a))

### Feature

* 🎸 add Hohmann transfer + tests ([8e4fe75](https://github.com/phun-ky/interstellar-tools/commit/8e4fe75a07b42cadc88954820349dccaa19bbbc8))

### Refactoring

* 💡 Add navigation for usage ([bf0cb4d](https://github.com/phun-ky/interstellar-tools/commit/bf0cb4df9fbee6ac7f27715b48361b0a21b914d7))

## [0.9.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.8.0...@interstellar-tools/equations@0.9.0) (2025-11-18)

### Tasks

* 🤖 @interstellar-tools/constants@0.9.0 ([f3e06b6](https://github.com/phun-ky/interstellar-tools/commit/f3e06b6776175743404f5e2b4add122a2250d2e4))
* 🤖 @interstellar-tools/temporal@0.8.0 ([a02d6e8](https://github.com/phun-ky/interstellar-tools/commit/a02d6e8c81103f2850eef311a9656b612a4d9664))
* 🤖 @interstellar-tools/types@0.8.0 ([be1b8ef](https://github.com/phun-ky/interstellar-tools/commit/be1b8ef8587533bce30fa71e6c16201f0119225c))

### Documentation

* ✏️ Regenerate documentation ([d4bcf19](https://github.com/phun-ky/interstellar-tools/commit/d4bcf191574a1b49864af01b0f45d8819fad6c43))
* ✏️ Update readme and about ([40bab88](https://github.com/phun-ky/interstellar-tools/commit/40bab888a1aa9b35573496c2dc9e9f669bce6a29))

## [0.8.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.7.0...@interstellar-tools/equations@0.8.0) (2025-11-18)

### Tasks

* 🤖 @interstellar-tools/constants@0.8.0 ([1ee9745](https://github.com/phun-ky/interstellar-tools/commit/1ee9745dff2ec9611ee897fa4d91f1b6c04debef))
* 🤖 @interstellar-tools/temporal@0.7.0 ([07acfd1](https://github.com/phun-ky/interstellar-tools/commit/07acfd1fbce67c4b0fdcd4a030a20e6498698933))
* 🤖 @interstellar-tools/types@0.7.0 ([d44fb1a](https://github.com/phun-ky/interstellar-tools/commit/d44fb1a36cd8c24efde53fbc13ba6f83bcad51e6))
* 🤖 bump glob from 11.0.3 to 11.1.0 ([a46ab7b](https://github.com/phun-ky/interstellar-tools/commit/a46ab7baf5200c5988be17bd5c3c300b154837a2))

## [0.7.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.6.0...@interstellar-tools/equations@0.7.0) (2025-11-17)

### Tasks

* 🤖 @interstellar-tools/constants@0.7.0 ([f036954](https://github.com/phun-ky/interstellar-tools/commit/f03695451dcf443f4bba8bdfcf8421fcb39f2288))
* 🤖 @interstellar-tools/temporal@0.6.0 ([6defbba](https://github.com/phun-ky/interstellar-tools/commit/6defbbaf3c234d39a3305564c82085774727c16c))
* 🤖 @interstellar-tools/types@0.6.0 ([1d94921](https://github.com/phun-ky/interstellar-tools/commit/1d94921ca8ba590fe5cb7f1f00da780f689f64aa))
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

## [0.6.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.5.0...@interstellar-tools/equations@0.6.0) (2025-11-17)

### Tasks

* 🤖 @interstellar-tools/constants@0.6.0 ([fa437a4](https://github.com/phun-ky/interstellar-tools/commit/fa437a4b81880654656b07bee7ef96cf5ff1ae82))
* 🤖 @interstellar-tools/temporal@0.5.0 ([89c0887](https://github.com/phun-ky/interstellar-tools/commit/89c088772797424ffc288823664a8da9cf44f500))
* 🤖 @interstellar-tools/types@0.5.0 ([e291e82](https://github.com/phun-ky/interstellar-tools/commit/e291e82be38a2b411c3a10b6c6822d53bb0abf34))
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

## [0.5.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.4.0...@interstellar-tools/equations@0.5.0) (2025-11-16)

### Tasks

* 🤖 @interstellar-tools/constants@0.5.0 ([c3bf524](https://github.com/phun-ky/interstellar-tools/commit/c3bf524ff0aa1c2f8a43f3765ecf4b78029e5731))
* 🤖 @interstellar-tools/temporal@0.4.0 ([4a10117](https://github.com/phun-ky/interstellar-tools/commit/4a10117cb9f8e67430d11608a34622a5b19b67b6))
* 🤖 @interstellar-tools/types@0.4.0 ([acc27b7](https://github.com/phun-ky/interstellar-tools/commit/acc27b7581cb274a31932961e2ae9997bc796e38))
* 🤖 bump js-yaml from 4.1.0 to 4.1.1 ([2f30a48](https://github.com/phun-ky/interstellar-tools/commit/2f30a48a272a12124b13b89afc699bff9786b8a9))

## [0.4.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.3.0...@interstellar-tools/equations@0.4.0) (2025-11-16)

### Tasks

* 🤖 @interstellar-tools/constants@0.4.0 ([e9ed1a2](https://github.com/phun-ky/interstellar-tools/commit/e9ed1a26925bee39b50f4f1067d7bf4586a79eb8))
* 🤖 @interstellar-tools/temporal@0.3.0 ([f2dae12](https://github.com/phun-ky/interstellar-tools/commit/f2dae12c29c605a0e3016055b727ee416bf1d074))
* 🤖 @interstellar-tools/types@0.3.0 ([d29bdad](https://github.com/phun-ky/interstellar-tools/commit/d29bdadfcfcf03c02ad5f61f28e4e281438ba3ee))

### Documentation

* ✏️ Dead links are no more, updated documentation ([f95c6a1](https://github.com/phun-ky/interstellar-tools/commit/f95c6a11463bbfce51022f567a5a6fa9f23f0f18))

## [0.3.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.2.0...@interstellar-tools/equations@0.3.0) (2025-11-14)

### Tasks

* 🤖 @interstellar-tools/constants@0.3.0 ([743eb04](https://github.com/phun-ky/interstellar-tools/commit/743eb0490e921bbce2bea1cec22984c180f19b44))
* 🤖 @interstellar-tools/temporal@0.2.0 ([c2436e7](https://github.com/phun-ky/interstellar-tools/commit/c2436e7b2a486e25b6f9220c42b40cc94c09e062))
* 🤖 @interstellar-tools/types@0.2.0 ([7799a15](https://github.com/phun-ky/interstellar-tools/commit/7799a1536ce12f180c4f965038c09422114d57e2))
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

## [0.2.0](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.1.2...@interstellar-tools/equations@0.2.0) (2025-11-13)

### Tasks

* 🤖 @interstellar-tools/constants@0.2.0 ([968219a](https://github.com/phun-ky/interstellar-tools/commit/968219a6358dde9ae49d7f5f690b6cc603f2b07a))
* 🤖 @interstellar-tools/temporal@0.1.2 ([5319913](https://github.com/phun-ky/interstellar-tools/commit/531991338e26c78b4865ccfdbc8029ff4b47bfc0))
* 🤖 @interstellar-tools/types@0.1.2 ([de093dc](https://github.com/phun-ky/interstellar-tools/commit/de093dcb047b9aaae6ea3706fd8ef5ec2dd7b0ae))
* 🤖 A little todo-list to help development ([885e41f](https://github.com/phun-ky/interstellar-tools/commit/885e41f01bb4de165b258a59db559410648cea89))
* 🤖 Update deps ([5ff82c7](https://github.com/phun-ky/interstellar-tools/commit/5ff82c7a8b3b4e58b919374462351384862caf4e))

### Documentation

* ✏️ Typo ([1886ca2](https://github.com/phun-ky/interstellar-tools/commit/1886ca28354493bccddcefd4d844e99800b87d3e))
* ✏️ Update documentation ([8b6cb24](https://github.com/phun-ky/interstellar-tools/commit/8b6cb24238a626e53487d5601c5eecacef466536))
* ✏️ Use links for global error objects ([81bc140](https://github.com/phun-ky/interstellar-tools/commit/81bc1409caa9cc4ef0b36345fa653b97f75377ce))

### Feature

* 🎸 Add new equation functions for core dynamics ([a7d9bd8](https://github.com/phun-ky/interstellar-tools/commit/a7d9bd8985c546816242efd2b9b8372d288dc5e5))

## [0.1.2](https://github.com/phun-ky/interstellar-tools/compare/@interstellar-tools/equations@0.1.1...@interstellar-tools/equations@0.1.2) (2025-11-13)

### Tasks

* 🤖 @interstellar-tools/constants@0.1.2 ([a1af7fb](https://github.com/phun-ky/interstellar-tools/commit/a1af7fba4c88ce880f24aac2e8981727c034aa74))
* 🤖 @interstellar-tools/temporal@0.1.1 ([4cf2521](https://github.com/phun-ky/interstellar-tools/commit/4cf2521d3b9f06cd390fcdfb7055d1275817cf8f))
* 🤖 @interstellar-tools/types@0.1.1 ([fb13612](https://github.com/phun-ky/interstellar-tools/commit/fb136121a299e9ab976b00804010633b6b3ca540))
* 🤖 publish ([751aa76](https://github.com/phun-ky/interstellar-tools/commit/751aa76c9089c583379f1a8abd816435ed2614a7))

### Documentation

* ✏️ Change route property for typedoc ([3c55d39](https://github.com/phun-ky/interstellar-tools/commit/3c55d39665661bc02c4d18db9f2633669492723a))
* ✏️ Remove redundant yarn install information ([f613425](https://github.com/phun-ky/interstellar-tools/commit/f613425043c94828d8fadf35a707105a661f469f))

## 0.1.1 (2025-11-13)

### Tasks

* 🤖 @interstellar-tools/constants@0.1.1 ([bc432e4](https://github.com/phun-ky/interstellar-tools/commit/bc432e435653a1dd4df198008bbddf0ed484a85b))
* 🤖 Trying to fix publish ([61f8695](https://github.com/phun-ky/interstellar-tools/commit/61f8695341d00f6ef7d231a7e105d43d667ebbd5))
* 🤖 Update `.gitignore` ([04c1866](https://github.com/phun-ky/interstellar-tools/commit/04c18664325f7ed79d7ec192eec51b811588c27b))
* failed publish ([4ec7bd5](https://github.com/phun-ky/interstellar-tools/commit/4ec7bd500e05dd91ee0f45b6155853c839cac9df))
* Initial commit ([c81d1e7](https://github.com/phun-ky/interstellar-tools/commit/c81d1e7bc9086d7cd097d8acf28549a0f9d3aced))
* install deps ([4458019](https://github.com/phun-ky/interstellar-tools/commit/445801997e2dfb6c09d5eefc8b4e547254195a03))

### Feature

* 🎸 Added constants, types, equations and temporal ([0b05037](https://github.com/phun-ky/interstellar-tools/commit/0b050376672bfe72b3168e69df04d4591291dbc8))
