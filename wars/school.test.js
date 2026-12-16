import {
  modes,
  battle,
  state,
  advance,
  valid,
  decide,
  units,
} from "./engine.js";
import assert from "node:assert/strict";
for (let m = 0; m < modes.length; m++) {
  let s = state(m, 22 + (m % 12), 5000);
  while (s.phase) {
    assert.throws(() => decide(s, 1 - s.actor, 0));
    s = decide(
      s,
      s.actor,
      s.phase === "draft"
        ? s.pool[0]
        : s.phase === "attack"
          ? 2
          : s.offer
            ? 0
            : 1,
    );
  }
  let armies = [0, 1].map((i) =>
    valid(
      {
        list: Array.from({ length: 9 }, (_, k) => [
          m === 16
            ? s.picks[i][0]
            : m === 14
              ? 1
              : !k && m !== 11
                ? 90 + ((m + i) % 10)
                : k,
          5 + (k % 4),
          k - 4,
          0,
        ]),
        power: 0,
        at: 5,
        perk: 0,
      },
      s,
      i,
    ),
  );
  let f = battle(s, armies);
  assert.deepEqual(f.result, battle(s, armies, false).result);
  assert.ok(
    f.frames.every((rows) => rows.every((r) => r.every(Number.isFinite))),
  );
  let n = advance(s, armies, f.result.winner, f.result);
  assert.ok(n.careers[0] && n.round === 2);
  console.log(modes[m], f.result.tick);
}
let big = state(0, 29, 5000, true, 9);
let armies = [0, 1].map((i) =>
  valid(
    {
      list: Array.from({ length: 96 }, (_, k) => [
        k % 60,
        5 + (k % 8),
        Math.floor(k / 8) - 6,
        0,
      ]),
      power: 0,
      at: 6,
      perk: 0,
    },
    big,
    i,
  ),
);
console.time("192 units");
battle(big, armies);
console.timeEnd("192 units");
