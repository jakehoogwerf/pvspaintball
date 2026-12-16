import { cast } from "./sculpt.js";
import { model } from "./models.js";
import { edge, depth, ring, ringStart, crossing } from "./engine.js";
import * as T from "three";
import { terrain, elevation as heightAt, units, spec } from "./engine.js";
const canvas = document.querySelector("canvas"),
  renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
const scene = new T.Scene(),
  camera = new T.OrthographicCamera(-17, 17, 11, -11, 0.1, 180);
scene.add(new T.HemisphereLight(0xfff9ed, 0x8983bb, 1.9));
let sun = new T.DirectionalLight(0xffebc8, 2.2);
sun.position.set(-16, 35.2, 16);
scene.add(sun);
sun.castShadow = true;
Object.assign(sun.shadow.camera, {
  left: -36,
  right: 36,
  bottom: -29,
  top: 29,
  near: 1,
  far: 84,
});
sun.shadow.camera.updateProjectionMatrix();
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.normalBias = 0.048;
sun.shadow.bias = -0.00045;
const blue = 0x2a97ff,
  red = 0xff4860,
  ink = 0x252345,
  cream = 0xfff0c5,
  gold = 0xffc438,
  white = 0xfffdfa;
// Shape slots: 0 box, 1 low-poly gem, 2 smooth orb, 3 cone, 4 cylinder,
// 5 ring, 6 rounded limb, 7 rock, 8 bevelled box.
const colors = [blue, red],
  capsule = new T.CapsuleGeometry(0.5, 1, 4, 12).scale(1, 0.5, 1),
  rock = new T.DodecahedronGeometry(1, 1),
  bevel = new T.CapsuleGeometry(0.5, 0.6, 2, 8).scale(1, 0.62, 1);
{
  // roughen the rock so every boulder reads as stone, not a ball
  const v = rock.attributes.position;
  for (let i = 0; i < v.count; i++) {
    let k = 1 + 0.13 * Math.sin(i * 12.9898) * Math.cos(i * 4.1414);
    v.setXYZ(i, v.getX(i) * k, v.getY(i) * k, v.getZ(i) * k);
  }
  rock.computeVertexNormals();
}
const shapes = [
  new T.BoxGeometry(),
  new T.IcosahedronGeometry(1, 0),
  new T.IcosahedronGeometry(1, 2),
  new T.ConeGeometry(1, 1, 14),
  new T.CylinderGeometry(1, 1, 1, 18),
  new T.TorusGeometry(0.8, 0.2, 8, 24).rotateX(Math.PI / 2),
  capsule,
  rock,
  bevel,
];
const mat = new T.MeshLambertMaterial({ flatShading: true }),
  glassMat = new T.MeshLambertMaterial({
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
  }),
  tmp = new T.Object3D(),
  color = new T.Color();
function batch(limit, material = mat, kinds = shapes) {
  const collection = kinds.map((geo) => {
    let m = new T.InstancedMesh(geo, material, limit);
    m.castShadow = m.receiveShadow = material === mat;
    m.count = 0;
    m.frustumCulled = false;
    scene.add(m);
    return m;
  });
  return {
    collection,
    clear() {
      for (let m of collection) m.count = 0;
    },
    flush() {
      for (let m of collection) {
        if (!m.count) continue;
        for (const buffer of [m.instanceMatrix, m.instanceColor]) {
          buffer.clearUpdateRanges();
          buffer.addUpdateRange(0, m.count * buffer.itemSize);
          buffer.needsUpdate = true;
        }
      }
    },
    putM(c, matrix, type = 0) {
      let m = collection[type];
      if (m.count >= limit) return;
      m.setMatrixAt(m.count, matrix);
      m.setColorAt(m.count++, color.set(c));
    },
    put(c, x, y, z, w, h, d, type = 0, rz = 0, ry = 0, rx = 0) {
      let m = collection[type];
      if (m.count >= limit) return;
      tmp.position.set(x, y, z);
      tmp.scale.set(w, h, d);
      tmp.rotation.set(rx, ry, rz);
      tmp.updateMatrix();
      m.setMatrixAt(m.count, tmp.matrix);
      m.setColorAt(m.count++, color.set(c));
    },
  };
}
const characters = cast(scene, model),
  roster = new Map(units.map((u, i) => [u.name, i]));
let modelLevel = 1;
const land = batch(6400),
  folk = batch(16000),
  glass = batch(600, glassMat);
let theme,
  arena,
  active = "home",
  mode = 0,
  side = 0,
  pan = 0,
  tilt = 0.73,
  zoom = 1,
  focus = [0, 0],
  lastTime = 0,
  latest = null,
  quality = 1;
const grass = [
  0x85c954, 0xc7ae78, 0xb5def5, 0xf4bc66, 0x704b66, 0x65a855, 0x92cd94,
  0xe5ad68, 0xd0a76d, 0x507795, 0x87bf76, 0xafa4da, 0xde8954, 0xd9ba8c,
  0x91c571, 0xe6f2f8, 0x55474f, 0x6fbf4a, 0x8cc66a, 0x5f8f5a, 0x3f9a4a,
  0xb8b6c4,
];
// Mood for maps 15+: sky behind the field and the sun's colour and strength.
const skies = {
  15: [
    "radial-gradient(ellipse at 60% 80%,#f4fbff 0%,#bfe3f5 40%,#7aa6d6)",
    0xeaf6ff,
    2.3,
  ],
  16: [
    "radial-gradient(ellipse at 60% 85%,#ff9a3c 0%,#a3324a 38%,#2b1630)",
    0xff9a5c,
    2.4,
  ],
  17: ["linear-gradient(#6f7c96,#aab7c9 60%,#c7d1dc)", 0xdfe6f0, 1.6],
  18: [
    "radial-gradient(ellipse at 60% 80%,#ffe7b0 0%,#9fd3f0 45%,#5aa0d8)",
    0xfff0d0,
    2.3,
  ],
  19: [
    "radial-gradient(ellipse at 50% 70%,#6b6f9a 0%,#3a3d63 45%,#1b1c35)",
    0xb7c2ff,
    1.5,
  ],
  20: [
    "radial-gradient(ellipse at 60% 80%,#f6ffb0 0%,#77c08a 40%,#2d6b56)",
    0xfff3c2,
    2.1,
  ],
  21: [
    "radial-gradient(ellipse at 50% 60%,#3a3f74 0%,#15173a 50%,#07081a)",
    0xdde6ff,
    2.5,
  ],
};
function tree(x, z, h, t) {
  const p = land.put,
    bark = t === 16 ? 0x3a2b2f : 0x775043;
  if (t === 16) {
    // charred tree with glowing tips
    p(bark, x, 0.7 * h, z, 0.14 * h, 1.4 * h, 0.14 * h, 4);
    for (let i of [-1, 1]) {
      p(
        bark,
        x + i * 0.22 * h,
        1.15 * h,
        z,
        0.07 * h,
        0.6 * h,
        0.07 * h,
        4,
        -i * 0.7,
      );
      p(
        0xff7a2f,
        x + i * 0.42 * h,
        1.36 * h,
        z,
        0.06 * h,
        0.06 * h,
        0.06 * h,
        2,
      );
    }
    return;
  }
  if (t === 20) {
    // palm: segmented curved trunk and drooping fronds
    for (let j = 0; j < 5; j++)
      p(
        j % 2 ? 0x8a6a45 : 0x76583a,
        x + j * 0.04 * h,
        (0.3 + j * 0.42) * h,
        z,
        0.15 * h,
        0.44 * h,
        0.15 * h,
        4,
        -0.08,
      );
    for (let j = 0; j < 7; j++) {
      let a = (j / 7) * Math.PI * 2;
      p(
        j % 2 ? 0x2f8f4a : 0x46a85a,
        x + 0.2 * h + Math.cos(a) * 0.45 * h,
        2.15 * h,
        z + Math.sin(a) * 0.45 * h,
        0.9 * h,
        0.06 * h,
        0.22 * h,
        8,
        0.45,
        -a,
      );
    }
    p(0x6b4a2a, x + 0.2 * h, 2.05 * h, z, 0.12 * h, 0.12 * h, 0.12 * h, 2);
    return;
  }
  const snowy = t === 2 || t === 15,
    leaf = snowy
      ? 0x2d6e5a
      : t === 12
        ? 0xffaf34
        : t === 19
          ? 0x2a5a48
          : 0x278262,
    leaf2 = snowy
      ? 0x3f8a6c
      : t === 12
        ? 0xffc35e
        : t === 19
          ? 0x37715a
          : 0x4ba35a;
  p(bark, x, 0.45 * h, z, 0.14 * h, 0.9 * h, 0.14 * h, 4);
  p(shade(bark, 0.2, ink), x, 0.05 * h, z, 0.24 * h, 0.1 * h, 0.24 * h, 4);
  [
    [1.05, 0.78, 1.05, leaf],
    [1.55, 0.64, 0.95, leaf2],
    [2.0, 0.48, 0.85, leaf],
  ].forEach(([y, w, hh, c], i) => {
    if (!snowy) foliage.push([land.collection[3].count * 16 + 12, x, y * h]);
    p(c, x, y * h, z, w * h, hh * h, w * h, 3, 0, i * 0.4);
    if (snowy)
      p(
        white,
        x,
        (y + 0.2) * h,
        z,
        w * 0.55 * h,
        hh * 0.45 * h,
        w * 0.55 * h,
        3,
        0,
        i * 0.4,
      );
  });
}
function rockAt(x, z, r, c, y = 0.24) {
  land.put(c, x, y, z, r, r * 1.15, r, 7, 0.2, x * 3.1 + z);
  land.put(
    shade(c, 0.25, ink),
    x + r * 0.55,
    0.08,
    z + r * 0.3,
    r * 0.35,
    r * 0.3,
    r * 0.35,
    7,
    0,
    z,
  );
}
function house(x, z, h, c) {
  let p = land.put;
  p(cream, x, h * 0.5, z, 1.55, h, 1.5);
  p(c, x, h + 0.38, z, 1.38, 1.2, 1.38, 3, 0, 0.4);
  p(ink, x, h * 0.34, z + 0.76, 0.44, h * 0.68, 0.04);
  p(gold, x + 0.5, h * 0.64, z + 0.76, 0.29, 0.38, 0.05);
}
function zone(o, id) {
  const p = land.put,
    { x, z, r, k } = o;
  if (k === "ice") {
    p(0xbfe9fb, x, 0.012, z, r, 0.02, r, 4);
    p(0xe8f8ff, x - r * 0.2, 0.024, z - r * 0.15, r * 0.55, 0.01, r * 0.4, 4);
    for (let j = 0; j < 7; j++) {
      let a = j * 0.9 + x;
      p(
        0x8fc4dd,
        x + Math.cos(a) * r * 0.45,
        0.03,
        z + Math.sin(a) * r * 0.45,
        r * 0.7,
        0.006,
        0.03,
        0,
        0,
        a,
      );
    }
  }
  if (k === "lava") {
    p(0x2d2630, x, 0.03, z, r * 1.12, 0.06, r * 1.12, 4);
    p(0xff5a1f, x, 0.045, z, r, 0.06, r, 4);
    p(0xffb84a, x, 0.06, z, r * 0.6, 0.05, r * 0.6, 4);
    for (let j = 0; j < 10; j++) {
      let a = (j / 10) * Math.PI * 2;
      p(
        0x2d2630,
        x + Math.cos(a) * r * 1.05,
        0.12,
        z + Math.sin(a) * r * 1.05,
        0.22,
        0.2,
        0.22,
        7,
        j,
      );
    }
    for (let j = 0; j < 4; j++)
      p(
        0x3b2b2b,
        x + Math.cos(j * 1.9) * r * 0.5,
        0.08,
        z + Math.sin(j * 1.9) * r * 0.5,
        0.25,
        0.04,
        0.18,
        8,
        0,
        j,
      );
  }
  if (k === "mud") {
    p(0x6e4c32, x, 0.012, z, r, 0.02, r * 0.85, 4);
    for (let j = 0; j < 5; j++)
      p(
        j % 2 ? 0x5a3c26 : 0x84603f,
        x + Math.cos(j * 1.3) * r * 0.5,
        0.028,
        z + Math.sin(j * 1.3) * r * 0.45,
        r * 0.3,
        0.012,
        r * 0.24,
        4,
      );
    p(0x8db7c9, x + r * 0.2, 0.034, z - r * 0.2, r * 0.22, 0.005, r * 0.16, 4);
  }
  if (k === "pit") {
    // stepped rings fake the depth of the drop
    [
      [1, 0x5a5046],
      [0.93, 0x3a3242],
      [0.8, 0x221d33],
      [0.62, 0x15122a],
      [0.4, 0x0b0918],
    ].forEach(([f, c], j) =>
      p(c, x, 0.012 + j * 0.004, z, r * f, 0.02, r * f, 4),
    );
    for (let j = 0; j < 22; j++) {
      let a = (j / 22) * Math.PI * 2,
        rx = x + Math.cos(a) * r,
        rz = z + Math.sin(a) * r;
      p(j % 2 ? 0x8a7d6c : 0x6e6357, rx, 0.08, rz, 0.3, 0.22, 0.3, 7, j);
    }
    // rope fence along the brink
    for (let j = 0; j < 9; j++) {
      let a = Math.PI * (Math.sign(z) > 0 ? 1.15 : 0.15) + j * 0.09,
        rx = x + Math.cos(a) * (r + 0.4) * (Math.sign(z) > 0 ? 1 : 1),
        rz = z + Math.sin(a) * (r + 0.4);
      if (Math.abs(rz) > 7.8) continue;
      p(wood, rx, 0.35, rz, 0.05, 0.7, 0.05, 4);
    }
  }
}
let relief = false;
const elevation = (id, x, z) => heightAt(id, x, z, relief);
const foliage = [];
let large = false,
  cols = 14,
  rows = 7;
