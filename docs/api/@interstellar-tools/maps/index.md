[Documentation](../../index.md) /
[**@interstellar-tools/maps**](https://github.com/interstellar-tools/maps)

# [**@interstellar-tools/maps**](https://github.com/interstellar-tools/maps)

Map projections, web map tiles, terrain from elevation grids, imaging geometry
and landing site analysis, for Earth and any other planet or moon.

> [!NOTE]
>
> **0.x: the API can still change.** This package is new and versioned 0.x until
> its API settles; a minor release may change it. Geodesy on body shapes
> (ellipsoids, distances, geodetic coordinates, the horizon) lives in
> [`@interstellar-tools/equations`](https://phun-ky.net/interstellar-tools/api/@interstellar-tools/equations/),
> which this package builds on.

## What's planned

The
[Maps and topography milestone](https://github.com/phun-ky/interstellar-tools/milestone/2)
tracks the work:

- map projections: Mercator and equirectangular, sinusoidal and Mollweide, and
  azimuthal projections
- web map tiles and quadkeys
- terrain from elevation grids: slope, aspect, hillshade, roughness
- imaging geometry: ground sample distance, field of view and illumination
  angles
- landing site analysis: whether a lander tips over on a slope

## Documentation

The full documentation lives at
**[phun-ky.net/interstellar-tools](https://phun-ky.net/interstellar-tools/)**:

- [Getting started](https://phun-ky.net/interstellar-tools/guide/introduction/):
  installation, unit conventions and recommended practices
- [API reference for `@interstellar-tools/maps`](https://phun-ky.net/interstellar-tools/api/@interstellar-tools/maps/):
  every export, with formulas, parameters and examples

## Installation

- [Node.js](https://nodejs.org/) version 22.12.0 or higher
- ES modules; `require()` needs Node 22.12 or later

```shell [npm]
npm i --save @interstellar-tools/maps
```

## Functions

| Function                                        | Description |
| ----------------------------------------------- | ----------- |
| [inverseMercator](functions/inverseMercator.md) | -           |

## Imaging

| Function                                                            | Description                                                                                                        |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| [groundSampleDistance](functions/groundSampleDistance.md)           | Compute the **ground sample distance**: how much ground one pixel covers, looking straight down.                   |
| [illuminationAngles](functions/illuminationAngles.md)               | Compute the **illumination angles** at a point on a surface: incidence, emission and phase.                        |
| [instantaneousFieldOfView](functions/instantaneousFieldOfView.md)   | Compute the **instantaneous field of view** of one detector pixel: the angle it sees.                              |
| [lambertReflectance](functions/lambertReflectance.md)               | Compute the relative brightness of a **Lambertian** surface: one that scatters light equally in all directions.    |
| [lommelSeeligerReflectance](functions/lommelSeeligerReflectance.md) | Compute the relative brightness of a **Lommel–Seeliger** surface: a dark, dusty one, like the Moon or an asteroid. |
| [swathWidth](functions/swathWidth.md)                               | Compute the **swath width**: the strip of ground a camera covers across its track, looking straight down.          |

## Landing sites

| Name                                                                     | Description                                                                                                                             |
| ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| [SafeLandingOptionsInterface](interfaces/SafeLandingOptionsInterface.md) | The lander, for [safeLandingGrid](functions/safeLandingGrid.md).                                                                        |
| [isStableLanding](functions/isStableLanding.md)                          | Check whether a lander **stays upright** on a slope: whether its total tilt stays below its tip-over angle.                             |
| [safeLandingGrid](functions/safeLandingGrid.md)                          | Map where a lander can **touch down safely** on an elevation grid: where it stays upright on the slope and the ground is smooth enough. |
| [tipOverAngle](functions/tipOverAngle.md)                                | Compute the **tip-over angle** of a lander: the tilt at which its centre of mass passes over the edge of its footprint.                 |

## Projections

| Name                                                                              | Description                                                                                                                                                                                            |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [AzimuthalOptionsInterface](interfaces/AzimuthalOptionsInterface.md)              | Where an azimuthal map is centred, for [lambertAzimuthalEqualArea](functions/lambertAzimuthalEqualArea.md), [stereographic](functions/stereographic.md) and [orthographic](functions/orthographic.md). |
| [EquirectangularOptionsInterface](interfaces/EquirectangularOptionsInterface.md)  | Options for [equirectangular](functions/equirectangular.md) and [inverseEquirectangular](functions/inverseEquirectangular.md).                                                                         |
| [GeographicCoordinatesInterface](interfaces/GeographicCoordinatesInterface.md)    | A point on a sphere: latitude and longitude.                                                                                                                                                           |
| [ProjectedPointInterface](interfaces/ProjectedPointInterface.md)                  | A point on a map, in metres from the projection's origin: `x` east, `y` north.                                                                                                                         |
| [ProjectionOptionsInterface](interfaces/ProjectionOptionsInterface.md)            | Where a map is centred east–west, for the projections.                                                                                                                                                 |
| [equirectangular](functions/equirectangular.md)                                   | Project a point on a sphere with the **equirectangular projection**: the simple cylindrical map, with latitude and longitude spaced evenly.                                                            |
| [inverseEquirectangular](functions/inverseEquirectangular.md)                     | Find the point on a sphere for a point on an **equirectangular** map: the inverse of [equirectangular](functions/equirectangular.md).                                                                  |
| [inverseLambertAzimuthalEqualArea](functions/inverseLambertAzimuthalEqualArea.md) | Find the point on a sphere for a point on a **Lambert azimuthal equal-area** map: the inverse of [lambertAzimuthalEqualArea](functions/lambertAzimuthalEqualArea.md).                                  |
| [inverseMollweide](functions/inverseMollweide.md)                                 | Find the point on a sphere for a point on a **Mollweide** map: the inverse of [mollweide](functions/mollweide.md).                                                                                     |
| [inverseOrthographic](functions/inverseOrthographic.md)                           | Find the point on a sphere for a point on an **orthographic** map: the inverse of [orthographic](functions/orthographic.md).                                                                           |
| [inverseSinusoidal](functions/inverseSinusoidal.md)                               | Find the point on a sphere for a point on a **sinusoidal** map: the inverse of [sinusoidal](functions/sinusoidal.md).                                                                                  |
| [inverseStereographic](functions/inverseStereographic.md)                         | Find the point on a sphere for a point on a **stereographic** map: the inverse of [stereographic](functions/stereographic.md).                                                                         |
| [lambertAzimuthalEqualArea](functions/lambertAzimuthalEqualArea.md)               | Project a point on a sphere with the **Lambert azimuthal equal-area projection**: an equal-area map centred on any point, with true directions from the centre.                                        |
| [mercator](functions/mercator.md)                                                 | Project a point on a sphere with the **Mercator projection**: the conformal cylindrical map, which keeps angles and shapes locally true.                                                               |
| [mollweide](functions/mollweide.md)                                               | Project a point on a sphere with the **Mollweide projection**: an equal-area map of the whole sphere inside an ellipse twice as wide as tall.                                                          |
| [orthographic](functions/orthographic.md)                                         | Project a point on a sphere with the **orthographic projection**: the globe as it looks from infinitely far away, above the map's centre.                                                              |
| [sinusoidal](functions/sinusoidal.md)                                             | Project a point on a sphere with the **sinusoidal projection**: an equal-area map, with every parallel at its true length.                                                                             |
| [stereographic](functions/stereographic.md)                                       | Project a point on a sphere with the **stereographic projection**: a conformal map centred on any point, the usual choice for polar maps.                                                              |

## Terrain

| Name                                                                                             | Description                                                                                                                                                                                                                                         |
| ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [ContourInterface](interfaces/ContourInterface.md)                                               | The contour line at one height, for [contours](functions/contours.md): the line segments where the ground crosses `level`.                                                                                                                          |
| [GeoTransformInterface](interfaces/GeoTransformInterface.md)                                     | Where a grid lies on a **map**: the affine transform from its rows and columns to a projection's map coordinates, as a GeoTIFF's or GDAL's geotransform gives it.                                                                                   |
| [GridInterface](interfaces/GridInterface.md)                                                     | A **raster grid** of values over a map, such as a digital elevation model (DEM): `rows × columns` cells of equal size, stored row by row.                                                                                                           |
| [GridPositionInterface](interfaces/GridPositionInterface.md)                                     | A position on a [GridInterface](interfaces/GridInterface.md), in **grid coordinates**: fractional `row` and `column`, with whole numbers at the cells' centres.                                                                                     |
| [GridRectangleInterface](interfaces/GridRectangleInterface.md)                                   | A rectangle on a grid, in grid coordinates: whole numbers at the cells' centres, rows down from the north.                                                                                                                                          |
| [GroundEllipseInterface](interfaces/GroundEllipseInterface.md)                                   | An ellipse on the ground, such as a landing ellipse or an impact's footprint.                                                                                                                                                                       |
| [ProfilePointInterface](interfaces/ProfilePointInterface.md)                                     | A sample of a [profile](functions/profile.md): how far along it is, and the height there.                                                                                                                                                           |
| [ProfileStatsInterface](interfaces/ProfileStatsInterface.md)                                     | A profile's figures, from [profileStats](functions/profileStats.md).                                                                                                                                                                                |
| [TerrainCurvatureInterface](interfaces/TerrainCurvatureInterface.md)                             | How the terrain bends at a cell, along the slope and across it.                                                                                                                                                                                     |
| [TerrainGradientInterface](interfaces/TerrainGradientInterface.md)                               | The rate at which the terrain rises, east and north, at a cell.                                                                                                                                                                                     |
| [TopographicWetnessIndexOptionsInterface](interfaces/TopographicWetnessIndexOptionsInterface.md) | Options for [topographicWetnessIndex](functions/topographicWetnessIndex.md).                                                                                                                                                                        |
| [ElevationGridInterface](type-aliases/ElevationGridInterface.md)                                 | A **digital elevation model**: a [GridInterface](interfaces/GridInterface.md) of heights in **m**.                                                                                                                                                  |
| [aspectAt](functions/aspectAt.md)                                                                | Compute the **aspect** of an elevation grid at a cell: the direction the terrain faces.                                                                                                                                                             |
| [aspectGrid](functions/aspectGrid.md)                                                            | Compute the **aspect** of every cell of an elevation grid, as a new grid in radians clockwise from north.                                                                                                                                           |
| [cellToMap](functions/cellToMap.md)                                                              | Place a **grid position on a map**: the map coordinates of a row and column, through the grid's [GeoTransformInterface](interfaces/GeoTransformInterface.md).                                                                                       |
| [contourLevels](functions/contourLevels.md)                                                      | Find the **contour levels at an interval** through a grid: every height $b + k\,\Delta$ between its lowest and highest values, for [contours](functions/contours.md).                                                                               |
| [contours](functions/contours.md)                                                                | Trace **contour lines** through a grid, such as an elevation model: the lines of equal height on a topographic map.                                                                                                                                 |
| [createGrid](functions/createGrid.md)                                                            | Create a **raster grid**, such as an elevation model, checking that its parts fit together.                                                                                                                                                         |
| [cropGrid](functions/cropGrid.md)                                                                | **Crop a grid** to a rectangle: the cells whose centres lie in it, edges included, as a grid of their own.                                                                                                                                          |
| [curvatureAt](functions/curvatureAt.md)                                                          | Compute the **profile and planform curvature** of an elevation grid at a cell: how the terrain bends along the steepest slope and across it.                                                                                                        |
| [curvatureGrid](functions/curvatureGrid.md)                                                      | Compute the **profile and planform curvature** of every cell of an elevation grid, as two new grids in 1/m.                                                                                                                                         |
| [downsampleGrid](functions/downsampleGrid.md)                                                    | **Downsample a grid**: each cell of the result is the mean of a block of `factor` × `factor` cells, leaving out missing ones.                                                                                                                       |
| [ellipseCells](functions/ellipseCells.md)                                                        | A grid with only the cells whose centres lie **inside an ellipse**: the rest are missing. Pass it, or a grid of slopes cut the same way, to the terrain functions to ask about the ground inside: how steep it is, or how much of it a camera sees. |
| [ellipseOutline](functions/ellipseOutline.md)                                                    | The **outline of an ellipse** on the ground, as places on a grid, to draw it.                                                                                                                                                                       |
| [flowAccumulation](functions/flowAccumulation.md)                                                | Compute the **flow accumulation** of every cell of an elevation grid: the area that drains through it, its own included.                                                                                                                            |
| [flowDirections](functions/flowDirections.md)                                                    | Compute the **D8 flow direction** of every cell of an elevation grid: which of its eight neighbours water would run to.                                                                                                                             |
| [gradientAt](functions/gradientAt.md)                                                            | Compute the **gradient** of an elevation grid at a cell, from its 3 × 3 neighbourhood with **Horn's method**.                                                                                                                                       |
| [gridValueAt](functions/gridValueAt.md)                                                          | Read the value of one **cell** of a grid.                                                                                                                                                                                                           |
| [gridValueBetween](functions/gridValueBetween.md)                                                | The **value between cells** of a grid, at a fractional position: blended from the four cells round it (bilinear interpolation).                                                                                                                     |
| [hillshadeAt](functions/hillshadeAt.md)                                                          | Compute the **hillshade** of a patch of terrain: how brightly the Sun lights it, from its slope and aspect.                                                                                                                                         |
| [hillshadeGrid](functions/hillshadeGrid.md)                                                      | Compute the **hillshade** of every cell of an elevation grid, as a new grid of brightness in \[0, 1].                                                                                                                                               |
| [joinSegments](functions/joinSegments.md)                                                        | **Join line segments into lines**, such as a contour's from [contours](functions/contours.md): each line runs through the segments that meet end to end.                                                                                            |
| [mapToCell](functions/mapToCell.md)                                                              | Find the **grid position of a map point**: the fractional row and column under it, through the grid's [GeoTransformInterface](interfaces/GeoTransformInterface.md). The inverse of [cellToMap](functions/cellToMap.md).                             |
| [pathProfile](functions/pathProfile.md)                                                          | The **height profile** along a path of straight legs, such as a rover's route: each leg's [profile](functions/profile.md), the distance going on from leg to leg.                                                                                   |
| [profile](functions/profile.md)                                                                  | The **height profile** along a straight line on an elevation grid: heights about a cell apart, from [gridValueBetween](functions/gridValueBetween.md).                                                                                              |
| [profileStats](functions/profileStats.md)                                                        | A profile's **figures**: its length, how much it rises from start to end, its highest and lowest points, and its steepest grade.                                                                                                                    |
| [slopeAt](functions/slopeAt.md)                                                                  | Compute the **slope** of an elevation grid at a cell: how steep the terrain is.                                                                                                                                                                     |
| [slopeGrid](functions/slopeGrid.md)                                                              | Compute the **slope** of every cell of an elevation grid, as a new grid in radians.                                                                                                                                                                 |
| [sunlitGrid](functions/sunlitGrid.md)                                                            | Which cells of an elevation grid the **Sun reaches**, and which lie in the **shadow** of other terrain, such as a crater's rim.                                                                                                                     |
| [terrainRoughnessIndexAt](functions/terrainRoughnessIndexAt.md)                                  | Compute the **Terrain Roughness Index** of an elevation grid at a cell: the root-mean-square height difference between the cell and its eight neighbours.                                                                                           |
| [terrainRoughnessIndexGrid](functions/terrainRoughnessIndexGrid.md)                              | Compute the **Terrain Roughness Index** of every cell of an elevation grid, as a new grid in metres.                                                                                                                                                |
| [topographicWetnessIndex](functions/topographicWetnessIndex.md)                                  | Compute the **Topographic Wetness Index** of every cell of an elevation grid: where water would collect, from how much ground drains through a cell and how slowly it drains away.                                                                  |
| [viewshedGrid](functions/viewshedGrid.md)                                                        | The **viewshed** of a point on an elevation grid: the ground that can be seen from `height` m above it, over the terrain between and round the body's curve.                                                                                        |

## Tiles

| Name                                                           | Description                                                                                                                                                                                                                                                 |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [RgbaPixelsInterface](interfaces/RgbaPixelsInterface.md)       | A tile's pixels, red, green, blue and alpha in turn, row by row from the top left: the shape of a canvas's `ImageData`.                                                                                                                                     |
| [StitchedTilesInterface](interfaces/StitchedTilesInterface.md) | A grid stitched from tiles, and where it lies on the map, from [stitchTiles](functions/stitchTiles.md).                                                                                                                                                     |
| [TileBoundsInterface](interfaces/TileBoundsInterface.md)       | The edges of a web map tile: the latitudes of its north and south edges and the longitudes of its west and east edges.                                                                                                                                      |
| [TileGridInterface](interfaces/TileGridInterface.md)           | A tile and its grid, for [stitchTiles](functions/stitchTiles.md): such as a grid from [decodeElevationTile](functions/decodeElevationTile.md).                                                                                                              |
| [TileInterface](interfaces/TileInterface.md)                   | A **web map tile**, in the scheme web maps use ("slippy maps", XYZ): at zoom `z` the spherical Web Mercator map is cut into $2^z \times 2^z$ square tiles.                                                                                                  |
| [ElevationEncodingType](type-aliases/ElevationEncodingType.md) | How an elevation tile packs a height into a pixel's red, green and blue, for [decodeElevationTile](functions/decodeElevationTile.md).                                                                                                                       |
| [decodeElevationTile](functions/decodeElevationTile.md)        | Decode an **elevation tile**, a web map tile whose colours hold heights, into an elevation grid that the terrain functions and [contours](functions/contours.md) read.                                                                                      |
| [fromQuadkey](functions/fromQuadkey.md)                        | Find the web map tile named by a **quadkey**: the inverse of [quadkey](functions/quadkey.md).                                                                                                                                                               |
| [quadkey](functions/quadkey.md)                                | Find the **quadkey** of a web map tile: one base-4 digit per zoom level, naming which quarter of its parent the tile is, from zoom 1 down.                                                                                                                  |
| [stitchTiles](functions/stitchTiles.md)                        | **Stitch neighbouring tiles** into one grid, such as a block of elevation tiles for an area larger than a tile, and find where it lies on the map.                                                                                                          |
| [tileAt](functions/tileAt.md)                                  | Find the **web map tile** that holds a point, at a zoom level: the tile scheme web maps use ("slippy maps", XYZ) on the spherical Web Mercator map.                                                                                                         |
| [tileBounds](functions/tileBounds.md)                          | Find the edges of a **web map tile**: the latitudes of its north and south edges and the longitudes of its west and east edges. The inverse of [tileAt](functions/tileAt.md).                                                                               |
| [tileGeoTransform](functions/tileGeoTransform.md)              | Find where a **web map tile's pixels** lie on the [mercator](functions/mercator.md) map: the [GeoTransformInterface](interfaces/GeoTransformInterface.md) of a grid made from the tile, such as by [decodeElevationTile](functions/decodeElevationTile.md). |
