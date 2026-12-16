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
    tick(g, [{ fire: true, a: mode === 1 ? Math.atan2(-4, 72) : 0 }, {}], 0.02);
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
import { zone, gear, flag } from "./sim.js";
const round = (mode = 0, bag = [0], opt = {}) =>
  start(
    [
      { k: 0, base: {}, bag, opt },
      { k: 1, base: {} },
    ],
    mode,
    "v3",
  );
let g = round(),
  p = g.p[0];
assert.equal(zone(p, 0.36, 1.3, 36), "");
assert.equal(zone(p, 0, 0.2, 36), "legs");
assert.equal(zone(p, 0, 0.7, 36), "body");
assert.equal(zone(p, 0, 1.2, 36), "head");
p.low = true;
assert.equal(zone(p, 0, 1.3, 36), "");
for (let n = 0; n < 220; n++) tick(g, [{ jump: true, z: 1 }, {}], 0.016);
assert.ok(p.chain > 0.3 && Math.abs(p.vz) > 11);
for (let n = 0; n < 500; n++) tick(g, [{ z: 1 }, {}], 0.016);
assert.equal(p.z, -39.65);
for (let n = 0; n < 500; n++) tick(g, [{ x: 1 }, {}], 0.016);
assert.equal(p.x, 29.65);
for (let i = 0; i < 12; i++) {
  const g = round(0, [i]);
  g.p[1].z = 31;
  g.p[1].shield = 0;
  for (let n = 0; n < 100; n++) tick(g, [{ fire: true }, {}], 0.016);
  assert.ok(g.p[0].shots > 0, gear[i][0]);
  assert.ok(g.p[0].damage > 0, gear[i][0]);
}
g = round(4);
Object.assign(g.p[0], flag(1));
tick(g, [{}, {}], 0.02);
assert.ok(g.p[0].flag);
Object.assign(g.p[0], flag(0));
tick(g, [{}, {}], 0.02);
assert.equal(g.p[0].score, 1);
for (let mode of [5, 6, 7]) {
  let g = round(mode, [0], { minutes: 5, kit: "Classic" });
  assert.equal(g.limit, 300);
  g.p[1].hp = 1;
  g.p[1].shield = 0;
  g.p[1].z = 31;
  tick(g, [{ fire: true }, {}], 0.02);
  if (mode === 7) {
    assert.equal(g.tokens.length, 1);
    g.p[0].z = 31;
    tick(g, [{}, {}], 0.02);
  }
  if (mode === 5) assert.equal(g.p[0].bag[0], 1);
  assert.equal(g.p[0].score, 1);
}
g = round();
tick(g, [{ cover: true }, {}], 0.02);
assert.equal(g.p[0].foam, 1);
for (let n = 0; n < 470; n++) tick(g, [{}, {}], 0.02);
assert.equal(g.b.at(-1).hp, 0);
console.log(
  "All 12 paint kits, hit zones, map limits, bhop speed, extra modes and foam lifetime passed",
);
import { cells, position, mirror, reflect, rotate, preset } from "./plans.js";
import { packet, applyPacket } from "./sync.js";
assert.equal(new Set(cells).size, 65);
for (const n of cells) {
  let a = position(n),
    b = position(mirror(n));
  assert.equal(a.x + b.x, 0);
  assert.equal(mirror(mirror(n)), n);
  if (n < 36)
    assert.deepEqual(a, {
      x: ((n % 9) - 4) * 3,
      z: 27 + Math.floor(n / 9) * 2.25,
    });
}
for (let n of [1, 24, 47, 66, 85, 141]) {
  assert.equal(reflect(reflect(n)), n);
  assert.equal(rotate(rotate(rotate(rotate(n)))), n);
}
g = start(
  [
    { k: 2, base: preset("Fast lane") },
    { k: 3, base: preset("Ambush") },
  ],
  0,
  "sync",
);
g.map = 0;
layout(g);
let guest = structuredClone(g);
for (let i = 0; i < 400; i++) {
  tick(g, [{ fire: true, cover: i === 0 }, { fire: true }], 0.02);
  if (i % 6 === 1) {
    let data = JSON.parse(JSON.stringify(packet(g, guest.painted)));
    assert.ok(applyPacket(guest, data));
    assert.equal(guest.paint.length, g.paint.length);
    assert.equal(guest.b.length, g.b.length);
    assert.equal(guest.p[0].shots, g.p[0].shots);
    assert.equal(
      guest.b.filter((b) => b.hp > 0).length,
      g.b.filter((b) => b.hp > 0).length,
    );
  }
}
assert.equal(applyPacket(guest, { id: "other" }), false);
console.log(
  "65 cells, reflections and multiplayer updates passed. Full and incremental bytes:",
  JSON.stringify(g).length,
  JSON.stringify(packet(g, guest.painted)).length,
);
for (let k of [13, 14, 15]) {
  const g = start(
    [
      { k: 0, base: { 36: k } },
      { k: 0, base: {} },
    ],
    0,
    "support",
  );
  let b = g.b[0],
    p = g.p[k === 14 ? 1 : 0];
  Object.assign(p, { x: b.x, z: b.z });
  tick(g, [{}, {}], 0.02);
  if (k === 13) assert.ok(p.boost > 0);
  if (k === 14) assert.ok(p.scanned > 0);
  if (k === 15) assert.ok(b.bottom > eye(p) && p.y === 0);
}
