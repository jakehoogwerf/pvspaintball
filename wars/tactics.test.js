import assert from "node:assert/strict";
import { state, valid, battle, elevation, maps, advance } from "./engine.js";
for (let id = 0; id < maps.length; id++) {
  const s = state(0, id, 5000);
  const pair = [0, 1].map((i) =>
    valid(
      {
        list: [
          [0, 8, -4, 2],
          [1, 12, 0, 0],
          [3, 16, 9, 0],
          [5, 7, 3, 3],
        ],
        at: 5,
        power: 0,
        perk: 0,
      },
      s,
      i,
    ),
  );
  assert.equal(s.tactics, true);
  const sim = battle(s, pair);
  assert.deepEqual(sim.result, battle(s, pair, false).result);
  assert.equal(advance(s, pair, sim.result.winner, sim.result).tactics, true);
  assert.ok(
    sim.frames.every((rows) => rows.every((row) => row.every(Number.isFinite))),
  );
}
assert.equal(elevation(0, 14, 9), 0);
assert.ok(elevation(0, 14, 9, true) > 1.5);
console.log("34 tactical match and playback pairs passed");
