import assert from "node:assert/strict";
import {
  state,
  valid,
  battle,
  maps,
  edge,
  depth,
  ringStart,
  ring,
} from "./engine.js";
for (const map of maps.keys()) {
  const s = state(0, map),
    x = edge(map, true),
    z = depth(true);
  const army = (a, b) => ({
    list: [
      [0, a, b, 0],
      [0, a, -b, 0],
    ],
    power: 0,
    at: 5,
    perk: 0,
  });
  const pair = [0, 1].map((i) => valid(army(x, z), s, i));
  assert.throws(() => valid(army(x + 1, z), s, 0));
  assert.throws(() => valid(army(x, z + 1), s, 0));
  const old = { ...s };
  delete old.large;
  assert.throws(() => valid(army(x, z), old, 0));
  valid(army(edge(map), 7), old, 0);
  const f = battle(s, pair);
  assert.deepEqual(f.result, battle(s, pair, false).result);
  assert.equal(f.frames[0][0][0], -x);
  assert.equal(f.frames[0][0][1], z);
  assert.ok(ring(ringStart(map, true), 0) > Math.hypot(x, z));
}
console.log(maps.length, "arena boundary tests passed");