export function ground(
  id,
  stage,
  team = 0,
  game = 0,
  expanded = false,
  wreck = [],
  broken = [],
  tactics = false,
) {
  relief = tactics;
  foliage.length = 0;
  large = expanded;
  cols = edge(id, large);
  rows = depth(large);
  const extra = rows - 7;
  damageKey = 0;
  lighting = -1;
  scene.children[0].intensity = 1.9;
  renderer.shadowMap.enabled = quality === 1 && stage !== "home";
  let mood = skies[id];
  document.body.style.background = mood && stage !== "home" ? mood[0] : "";
  sun.color.set(mood && stage !== "home" ? mood[1] : 0xffebc8);
  sun.intensity = mood && stage !== "home" ? mood[2] : 2.2;
  theme = id;
  arena = terrain(id, large);
  active = stage;
  side = team;
  mode = game;
  zoom = 1;
  tilt = stage === "deploy" ? 0.71 : 0.74;
  pan = stage === "deploy" ? 0.14 : 0;
  focus = [0, 0];
  land.clear();
  let p = land.put,
    g =
      grass[id] ??
      [
        0x91ce66, 0xafbacc, 0xd5a373, 0x8990af, 0xffdc92, 0xd29068, 0x65b56e,
        0xe4a159, 0x76ae68, 0x875fea, 0xb1b9ce, 0x818898,
      ][id - 22];
  if (stage === "home") {
    for (let i of [-1, 1]) {
      let x = i * 2.02,
        c = i < 0 ? 0x4acaff : 0xff5069;
      for (let [y, r, h, tint] of [
        [-0.72, 1.66, 0.22, c],
        [-0.42, 1.83, 0.48, 0x172344],
        [-0.18, 1.86, 0.1, c],
        [-0.08, 1.84, 0.13, 0x334676],
        [0, 1.58, 0.04, 0x506591],
      ])
        p(tint, x, y, 0, r, h, r, 4);
      for (let k = 0; k < 24; k++) {
        const a = (k * Math.PI) / 12;
        p(
          k % 3 ? 0x8998be : c,
          x + 1.7 * Math.sin(a),
          0.01,
          1.7 * Math.cos(a),
          0.16,
          0.04,
          0.063,
          0,
          0,
          a,
        );
      }
    }
    land.flush();
    return;
  }
  for (let j = 0; j <= cols; j++)
    for (let k = 0; k <= rows; k++) {
      let x = j * 2 - cols,
        z = k * 2 - rows,
        water = arena.river && x === 0;
      let y = elevation(id, x, z);
      p(
        water
          ? id === 4
            ? 0xff6337
            : id === 6
              ? 0x887ec5
              : 0x35b8dc
          : g + ((j + k) % 2) * 0x030202,
        x,
        y - 0.36 - (water ? 0.26 : 0),
        z,
        2.005,
        0.71,
        2.005,
      );
      p(0x76546a, x, y - 1.13, z, 2, 1.02 + ((j * 13 + k * 11) % 6) * 0.14, 2);
    }
  if (arena.river)
    for (let z of arena.lanes) {
      if (broken.some((e) => e.z === z)) continue;
      for (let i = -3; i <= 3; i++)
        p(i % 2 ? 0xc68558 : 0xe2ab68, i * 0.44, 0.025, z, 0.4, 0.15, 2.7);
      for (let i of [-1, 1])
        for (let v of [-1, 1])
          p(0x74524a, i * 1.31, 0.28, z + v * 1.35, 0.2, 0.6, 0.2);
    }
  if (stage !== "home") {
    for (let o of arena.blocks) {
      if (wreck.some((e) => e.x === o.x && e.z === o.z)) continue;
      if ([23, 24, 25, 30, 32].includes(id)) {
        p(0xebba84, o.x, 0.63, o.z, 1.3, 1.28, 0.45);
        p(0x3e5069, o.x, 1.49, o.z, 1.56, 0.2, 0.56);
        for (let d of [-1, 1])
          p(0x87e3ff, o.x + d * 0.32, 0.89, o.z + 0.24, 0.5, 0.66, 0.08);
        continue;
      }
      if (id === 0) {
        for (let k of [-1, 1])
          p(0x90552d, o.x + k * 0.46, 0.39, o.z, 0.14, 0.77, 0.17);
        p(0xf7b767, o.x, 0.78, o.z, 1.29, 0.14, 0.74);
        p(0x426783, o.x, 0.96, o.z, 0.57, 0.23, 0.4);
        continue;
      }
      if (id === 7) {
        for (let k = -1; k <= 1; k++)
          p(0xffd992, o.x, 0.55, o.z + k * 0.53, 0.17, 1.1, 0.41);
        p(0x90552d, o.x, 0.64, o.z, 0.25, 0.2, 1.65);
        continue;
      }
      if ([1, 10, 11].includes(id)) house(o.x, o.z, 1.6, 0xe15d51);
      else if (id === 5) tree(o.x, o.z, 1.4, id);
      else if (id === 20) {
        // broken ruin pillar wrapped in vines
        p(0xb7ad94, o.x, 0.75, o.z, o.r * 0.8, 1.5, o.r * 0.8, 4);
        p(0xcfc5aa, o.x, 0.05, o.z, o.r * 1.1, 0.12, o.r * 1.1, 8);
        p(0xcfc5aa, o.x + 0.1, 1.6, o.z, o.r * 0.95, 0.2, o.r * 0.95, 0, 0.18);
        for (let j = 0; j < 4; j++)
          p(
            0x3f9a4a,
            o.x + Math.cos(j * 1.6) * o.r * 0.82,
            0.3 + j * 0.32,
            o.z + Math.sin(j * 1.6) * o.r * 0.82,
            0.14,
            0.22,
            0.14,
            2,
          );
      } else if (id === 21) {
        p(0xdfe3ee, o.x, 0, o.z, o.r, o.r * 0.9, o.r, 2);
        p(0x7fd6ff, o.x, 0.4, o.z, o.r * 1.01, 0.12, o.r * 1.01, 4);
        p(ink, o.x, 1.2, o.z, 0.04, 0.8, 0.04, 4);
        p(0xff4860, o.x, 1.62, o.z, 0.08, 0.08, 0.08, 2);
      } else if (id === 19) {
        rockAt(o.x, o.z, o.r, 0x5d5f73);
        p(0xc9c9d6, o.x, 1.5, o.z, 0.04, 1.6, 0.04, 4);
        p(gold, o.x, 2.32, o.z, 0.08, 0.08, 0.08, 2);
      } else
        rockAt(
          o.x,
          o.z,
          o.r,
          id === 3
            ? 0xac7846
            : id === 15
              ? 0xbfe2f2
              : id === 16
                ? 0x2d2630
                : 0x777d85,
        );
      if (id === 16)
        p(0xff6a2a, o.x, 0.5, o.z + o.r * 0.6, 0.05, 0.6, 0.04, 0, 0.4);
    }
    for (let o of arena.zones || []) zone(o, id);
    // tufts and pebbles scattered across the field
    if (id < 15 || ![16, 21].includes(id))
      for (let j = 0; j < 70; j++) {
        let x = ((j * 9.73) % (2 * cols)) - cols,
          z = ((j * 5.17) % (2 * rows + 1)) - rows - 0.5;
        if (
          [...(arena.zones || []), ...arena.blocks].some(
            (o) => (x - o.x) ** 2 + (z - o.z) ** 2 < (o.r + 0.3) ** 2,
          )
        )
          continue;
        let y = elevation(id, x, z);
        p(shade(g, 0.22, ink), x, y + 0.08, z, 0.07, 0.2, 0.07, 3, 0.2, j);
        p(
          shade(g, 0.12, ink),
          x + 0.09,
          y + 0.06,
          z + 0.03,
          0.05,
          0.14,
          0.05,
          3,
          -0.3,
          j,
        );
        if (j % 6 === 0)
          p(
            [0xfff1a8, 0xff9fc2, white][j % 3],
            x - 0.05,
            y + 0.17,
            z,
            0.05,
            0.05,
            0.05,
            2,
          );
      }
    if (id === 16 || id === 21)
      for (let j = 0; j < 24; j++) {
        let x = ((j * 9.73) % 26) - 13,
          z = ((j * 5.17) % 14) - 7;
        if (id === 21)
          p(
            0x9895a8,
            x,
            0.01,
            z,
            0.35 + (j % 3) * 0.15,
            0.08,
            0.35 + (j % 3) * 0.15,
            5,
          );
        else p(0x2d2630, x, 0.06, z, 0.12, 0.1, 0.12, 7, j);
      }
    if (id === 17)
      for (let i of [-1, 1]) {
        // goal posts at each end of the oval
        for (let v of [-1.2, 1.2])
          p(white, i * (cols + 0.4), 1.6, v, 0.07, 3.2, 0.07, 4);
        p(white, i * (cols + 0.4), 1.2, 0, 0.07, 2.4, 0.07, 4, Math.PI / 2);
      }
  }
  for (let i of [-1, 1]) {
    for (let j = 0; j < cols; j++) {
      let x = 2 * j - cols + 1,
        z = i * (rows + 1.4);
      if (i === -1 && [1, 9, 10, 11, 13].includes(id))
        house(x, z, 1.2 + (j % 3) * 0.54, j % 2 ? red : blue);
      else if (id === 21) {
        if (j % 3 === 0) {
          p(0xdfe3ee, x, 0, z, 0.8, 0.75, 0.8, 2);
          p(0x7fd6ff, x, 0.35, z + 0.5, 0.25, 0.18, 0.08, 2);
        } else p(0x9895a8, x, 0.1, z, 0.45, 0.35, 0.45, 7, j);
      } else if (id === 17 && i > 0 && j > 1 && j < 12) {
        // grandstand
        for (let k = 0; k < 3; k++)
          p(
            k % 2 ? 0xd9dde6 : 0xc0c6d4,
            x,
            0.2 + k * 0.3,
            z + k * 0.35,
            1.9,
            0.3,
            0.4,
          );
      } else if (i < 0 || j < 2 || j > 11)
        tree(x, z, 0.58 + ((j * 17) % 7) * 0.12, id);
      else
        p(
          id === 15 ? 0xe6f2f8 : 0x4c8d66,
          x,
          0.15,
          z,
          0.5,
          0.38,
          0.53,
          7,
          0,
          j,
        );
    }
    for (let z of [1 - rows, 0, rows - 1]) {
      p(ink, i * (cols + 1), 1.3, z, 0.1, 3, 0.11);
      p(i < 0 ? blue : red, i * (cols + 1) + 0.62, 2.39, z, 1.2, 0.78, 0.08);
      p(gold, i * (cols + 1), 2.9, z, 0.14, 0.14, 0.14, 1);
    }
  }
  if (id >= 22) {
    for (let x of [-11, -5, 5, 11]) {
      if ([23, 24, 25, 27, 30, 32, 33].includes(id)) {
        let h = id === 25 ? 6 : id === 30 ? 4 : 3;
        p(id === 30 ? 0x94969c : 0xd9bca7, x, h / 2, -10 - extra, 5, h, 3);
        p(0x503855, x, h, -10 - extra, 5.3, 0.3, 3.2);
        for (let j = -2; j <= 2; j++)
          for (let y = 0.7; y < h; y += 1.3)
            p(0x6ccee2, x + j * 0.89, y, -8.47 - extra, 0.63, 0.89, 0.09);
        if (id === 30)
          for (let i = -2; i <= 2; i++)
            p(0x868997, x + i, h + 0.4, -9 - extra, 0.61, 0.65, 0.66);
      } else if (id === 22) {
        p(gold, x, 1, -8 - extra, 1.45, 0.16, 4, 0, 0, 0, 0.46);
        p(red, x, 1.14, -9 - extra, 0.21, 2.28, 0.22);
      } else if (id === 26) tree(x, -9 - extra, 1.6, 20);
    }
  }
  // Layered cliffs and distant ridges leave the playable footprint clear.
  for (let j = -cols; j <= cols; j += 3) {
    const height =
      1.8 + Math.sin(j * 1.77 + id) * 0.8 + Math.cos(j * 0.43) * 0.55;
    const snow = [15, 21, 31].includes(id);
    if (![1, 9, 10, 11, 13, 23, 24, 25, 27, 30, 32, 33].includes(id)) {
      p(
        snow ? 0x8cacca : 0x49567a,
        j,
        0.1,
        -rows - 5,
        3,
        height,
        2.1,
        7,
        0,
        j * 0.27,
      );
      p(
        snow ? 0xf2ffff : shade(g, 0.45),
        j,
        height * 0.61,
        -rows - 5,
        2.14,
        height * 0.5,
        1.66,
        7,
        0,
        j * 0.27,
      );
    }
    if (!arena.river || Math.abs(j) > 2)
      p(
        0x62455a,
        j,
        -1.41,
        rows + 0.42,
        1.56,
        0.7 + height * 0.14,
        0.66,
        7,
        0,
        0,
        j * 0.07,
      );
  }
  if (stage === "deploy") {
    for (let i of [-1, 1])
      for (let z = -rows; z <= rows; z++)
        for (let x = 4; x <= cols; x++) {
          let y = surface(i * x, z);
          p(
            i < 0 ? 0x21638b : 0x994158,
            i * x,
            (y - 0.12) / 2,
            z,
            0.995,
            y + 0.24,
            0.995,
          );
          p(i < 0 ? 0x59bdeb : 0xf08080, i * x, y + 0.07, z, 0.89, 0.025, 0.89);
        }
    for (let z = -rows; z <= rows; z++) p(white, 0, 0.18, z, 0.08, 0.08, 0.55);
  }
  land.flush();
}
// Rig: every part is placed in the unit's own frame (forward is +z), then the
// whole unit is yawed to its heading, pitched for leaning or tumbling and scaled.
const PM = new T.Matrix4(),
  LM = new T.Matrix4(),
  WM = new T.Matrix4(),
  Q = new T.Quaternion(),
  E = new T.Euler(),
  V = new T.Vector3(),
  S = new T.Vector3(),
  D = new T.Vector3();
const accents = [
  gold,
  cream,
  0x91edbd,
  0xff9955,
  white,
  0x91ddfd,
  0xde8aff,
  0x92e0a2,
  0xefa84b,
  0xfbc46d,
  0x60fff2,
  gold,
  0xcdff75,
  0xffcf42,
  0xf9a5d6,
  0xffcc44,
  0xfbbaff,
  0xd8dde6,
  0x7dffb0,
  0xc9b8ff,
  0xffe066,
];
const steel = 0xdfe6ee,
  wood = 0x8a5a3c,
  zap = 0x7ff6ff,
  ice = 0xbfefff,
  stone = 0x9a9aa6,
  skin = cream,
  blush = 0xffb3a8;
// Hat or headwear per role for the newer units; everyone else uses the faction style.
const roleHat = { 22: 3, 23: 6, 24: 2, 25: 1, 26: 7, 27: 8, 28: 9, 29: 5 };
const melee = new Set([0, 1, 4, 5, 16, 17, 19, 24, 26, 28]),
  ranged = new Set([2, 6, 7, 20, 22, 23]),
  thrower = new Set([25, 27, 29]),
  armoured = new Set([0, 1, 4, 17, 28]),
  caped = new Set([3, 6, 7, 22]);
function frame(x, y, z, yaw, pitch, roll, k) {
  PM.compose(
    V.set(x, y, z),
    Q.setFromEuler(E.set(pitch, yaw, roll, "YXZ")),
    S.set(k, k, k),
  );
}
function part(
  c,
  dx,
  dy,
  dz,
  w,
  h,
  d,
  type = 0,
  rx = 0,
  ry = 0,
  rz = 0,
  into = folk,
) {
  LM.compose(
    V.set(dx, dy, dz),
    Q.setFromEuler(E.set(rx, ry, rz, "XYZ")),
    S.set(w, h, d),
  );
  WM.multiplyMatrices(PM, LM);
  into.putM(c, WM, type);
}
// A rounded limb hanging from a pivot, swung forward by rx and outward by rz. Returns its tip.
function limb(c, px, py, pz, w, len, d, rx, rz = 0, type = 6, start = 0) {
  D.set(0, -1, 0).applyEuler(E.set(rx, 0, rz, "XYZ"));
  let dx = D.x,
    dy = D.y,
    dz = D.z,
    m = start + len / 2;
  part(c, px + dx * m, py + dy * m, pz + dz * m, w, len, d, type, rx, 0, rz);
  return [
    px + dx * (start + len),
    py + dy * (start + len),
    pz + dz * (start + len),
  ];
}
// Weapons point along the forearm, turned forward by a quarter turn.
const tool = (c, at, rx, rz, len, w, d = w, type = 0, start = 0) =>
  limb(c, at[0], at[1], at[2], w, len, d, rx - Math.PI / 2, rz, type, start);
