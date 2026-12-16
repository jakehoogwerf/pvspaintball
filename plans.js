// Keep the original middle 9 x 4 cells at their saved indices.
export const cells = Array.from({ length: 65 }, (_, i) => {
  const x = i % 13,
    y = Math.floor(i / 13);
  if (!y) return 36 + x;
  if (x >= 2 && x <= 10) return (y - 1) * 9 + x - 2;
  return 49 + (y - 1) * 4 + (x < 2 ? x : x - 9);
});
export function position(n) {
  const i = cells.indexOf(+n);
  return { x: ((i % 13) - 6) * 3, z: 24.75 + Math.floor(i / 13) * 2.25 };
}
export const heights = [
  3, 1.1, 3.6, 1.6, 0.12, 0.2, 0.12, 3, 0.18, 1.7, 2, 0, 0, 0.12, 0.25, 2.45,
];
export const mirror = (n) => {
  let i = cells.indexOf(+n);
  return cells[i + 12 - 2 * (i % 13)];
};
export const rotate = (v) =>
  (v % 20) + ((Math.floor(v / 20) + 1) % 4) * 20 + (v >= 80 ? 80 : 0);
export const reflect = (v) =>
  (v % 20) + ((4 - (Math.floor(v / 20) % 4)) % 4) * 20 + (v >= 80 ? 80 : 0);
export const templates = {
  Fortress: [
    [1, 3, 0],
    [1, 4, 0],
    [1, 8, 0],
    [1, 9, 0],
    [2, 5, 3],
    [2, 7, 3],
    [3, 3, 1],
    [3, 9, 1],
    [4, 6, 5],
    [2, 6, 4],
  ],
  "Fast lane": [
    [0, 3, 8],
    [0, 9, 8],
    [2, 1, 6],
    [2, 11, 6],
    [2, 5, 1],
    [2, 7, 1],
    [3, 4, 13],
    [3, 8, 13],
    [3, 6, 2],
    [1, 6, 7],
    [4, 6, 5],
  ],
  Ambush: [
    [0, 6, 14],
    [1, 4, 7],
    [1, 8, 7],
    [2, 4, 4],
    [2, 8, 4],
    [3, 2, 3],
    [3, 10, 3],
    [3, 6, 15],
    [4, 5, 10],
    [4, 7, 10],
    [1, 6, 1],
  ],
};
export function preset(name) {
  return Object.fromEntries(
    templates[name].map(([row, col, v]) => [cells[row * 13 + col], v]),
  );
}
