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
import { newUnits } from "./engine.js";
// Every new unit fights, uses its signature move and leaves finite replay frames.
for (let n = newUnits; n < units.length; n++) {
  let st = state(0, n % 15, 3000),
    list = [
      [n, 6, 0, 0],
      [n, 6, 3, 0],
      [0, 5, -2, 0],
    ],
    foe = [
      [1, 6, 0, 0],
      [5, 6, 2, 0],
      [8, 10, 0, 0],
      [9, 10, 3, 0],
    ];
  let r = battle(st, [
    valid({ list, power: 0, at: 5, perk: 0 }, st, 0),
    valid({ list: foe, power: 0, at: 5, perk: 0 }, st, 1),
  ]);
  assert.ok(
    r.frames
      .flat()
      .every((row) => row.length === 9 && row.every(Number.isFinite)),
    units[n].name,
  );
  assert.ok(
    r.all
      .filter((a) => a.r >= 16 || a.f === 21 || a.boss)
      .some((a) => a.damage > 0),
    units[n].name + " dealt no damage",
  );
}
console.log(units.length - newUnits, "new units checked");
import { newMaps } from "./engine.js";
// Every hazard map runs to a result with finite frames.
for (let m = newMaps; m < maps.length; m++) {
  let st = state(0, m, 3000),
    list = Array.from({ length: 12 }, (_, j) => [
      [0, 4, 5, 70, 76, 81][j % 6],
      5 + (j % 3),
      j - 6,
      0,
    ]);
  let r = battle(
    st,
    [0, 1].map((i) => valid({ list, power: 0, at: 5, perk: 0 }, st, i)),
  );
  assert.ok(
    r.frames.flat().every((row) => row.every(Number.isFinite)),
    maps[m],
  );
  assert.ok(r.result.tick > 0, maps[m]);
}
console.log(maps.length - newMaps, "hazard maps checked");
