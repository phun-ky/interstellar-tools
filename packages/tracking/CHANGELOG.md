# Changelog

## [0.13.9](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.13.8...%40interstellar-tools%2Ftracking%400.13.9) (2026-12-01)

### Bug

* **deps:** drop glob-bin, which pins a vulnerable glob (GHSA-qxr8-q827-836c) ([c1c20b5](https://github.com/phun-ky/interstellar-tools/commit/c1c20b583adb4d644b8b0ea8cea3f0ed15db7661))

## [0.13.8](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.13.7...%40interstellar-tools%2Ftracking%400.13.8) (2026-12-01)

### Tasks

* 🤖 @interstellar-tools/maps@0.14.0 ([52be3aa](https://github.com/phun-ky/interstellar-tools/commit/52be3aaf5f59b31015cf21fbf0e66fc08dd46dbe))

## [0.13.7](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.13.6...%40interstellar-tools%2Ftracking%400.13.7) (2026-11-29)

### Tasks

* 🤖 @interstellar-tools/maps@0.13.0 ([2af3f19](https://github.com/phun-ky/interstellar-tools/commit/2af3f19aa6e116f52fcfede983b05c55b3751527))

## [0.13.6](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.13.5...%40interstellar-tools%2Ftracking%400.13.6) (2026-11-28)

### Bug

* **tracking:** count leap seconds when interpolating and propagating ([8f7f8cd](https://github.com/phun-ky/interstellar-tools/commit/8f7f8cda6c336ef193bc1b99e351ed21fcb20ca7))

## [0.13.5](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.13.4...%40interstellar-tools%2Ftracking%400.13.5) (2026-11-28)

### Bug

* 🐛 Read null as missing in parseOmm, and cap propagateNumerically's samples ([3054371](https://github.com/phun-ky/interstellar-tools/commit/30543714e100ee10d272aec18ba05fef81dfde00))

## [0.13.4](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.13.3...%40interstellar-tools%2Ftracking%400.13.4) (2026-11-27)

### Bug

* 🐛 Make parseOem read files with a sample on a leap second ([87d6197](https://github.com/phun-ky/interstellar-tools/commit/87d61971e93ee1243b73af07ed44af7bbcd9a5b5))

## [0.13.3](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.13.2...%40interstellar-tools%2Ftracking%400.13.3) (2026-11-27)

### Bug

* 🐛 Make formatTle and formatOmm reject what their parsers reject ([aa553b1](https://github.com/phun-ky/interstellar-tools/commit/aa553b1b22a2a524e4e590d01729c0636f09035f))

## [0.13.2](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.13.1...%40interstellar-tools%2Ftracking%400.13.2) (2026-11-27)

### Tasks

* 🤖 bump the minor-and-patch group across 1 directory with 3 updates ([c19c54c](https://github.com/phun-ky/interstellar-tools/commit/c19c54caf7469ae240484c008f6736110b823951))
* 🤖 Write coverage floors as whole numbers ([9a21549](https://github.com/phun-ky/interstellar-tools/commit/9a21549ded6dd096dcd964ab3f9c70fe3bf87b79))

### Bug

* 🐛 Stop rk45Integrate at t1 when rounding lands a step on it ([3e20e4a](https://github.com/phun-ky/interstellar-tools/commit/3e20e4a2e3ded6ac873af35394648d9f9128bc87))

### Refactoring

* 💡 sort the fit states with toSorted() ([af12beb](https://github.com/phun-ky/interstellar-tools/commit/af12bebb1cee0f4d1f6f269711c0856cd7641f8f))

### Markup, white-space, formatting, missing semi-colons...

* 💄 lint the tests for eslint-config-phun-ky 3 ([7d31626](https://github.com/phun-ky/interstellar-tools/commit/7d3162678bce67e379cbe5791b346328d660c584))

## [0.13.1](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.13.0...%40interstellar-tools%2Ftracking%400.13.1) (2026-11-16)

### Bug

* 🐛 publish the sources the source maps point at ([0b2500e](https://github.com/phun-ky/interstellar-tools/commit/0b2500efdfcd2cebc0324cbc7dc8e847bb1046f1))

## [0.13.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.12.0...%40interstellar-tools%2Ftracking%400.13.0) (2026-11-13)

### ⚠ BREAKING CHANGES

* engines.node is >=22.12.0 in every package, dropping
  Node 22.9 to 22.11.
* the bodies in STARS, PLANETS, MOONS and
  INTERSTELLAR_OBJECTS have no observations, and no display groups beyond
  their colour and size. Import the groups, or put them back with
  withObservations(STARS, STAR_PARAMETERS, STAR_ASTROMETRY) and
  withDisplay(PLANETS, RING_DISPLAY).

### Tasks

* 🤖 @interstellar-tools/constants@3.0.0 ([5d98738](https://github.com/phun-ky/interstellar-tools/commit/5d98738795aae62f392cdd70fefd01c39ebd4ae2))
* 🤖 @interstellar-tools/equations@2.0.0 ([4ea0915](https://github.com/phun-ky/interstellar-tools/commit/4ea0915d2eb34ed42ad3bd5518bc5994a9e03dc8))
* 🤖 @interstellar-tools/maps@0.12.0 ([6cc7652](https://github.com/phun-ky/interstellar-tools/commit/6cc765234e9844d1d751df04df2e413dda1a6494))
* 🤖 @interstellar-tools/temporal@2.0.0 ([a837776](https://github.com/phun-ky/interstellar-tools/commit/a837776ed48a8ac81853cbee9090364dca92293e))
* 🤖 @interstellar-tools/types@3.0.0 ([3c8ddc0](https://github.com/phun-ky/interstellar-tools/commit/3c8ddc0caa8852c508e51a7607b8c67866de1d92))
* 🤖 Require Node 22.12 or later ([98324bd](https://github.com/phun-ky/interstellar-tools/commit/98324bdd410d21d668de8682ccea7fa6c4aa04db)), closes [#305](https://github.com/phun-ky/interstellar-tools/issues/305)

### Documentation

* ✏️ Draw the heliosphere and the probes leaving it ([683cc8d](https://github.com/phun-ky/interstellar-tools/commit/683cc8d9adab39c957173dcea211470fb939136d))

### Refactoring

* 💡 Keep what is measured apart from the bodies ([ddbd828](https://github.com/phun-ky/interstellar-tools/commit/ddbd828071142ab3836d4a1edbefeca6ea4dd420)), closes [#417](https://github.com/phun-ky/interstellar-tools/issues/417)

## [0.12.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.11.1...%40interstellar-tools%2Ftracking%400.12.0) (2026-11-12)

### Feature

* 🎸 Add Juno and Pioneer 11 to the probes ([41d7933](https://github.com/phun-ky/interstellar-tools/commit/41d79338882b16281c7e078c382a10cd4831745c))

## [0.11.1](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.11.0...%40interstellar-tools%2Ftracking%400.11.1) (2026-11-06)

### Tasks

* 🤖 @interstellar-tools/constants@2.0.0 ([af86987](https://github.com/phun-ky/interstellar-tools/commit/af869875bd0c3bae6f830617e7d18a00e8de59ea))
* 🤖 @interstellar-tools/types@2.0.0 ([cc37776](https://github.com/phun-ky/interstellar-tools/commit/cc37776a8197c18bc99838172c4565abf60a7ee0))

## [0.11.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.10.0...%40interstellar-tools%2Ftracking%400.11.0) (2026-11-05)

### Feature

* 🎸 Propagate satellite orbits numerically with a force model ([02e3e83](https://github.com/phun-ky/interstellar-tools/commit/02e3e83ceff3038c9f1a05daff7cfc17dee7e069)), closes [#228](https://github.com/phun-ky/interstellar-tools/issues/228)

## [0.10.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.9.0...%40interstellar-tools%2Ftracking%400.10.0) (2026-11-05)

### Documentation

* ✏️ Add a Learn tutorial: where is the ISS, and when can I see it? ([3a4733d](https://github.com/phun-ky/interstellar-tools/commit/3a4733df8f679f5af7f347ccdcf408703ca086de)), closes [#223](https://github.com/phun-ky/interstellar-tools/issues/223)
* ✏️ Add guide pages for tracking satellites and probes ([ee79d33](https://github.com/phun-ky/interstellar-tools/commit/ee79d339f21e59b67ce73481d1a8096e9a67701a)), closes [#222](https://github.com/phun-ky/interstellar-tools/issues/222)

### Feature

* 🎸 Fit TLE elements to a satellite's own states ([ca78896](https://github.com/phun-ky/interstellar-tools/commit/ca7889602256232ceb8b6a7acd34db19f05cc08e)), closes [#230](https://github.com/phun-ky/interstellar-tools/issues/230)

## [0.9.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.8.0...%40interstellar-tools%2Ftracking%400.9.0) (2026-11-05)

### Feature

* 🎸 Draw satellites on a globe ([b290619](https://github.com/phun-ky/interstellar-tools/commit/b290619aef6b210b028c6a66333faca6030fbe8b)), closes [#220](https://github.com/phun-ky/interstellar-tools/issues/220)

## [0.8.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.7.0...%40interstellar-tools%2Ftracking%400.8.0) (2026-11-05)

### Feature

* 🎸 Draw ground tracks and coverage footprints on a map ([8a35021](https://github.com/phun-ky/interstellar-tools/commit/8a350212ad006b652c25c7ce725c1337c92f915a)), closes [#219](https://github.com/phun-ky/interstellar-tools/issues/219)

## [0.7.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.6.0...%40interstellar-tools%2Ftracking%400.7.0) (2026-11-05)

### Feature

* 🎸 Ship a dataset of notable space probes ([f1fcd27](https://github.com/phun-ky/interstellar-tools/commit/f1fcd27ba47e04c67285b37cf16c7936fbcb8e36)), closes [#218](https://github.com/phun-ky/interstellar-tools/issues/218)

## [0.6.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.5.0...%40interstellar-tools%2Ftracking%400.6.0) (2026-11-05)

### Feature

* 🎸 Position deep-space probes from ephemerides ([d857c22](https://github.com/phun-ky/interstellar-tools/commit/d857c22d15eaed3c286f7eb9e021249bbfa7e7dc)), closes [#217](https://github.com/phun-ky/interstellar-tools/issues/217)

### Refactoring

* 💡 Avoid backtracking in the OEM keyword pattern ([5becd90](https://github.com/phun-ky/interstellar-tools/commit/5becd90fe8322dff4a22642f9999e6ae05f33b35))

## [0.5.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.4.0...%40interstellar-tools%2Ftracking%400.5.0) (2026-11-05)

### Feature

* 🎸 Ship a snapshot of well-known satellites ([9748972](https://github.com/phun-ky/interstellar-tools/commit/9748972fe77207f46d9dfb4e87fb183f9335ffcb)), closes [#216](https://github.com/phun-ky/interstellar-tools/issues/216)

## [0.4.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.3.1...%40interstellar-tools%2Ftracking%400.4.0) (2026-11-05)

### Feature

* 🎸 Find satellite eclipses and visible passes ([fac4ef9](https://github.com/phun-ky/interstellar-tools/commit/fac4ef91a3aa574dd94a699869172c9299c77264)), closes [#215](https://github.com/phun-ky/interstellar-tools/issues/215)

## [0.3.1](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.3.0...%40interstellar-tools%2Ftracking%400.3.1) (2026-11-04)

### Bug

* 🐛 Require @interstellar-tools/types 1.9.0 in tracking ([eb47637](https://github.com/phun-ky/interstellar-tools/commit/eb47637fb6de0bc99268a50ceee126502933e24d))

## [0.3.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.2.1...%40interstellar-tools%2Ftracking%400.3.0) (2026-11-04)

### Feature

* 🎸 Predict satellite passes over a ground observer ([ec0f31c](https://github.com/phun-ky/interstellar-tools/commit/ec0f31c327405f20e432ea13c2233e6328d6b54a)), references [#214](https://github.com/phun-ky/interstellar-tools/issues/214)

## [0.2.1](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.2.0...%40interstellar-tools%2Ftracking%400.2.1) (2026-11-04)

### Bug

* 🐛 Require @interstellar-tools/types 1.8.0 in tracking ([c55609d](https://github.com/phun-ky/interstellar-tools/commit/c55609d692f030960a61b7e4b10a39fabdd24dec))

## [0.2.0](https://github.com/phun-ky/interstellar-tools/compare/%40interstellar-tools%2Ftracking%400.1.0...%40interstellar-tools%2Ftracking%400.2.0) (2026-11-04)

### Tasks

* 🤖 Release @interstellar-tools/tracking from CI ([0a60ef4](https://github.com/phun-ky/interstellar-tools/commit/0a60ef47ad256bef0b6b256a6ee074d34d6b6ce0)), closes [#207](https://github.com/phun-ky/interstellar-tools/issues/207)

### Feature

* 🎸 Find the look angles to a satellite from a ground observer ([74169c0](https://github.com/phun-ky/interstellar-tools/commit/74169c0ccfc7d2067ed03cb11a9d25af78bb1d4d)), references [#213](https://github.com/phun-ky/interstellar-tools/issues/213)

## 0.1.0 (2026-11-04)

The first release, published by hand so npm trusted publishing could be set up
for the package.

### Feature

* 🎸 Parse TLE and OMM orbital elements ([7aca6c0](https://github.com/phun-ky/interstellar-tools/commit/7aca6c034d0298374e9fbec783bda40dd9a6d893)), closes [#210](https://github.com/phun-ky/interstellar-tools/issues/210)
* 🎸 Propagate satellites with SGP4 and SDP4 ([614e87a](https://github.com/phun-ky/interstellar-tools/commit/614e87a1937ee3eaa15d3c445e7e5862f53ef9db)), closes [#211](https://github.com/phun-ky/interstellar-tools/issues/211)
* 🎸 Find the point under a satellite ([3d64463](https://github.com/phun-ky/interstellar-tools/commit/3d6446396ce2cb4031b091ac0b7ceca263039f73)), closes [#212](https://github.com/phun-ky/interstellar-tools/issues/212)

### Bug

* 🐛 Take propagate's time since epoch in Unix ms, not as a difference of Julian dates ([c5c5c93](https://github.com/phun-ky/interstellar-tools/commit/c5c5c936a79f3cf65d04da12b53d31631b3ce18c))
