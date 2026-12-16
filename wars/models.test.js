import { model } from "./models.js";
import { units } from "./engine.js";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
for (let d of [0, 1, 2]) {
  let paths = new Set(),
    tris = 0;
  for (let [k, u] of units.entries()) {
    let g = model(k, d);
    for (let a of Object.values(g.attributes))
      assert.ok(a.array.every(Number.isFinite), u.name);
    let hash = createHash("sha256")
      .update(g.attributes.position.array)
      .digest("hex");
    assert(!paths.has(hash), u.name);
    paths.add(hash);
    tris += g.index.count / 3;
  }
  console.log(
    d,
    paths.size,
    "different meshes, average triangles",
    tris / paths.size,
  );
}