function spike(c, at, rx, rz, len, w) {
  const rxw = rx - Math.PI / 2;
  D.set(0, -1, 0).applyEuler(E.set(rxw, 0, rz, "XYZ"));
  const m = len / 2,
    px = at[0] + D.x * m,
    py = at[1] + D.y * m,
    pz = at[2] + D.z * m;
  part(c, px, py, pz, w, len, w, 3, rxw + Math.PI, 0, -rz);
}
const gem = (c, at, s, type = 2) => part(c, at[0], at[1], at[2], s, s, s, type);
function weapon(u, hand, rx, rz, c, accent, pose, left = false) {
  const r = u.r,
    t = pose.t;
  if (r === 0 || r === 1) {
    tool(ink, hand, rx, rz, 0.12, 0.07, 0.07, 4);
    tool(gold, hand, rx, rz, 0.05, 0.3, 0.08, 8, 0.1);
    let tip = tool(steel, hand, rx, rz, 0.46, 0.1, 0.035, 0, 0.12);
    spike(steel, tip, rx, rz, 0.12, 0.07);
    gem(gold, hand, 0.06);
  } else if (r === 2) {
    let tip = tool(ink, hand, rx, rz, 0.42, 0.13, 0.13, 4, -0.06);
    part(accent, tip[0], tip[1], tip[2], 0.1, 0.1, 0.1, 2);
    tool(c, hand, rx, rz, 0.18, 0.2, 0.22, 8, 0.02);
    tool(accent, hand, rx, rz, 0.04, 0.22, 0.24, 0, 0.12);
  } else if ([3, 6, 7, 20, 22, 23].includes(r)) {
    tool(wood, hand, rx + 0.2, rz, 1, 0.055, 0.055, 4, -0.32);
    tool(gold, hand, rx + 0.2, rz, 0.06, 0.09, 0.09, 4, 0.58);
    let tip = tool(wood, hand, rx + 0.2, rz, 0.001, 0.01, 0.01, 0, 0.7);
    if (r === 22) {
      spike(ice, tip, rx + 0.2, rz, 0.34, 0.12);
      for (let i of [-1, 1])
        part(
          ice,
          tip[0] + i * 0.08,
          tip[1] - 0.02,
          tip[2],
          0.05,
          0.18,
          0.05,
          3,
          0,
          0,
          i * 0.6,
        );
    } else if (r === 23) {
      part(0x9fe8ff, tip[0], tip[1] + 0.08, tip[2], 0.18, 0.18, 0.18, 2);
      part(
        gold,
        tip[0],
        tip[1] + 0.08,
        tip[2],
        0.17,
        0.17,
        0.17,
        5,
        0.3 + t * 0.003,
      );
    } else {
      gem(
        r === 3 ? 0x69ff9e : r === 6 ? gold : r === 7 ? 0xc77dff : zap,
        [tip[0], tip[1] + 0.05, tip[2]],
        0.17,
      );
      part(
        accent,
        tip[0],
        tip[1] + 0.05,
        tip[2],
        0.16,
        0.16,
        0.16,
        5,
        t * 0.004,
      );
    }
  } else if (r === 4) {
    tool(wood, hand, rx, rz, 0.78, 0.06, 0.06, 4, -0.1);
    let tip = tool(ink, hand, rx, rz, 0.001, 0.01, 0.01, 0, 0.62);
    part(
      0x6d7280,
      tip[0],
      tip[1],
      tip[2],
      0.44,
      0.28,
      0.28,
      8,
      rx,
      0,
      Math.PI / 2,
    );
    part(accent, tip[0], tip[1], tip[2], 0.46, 0.08, 0.3, 0, rx);
  } else if (r === 5 || r === 24) {
    tool(ink, hand, rx, rz, 0.1, 0.06, 0.06, 4);
    let tip = tool(
      r === 24 ? 0xd7b8ff : steel,
      hand,
      rx,
      rz,
      0.26,
      0.07,
      0.03,
      0,
      0.08,
    );
    spike(r === 24 ? 0xd7b8ff : steel, tip, rx, rz, 0.1, 0.05);
  } else if (r === 16) {
    tool(ink, hand, rx, rz, 0.16, 0.06, 0.06, 4);
    tool(gold, hand, rx, rz, 0.03, 0.17, 0.12, 4, 0.14);
    let tip = tool(0xf4f8ff, hand, rx, rz, 0.66, 0.06, 0.025, 0, 0.16);
    spike(0xf4f8ff, tip, rx, rz, 0.1, 0.045);
  } else if (r === 19) {
    tool(wood, hand, rx, rz, 0.55, 0.05, 0.05, 4, -0.05);
    let tip = tool(ink, hand, rx, rz, 0.001, 0.01, 0.01, 0, 0.42);
    part(steel, tip[0], tip[1], tip[2], 0.05, 0.32, 0.24, 8, rx, 0, rz);
  } else if (r === 25) {
    if (pose.swing > 0.05) return; // the yo-yo is out on its string
    for (let i of [-1, 1])
      part(
        i < 0 ? accent : c,
        hand[0] + i * 0.04,
        hand[1] - 0.12,
        hand[2],
        0.13,
        0.04,
        0.13,
        4,
        0,
        0,
        Math.PI / 2,
      );
  } else if (r === 26) {
    let tip = tool(white, hand, rx, rz, 0.5, 0.04, 0.04, 4, -0.05);
    part(
      0xff5fa2,
      tip[0],
      tip[1],
      tip[2],
      0.26,
      0.05,
      0.26,
      4,
      Math.PI / 2 + rx,
    );
    part(
      white,
      tip[0],
      tip[1],
      tip[2] + 0.03,
      0.17,
      0.17,
      0.17,
      5,
      Math.PI / 2 + rx + t * 0.01,
    );
  } else if (r === 27) {
    if (pose.swing > 0.2) return;
    part(0x6bbf3a, hand[0], hand[1] - 0.05, hand[2], 0.22, 0.22, 0.22, 2);
    part(ink, hand[0], hand[1] + 0.08, hand[2], 0.06, 0.06, 0.06, 4);
    part(
      0xb6ff7a,
      hand[0],
      hand[1] + 0.16,
      hand[2],
      0.05,
      0.05,
      0.05,
      1,
      t * 0.05,
    );
  } else if (r === 28) {
    part(stone, hand[0], hand[1], hand[2], 0.32, 0.3, 0.32, 7, t * 0.0002);
  } else if (r === 29 && left) {
    part(0xa8743f, hand[0], hand[1] + 0.08, hand[2] + 0.06, 0.3, 0.38, 0.03, 8);
    part(white, hand[0], hand[1] + 0.06, hand[2] + 0.08, 0.24, 0.28, 0.02);
    for (let j = 0; j < 3; j++)
      part(
        0x7a86a8,
        hand[0],
        hand[1] + 0.13 - j * 0.07,
        hand[2] + 0.095,
        0.16,
        0.015,
        0.01,
      );
  }
}
function hat(style, head, c, accent, pose, r) {
  const t = pose.t;
  if (style === 0)
    for (let i of [-1, 0, 1])
      part(gold, 0.21 * i, head + 0.5, 0, 0.135, 0.34, 0.135, 3);
  if (style === 1) {
    part(accent, 0, head + 0.2, 0, 0.42, 0.09, 0.38, 4);
    for (let j = 0; j < 2; j++)
      part(
        accent,
        0.04 * j,
        head + 0.18 - j * 0.05,
        -0.32 - j * 0.12,
        0.1,
        0.08,
        0.3,
        8,
        -0.5 - j * 0.3,
      );
  }
  if (style === 2)
    for (let i of [-1, 1]) {
      part(white, i * 0.3, head + 0.4, 0, 0.13, 0.28, 0.13, 3, 0, 0, -i * 0.6);
      part(
        white,
        i * 0.42,
        head + 0.56,
        0,
        0.08,
        0.22,
        0.08,
        3,
        0,
        0,
        -i * 1.05,
      );
    }
  if (style === 3) {
    part(c, 0, head + 0.25, 0, 0.47, 0.05, 0.47, 4);
    part(c, 0, head + 0.58, -0.02, 0.37, 0.69, 0.37, 3, -0.19);
    part(accent, 0, head + 0.31, 0, 0.42, 0.08, 0.42, 4);
    part(gold, 0, head + 0.34, 0.2, 0.08, 0.08, 0.03, 1);
  }
  if (style === 4) {
    part(ink, 0, head + 0.06, 0.05, 0.42, 0.07, 0.36, 4);
    for (let i of [-1, 1]) {
      part(
        0x4b5163,
        i * 0.12,
        head + 0.06,
        0.2,
        0.15,
        0.13,
        0.08,
        4,
        Math.PI / 2,
      );
      part(zap, i * 0.12, head + 0.06, 0.24, 0.11, 0.09, 0.03, 4, Math.PI / 2);
    }
  }
  if (style === 5) {
    part(0x26305a, 0, head + 0.25, -0.02, 0.44, 0.16, 0.42, 4);
    part(0x26305a, 0, head + 0.17, 0.2, 0.36, 0.04, 0.22, 8);
    part(gold, 0, head + 0.29, 0.21, 0.1, 0.1, 0.03, 2);
  }
  if (style === 6)
    part(gold, 0, head + 0.5 + Math.sin(t * 0.004) * 0.04, 0, 0.3, 0.3, 0.3, 5);
  if (style === 7)
    for (let j = 0; j < 7; j++) {
      let a = (j / 7) * Math.PI * 2;
      part(
        [0xff5fa2, 0x7de3ff, 0xffe066][j % 3],
        Math.cos(a) * 0.15,
        head + 0.32,
        Math.sin(a) * 0.15 - 0.03,
        0.1,
        0.3,
        0.1,
        3,
        Math.sin(a) * 0.6,
        0,
        -Math.cos(a) * 0.6,
      );
    }
  if (style === 8) {
    part(0x5d6470, 0, head - 0.06, 0.16, 0.34, 0.24, 0.16, 2);
    part(ink, 0, head - 0.12, 0.3, 0.1, 0.1, 0.12, 4, Math.PI / 2);
    for (let i of [-1, 1])
      part(
        0x9fe8b0,
        i * 0.11,
        head + 0.05,
        0.24,
        0.1,
        0.1,
        0.04,
        4,
        Math.PI / 2,
      );
  }
  if (style === 9) {
    part(stone, 0, head + 0.17, 0.05, 0.46, 0.2, 0.38, 7, 0.2);
    part(stone, -0.12, head + 0.34, -0.06, 0.18, 0.16, 0.16, 7);
  }
}
// pose: { phase, move, swing, hit, air, act, seat, t }
function body(u, c, accent, pose, lift = 0) {
  const r = u.r,
    walk = pose.seat ? 0 : Math.sin(pose.phase) * (pose.move ? 0.75 : 0),
    bob = pose.move && !pose.seat ? Math.abs(Math.sin(pose.phase)) * 0.06 : 0,
    breathe = Math.sin(pose.t * 0.004 + u.id) * 0.012,
    head = (u.build === 1 ? 1.34 : 1.16) + bob + breathe + lift,
    s = pose.swing,
    flail = pose.air > 0.15 ? Math.sin(pose.t * 0.04) * 0.9 : 0,
    stunned = pose.act & 8,
    y0 = lift + bob,
    dark = shade(c, 0.35, ink);
  // legs, boots and shorts (robes hide the legs)
  if (r === 23) {
    part(c, 0, 0.42 + y0, 0, 0.5, 0.84, 0.46, 3);
    part(accent, 0, 0.12 + y0, 0, 0.5, 0.05, 0.46, 4);
  } else
    for (let i of [-1, 1]) {
      let rx = pose.seat
          ? -1.35
          : pose.act & 1
            ? -0.6 + i * 0.4
            : i * walk + flail * i,
        rz = pose.seat ? i * 0.35 : 0;
      let foot = limb(ink, i * 0.145, 0.44 + y0, 0, 0.17, 0.34, 0.2, rx, rz);
      part(c, foot[0], foot[1] + 0.03, foot[2] + 0.05, 0.22, 0.15, 0.32, 2);
      part(dark, foot[0], foot[1] - 0.02, foot[2] + 0.05, 0.23, 0.04, 0.33, 8);
    }
  part(ink, 0, 0.5 + y0, 0, 0.36, 0.2, 0.28, 2);
  // torso, belt and trim
  part(c, 0, 0.7 + y0, 0, 0.35, 0.46, 0.28, 2);
  part(ink, 0, 0.52 + y0, 0, 0.5, 0.1, 0.37, 8);
  part(gold, 0, 0.52 + y0, 0.18, 0.09, 0.07, 0.03, 0);
  part(accent, 0, 0.94 + y0, 0, 0.17, 0.17, 0.17, 5);
  part(accent, 0, 0.82 + y0, 0.13, 0.26, 0.08, 0.06, 8);
  if (armoured.has(r))
    for (let i of [-1, 1]) {
      part(
        r === 28 ? stone : accent,
        i * 0.3,
        0.92 + y0,
        0,
        0.22,
        0.14,
        0.24,
        r === 28 ? 7 : 2,
      );
      part(gold, i * 0.3, 0.98 + y0, 0, 0.06, 0.06, 0.06, 1);
    }
  if (caped.has(r) || r === 23) {
    let sway =
      0.15 + (pose.move ? 0.25 : 0) + Math.sin(pose.t * 0.005 + u.id) * 0.06;
    part(dark, 0, 0.66 + y0, -0.2 - sway * 0.15, 0.46, 0.64, 0.05, 8, sway);
  }
  if (r === 3 || r === 23) {
    part(white, 0, 0.7 + y0, 0.15, 0.08, 0.24, 0.04);
    part(white, 0, 0.72 + y0, 0.15, 0.24, 0.08, 0.04);
  }
  if (r === 29)
    part(0xff7a2f, 0, 0.72 + y0, 0.02, 0.08, 0.58, 0.32, 0, 0, 0, 0.75);
  if (r === 20) {
    part(0x4b5163, 0, 0.78 + y0, -0.2, 0.3, 0.36, 0.16, 8);
    part(0xd68a3a, 0, 1.08 + y0, -0.22, 0.07, 0.42, 0.07, 4);
    let spark = 0.16 + 0.05 * Math.sin(pose.t * 0.05);
    part(zap, 0, 1.32 + y0, -0.22, spark, spark, spark, 1, pose.t * 0.01);
    for (let j = 0; j < 3; j++)
      part(0xd68a3a, 0, 0.95 + j * 0.11 + y0, -0.22, 0.2, 0.2, 0.2, 5);
  }
  if (r === 24) {
    // imp tail
    for (let j = 0; j < 4; j++)
      part(
        c,
        Math.sin(pose.t * 0.006 + j) * 0.06,
        0.55 + y0 + j * 0.06,
        -0.2 - j * 0.1,
        0.06,
        0.06,
        0.12,
        6,
        0.8,
      );
    spike(c, [0, 0.8 + y0, -0.6], -0.3, 0, 0.14, 0.1);
  }
  // arms: R holds the weapon, L balances, both react to the role
  const armed = r !== 21,
    near = melee.has(r),
    far = ranged.has(r),
    lob = thrower.has(r),
    swingArm = near
      ? -0.35 - 2.2 * s * s
      : far
        ? -1.45 + 0.35 * s
        : lob
          ? s > 0
            ? -2.6 + 1.7 * (1 - s)
            : -0.6
          : -0.4;
  let shoulders = 0.86 + y0;
  let armR = stunned
      ? -0.2 + Math.sin(pose.t * 0.02) * 0.4
      : pose.seat
        ? -1.1
        : r === 21
          ? -2.9
          : r === 19 && s > 0
            ? -1.5
            : pose.act & 1
              ? -2.6
              : armed
                ? swingArm + (pose.move && !far ? walk * 0.3 : 0)
                : -walk,
    armL = stunned
      ? -0.2 - Math.sin(pose.t * 0.02) * 0.4
      : pose.seat
        ? -1.1
        : r === 21
          ? -2.9
          : r === 4 || r === 28
            ? swingArm
            : r === 1 || r === 29
              ? -0.9
              : r === 19 && s > 0
                ? -1.5
                : pose.act & 1
                  ? -2.6
                  : r === 5 || r === 24
                    ? swingArm * 0.7
                    : walk * 0.8 - (far ? 0.6 : 0) + flail;
  let spread = r === 19 && s > 0 ? 1.15 : stunned ? 0.9 : 0.29,
    thick = r === 28 ? 0.2 : 0.15;
  let hR = limb(
    c,
    -0.3,
    shoulders,
    0.02,
    thick,
    0.42,
    thick + 0.04,
    armR,
    -spread,
  );
  let hL = limb(
    c,
    0.3,
    shoulders,
    0.02,
    thick,
    0.42,
    thick + 0.04,
    armL,
    spread,
  );
  part(accent, ...hR, 0.15, 0.15, 0.15, 2);
  part(accent, ...hL, 0.15, 0.15, 0.15, 2);
  weapon(u, hR, armR, -spread, c, accent, pose);
  if (r === 5 || r === 19 || r === 24 || r === 28)
    weapon(u, hL, armL, spread, c, accent, pose);
  if (r === 29) weapon(u, hL, armL, spread, c, accent, pose, true);
  if (r === 1) {
    part(accent, hL[0] + 0.04, hL[1] + 0.06, hL[2] + 0.12, 0.46, 0.54, 0.1, 8);
    part(c, hL[0] + 0.04, hL[1] + 0.06, hL[2] + 0.17, 0.3, 0.32, 0.04, 2);
    part(gold, hL[0] + 0.04, hL[1] + 0.06, hL[2] + 0.2, 0.1, 0.1, 0.05, 2);
  }
  if (r === 17) {
    // lance couched under the right arm
    const la = -1.0 + 0.25 * s;
    tool(gold, hR, la, -0.1, 0.12, 0.2, 0.2, 3, -0.05);
    let tip = tool(
      u.f === 18 ? 0xd9d9d9 : gold,
      hR,
      la,
      -0.1,
      1.7,
      0.08,
      0.08,
      4,
      -0.4,
    );
    spike(u.f === 18 ? 0x37a04a : c, tip, la, -0.1, 0.42, 0.14);
  }
  if (r === 21) {
    let flicker = 0.08 + 0.05 * Math.abs(Math.sin(pose.t * 0.07 + u.id));
    part(0x3c3a48, 0, head + 0.68, 0.05, 0.5, 0.5, 0.5, 2);
    part(0xff7a2f, 0, head + 0.96, 0.05, 0.22, 0.2, 0.22, 3);
    part(
      gold,
      0,
      head + 1.12,
      0.05,
      flicker,
      flicker,
      flicker,
      1,
      pose.t * 0.02,
    );
  }
  // head and face
  part(skin, 0, head - 0.2, 0, 0.12, 0.12, 0.12, 4);
  part(skin, 0, head, 0.01, 0.36, 0.355, 0.33, 2);
  for (let i of [-1, 1]) {
    part(skin, i * 0.18, head + 0.01, -0.01, 0.07, 0.11, 0.06, 2);
    part(blush, i * 0.12, head - 0.09, 0.27, 0.07, 0.04, 0.03, 2);
  }
  part(shade(skin, 0.15, blush), 0, head - 0.04, 0.33, 0.06, 0.06, 0.06, 2);
  if (u.gear === 1 || u.boss)
    for (let j = 0; j < 4; j++)
      part(
        accent,
        0,
        0.83 - j * 0.18,
        -0.27 - j * 0.06 + Math.sin(pose.t * 0.009 - j) * 0.055,
        0.55 + j * 0.055,
        0.23,
        0.09,
      );
  if (u.gear === 2) part(accent, 0, 0.63, -0.33, 0.48, 0.58, 0.25, 8);
  if (u.gear === 3)
    for (let i of [-1, 1]) part(ink, i * 0.38, head, 0, 0.19, 0.29, 0.3, 2);
  if (u.eyes)
    for (let i of [-1, 1])
      if (i === 1 || u.eyes !== 3)
        part(
          ink,
          i * 0.142,
          head + 0.035,
          0.37,
          0.12,
          0.12,
          0.025,
          u.eyes === 2 ? 0 : 5,
        );
  if (u.hair)
    for (let i = -2; i <= 2; i++)
      part(
        0x5c382b,
        i * 0.112,
        head + 0.25,
        u.hair === 3 ? 0.27 : -0.19,
        0.16,
        0.27,
        0.17,
        u.hair === 1 ? 3 : 2,
      );
  if (u.build === 3) part(skin, 0, head, -0.14, 0.49, 0.44, 0.46, 2);
  if (u.build === 2) part(c, 0, 0.68, 0, 0.76, 0.58, 0.48, 8);
  const style = roleHat[r] ?? (u.f === 16 ? u.look : u.f === 18 ? 4 : u.f % 4),
    bald = style === 6 || style === 9;
  if (!bald) part(c, 0, head + 0.19, -0.035, 0.406, 0.288, 0.36, 2);
  if (r !== 16 && !bald && style !== 5 && style !== 3)
    part(accent, 0, head + 0.22, 0.19, 0.6, 0.08, 0.34, 8);
  let blink = (pose.t * 0.001 + u.id * 0.37) % 4 < 0.08 ? 0.03 : 1,
    hurt = pose.hit > 0.3 || stunned,
    cross = s > 0.3 || pose.act & 4;
  for (let i of [-1, 1]) {
    part(white, i * 0.142, head + 0.035, 0.27, 0.137, 0.15 * blink, 0.111, 2);
    part(
      ink,
      i * 0.13,
      head + 0.045,
      0.33,
      hurt ? 0.09 : 0.055,
      hurt ? 0.02 : 0.071 * blink,
      0.035,
      hurt ? 0 : 2,
      0,
      0,
      hurt ? i * 0.6 : 0,
    );
    if (!hurt) part(white, i * 0.12, head + 0.07, 0.345, 0.02, 0.02, 0.01, 1);
    part(
      ink,
      i * 0.14,
      head + 0.14,
      0.3,
      0.13,
      0.028,
      0.03,
      0,
      0,
      0,
      cross ? -i * 0.35 : i * 0.1,
    );
  }
  part(
    ink,
    0,
    head - 0.13,
    0.29,
    hurt || s > 0.5 ? 0.12 : 0.1,
    hurt || s > 0.5 ? 0.07 : 0.03,
    0.04,
    hurt || s > 0.5 ? 2 : 0,
  );
  if (r === 29)
    part(0xd9d9d9, 0.03, head - 0.13, 0.36, 0.05, 0.05, 0.12, 4, Math.PI / 2);
  if (r === 16) {
    part(ink, 0, head - 0.07, 0.16, 0.38, 0.14, 0.12, 8);
    for (let j = 0; j < 3; j++)
      part(
        accent,
        Math.sin(pose.t * 0.012 + j) * 0.05,
        head + 0.2 - j * 0.04,
        -0.28 - j * 0.2,
        0.12,
        0.07,
        0.22,
        8,
      );
  }
  hat(style, head, c, accent, pose, r);
  // status effects
  if (stunned)
    for (let j = 0; j < 3; j++) {
      let a = pose.t * 0.008 + (j * Math.PI * 2) / 3;
      part(
        gold,
        Math.cos(a) * 0.32,
        head + 0.55,
        Math.sin(a) * 0.32,
        0.1,
        0.1,
        0.1,
        1,
        a,
      );
    }
  if (pose.act & 4)
    for (let j = 0; j < 2; j++) {
      let q = (pose.t * 0.002 + j * 0.5 + u.id * 0.3) % 1;
      part(
        white,
        (j - 0.5) * 0.25,
        head + 0.4 + q * 0.6,
        -0.05,
        0.12 * (1 - q),
        0.12 * (1 - q),
        0.12 * (1 - q),
        2,
      );
    }
}
function mount(u, c, accent, pose) {
  const g = pose.phase,
    run = pose.move ? 1 : 0;
  if (u.f === 18) {
    // ride-on mower
    part(0x37a04a, 0, 0.42, 0.05, 0.82, 0.36, 1.15, 8);
    part(0x2e8740, 0, 0.62, 0.46, 0.72, 0.24, 0.42, 8, -0.25);
    part(0xd9ffd0, 0, 0.66, 0.68, 0.1, 0.08, 0.04, 2);
    part(c, 0, 0.62, -0.25, 0.5, 0.12, 0.46, 8);
    part(ink, 0, 0.88, -0.48, 0.5, 0.42, 0.1, 8);
    part(ink, 0, 0.9, 0.22, 0.05, 0.5, 0.05, 4, -0.5);
    part(ink, 0, 1.12, 0.1, 0.32, 0.32, 0.32, 5, -0.5);
    part(gold, 0, 0.52, 0.66, 0.5, 0.08, 0.04);
    part(0x6d7280, 0, 0.2, 0.05, 0.9, 0.06, 0.7, 4);
    for (let i of [-1, 1])
      for (let j of [-1, 1]) {
        let w = j > 0 ? 0.16 : 0.24;
        part(ink, i * 0.44, w, j * 0.4, w, 0.14, w, 4, g * 2, 0, Math.PI / 2);
        part(
          gold,
          i * 0.5,
          w,
          j * 0.4,
          w * 0.45,
          0.02,
          w * 0.45,
          4,
          g * 2,
          0,
          Math.PI / 2,
        );
      }
    return 0.25;
  }
  // horse with team caparison
  const coat = u.id % 2 ? 0xf3e6cc : 0x9a6440,
    mane = u.id % 2 ? 0xc9b48f : 0x3c2618,
    bounce = run * Math.abs(Math.sin(g)) * 0.08;
  part(coat, 0, 0.82 + bounce, 0, 0.52, 0.5, 1.1, 6, Math.PI / 2);
  part(c, 0, 0.84 + bounce, -0.05, 0.6, 0.36, 0.84, 8);
  part(accent, 0, 1.03 + bounce, -0.05, 0.62, 0.05, 0.86, 8);
  part(ink, 0, 1.08 + bounce, 0.05, 0.4, 0.1, 0.4, 8);
  part(coat, 0, 1.16 + bounce, 0.54, 0.26, 0.52, 0.28, 6, -0.55);
  part(coat, 0, 1.34 + bounce, 0.78, 0.26, 0.26, 0.46, 8, 0.2);
  part(shade(coat, 0.3, ink), 0, 1.27 + bounce, 0.99, 0.2, 0.16, 0.12, 2);
  for (let j = 0; j < 4; j++)
    part(
      mane,
      0,
      1.4 + bounce - j * 0.08,
      0.56 - j * 0.07,
      0.07,
      0.14,
      0.1,
      8,
      -0.55,
    );
  part(
    mane,
    0,
    0.95 + bounce,
    -0.62,
    0.1,
    0.46,
    0.1,
    6,
    0.5 + run * Math.sin(g * 2) * 0.3,
  );
  for (let i of [-1, 1]) {
    part(white, i * 0.12, 1.4 + bounce, 0.86, 0.06, 0.07, 0.06, 2);
    part(ink, i * 0.12, 1.41 + bounce, 0.89, 0.03, 0.04, 0.03, 2);
    part(coat, i * 0.09, 1.52 + bounce, 0.7, 0.05, 0.14, 0.05, 3);
    for (let j of [-1, 1]) {
      let sw = run * Math.sin(g + (i * j > 0 ? 0 : Math.PI)) * 0.8;
      let hoof = limb(
        coat,
        i * 0.17,
        0.66 + bounce,
        j * 0.4,
        0.14,
        0.55,
        0.14,
        sw,
      );
      part(ink, hoof[0], hoof[1] + 0.03, hoof[2], 0.15, 0.08, 0.17, 4);
    }
  }
  return 0.64 + bounce;
}
function siege(u, c, accent, pose) {
  const frameC = u.f === 18 ? 0xefe4cc : wood,
    roll = pose.phase * 1.4;
  part(frameC, 0, 0.32, 0, 0.82, 0.14, 1.2, 8);
  for (let j of [-0.4, 0, 0.4])
    part(shade(frameC, 0.2, ink), 0, 0.4, j, 0.84, 0.03, 0.08);
  for (let i of [-1, 1]) {
    part(c, i * 0.42, 0.42, 0, 0.05, 0.22, 1.05, 8);
    part(frameC, i * 0.26, 0.8, -0.15, 0.1, 0.9, 0.1, 0, 0.12);
    part(frameC, i * 0.26, 0.62, 0.22, 0.08, 0.7, 0.08, 0, -0.5);
    for (let j of [-1, 1]) {
      part(
        ink,
        i * 0.47,
        0.22,
        j * 0.42,
        0.22,
        0.1,
        0.22,
        4,
        roll,
        0,
        Math.PI / 2,
      );
      part(
        gold,
        i * 0.53,
        0.22,
        j * 0.42,
        0.07,
        0.02,
        0.07,
        4,
        roll,
        0,
        Math.PI / 2,
      );
      for (let k = 0; k < 3; k++)
        part(
          frameC,
          i * 0.52,
          0.22,
          j * 0.42,
          0.03,
          0.4,
          0.03,
          0,
          roll + (k * Math.PI) / 3,
        );
    }
  }
  part(ink, 0, 1.2, -0.12, 0.08, 0.62, 0.08, 4, 0, 0, Math.PI / 2);
  // arm cocked back, snaps forward on firing; counterweight swings opposite
  const s = pose.swing,
    rx = Math.PI - 0.75 + 1.35 * s;
  let tip = limb(frameC, 0, 1.2, -0.12, 0.1, 1.15, 0.1, rx, 0, 8, -0.25);
  let back = limb(frameC, 0, 1.2, -0.12, 0.08, 0.3, 0.08, rx + Math.PI, 0, 0);
  part(
    u.f === 18 ? 0x56c8ff : 0x5f5a64,
    back[0],
    back[1] - 0.12,
    back[2],
    0.3,
    0.26,
    0.26,
    8,
  );
  part(ink, tip[0], tip[1], tip[2], 0.3, 0.12, 0.3, 4, rx);
  if (s < 0.25)
    part(
      u.f === 18 ? 0x56c8ff : 0x7b6f66,
      tip[0],
      tip[1] + 0.14,
      tip[2],
      0.26,
      0.26,
      0.26,
      u.f === 18 ? 2 : 7,
    );
  part(ink, 0.3, 1.45, -0.5, 0.04, 0.7, 0.04, 4);
  part(
    c,
    0.48,
    1.65,
    -0.5,
    0.34,
    0.24,
    0.03,
    0,
    0,
    Math.sin(pose.t * 0.006) * 0.3,
  );
  part(accent, 0, 0.42, 0.6, 0.6, 0.1, 0.06, 8);
}
function structure(u, c, pose) {
  const r = u.r,
    tall = [1, 2.3, 1.55, 0.18, 1.6, 3, 1.2, 1.35][r - 8];
  part(ink, 0, tall * 0.45, 0, 0.92, tall * 0.9, 0.9, 8);
  part(c, 0, tall * 0.51, 0, 0.96, tall * 0.57, 0.94);
  part(gold, 0, tall * 0.8, 0, 0.98, 0.09, 0.96);
  part(shade(c, 0.3, ink), 0, 0.06, 0, 1.04, 0.12, 1.02, 8);
  if (tall > 1)
    for (let i of [-1, 1]) {
      part(ink, i * 0.25, tall * 0.55, 0.48, 0.16, 0.22, 0.03);
      part(0xffe7a1, i * 0.25, tall * 0.55, 0.49, 0.11, 0.16, 0.02);
    }
  if (r === 13 || r === 9 || r === 12) {
    part(c, 0, tall + 0.17, 0, 0.8, 0.89, 0.8, 3);
    for (let i of [-1, 1])
      for (let j of [-1, 1])
        part(gold, i * 0.4, tall * 0.92, j * 0.4, 0.14, 0.18, 0.14, 0);
    part(gold, 0, tall + 0.7, 0, 0.08, 0.08, 0.08, 2);
  } else part(cream, 0, tall, 0, 0.38, 0.24, 0.38, 2);
  if (r === 9) part(gold, 0, tall * 0.72, 0, 0.3, 0.3, 0.3, 3, Math.PI);
  if (r === 10) {
    part(white, 0, 0.85, 0.5, 0.58, 0.15, 0.08);
    part(white, 0, 0.85, 0.5, 0.15, 0.58, 0.08);
    part(
      0x69ff9e,
      0,
      tall + 0.4 + Math.sin(pose.t * 0.004) * 0.08,
      0,
      0.2,
      0.2,
      0.2,
      2,
    );
  }
  if (r === 14)
    part(0x9fe8ff, 0, tall + 0.3, 0, 0.25, 0.25, 0.25, 5, pose.t * 0.003);
  if (r === 15)
    for (let j = 0; j < 3; j++)
      part(gold, 0, 0.22 + j * 0.09, 0.62, 0.22, 0.06, 0.22, 4);
}
const dull = new T.Color(),
  mixC = new T.Color();
