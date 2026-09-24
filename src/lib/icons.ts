/**
 * The site's line icon set: 24px grid, 1.75 stroke, round caps. Drawn in-repo
 * so there is no icon library dependency, and so every shape can take
 * pathLength="1" for the hover redraw in globals.css (.icon-draw).
 *
 * Icons sit inline beside titles or labels, never as large tiles above every
 * heading (a brand ban in DESIGN.md).
 */

type Shape =
  | { d: string }
  | { circle: [cx: number, cy: number, r: number] }
  | { rect: [x: number, y: number, w: number, h: number, r: number] };

export const icons = {
  check: [{ d: "M5 12.5l4.5 4.5L19 7.5" }],
  eye: [{ d: "M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z" }, { circle: [12, 12, 3] }],
  repeat: [{ d: "M17 2.5l3 3-3 3" }, { d: "M4 11.5v-1a5 5 0 0 1 5-5h11" }, { d: "M7 21.5l-3-3 3-3" }, { d: "M20 12.5v1a5 5 0 0 1-5 5H4" }],
  signal: [{ d: "M3 12h4l3-8 4 16 3-8h4" }],
  user: [{ circle: [12, 8, 4] }, { d: "M4.5 21a7.5 7.5 0 0 1 15 0" }],
  headset: [{ d: "M4 14v-2a8 8 0 0 1 16 0v2" }, { rect: [3, 14, 4, 6, 1.5] }, { rect: [17, 14, 4, 6, 1.5] }, { d: "M19 20v.5a2.5 2.5 0 0 1-2.5 2.5H14" }],
  bag: [{ d: "M5 8h14l-1 12.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20.5L5 8z" }, { d: "M9 10V6.5a3 3 0 0 1 6 0V10" }],
  trend: [{ d: "M3 17l6-6 4 4 8-8" }, { d: "M15 7h6v6" }],
  compass: [{ circle: [12, 12, 9.5] }, { d: "M15.5 8.5l-2 5-5 2 2-5 5-2z" }],
  flag: [{ d: "M5 21.5V4" }, { d: "M5 4.5h11l-2 3.5 2 3.5H5" }],
  clipboard: [{ rect: [5, 4, 14, 17.5, 2] }, { d: "M9 2.5h6v3H9z" }, { d: "M9 11h6M9 15h4" }],
  phone: [{ d: "M5 3.5h3.5l1.5 4.5-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4.5 1.5V19a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3 5.5a2 2 0 0 1 2-2z" }],
  search: [{ circle: [11, 11, 7] }, { d: "M20.5 20.5l-4.5-4.5" }],
  layers: [{ d: "M12 3l9 5-9 5-9-5 9-5z" }, { d: "M3 13l9 5 9-5" }],
  "check-circle": [{ circle: [12, 12, 9.5] }, { d: "M8 12.5l2.8 2.8L16.5 9.5" }],
  mail: [{ rect: [3, 5, 18, 14, 2] }, { d: "M3.5 6.5l8.5 6 8.5-6" }],
  mic: [{ rect: [9, 2.5, 6, 11.5, 3] }, { d: "M5.5 11a6.5 6.5 0 0 0 13 0" }, { d: "M12 17.5v4M8.5 21.5h7" }],
  pin: [{ d: "M12 21.5s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" }, { circle: [12, 9.5, 2.5] }],
} satisfies Record<string, Shape[]>;

export type IconName = keyof typeof icons;

/** Filled five-point star for ratings (not part of the stroke set). */
export const starPath = "M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9L12 2.8z";
