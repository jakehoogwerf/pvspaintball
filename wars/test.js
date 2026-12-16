import {
  battle,
  state,
  valid,
  advance,
  units,
  maps,
  custom,
} from "./engine.js";
import assert from "node:assert/strict";
let count = 0;
for (let m = 0; m < 15; m++) {
  let s = state(m % 4, m, 3000);
  let armies = [0, 1].map((i) =>
    valid(
      {
        power: (m + i) % 5,
        at: 5,
        perk: 0,
        list: Array.from({ length: 10 }, (_, j) => [
          (m * 4 + j + i) % 60,
          6 + (j % 2),
          j - 5,
          j % 9,
        ]),
      },
      s,
      i,
    ),
  );
  let a = battle(s, armies),
    b = battle(s, armies, false);
  assert.deepEqual(a.result, b.result);
  assert.ok(a.frames.flat().every((row) => row.every(Number.isFinite)));
  assert.equal(advance(s, armies, a.result.winner).round, 2);
  count += a.result.tick;
}
console.log(count, "steps across 15 maps");
let s = state(0, 0, 5000),
  a = valid(
    {
      power: 0,
      at: 4,
      perk: 0,
      list: Array.from({ length: 66 }, (_, j) => [
        4,
        4 + (j % 7),
        Math.floor(j / 7) - 5,
        0,
      ]),
    },
    s,
    0,
  );
console.time("large");
console.log(battle(s, [a, a], false).result);
console.timeEnd("large");
assert.throws(() => valid({ ...a, list: [...a.list, a.list[0]] }, s, 0));
assert.throws(() => custom({ r: 77 }));