function shade(c, f, toward = 0x5b5668) {
  return dull.set(c).lerp(mixC.set(toward), f).getHex();
}
// x, y, z: feet position. o: pose and orientation.
function actor(u, x, y, z, o) {
  const k = (o.size ?? 1) * u.size,
    team = o.team,
    act = o.act ?? 0;
  let c = o.flash ? white : o.corpse ? shade(colors[team], 0.45) : colors[team],
    accent = o.corpse
      ? shade(accents[u.f] ?? gold, 0.45)
      : (accents[u.f] ?? gold);
  if (u.tint && !o.flash) c = [c, 0xff8b22, 0x93ed43, 0xbf74ff][u.tint];
  if (u.squad) accent = [accent, gold, 0x4ff0bb, 0xbe67ff][u.squad];
  if (u.veteran >= 3) accent = gold;
  if (u.gait === 1) y += Math.abs(Math.sin(o.phase || 0)) * 0.22;
  if (u.gait === 2) o.roll = Math.sin(o.phase || 0) * 0.31;
  if (u.gait === 3) {
    y += 0.28;
    o.move = false;
  }
  if (u.boss && active === "play" && !o.corpse) {
    let q = Math.max(0, 1 - (o.t / 100 - u.born) / 10);
    y += q * q * 4;
    o.yaw += q * 6.28;
  }
  if (!o.flash && act & 16) c = shade(c, 0.55, ice);
  if (!o.flash && act & 4)
    c = shade(c, 0.3 + 0.2 * Math.sin((o.t ?? 0) * 0.02), 0xff2a2a);
  frame(x, y, z, o.yaw ?? 0, o.pitch ?? 0, o.roll ?? 0, k);
  if (u.leader || u.boss || u.veteran >= 3)
    part(gold, 0, 2, 0, 0.34, 0.34, 0.34, 1, 0, (o.t || 0) * 0.004);
  if (u.squad) part(accent, 0, 1.92, 0, 0.26, 0.24, 0.26, 1);
  const index =
    u.f === 16 ? undefined : u.name === "Tiny helper" ? 4 : roster.get(u.name);
  if (index !== undefined) {
    if (!o.corpse && [25, 29, 35, 41, 51, 77].includes(index)) {
      let lift =
        (index === 77 ? 0.16 : 0.075) +
        0.07 * Math.sin((o.t || 0) * 0.005 + (u.id || 0));
      PM.elements[13] += lift * k;
    }
    const distance = Math.hypot(x - focus[0], z - focus[1]);
    const level =
      active === "play" && distance > 18 / zoom
        ? Math.max(0, modelLevel - 1)
        : modelLevel;
    if (o.hp < 0.42 && level > 0 && !o.corpse && u.speed && u.f !== 15) {
      for (let i of [-1, 1])
        part(
          0x543342,
          0.06 * i,
          0.85 + 0.06 * i,
          0.216,
          0.12,
          0.022,
          0.016,
          0,
          0.62 * i,
        );
    }
    if (o.hp < 0.5 && !o.flash) c = shade(c, (0.5 - o.hp) * 0.82, 0x513746);
    characters.render(index, level, PM, c, o, u.id || 0);
  } else {
    const pose = {
      phase: o.phase ?? 0,
      move: !!o.move,
      swing: o.swing ?? 0,
      hit: o.hit ?? 0,
      air: o.air ?? 0,
      act,
      t: o.t ?? 0,
      seat: false,
    };
    if (u.r === 13) structure(u, c, pose);
    else body(u, c, accent, pose);
  }
  if (act & 16)
    for (let j = 0; j < 4; j++) {
      let a = j * 1.57 + u.id;
      part(
        ice,
        Math.cos(a) * 0.32,
        0.12,
        Math.sin(a) * 0.32,
        0.12,
        0.3,
        0.12,
        3,
        0,
        0,
        Math.cos(a) * 0.3,
      );
    }
  if (act & 32)
    part(
      0x7fe8ff,
      0,
      0.85,
      0,
      0.85,
      1.05,
      0.85,
      2,
      0,
      (o.t ?? 0) * 0.001,
      0,
      glass,
    );
  if (o.show && o.hp > 0) {
    let yy = y + (u.r >= 8 && u.r < 16 ? 3 : u.r === 17 ? 2.7 : 2.18) * k;
    folk.put(ink, x, yy, z, 0.92, 0.105, 0.12);
    folk.put(
      c,
      x - 0.44 * (1 - o.hp),
      yy + 0.038,
      z + 0.05,
      0.88 * o.hp,
      0.08,
      0.115,
    );
  }
}
function fit() {
  let w = canvas.clientWidth,
    h = canvas.clientHeight;
  if (!w || !h) return;
  const scale = quality * Math.min(1, 1460 / w);
  if (
    canvas.width !== Math.floor(w * scale) ||
    canvas.height !== Math.floor(h * scale)
  )
    renderer.setSize(Math.floor(w * scale), Math.floor(h * scale), false);
  let width =
      (active === "home"
        ? Math.max(9.8, (6.9 * w) / h)
        : Math.max(
            cols * 2 + 5,
            ((active === "deploy"
              ? Math.max(
                  20,
                  (rows * 2 + 2) * Math.sin(tilt) +
                    cols * 2 * Math.abs(Math.sin(pan)) * Math.sin(tilt) +
                    4,
                )
              : rows * 2 + 5) *
              w) /
              h,
          )) / zoom,
    half = (width * h) / w / 2;
  camera.left = -width / 2;
  camera.right = width / 2;
  camera.top = half;
  camera.bottom = -half;
  camera.updateProjectionMatrix();
  let [x, z] = focus,
    d = 48 * Math.cos(tilt);
  camera.position.set(
    x + Math.sin(pan) * d,
    48 * Math.sin(tilt),
    z + Math.cos(pan) * d,
  );
  camera.lookAt(x, 0, z);
  if (shake > 0.01) {
    let now = performance.now();
    camera.translateX(Math.sin(now * 0.091) * shake * 0.35);
    camera.translateY(Math.cos(now * 0.077) * shake * 0.35);
  }
  camera.updateMatrixWorld();
}
const turn = (a, b) => {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
};
const throwPower = {
  4: 1.1,
  6: 0.9,
  11: 1.4,
  17: 1.7,
  18: 1.3,
  19: 0.85,
  21: 1.9,
};
// Four damped hinges driven by the initial impulse and landing. Sampling at
// fixed intervals lets reverse scrubbing use exactly the same poses.
function fallPose(u, age, force) {
  if (!u.fall) {
    const angles = [0, 0, 0, 0],
      velocities = [4, -3, -9, 6].map(
        (v, k) => v * force + Math.sin(u.id * 9 + k) * 2,
      );
    u.fall = [angles.slice()];
    for (let n = 1; n <= 108; n++) {
      for (let k = 0; k < 4; k++) {
        const arm = k >= 2,
          drag = n < 60 ? 2 : 7;
        if (n === 60) velocities[k] += force * (arm ? -5 : 3);
        velocities[k] -=
          (Math.sin(angles[k]) * (arm ? 24 : 38) + drag * velocities[k]) / 60;
        angles[k] += velocities[k] / 60;
        const range = arm ? 1.7 : 1.06;
        if (Math.abs(angles[k]) > range) {
          angles[k] = Math.sign(angles[k]) * range;
          velocities[k] *= -0.32;
        }
      }
      u.fall.push(angles.slice());
    }
  }
  return u.fall[Math.min(108, Math.round(age * 6))];
}
// Work out, once per battle, which way each fallen unit is thrown and how hard.
function flings(film) {
  if (film.fling) return film.fling;
  const out = {},
    at = (id, tk) => {
      let f = film.frames[Math.min(film.frames.length - 1, Math.floor(tk / 2))];
      return f[id];
    };
  for (let [tk, k, v] of film.events) {
    let me = at(v, tk);
    if (!me) continue;
    if (k === -2) {
      out[v] = { dx: Math.cos(v * 2.4), dz: Math.sin(v * 2.4), power: 1.3 };
      continue;
    }
    if (k < 0) {
      out[v] = { drown: true, pit: k === -1 && !arena.river };
      continue;
    }
    let them = at(k, tk) || [film.all[k].x, film.all[k].z],
      dx = me[0] - them[0],
      dz = me[1] - them[1],
      len = Math.hypot(dx, dz) || 1,
      power = throwPower[film.all[k].r] ?? 0.6;
    if (len > 6) power = Math.max(power, 1.1);
    out[v] = { dx: dx / len, dz: dz / len, power };
  }
  return (film.fling = out);
}
let shake = 0,
  follow = null;
