import type { GridPositionInterface } from './grid.js';

const key = ({ row, column }: GridPositionInterface) => `${row},${column}`;

/**
 * **Join line segments into lines**, such as a contour's from {@link contours}: each line runs through the segments that meet end to end.
 *
 * Segments meet where their ends are the same point exactly, as neighbouring squares' are in {@link contours}.
 *
 * **Units**
 * - Inputs and output: positions in **grid coordinates**, as given.
 * - Output: lines of two points or more. A **closed** line, such as a contour around a hill, ends on a copy of its first point.
 *
 * ::: info Notes
 *
 * - An **open** line, one that stops at the grid's edge or at missing cells, starts at one of its ends, so it comes out whole rather than in two parts.
 * - Every segment is in exactly one line, except a segment of length 0, which is left out. {@link contours} gives those only where a cell's value is exactly a contour's level.
 * - Where more than two segments meet at a point, which takes a cell exactly at the level, the lines are split there: each is still a run of segments meeting end to end.
 * - The lines' direction, and their order, are not defined: don't rely on the higher ground being on one side.
 *
 * :::
 *
 * @param segments - The segments, each from one point to another.
 * @returns The lines, each a list of points.
 * @group Terrain
 *
 * @example
 * ```ts
 * // The 5 m contour around a single peak: one closed diamond
 * const [contour] = contours(grid, [5]);
 * const [line] = joinSegments(contour.segments);
 * line.length; // 5: 4 corners, and the first again
 * ```
 *
 * @see {@link contours}
 */
export const joinSegments = (
  segments: readonly (readonly [GridPositionInterface, GridPositionInterface])[]
): GridPositionInterface[][] => {
  // The segments, by index, that end at each point
  const ends = new Map<
    string,
    { point: GridPositionInterface; at: number[] }
  >();

  segments.forEach(([a, b], i) => {
    if (key(a) === key(b)) return;

    for (const point of [a, b]) {
      const k = key(point);
      const entry = ends.get(k) ?? { point, at: [] };

      entry.at.push(i);
      ends.set(k, entry);
    }
  });

  const used = new Uint8Array(segments.length);
  const walk = (start: GridPositionInterface) => {
    const line = [start];

    for (let k = key(start); ;) {
      const next = ends.get(k)!.at.find((i) => !used[i]);

      if (next === undefined) return line;

      used[next] = 1;

      const [a, b] = segments[next]!;
      const point = key(a) === k ? b : a;

      line.push(point);
      k = key(point);
    }
  };
  const unused = (at: number[]) => at.filter((i) => !used[i]).length;
  const lines: GridPositionInterface[][] = [];

  // Open lines first, from a point with an odd number of unused segments: a
  // walk from one ends at another, so each open line is as long as it can be.
  // Then the closed ones, from anywhere on them
  for (const { point, at } of ends.values())
    while (unused(at) % 2 === 1) lines.push(walk(point));

  for (const { point, at } of ends.values())
    while (unused(at) > 0) lines.push(walk(point));

  return lines;
};
