import assert from "node:assert/strict";
import { start, tick } from "./sim.js";
const loadout = [
  { k: 0, base: {} },
  { k: 1, base: {} },
];
for (let mode = 0; mode < 4; mode++) {
  const g = start(loadout, mode, "test");
  g.pause = [true, true];
  tick(g, [{}, {}], 0.02);
  assert.equal(g.t, 0);
  g.pause = [false, false];
  if (mode === 2) g.p[0].z = 0;
  for (let i = 0; i < 9001; i++) {
    tick(g, [{ fire: true, a: mode === 1 ? Math.atan2(-4, 36) : 0 }, {}], 0.02);
  }
  assert.equal(g.t, 180);
  assert.ok(g.p[0].score > 0);
  assert.equal(g.p[1].score, 0);
  assert.ok(g.paint.length <= 100);
}
console.log("All 4 modes passed");
import { layout, arenas, eye } from "./sim.js";
for (let map = 0; map < arenas.length; map++) {
  const g = start(
    [
      { k: 0, base: { 1: 0, 2: 100 } },
      { k: 2, base: {} },
    ],
    0,
    "lens",
  );
  g.map = map;
  layout(g);
  let count = g.b.length;
  layout(g);
  assert.equal(g.b.length, count);
  assert.equal(g.b[0].hp, 12);
  assert.equal(g.b[1].hp, 24);
  assert.equal(g.b[1].rot, 1);
  let apex = 0;
  for (let i = 0; i < 90; i++) {
    tick(g, [{ pitch: 0.13 }, { jump: true }], 0.016);
    apex = Math.max(apex, g.p[1].y);
    assert.equal(g.p[0].pitch, 0.13);
  }
  assert.ok(apex > 1);
  tick(g, [{ run: true, low: true, z: 1 }, {}], 0.02);
  assert.ok(g.p[0].slide > 0 && eye(g.p[0]) < 1);
}
console.log(
  "8 layouts, legacy saves, reinforced pieces, slide and independent pitch passed",
);