// Terrain consists of two-unit tiles centred at even x and odd z.
function surface(x, z) {
  // A grid square can straddle four tiles. Clear the tallest one.
  const left = 2 * Math.floor(x / 2),
    right = 2 * Math.ceil(x / 2);
  const back = 2 * Math.floor((z - 1) / 2) + 1,
    front = 2 * Math.ceil((z - 1) / 2) + 1;
  return Math.max(
    elevation(theme, left, back),
    elevation(theme, right, back),
    elevation(theme, left, front),
    elevation(theme, right, front),
  );
}
function idle(list, team, t, ghost) {
  for (let [u, x, z, id] of list)
    actor({ ...u, id }, x, surface(x, z) + 0.11, z, {
      team,
      yaw: (team ? -1 : 1) * 0.95,
      phase: 0,
      t: t + id * 97,
      swing: 0,
      flash: ghost,
    });
}
function effects(film, frame) {
  shake = 0;
  for (let [at, x, z, X, Z, k, kind, time = 4] of film.bursts) {
    let age = frame - at,
      u = age / time;
    if (u < 0 || u > 1) continue;
    const p = folk.put;
    if (kind === 4) {
      p(gold, X, 1 + 7 * (1 - u), Z, 1, 0.9, 1, 2);
      p(0xff8337, X + 0.64, 1 + 7 * (1 - u), Z + 0.67, 0.65, 0.23, 0.6);
      shake += u > 0.8 ? 0.3 : 0;
    } else if (kind === 5 || kind === 11) {
      let xx = x + (X - x) * u,
        zz = z + (Z - z) * u,
        arc = 1.8 + Math.hypot(X - x, Z - z) * 0.38,
        y = 1.6 * (1 - u) + 0.3 + Math.sin(u * Math.PI) * arc;
      if (kind === 11) p(0x56c8ff, xx, y, zz, 0.3, 0.3, 0.3, 2);
      else
        p(0x7b6f66, xx, y, zz, 0.34, 0.34, 0.34, 1, frame * 0.3, frame * 0.2);
      p(0x425058, xx, 0.03 + elevation(theme, xx, zz), zz, 0.2, 0.01, 0.2, 4);
    } else if (kind === 6) {
      // lightning: a jagged line that flickers
      if (Math.floor(frame) % 2 && u > 0.5) continue;
      let steps = 6,
        px = x,
        pz = z,
        py = 1.3;
      for (let j = 1; j <= steps; j++) {
        let f = j / steps,
          jit =
            j === steps
              ? 0
              : Math.sin(at * 13.7 + j * 7.1 + Math.floor(frame)) * 0.35,
          nx = x + (X - x) * f + jit,
          nz = z + (Z - z) * f - jit * 0.5,
          ny = 1.3 - 0.4 * f + Math.cos(at + j * 3.3) * 0.25,
          len = Math.hypot(nx - px, nz - pz, ny - py),
          yaw = Math.atan2(-(nz - pz), nx - px),
          tilt = Math.asin((ny - py) / (len || 1));
        p(
          j % 2 ? zap : white,
          (px + nx) / 2,
          (py + ny) / 2,
          (pz + nz) / 2,
          len,
          0.07,
          0.07,
          0,
          tilt,
          yaw,
        );
        px = nx;
        pz = nz;
        py = ny;
      }
      p(white, X, 1, Z, 0.4 * (1 - u), 0.4 * (1 - u), 0.4 * (1 - u), 1, frame);
    } else if (kind === 7 || kind === 12) {
      const wet = kind === 12,
        y = elevation(theme, X, Z);
      shake += (1 - u) * (wet ? 0.18 : 0.45);
      let r = 0.4 + 1.5 * Math.sqrt(u);
      if (!wet && u < 0.55) {
        let w = r * (1 - u) * 0.9;
        p(
          u < 0.25 ? 0xfff1a8 : 0xff8a2c,
          X,
          y + 0.45 + u * 0.6,
          Z,
          w,
          w,
          w,
          2,
          frame * 0.1,
        );
      }
      if (!wet)
        for (let j = 0; j < 4; j++) {
          let a = j * 1.57 + at,
            puff = 0.35 * Math.sin(u * Math.PI);
          p(
            j % 2 ? 0x8f8796 : 0xb3acb8,
            X + Math.cos(a) * r * 0.45,
            y + 0.5 + u * 1.8 + j * 0.15,
            Z + Math.sin(a) * r * 0.45,
            puff,
            puff,
            puff,
            2,
            a,
          );
        }
      p(wet ? 0x7fd6ff : 0x5c5560, X, y + 0.012, Z, r * 0.7, 0.006, r * 0.7, 4);
      for (let j = 0; j < 12; j++) {
        let a = j * 0.5236 + at,
          d = r * (0.8 + (j % 3) * 0.2),
          h = Math.sin(u * Math.PI) * (wet ? 1.6 : 1.2) * (1 + (j % 2));
        p(
          wet ? (j % 2 ? white : 0x56c8ff) : j % 3 ? 0xff6a2a : gold,
          X + Math.cos(a) * d,
          y + 0.2 + h,
          Z + Math.sin(a) * d,
          0.16 * (1 - u * 0.6),
          0.16 * (1 - u * 0.6),
          0.16 * (1 - u * 0.6),
          1,
          frame * 0.4 + j,
        );
      }
    } else if (kind === 8 || kind === 9 || kind === 10) {
      // shock rings for leap landings, charge impacts and whirlwinds
      const y = elevation(theme, x, z),
        r = kind === 10 ? 1.15 : 0.4 + (kind === 9 ? 2.2 : 1.8) * u,
        n = kind === 10 ? 10 : 16;
      if (kind === 9) shake += (1 - u) * 0.35;
      for (let j = 0; j < n; j++) {
        let a = (j / n) * Math.PI * 2 + (kind === 10 ? -u * 6 : 0);
        p(
          kind === 9 ? (j % 2 ? gold : white) : kind === 10 ? white : 0xf2e6c9,
          x + Math.cos(a) * r,
          y + (kind === 10 ? 0.9 : 0.12),
          z + Math.sin(a) * r,
          0.15 * (1 - u),
          (kind === 10 ? 0.06 : 0.15) * (1 - u) + 0.01,
          0.15 * (1 - u) + (kind === 10 ? 0.25 : 0),
          kind === 10 ? 0 : 1,
          0,
          -a,
        );
      }
      if (kind === 9)
        for (let j = 0; j < 6; j++) {
          let a = j * 1.047 + at;
          p(
            gold,
            X + Math.cos(a) * 0.6 * u,
            1.2 + u * 0.4,
            Z + Math.sin(a) * 0.6 * u,
            0.14,
            0.5 * (1 - u),
            0.14,
            3,
            0,
            -a,
            Math.PI / 2,
          );
        }
    } else if (kind >= 14) {
      fancy(kind, at, x, z, X, Z, u, age, frame);
    } else {
      let xx = x + (X - x) * u,
        zz = z + (Z - z) * u;
      p(
        kind === 3 ? 0x69ff9e : kind === 2 ? gold : colors[k],
        xx,
        1.1 + Math.sin(u * Math.PI) + elevation(theme, xx, zz),
        zz,
        0.15,
        0.15,
        0.15,
        1,
      );
    }
  }
  shake = Math.min(0.7, shake);
}
// Effects for the Mythic and Playground powers and for map hazards.
function fancy(kind, at, x, z, X, Z, u, age, frame) {
  const p = folk.put,
    g = glass.put,
    y0 = elevation(theme, x, z),
    lerp = (a, b) => a + (b - a) * u;
  if (kind === 14) {
    // ice bolt with a frosty trail
    let xx = lerp(x, X),
      zz = lerp(z, Z),
      yaw = Math.atan2(-(Z - z), X - x);
    p(ice, xx, 1.1 + y0, zz, 0.12, 0.42, 0.12, 3, -Math.PI / 2, yaw);
    for (let j = 1; j < 4; j++) {
      let q = Math.max(0, u - j * 0.08);
      p(
        white,
        lerp(x, X) - (X - x) * j * 0.08,
        1.1 + y0,
        lerp(z, Z) - (Z - z) * j * 0.08,
        0.07 * (1 - j / 4),
        0.07 * (1 - j / 4),
        0.07 * (1 - j / 4),
        1,
        frame + j,
      );
    }
    if (u > 0.85)
      for (let j = 0; j < 6; j++)
        p(
          ice,
          X + Math.cos(j) * 0.4,
          0.2,
          Z + Math.sin(j) * 0.4,
          0.08,
          0.3,
          0.08,
          3,
        );
  } else if (kind === 15) {
    // shield blessing: a golden beam that swells into a bubble
    for (let j = 0; j < 6; j++) {
      let f = j / 6;
      p(
        gold,
        x + (X - x) * f,
        1.2 + Math.sin(f * Math.PI) * 0.6,
        z + (Z - z) * f,
        0.08,
        0.08,
        0.08,
        2,
      );
    }
    g(0x7fe8ff, X, 0.9, Z, 0.4 + u * 0.6, 0.4 + u * 0.7, 0.4 + u * 0.6, 2);
  } else if (kind === 16) {
    // blink: purple smoke ring and sparks
    for (let j = 0; j < 10; j++) {
      let a = j * 0.628 + at,
        r = 0.2 + u * 0.8;
      p(
        j % 2 ? 0xb071ff : 0x4b1c7a,
        x + Math.cos(a) * r,
        0.3 + u * 1.2 + (j % 3) * 0.2,
        z + Math.sin(a) * r,
        0.2 * (1 - u),
        0.2 * (1 - u),
        0.2 * (1 - u),
        2,
      );
    }
    g(
      0xb071ff,
      x,
      0.8,
      z,
      0.6 * (1 - u) + 0.1,
      1.2 * (1 - u) + 0.1,
      0.6 * (1 - u) + 0.1,
      4,
    );
  } else if (kind === 17) {
    // yo-yo flies out on its string and back
    let f = u < 0.5 ? u * 2 : 2 - u * 2,
      xx = x + (X - x) * f,
      zz = z + (Z - z) * f,
      len = Math.hypot(xx - x, zz - z),
      yaw = Math.atan2(-(zz - z), xx - x);
    if (len > 0.05)
      p(white, (x + xx) / 2, 0.95, (z + zz) / 2, len, 0.02, 0.02, 0, 0, yaw);
    p(0xff5fa2, xx, 0.95, zz, 0.16, 0.16, 0.06, 4, 0, yaw, Math.PI / 2);
    p(gold, xx, 0.95, zz, 0.17, 0.17, 0.17, 5, frame, yaw);
  } else if (kind === 18) {
    // sugar rage burst
    for (let j = 0; j < 12; j++) {
      let a = j * 0.5236,
        r = 0.4 + u * 1.4;
      p(
        [0xff5fa2, 0x7de3ff, 0xffe066][j % 3],
        x + Math.cos(a) * r,
        1 + Math.sin(u * Math.PI) * 0.8,
        z + Math.sin(a) * r,
        0.12,
        0.12,
        0.12,
        0,
        frame,
        a,
      );
    }
  } else if (kind === 19) {
    // stink bomb lob
    let xx = lerp(x, X),
      zz = lerp(z, Z);
    p(
      0x6bbf3a,
      xx,
      0.9 + Math.sin(u * Math.PI) * 1.8,
      zz,
      0.2,
      0.2,
      0.2,
      2,
      frame,
    );
  } else if (kind === 24) {
    // lingering poison cloud
    if (age < 5) return;
    let fade = Math.min(1, (age - 5) / 6) * Math.min(1, (65 - age) / 10);
    for (let j = 0; j < 5; j++) {
      let a = j * 1.256 + frame * 0.03,
        r = 0.7 + 0.25 * Math.sin(frame * 0.05 + j);
      g(
        j % 2 ? 0x8ddc4e : 0x5fae2e,
        x + Math.cos(a) * r * 0.8,
        0.35 + (j % 3) * 0.25,
        z + Math.sin(a) * r * 0.8,
        r * fade,
        r * 0.7 * fade,
        r * fade,
        2,
      );
    }
    if (Math.floor(frame) % 3 === 0)
      p(
        0xb6ff7a,
        x + Math.sin(frame) * 0.8,
        0.3 + (frame % 10) * 0.12,
        z + Math.cos(frame) * 0.8,
        0.06,
        0.06,
        0.06,
        1,
      );
  } else if (kind === 20) {
    // stone giant stomp: cracked ring and flying rocks
    shake += (1 - u) * 0.5;
    for (let j = 0; j < 14; j++) {
      let a = (j / 14) * Math.PI * 2,
        r = 0.5 + u * 2.6;
      p(
        stone,
        x + Math.cos(a) * r,
        y0 + 0.1 + Math.sin(u * Math.PI) * 0.9 * ((j % 3) / 2 + 0.3),
        z + Math.sin(a) * r,
        0.2 * (1 - u * 0.5),
        0.18 * (1 - u * 0.5),
        0.2 * (1 - u * 0.5),
        7,
        frame * 0.2 + j,
      );
    }
    p(0x5c5560, x, y0 + 0.012, z, 0.8 + u * 2, 0.006, 0.8 + u * 2, 4);
  } else if (kind === 21) {
    // whistle: expanding sound rings
    for (let j = 0; j < 3; j++) {
      let q = (u + j * 0.25) % 1,
        r = 0.4 + q * 3.4;
      p(j % 2 ? 0xff7a2f : white, x, 1.25, z, r, 1 - q, r, 5);
    }
  } else if (kind === 22) {
    // storm warning: a glowing target ring that tightens
    let r = 1.7 - u * 0.9;
    p(gold, x, y0 + 0.04, z, r, 0.25, r, 5);
    if (Math.floor(frame) % 2)
      p(white, x, y0 + 0.03, z, r * 0.6, 0.02, r * 0.6, 4);
  } else if (kind === 23) {
    // lightning bolt from the sky
    shake += (1 - u) * 0.6;
    let px = x,
      pz = z,
      py = 12;
    for (let j = 1; j <= 7; j++) {
      let ny = 12 - (12 * j) / 7,
        nx = x + (j === 7 ? 0 : Math.sin(at * 3.1 + j * 2.3) * 0.5),
        nz = z + (j === 7 ? 0 : Math.cos(at * 1.7 + j * 1.9) * 0.4),
        len = Math.hypot(nx - px, ny - py, nz - pz);
      tmpV.set(nx - px, ny - py, nz - pz).normalize();
      p(
        u < 0.5 ? white : 0xd6f6ff,
        (px + nx) / 2,
        (py + ny) / 2,
        (pz + nz) / 2,
        0.14 * (1 - u * 0.6),
        len,
        0.14 * (1 - u * 0.6),
        0,
        Math.atan2(-tmpV.x, tmpV.y),
        0,
        Math.atan2(tmpV.z, tmpV.y),
      );
      px = nx;
      py = ny;
      pz = nz;
    }
    p(0x3b3340, x, y0 + 0.012, z, 1.3, 0.006, 1.3, 4);
    for (let j = 0; j < 8; j++) {
      let a = j * 0.785;
      p(
        gold,
        x + Math.cos(a) * u * 1.6,
        y0 + 0.2 + Math.sin(u * Math.PI),
        z + Math.sin(a) * u * 1.6,
        0.1,
        0.1,
        0.1,
        1,
      );
    }
  }
}
const tmpV = new T.Vector3();
// Weather: deterministic particles that drift with time, drawn every frame.
function weather(t) {
  const p = folk.put,
    k = theme;
  if (k === 15)
    for (let j = 0; j < 140; j++) {
      let x = ((j * 7.31) % 32) - 16 + Math.sin(t * 0.0006 + j) * 0.6,
        z = ((j * 3.77) % 18) - 9,
        y = 9 - ((t * 0.0012 + j * 0.37) % 9);
      p(white, x, y, z, 0.07, 0.07, 0.07, 1, j);
    }
  if (
    k === 17 ||
    k === 19 ||
    (active === "play" && k < 15 && t > 13500 && t < 23500 && quality === 1)
  )
    for (let j = 0; j < 170; j++) {
      let x = ((j * 7.31) % 32) - 16,
        z = ((j * 3.77) % 18) - 9,
        y = 10 - ((t * 0.012 + j * 0.53) % 10);
      p(0xa9d8ff, x + y * 0.05, y, z, 0.025, 0.45, 0.025, 0, 0.1);
    }
  if (k === 16)
    for (let j = 0; j < 90; j++) {
      let x = ((j * 7.31) % 30) - 15,
        z = ((j * 3.77) % 16) - 8,
        y = (t * 0.0015 + j * 0.29) % 6,
        f = 1 - y / 6;
      p(
        j % 3 ? 0xff7a2f : gold,
        x + Math.sin(t * 0.002 + j) * 0.3,
        y,
        z,
        0.07 * f,
        0.07 * f,
        0.07 * f,
        1,
        j,
      );
    }
  if (k === 20)
    for (let j = 0; j < 40; j++) {
      let glow = Math.max(0, Math.sin(t * 0.003 + j * 1.7));
      if (glow < 0.2) continue;
      p(
        0xeaff6b,
        ((j * 7.31) % 28) - 14 + Math.sin(t * 0.0007 + j) * 0.8,
        0.6 + ((j * 1.3) % 2.4) + Math.sin(t * 0.001 + j) * 0.3,
        ((j * 3.77) % 15) - 7.5,
        0.06 * glow,
        0.06 * glow,
        0.06 * glow,
        2,
      );
    }
  if (k === 18)
    for (let j = 0; j < 30; j++) {
      let x = ((t * 0.006 * (j % 2 ? 1 : -1) + j * 3.1) % 34) - 17,
        z = ((j * 5.3) % 18) - 9;
      p(white, x, 0.5 + ((j * 0.7) % 3), z, 0.9, 0.015, 0.015);
    }
  if (k === 21)
    for (let j = 0; j < 30; j++) {
      let tw = 0.5 + 0.5 * Math.sin(t * 0.004 + j);
      p(
        white,
        ((j * 7.31) % 36) - 18,
        7 + ((j * 1.7) % 4),
        -10 - ((j * 2.3) % 5),
        0.06 * tw,
        0.06 * tw,
        0.06 * tw,
        1,
      );
    }
}
let damageKey = "",
  lighting = -1;
