import { rules, battle, state, valid, units } from "./engine.js";
import { direct } from "./reel.js";
import assert from "node:assert/strict";
let kinds = new Set();
for (let j = 0; j < 104; j++) {
  let s = state(j % 4, j % 22, 5000, true, j % rules.length, true);
  s.surprise = 1039 + j;
  let armies = [0, 1].map((i) =>
    valid(
      {
        list: Array.from({ length: s.rule === 11 && !i ? 1 : 14 }, (_, k) => [
          s.rule === 11 && !i ? 11 : (j * 13 + k * 5 + i * 3) % units.length,
          5 + (k % 4),
          k - 7,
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
  direct(f);
  for (let e of f.show) if (e.kind >= 0) kinds.add(e.kind);
  assert.ok(
    f.frames.every((rows) => rows.every((r) => r.every(Number.isFinite))),
  );
  assert.ok(f.cuts.length && f.awards.length);
}
console.log("104 replay/server pairs passed", kinds);
for (let i = 0; i < 8; i++) assert.ok(kinds.has(i));
