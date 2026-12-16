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