function extras13(f, t) {
  let p = folk.put,
    j = theme - 22;
  if (mode === 5 || mode === 13) {
    let r = mode === 5 ? 3 : ring(ringStart(theme, large), t);
    for (let i = 0; i < 72; i++) {
      let x = r * Math.cos((i * Math.PI) / 36),
        z = r * Math.sin((i * Math.PI) / 36);
      p(
        mode === 5 ? gold : 0xff4b42,
        x,
        elevation(theme, x, z) + 0.1,
        z,
        0.18,
        0.15,
        0.18,
        1,
      );
    }
  }
  if (mode === 10)
    for (let { x, z, side } of f.timeline.slice(
      Math.max(0, Math.floor(t - 1) * 2),
      Math.floor(t) * 2,
    ))
      for (let i = -1; i <= 1; i++)
        actor({ ...units[28], id: i + 2 }, x + i * 0.65, 0.1, z, {
          team: side > 0 ? 0 : 1,
          t: t * 100,
          move: true,
          phase: t,
          yaw: side > 0 ? 3 : 0,
          flash: true,
        });
  if (quality === 1)
    for (let i = 0; i < 26; i++) {
      let x = ((i - 13) * cols) / 14,
        y = 0.62 + Math.abs(Math.sin(t * 0.36 + i)) * 0.27;
      p(i < 13 ? blue : red, x, y, -depth(large) - 1, 0.38, 0.56, 0.36, 8);
      p(cream, x, y + 0.42, -depth(large) - 1, 0.24, 0.26, 0.24, 2);
      for (let d of [-1, 1])
        p(
          gold,
          x + d * 0.26,
          y + 0.32,
          -depth(large) - 1,
          0.1,
          0.45,
          0.1,
          0,
          d * Math.sin(t + i),
        );
    }
  if (j < 0) return;
  if (j === 0) {
    for (let x of [-1, 1]) p(red, x, 1.85, 0, 0.13, 3.7, 0.17);
    p(gold, 0, 3.6, 0, 2.2, 0.16, 0.17);
    let a = Math.sin(t * 0.15) * 1.2;
    for (let x of [-0.52, 0.52])
      p(
        ink,
        x,
        3.6 - 1.55 * Math.cos(a),
        1.55 * Math.sin(a),
        0.05,
        3.1,
        0.05,
        0,
        0,
        0,
        -a,
      );
    p(
      blue,
      0,
      3.6 - 3.1 * Math.cos(a),
      3.1 * Math.sin(a),
      1.3,
      0.17,
      0.6,
      0,
      0,
      0,
      -a,
    );
  }
  if (j === 1)
    for (let i = -10; i <= 10; i++)
      for (let d of [-1, 1])
        p(
          i % 2 ? 0x344765 : 0x546888,
          d,
          0.15 + Math.max(0, 4 - Math.abs(i * 0.5)) * 0.13,
          i * 0.5 + d * ((t * 0.12) % 0.5),
          1.85,
          0.16,
          0.49,
        );
  if (j === 2) {
    let q = Math.min(1, Math.max(0, (t - 120) / 9));
    for (let i = -4; i <= 4; i++)
      p(
        i % 2 ? 0xcd7043 : 0xe29867,
        i,
        0.52 - q * 0.42,
        0,
        0.99,
        0.12,
        7,
        0,
        q * Math.sin(i),
      );
    for (let i = -2; i <= 2; i++)
      p(
        0xe59448,
        i * 1.5,
        0.94 + Math.sin(q * 3.14) * 2,
        -3 + q * 7,
        0.58,
        0.7,
        0.6,
        8,
        q * 6,
      );
  }
  if (j === 4)
    for (let i = -cols; i <= cols; i++)
      p(
        0x50ccee,
        i,
        0.39,
        depth(large) + 1 - (t % 80) * (large ? 0.49 : 0.28),
        1.1,
        0.8,
        1.2,
        8,
      );
  if (j === 5)
    for (let x of [-3, 3]) {
      p(cream, x, 1, -4, 1.2, 2, 1.2, 4);
      p(0x573522, x, 2, -4, 1.12, 0.09, 1.12, 4);
      p(cream, x + 1, 1, -4, 0.78, 0.78, 0.15, 5);
    }
  if (j === 6)
    for (let i of [-1, 1])
      p(
        0x906339,
        i,
        1.1,
        0,
        0.4,
        4,
        0.4,
        4,
        Math.min(1, (t % 65) / 9) * 1.5 * i,
      );
  if (j === 7 || j === 11)
    for (let i = 0; i < (j === 7 ? 5 : 1); i++) {
      let z = crossing(t, large),
        x = (i - 2) * 0.8;
      if (j === 7)
        actor({ ...units[10], id: i }, x, 0.08, z, {
          team: i % 2,
          move: true,
          phase: t,
          t: t * 100,
        });
      else {
        p(red, 0, 0.49, z, 2.1, 0.8, 3, 8);
        p(ink, 0, 1, z, 1.8, 0.6, 1.8, 8);
        for (let x of [-1, 1])
          for (let v of [-1, 1])
            p(ink, x, 0.4, z + v, 0.41, 0.33, 0.41, 4, 1.57);
      }
    }
  if (j === 8 && t < 106)
    for (let i = -3; i <= 3; i++)
      p(
        0x966037,
        0,
        1.45 + Math.max(0, t - 100) * 0.65,
        i * 0.45,
        0.35,
        3,
        0.39,
      );
  if (j === 9)
    for (let i of [-1, 1]) {
      p(
        0x292943,
        i * (large ? 6.6 : 4),
        0.07,
        i * (large ? 3.3 : 2),
        1.55,
        0.09,
        1.55,
        4,
      );
      p(
        0x23deda,
        i * (large ? 6.6 : 4),
        0.17,
        i * (large ? 3.3 : 2),
        1.19,
        0.1,
        1.19,
        4,
      );
    }
  if (j === 10)
    for (let i = 0; i < 2 * cols; i++)
      p(
        i % 2 ? ink : 0x666b84,
        ((i + t * 0.15) % (cols * 2)) - cols,
        0.05,
        0,
        0.97,
        0.12,
        4,
      );
}

function scenery(f, t, opts, rows) {
  const extent = depth(large) + 1;
  if (arena.river) {
    for (let i = 0; i < (quality === 1 ? 15 : 6); i++) {
      const x = Math.sin(i * 4.1) * 0.88,
        phase = (t * 0.086 + i * 0.37) % 1;
      folk.put(
        theme === 4 ? 0xff9a32 : 0x5dbaec,
        x,
        -0.42 - phase * 1.4,
        extent + 0.18 * phase,
        0.095,
        0.7,
        0.14,
        4,
      );
      folk.put(
        cream,
        x,
        -0.25,
        extent - ((i * 4 + t * 0.12) % (extent * 2)),
        0.1,
        0.02,
        0.28,
        2,
      );
      folk.put(
        white,
        x,
        -2.1 + phase * 0.14,
        extent + 0.18,
        0.17,
        0.11,
        0.21,
        2,
      );
    }
  }
  if (quality === 1)
    for (let i = 0; i < 36; i++) {
      let x = ((i * 7.91) % (2 * cols)) - cols,
        z = ((i * 3.33) % (extent * 2)) - extent;
      if (arena.river && Math.abs(x) < 1.5) continue;
      folk.put(
        0x789e43,
        x,
        surface(x, z) + 0.12,
        z,
        0.06,
        0.35,
        0.08,
        3,
        0.4 * Math.sin(t * 0.24 + x),
      );
    }
  if (quality === 1 && foliage.length) {
    const buffer = land.collection[3].instanceMatrix;
    for (const [slot, x, h] of foliage)
      buffer.array[slot] =
        x + Math.sin(t * 0.18 + x * 0.46) * h * (arena.wind ? 0.092 : 0.036);
    buffer.clearUpdateRanges();
    buffer.addUpdateRange(0, land.collection[3].count * 16);
    buffer.needsUpdate = true;
  }
  extras13(f, t);
  let p = folk.put,
    wave = t * 0.28;
  let wreck = f.wreck.filter((e) => e.tick <= t),
    broken = f.broken.filter((e) => e.tick <= t),
    key = 100 * wreck.length + broken.length;
  if (key !== damageKey) {
    let save = [pan, tilt, zoom, focus];
    ground(theme, "play", side, mode, large, wreck, broken, relief);
    [pan, tilt, zoom, focus] = save;
    damageKey = key;
  }
  for (const e of wreck) {
    const age = t - e.tick;
    folk.put(
      0x674a55,
      e.x,
      elevation(theme, e.x, e.z) + 0.04,
      e.z,
      0.93,
      0.032,
      0.86,
      4,
    );
    if (age < 8)
      folk.put(
        0xffce77,
        e.x,
        0.16,
        e.z,
        0.3 + age * 0.19,
        0.025,
        0.3 + age * 0.19,
        5,
      );
  }
  if (opts.light !== lighting) {
    lighting = opts.light;
    let mood = skies[theme];
    document.body.style.background = [
      mood?.[0] || "",
      "linear-gradient(#5b3d86,#ff8c66,#ffda85)",
      "radial-gradient(ellipse at bottom,#475d9b,#0a102b)",
    ][lighting];
    sun.color.set([mood?.[1] || 0xffebc8, 0xff915a, 0x99cbff][lighting]);
    sun.intensity = [mood?.[2] || 2.2, 2.5, 1.25][lighting];
    if (!lighting && !mood)
      sun.color.setHSL(((theme * 43 + 25) % 360) / 360, 0.76, 0.91);
    scene.children[0].intensity = [1.9, 1.5, 0.92][lighting];
  }
  for (let e of [...wreck, ...broken])
    for (let j = 0; j < 13; j++) {
      let q = Math.min(1, (t - e.tick) / 9),
        r = j * 0.14 * q;
      p(
        j % 2 ? 0xaa6543 : 0xffcd80,
        (e.x || 0) + Math.cos(j * 4) * r,
        0.15 + Math.sin(q * Math.PI) * (1 + (j % 3)),
        e.z + Math.sin(j * 4) * r,
        0.16,
        0.12,
        0.21,
        7,
        q * j,
      );
    }
  for (let k of [-1, 1])
    for (let j = 0; j < 9; j++) {
      p(
        colors[+(k > 0)],
        k * (cols + 1 + j * 0.19),
        2.35,
        Math.sin(wave - j * 0.55) * 0.22,
        0.21,
        1.22,
        0.06,
      );
      if (j === 4)
        p(
          gold,
          k * (cols + 1 + j * 0.19),
          2.35,
          Math.sin(wave - j * 0.55) * 0.22 + 0.05,
          0.34,
          0.34,
          0.08,
          0,
          0.78,
        );
    }
  if (quality === 1) {
    for (let j = 0; j < 46; j++) {
      let x = ((j * 7.87) % (2 * cols + 1)) - cols - 0.5,
        z = (j % 2 ? 1 : -1) * (depth(large) + 0.66);
      p(
        0x749447,
        x,
        0.16,
        z,
        0.09,
        0.33,
        0.1,
        3,
        Math.sin(j + wave * 0.45) * 0.4,
      );
      if (arena.river)
        p(
          0xb0f5fa,
          Math.sin(j * 42) * 0.96,
          -0.22,
          ((j * 0.97 + t * 0.06) % (2 * depth(large) + 2)) - depth(large) - 1,
          0.16,
          0.025,
          0.055,
        );
      if (j < 14 && theme !== 21 && theme !== 16)
        p(
          0x639758,
          x + Math.sin(wave * 0.4 + j) * 0.08,
          1.95,
          -8.5,
          0.22,
          0.41,
          0.22,
          1,
          wave * 0.4 + j,
        );
    }
    for (let [at, , , x, z, , k] of f.bursts)
      if (t >= at && t - at < 42 && [7, 8, 9, 23].includes(k))
        p(0x604538, x, elevation(theme, x, z) + 0.027, z, 0.65, 0.019, 0.65, 4);
    for (let n of [4, 8, 12])
      f.frames[Math.floor((t - n) / 2)]?.forEach(
        ([x, z, hp, , , , face], j) => {
          if (hp && j % 2 === 0 && rows[j]?.[0] !== x)
            p(
              0x887456,
              x,
              elevation(theme, x, z) + 0.022,
              z,
              0.087,
              0.018,
              0.17,
              0,
              0,
              face,
            );
        },
      );
  }
  for (let e of f.show) {
    let age = t - e.tick;
    if (age < 0 || age > 42 || e.kind < 0 || e.kind === undefined) continue;
    let x = e.x,
      z = e.z,
      q = age / 24;
    if (e.kind === 0)
      for (let j = 0; j < 48; j++) {
        let r = 0.25 + j * 0.038,
          a = wave * 2 + j * 0.93;
        p(
          j % 3 ? 0xc4d8e3 : 0x7881a9,
          x + r * Math.sin(a),
          j * 0.09,
          z + r * Math.cos(a),
          0.34,
          0.17,
          0.33,
          1,
          a,
        );
      }
    if (e.kind === 1) {
      x += age * 1.4 - 3;
      p(gold, x, 0.85, z, 4, 1.4, 1.65, 8);
      for (let i = -1; i <= 1; i++) p(ink, x + i, 1.1, z, 0.77, 0.54, 1.69);
      for (let i of [-1, 1])
        p(ink, x + i, 0.39, z, 0.48, 1.86, 0.48, 4, 0, 0, 1.57);
    }
    if (e.kind === 2)
      for (let j = 0; j < 38; j++)
        p(
          j % 2 ? gold : 0xff4932,
          x + Math.sin(j) * q * 4,
          6 * q * (1 - q) + (j % 3) * 0.4,
          z + Math.cos(j) * q * 4,
          0.22,
          0.22,
          0.22,
          1,
          wave,
        );
    if (e.kind === 3 && quality === 1)
      for (let j = 0; j < 104; j++) {
        let cx = ((j * 5.73 + age * 0.54) % 30) - 15,
          cz = ((j * 4.57) % 15) - 7.5,
          cy = 0.19 + Math.abs(Math.sin(age + j)) * 0.18;
        p(white, cx, cy, cz, 0.19, 0.18, 0.16, 2);
        p(red, cx + 0.08, cy + 0.17, cz, 0.062, 0.068, 0.062, 1);
        p(gold, cx + 0.18, cy + 0.04, cz, 0.07, 0.05, 0.05, 1);
      }
    if (e.kind === 4)
      for (let j = -cols; j <= cols; j++)
        p(
          0x53caef,
          j,
          0.38 + 0.27 * Math.sin(wave + j),
          age * (large ? 1.29 : 0.74) - depth(large) - 1,
          1.12,
          1.1,
          1.43,
          8,
        );
    if (e.kind === 5) {
      p(0x8af9fd, x, 4.5, z, 1.3, 0.65, 1.3, 2);
      p(ink, x, 4, z, 1.8, 0.3, 1.8, 2);
      glass.put(0x9dfcb2, x, 2, z, 1.6, 4, 1.6, 3);
    }
    if (e.kind === 8)
      p(0xffb838, x, elevation(theme, x, z) + 0.045, z, 1.7, 0.025, 1.7, 4);
    if ((e.kind === 6 || e.kind === 7) && age < 15)
      for (let j = 0; j < 24; j++)
        p(
          gold,
          x + q * 9 * Math.sin((j * 6.283) / 24),
          1,
          z + q * 9 * Math.cos((j * 6.283) / 24),
          0.12,
          0.12,
          0.12,
          2,
        );
  }
}

// Snapshot the same terrain used for play while the lobby dialog is open.
export function previewMap(id, target) {
  ground(id, "preview", 0, 0, true, [], [], true);
  characters.start();
  characters.flush();
  folk.clear();
  glass.clear();
  const ratio = target.width / target.height,
    w = Math.max(cols + 3, 11 * ratio);
  const cam = new T.OrthographicCamera(-w, w, w / ratio, -w / ratio, 0.1, 160);
  cam.position.set(0, 38, 42);
  cam.lookAt(0, 0, 0);
  renderer.setSize(target.width, target.height, false);
  renderer.shadowMap.enabled = false;
  renderer.render(scene, cam);
  target.getContext("2d").drawImage(canvas, 0, 0);
  ground(0, "home");
  draw(performance.now(), null, null, 0);
}
export function draw(t, army, film, frame, opts = {}) {
  characters.start();
  modelLevel =
    quality < 0.5
      ? 0
      : quality < 1
        ? 1
        : active === "play" && film?.all.length > 75
          ? zoom > 1.75
            ? 1
            : 0
          : active === "home" || zoom > 1.75
            ? 2
            : 1;
  folk.clear();
  glass.clear();
  shake = 0;
  if (active === "home") {
    focus = [0, 0];
    tilt = 0.29;
    pan = 0.045 * Math.sin(t * 0.0005);
    focus[1] = -3.85;
    for (let i of [-1, 1]) {
      actor(
        { ...units[(opts.homePair || [2, 77])[i < 0 ? 0 : 1]], id: i },
        i * 2.02,
        i < 0 ? 0.04 : 0.08 + 0.12 * Math.sin(t * 0.002),
        0,
        {
          team: i < 0 ? 0 : 1,
          yaw: -i * 0.53 + 0.09 * Math.sin(t * 0.001),
          phase: t * 0.002,
          swing: Math.max(0, Math.sin(t * 0.002 + i)) ** 4,
          size:
            opts.homePair?.[0] === 2
              ? i < 0
                ? 1.55
                : 2.05
              : 1.84 / units[opts.homePair?.[i < 0 ? 0 : 1] ?? 2].size,
          t,
        },
      );
    }
  } else if (active === "deploy") {
    for (let { army: a, team } of opts.teams || [{ army, team: side }]) {
      let list = a.list.map(([n, x, z], id) => [
        { ...spec(a, n), squad: a.squads?.[id] },
        x * (team ? 1 : -1),
        z,
        id + team * 100,
      ]);
      if (mode === 2 || mode === 6 || (mode === 12 && !team))
        list.push([
          mode === 6
            ? { ...units[2], leader: true }
            : { r: 13, f: 15, size: 1.5, id: 0 },
          (team ? 1 : -1) * cols,
          0,
          900 + team,
        ]);
      idle(list, team, t, false);
    }
    if (opts.box) {
      let [[x, z], [X, Z]] = opts.box;
      for (let a = Math.min(x, X); a <= Math.max(x, X); a++)
        for (let b = Math.min(z, Z); b <= Math.max(z, Z); b++)
          if (Math.abs(a) <= cols && Math.abs(b) <= rows)
            folk.put(gold, a, surface(a, b) + 0.14, b, 0.93, 0.04, 0.93);
    }
    if (opts.hover) {
      let [x, z] = opts.hover;
      folk.put(gold, x, surface(x, z) + 0.145, z, 0.94, 0.06, 0.94);
      if (opts.ghost && !opts.taken)
        idle(
          [[opts.ghost, x, z, 999]],
          opts.side ?? side,
          t,
          Math.floor(t / 300) % 2 === 0,
        );
      if (opts.ghost?.speed && !opts.taken && ![1, 8].includes(opts.order)) {
        const lane =
          opts.order === 2 ? -rows + 1 : opts.order === 3 ? rows - 1 : z;
        const end = arena.river
          ? arena.lanes.reduce((a, b) =>
              Math.abs(lane - b) < Math.abs(lane - a) ? b : a,
            )
          : lane;
        for (let j = 1; j < 17; j++) {
          const X = x * (1 - j / 17),
            Z = z + ((end - z) * j) / 17;
          folk.put(gold, X, surface(X, Z) + 0.18, Z, 0.109, 0.05, 0.109, 2);
        }
      }
      if (opts.reach)
        for (let j = 0; j < 36; j++) {
          let a = (j * Math.PI) / 18 + t * 0.0004;
          folk.put(
            cream,
            x + opts.reach * Math.cos(a),
            0.35 +
              surface(
                x + opts.reach * Math.cos(a),
                z + opts.reach * Math.sin(a),
              ),
            z + opts.reach * Math.sin(a),
            0.064,
            0.064,
            0.064,
            1,
          );
        }
    }
  } else if (film) {
    let seq = frame >= film.result.tick ? film.frames.length - 1 : frame / 2,
      i = Math.min(film.frames.length - 1, Math.floor(seq)),
      rows = film.frames[i],
      next = film.frames[i + 1] || rows,
      f = seq - i,
      fling = flings(film);
    latest = rows;
    t = frame * 100;
    scenery(film, frame, opts, rows);
    rows.forEach(([x, z, hp, dir, hit, strike, face, air, act], id) => {
      let u = film.all[id],
        b = next[id] || rows[id];
      x += (b[0] - x) * f;
      z += (b[1] - z) * f;
      air += (b[7] - air) * f;
      face += turn(face, b[6]) * f;
      let toss = u.throws?.find(
        (o) => frame >= o.tick - 4 && frame < o.tick + 2,
      );
      if (toss && rows[toss.k]) {
        let [gx, gz, , , , , heading] = rows[toss.k],
          q = Math.min(
            1,
            (frame - toss.tick + 4) / 3,
            (toss.tick + 2 - frame) / 2,
          );
        x += (gx + Math.sin(heading) * 0.7 - x) * q;
        z += (gz + Math.cos(heading) * 0.7 - z) * q;
        air += q * 1.15 * film.all[toss.k].size;
      }
      let ground = elevation(theme, x, z),
        moving = b[0] !== rows[id][0] || b[1] !== rows[id][1],
        hitPulse = Math.max(0, 1 - (frame - hit) / 3),
        swing = Math.max(0, 1 - (frame - strike) / (u.r === 18 ? 10 : 4)),
        speed =
          u.speed *
          (act & 2 ? 2.4 : 1) *
          (act & 16 ? 0.4 : 1) *
          (act & 4 ? 1.5 : 1);
      if (!hp) {
        let gone = Math.max(0, frame - (u.dead ?? frame)),
          info = fling[id];
        if (u.r === 21) return; // blew itself up
        if ((u.r >= 8 && u.r < 16) || info?.drown) {
          // buildings crumble, drowned units sink
          if (!info?.drown) {
            const q = Math.min(gone / 10, 1);
            for (let j = 0; j < (quality === 1 ? 9 : 3); j++) {
              const r = q * (0.43 + j * 0.12),
                a = j * 2.4 + id;
              folk.put(
                j % 2 ? 0x977456 : colors[u.i],
                x + Math.cos(a) * r,
                ground + 0.1 + Math.sin(q * Math.PI) * (1 + j * 0.11),
                z + Math.sin(a) * r,
                0.26,
                0.21,
                0.22,
                7,
                a * q,
                6 * q,
              );
            }
          }
          if (gone > 10) return;
          if (info?.pit) {
            // knocked off the cliff: tumble outwards and drop out of sight
            if (gone > 16) return;
            let out = Math.sign(z) || 1;
            actor(u, x, ground - gone * gone * 0.05, z + out * gone * 0.08, {
              team: u.i,
              yaw: face,
              pitch: gone * 0.4,
              roll: gone * 0.2,
              t,
              air: 1,
              hit: 1,
            });
            return;
          }
          actor(u, x, ground + 0.08 - gone * 0.14, z, {
            team: u.i,
            yaw: face,
            pitch: info?.drown ? 0.4 : 0,
            size: 1 - gone * 0.06,
            t,
            corpse: true,
          });
          return;
        }
        let d = Math.min(1, gone / 12),
          e = 1 - (1 - d) ** 2,
          power = info?.power ?? 0.6,
          dx = info?.dx ?? -Math.sin(face),
          dz = info?.dz ?? -Math.cos(face),
          spins = power > 1.25 ? Math.PI * 2 : 0;
        let slope = elevation(theme, x, z);
        if (slope > 0.1) {
          z += Math.sign(z - 3 || 1) * slope * 2 * d;
          spins += 6;
        }
        x += dx * power * 1.9 * e;
        z += dz * power * 1.9 * e;
        let y =
          elevation(theme, x, z) +
          Math.sin(Math.min(1, gone / 10) * Math.PI) * power * 1.5 +
          Math.max(0, 1 - Math.abs(gone - 12) / 2) * power * 0.22;
        folk.put(
          0x425058,
          x,
          elevation(theme, x, z) + 0.025,
          z,
          0.42 * u.size,
          0.018,
          0.33 * u.size,
          4,
        );
        actor(u, x, y + 0.08 + 0.2 * e * u.size, z, {
          team: u.i,
          yaw: Math.atan2(-dx, -dz),
          pitch: -(Math.PI / 2 + spins) * e,
          roll: Math.sin(id * 1.7) * 0.5 * e,
          air: d < 1 ? 1 : 0,
          t: d < 1 ? t : 0,
          corpse: d >= 1,
          joints: fallPose(u, gone, power),
          hit: 1,
        });
        return;
      }
      let party =
        u.cheers?.some((tk) => frame >= tk && frame < tk + 9) ||
        (frame > film.result.tick - 6 && film.result.winner === u.i);
      if (!party && hp < u.max * 0.22 && u.speed) {
        swing = 0.65 + 0.3 * Math.sin(frame + id);
        face += 0.28 * Math.sin(frame * 1.7);
      }
      if (party) swing = 0.85 + 0.15 * Math.cos(frame);
      const stride = frame * speed * 0.62 + id,
        leap =
          u.name === "Kangaroo" && moving
            ? Math.abs(Math.sin(stride * 0.47))
            : 0;
      const flying =
        u.name === "Dragon" ? 1.16 + 0.19 * Math.sin(frame * 0.34 + id) : 0;
      const charging = u.name === "Mammoth" && moving;
      let lift = Math.max(0, air) + flying + leap * 0.69;
      if (hitPulse > 0.1 && quality === 1)
        for (let j = 0; j < 4; j++) {
          const q = 1 - hitPulse,
            a = id + j * 1.57;
          folk.put(
            gold,
            x + q * Math.cos(a),
            ground + lift + 0.6 + q * (1 + j * 0.2),
            z + q * Math.sin(a),
            0.045,
            0.19 * hitPulse,
            0.045,
            0,
            a,
            q,
            a,
          );
        }
      folk.put(
        0x425058,
        x,
        ground + 0.025,
        z,
        (0.33 * u.size * (u.r === 17 || u.r === 18 ? 1.8 : 1)) /
          (1 + lift * 0.4),
        0.018,
        (0.29 * u.size * (u.r === 17 || u.r === 18 ? 2.4 : 1)) /
          (1 + lift * 0.4),
        4,
      );
      if (
        moving &&
        !lift &&
        (act & 2 || act & 4 || u.speed >= 2.5 || u.r === 17)
      )
        for (let j = 0; j < 2; j++) {
          let q = (frame * 0.12 * speed + id * 0.37 + j * 0.5) % 1,
            back = 0.35 + q * 0.9;
          folk.put(
            u.f === 18 && u.r === 17 ? 0x6fcf5a : 0xeadfc7,
            x - Math.sin(face) * back * u.size,
            ground + 0.12 + q * 0.3,
            z - Math.cos(face) * back * u.size,
            0.2 * (1 - q) * u.size,
            0.2 * (1 - q) * u.size,
            0.2 * (1 - q) * u.size,
            1,
            q * 4,
          );
        }
      let spin = u.r === 19 && swing > 0 ? (1 - swing) * Math.PI * 2 : 0,
        knocked = !(act & 1) && air > 0.15,
        dizzy = act & 8 ? Math.sin(t * 0.012 + id) * 0.18 : 0;
      actor(
        u,
        x,
        ground +
          0.08 +
          lift +
          (party ? 0.41 * Math.abs(Math.sin(frame * 0.59)) : 0) +
          hitPulse * 0.12,
        z,
        {
          team: u.i,
          yaw: face + spin + (party ? 0.55 * Math.sin(frame) : 0),
          pitch:
            (act & 1 ? 0.35 : knocked ? -Math.min(1.4, lift * 1.1) : 0) +
            (moving ? (charging ? 0.29 : act & 2 ? 0.32 : 0.1) : 0) +
            leap * 0.28 -
            flying * 0.09 +
            ([0, 1, 4, 5, 16, 17].includes(u.r) ? swing * 0.22 : -swing * 0.1) -
            hitPulse * 0.22,
          roll:
            (party ? 0.27 * Math.sin(frame) : 0) +
            (knocked ? 0.7 * Math.sin(frame) : 0) +
            (moving ? 0.07 * Math.sin(frame * speed * 0.62 + id) : 0) +
            dizzy,
          phase: moving ? stride * (charging ? 0.68 : 1 + (id % 5) * 0.025) : 0,
          move: moving,
          swing,
          party,
          hit: hitPulse,
          air: knocked ? lift : 0,
          act,
          t,
          hp: hp / u.max,
          show: opts.bars,
          flash: frame - hit < 1.5,
        },
      );
    });
    effects(film, frame);
    if (
      frame > film.result.tick - 8 &&
      film.result.winner >= 0 &&
      quality === 1
    ) {
      const progress = (frame - film.result.tick + 8) / 8;
      const center = film.all.find(
        (u) => u.i === film.result.winner && rows[u.id]?.[2] > 0,
      );
      if (center)
        for (let k = 0; k < 38; k++) {
          const [x, z] = rows[center.id],
            r = progress * (2 + (k % 5));
          folk.put(
            k % 2 ? gold : colors[center.i],
            x + r * Math.cos(k * 2.4),
            0.4 + progress * (5 + (k % 7)) - 5 * progress ** 2,
            z + r * Math.sin(k * 2.4),
            0.1,
            0.23,
            0.04,
            0,
            k + frame,
            k,
          );
        }
    }
    if (opts.camera === "Cinema") {
      let e = opts.shot,
        a = rows[e?.id],
        q = e ? Math.min(1, (14 - Math.abs(frame - e.tick)) / 6) : 0;
      q = q * q * (3 - 2 * q);
      let intro = Math.max(0, 1 - frame / 20);
      let duelZoom = 0;
      if (!e && frame > 20) {
        let survivors = rows
          .map((v, i) => (v[2] > 0 ? i : -1))
          .filter((i) => i !== -1);
        if (opts.duel && survivors.length === 2) {
          const [one, two] = survivors.map((id) => rows[id]);
          const gap = Math.hypot(one[0] - two[0], one[1] - two[1]);
          a = [(one[0] + two[0]) / 2, (one[1] + two[1]) / 2];
          q = 1;
          duelZoom = Math.min(3.8, Math.max(0.85, (cols * 1.3) / (gap + 5)));
        } else if (survivors.length <= 4 && survivors.length) {
          a = rows[survivors[0]];
          q = 0.45;
        }
      }
      pan = Math.sin(frame * 0.013) * 0.36 + intro * 0.55;
      tilt = 0.75 - q * 0.31 - intro * 0.36;
      let crowd = Math.min(1, Math.max(0, (rows.length - 35) / 85));
      zoom = 1.06 + q * (1.48 - crowd * 1.1) + intro * 0.21;
      if (duelZoom) zoom = duelZoom;
      tilt += crowd * 0.28;
      focus = [
        (1 - 0.45 * crowd) * q * (a?.[0] ?? e?.x ?? 0),
        (1 - 0.45 * crowd) * q * ((a?.[1] ?? e?.z ?? 0) - (a?.[7] || 0) * 0.8),
      ];
    }
    if (opts.camera === "Follow" || opts.camera === "POV") {
      let a = rows[opts.follow] || rows[0],
        want = (a[6] ?? 0) + Math.PI;
      focus = [a[0], a[1] - (a[7] || 0) * 0.9];
      zoom = (large ? 1.64 : 1) * (opts.camera === "POV" ? 4.2 : 2.6);
      tilt = opts.camera === "POV" ? 0.22 : 0.62;
      follow = follow === null ? want : follow + turn(follow, want) * 0.06;
      pan = follow;
    } else follow = null;
  }
  if (active !== "home" && quality > 0.5) weather(t);
  fit();
  folk.flush();
  glass.flush();
  characters.flush();
  renderer.render(scene, camera);
}
export function pick(e) {
  let r = canvas.getBoundingClientRect(),
    ray = new T.Raycaster();
  ray.setFromCamera(
    new T.Vector2(
      ((e.clientX - r.left) / r.width) * 2 - 1,
      1 - ((e.clientY - r.top) / r.height) * 2,
    ),
    camera,
  );
  // Intersect the raised cell tops from front to back. A flat ray misses slopes.
  let pos = new T.Vector3(),
    plane = new T.Plane(new T.Vector3(0, 1, 0), -0.1);
  ray.ray.intersectPlane(plane, pos);
  let base = [Math.round(pos.x), Math.round(pos.z)],
    best = 0,
    cell = base;
  for (let x = base[0] - 3; x <= base[0] + 3; x++)
    for (let z = base[1] - 3; z <= base[1] + 3; z++) {
      let y = surface(x, z);
      if (y <= best) continue;
      plane.constant = -y - 0.1;
      ray.ray.intersectPlane(plane, pos);
      if (Math.abs(pos.x - x) <= 0.5 && Math.abs(pos.z - z) <= 0.5) {
        cell = [x, z];
        best = y;
      }
    }
  return cell;
}
export function planView(action) {
  if (action === "reset") {
    reset();
    pan = 0.14;
  }
  if (action === "top") {
    reset();
    tilt = Math.PI / 2 - 0.001;
  }
  if (action === "left" || action === "right") {
    focus = [((action === "left" ? -1 : 1) * (cols + 4)) / 2, 0];
    zoom = 1.09;
    tilt = 0.72;
    pan = 0;
  }
}
export function orbit(dx, dy, shift = false) {
  if (shift) {
    const scale = (camera.right - camera.left) / canvas.clientWidth;
    dy /= Math.sin(tilt);
    focus[0] = Math.max(
      -cols,
      Math.min(
        cols,
        focus[0] - scale * (dx * Math.cos(pan) + dy * Math.sin(pan)),
      ),
    );
    focus[1] = Math.max(
      -rows,
      Math.min(
        rows,
        focus[1] - scale * (dy * Math.cos(pan) - dx * Math.sin(pan)),
      ),
    );
  } else {
    pan += dx * 0.009;
    tilt = Math.min(
      1.52,
      Math.max(active === "deploy" ? 0.49 : 0.16, tilt + dy * 0.007),
    );
  }
}
export function magnify(f) {
  zoom = Math.min(large ? 8 : 5, Math.max(0.65, zoom * f));
}
export function reset() {
  zoom = 1;
  pan = 0;
  tilt = active === "deploy" ? 0.71 : 0.74;
  focus = [0, 0];
}
// Laptop mode lowers the resolution and swaps the round shapes for lighter ones.
const lite = {
  2: new T.IcosahedronGeometry(1, 1),
  3: new T.ConeGeometry(1, 1, 8),
  4: new T.CylinderGeometry(1, 1, 1, 10),
  5: new T.TorusGeometry(0.8, 0.2, 5, 12).rotateX(Math.PI / 2),
  6: new T.CapsuleGeometry(0.5, 1, 2, 6).scale(1, 0.5, 1),
  7: new T.DodecahedronGeometry(1, 0),
};
export function low(v, potato = false) {
  quality = potato ? 0.48 : v ? 0.65 : 1;
  renderer.shadowMap.enabled = quality === 1 && active !== "home";
  for (let b of [land, folk, glass])
    for (let k in lite) b.collection[k].geometry = v ? lite[k] : shapes[k];
}
