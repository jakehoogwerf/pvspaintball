import * as T from "three";
import { terrain, elevation, units, spec } from "./engine.js";
const canvas = document.querySelector("canvas"),
  renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: false,
    powerPreference: "low-power",
  });
const scene = new T.Scene(),
  camera = new T.OrthographicCamera(-17, 17, 11, -11, 0.1, 180);
scene.add(new T.HemisphereLight(0xfff9ed, 0x8983bb, 1.9));
let sun = new T.DirectionalLight(0xffebc8, 2.2);
sun.position.set(-10, 22, 10);
scene.add(sun);
const blue = 0x2a97ff,
  red = 0xff4860,
  ink = 0x252345,
  cream = 0xfff0c5,
  gold = 0xffc438,
  white = 0xfffdfa;
const colors = [blue, red],
  cube = new T.BoxGeometry(),
  ball = new T.IcosahedronGeometry(1, 0),
  orb = new T.IcosahedronGeometry(1, 1),
  cone = new T.ConeGeometry(1, 1, 7),
  cylinder = new T.CylinderGeometry(1, 1, 1, 10);
const mat = new T.MeshLambertMaterial({ flatShading: true }),
  tmp = new T.Object3D(),
  color = new T.Color();
function batch(limit) {
  const collection = [cube, ball, orb, cone, cylinder].map((geo) => {
    let m = new T.InstancedMesh(geo, mat, limit);
    m.count = 0;
    m.frustumCulled = false;
    scene.add(m);
    return m;
  });
  return {
    clear() {
      for (let m of collection) m.count = 0;
    },
    flush() {
      for (let m of collection) {
        m.instanceMatrix.needsUpdate = true;
        if (m.instanceColor) m.instanceColor.needsUpdate = true;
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
const land = batch(2200),
  folk = batch(14000);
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
  0x91c571,
];
function tree(x, z, h, t) {
  const p = land.put;
  p(0x775043, x, 0.5 * h, z, 0.18 * h, h, 0.18 * h);
  p(
    t === 2 ? white : t === 12 ? 0xffaf34 : 0x278262,
    x,
    1.36 * h,
    z,
    0.74 * h,
    1.55 * h,
    0.74 * h,
    3,
  );
  p(
    t === 2 ? 0xcef2ff : 0x4ba35a,
    x,
    1.95 * h,
    z,
    0.59 * h,
    1.35 * h,
    0.59 * h,
    3,
  );
}
function house(x, z, h, c) {
  let p = land.put;
  p(cream, x, h * 0.5, z, 1.55, h, 1.5);
  p(c, x, h + 0.38, z, 1.38, 1.2, 1.38, 3, 0, 0.4);
  p(ink, x, h * 0.34, z + 0.76, 0.44, h * 0.68, 0.04);
  p(gold, x + 0.5, h * 0.64, z + 0.76, 0.29, 0.38, 0.05);
}
export function ground(id, stage, team = 0, game = 0) {
  theme = id;
  arena = terrain(id);
  active = stage;
  side = team;
  mode = game;
  zoom = 1;
  tilt = stage === "deploy" ? 1.04 : 0.74;
  pan = 0;
  focus = [0, 0];
  land.clear();
  let p = land.put,
    g = grass[id];
  for (let j = 0; j < 15; j++)
    for (let k = 0; k < 8; k++) {
      let x = j * 2 - 14,
        z = k * 2 - 7,
        water = arena.river && x === 0;
      let y = stage === "deploy" || stage === "home" ? 0 : elevation(id, x, z);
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
      for (let i = -3; i <= 3; i++)
        p(i % 2 ? 0xc68558 : 0xe2ab68, i * 0.44, 0.025, z, 0.4, 0.15, 2.7);
      for (let i of [-1, 1])
        for (let v of [-1, 1])
          p(0x74524a, i * 1.31, 0.28, z + v * 1.35, 0.2, 0.6, 0.2);
    }
  if (stage !== "home")
    for (let o of arena.blocks) {
      if ([1, 10, 11].includes(id)) house(o.x, o.z, 1.6, 0xe15d51);
      else if (id === 5) tree(o.x, o.z, 1.4, id);
      else
        p(
          id === 3 ? 0xac7846 : 0x777d85,
          o.x,
          0.24,
          o.z,
          o.r,
          1.15,
          o.r,
          1,
          0.25,
        );
    }
  for (let i of [-1, 1]) {
    for (let j = 0; j < 14; j++) {
      let x = 2 * j - 13,
        z = i * 8.4;
      if (i === -1 && [1, 9, 10, 11, 13].includes(id))
        house(x, z, 1.2 + (j % 3) * 0.54, j % 2 ? red : blue);
      else if (i < 0 || j < 2 || j > 11)
        tree(x, z, 0.58 + ((j * 17) % 7) * 0.12, id);
      else p(0x4c8d66, x, 0.15, z, 0.5, 0.38, 0.53, 1);
    }
    for (let z of [-6, 0, 6]) {
      p(ink, i * 15, 1.3, z, 0.1, 3, 0.11);
      p(i < 0 ? blue : red, i * 15 + 0.62, 2.39, z, 1.2, 0.78, 0.08);
      p(gold, i * 15, 2.9, z, 0.14, 0.14, 0.14, 1);
    }
  }
  if (stage === "deploy") {
    for (let i of [-1, 1])
      for (let z = -7; z <= 7; z++)
        for (let x = 4; x <= 14; x++) {
          let y = 0;
          p(
            i < 0 ? 0x397ea4 : 0xb85563,
            i * x,
            y + 0.043,
            z,
            0.965,
            0.035,
            0.965,
          );
          p(i < 0 ? 0x66b5dd : 0xdf898a, i * x, y + 0.07, z, 0.89, 0.025, 0.89);
        }
    for (let z = -7; z <= 7; z++) p(white, 0, 0.18, z, 0.08, 0.08, 0.55);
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
  gold, cream, 0x91edbd, 0xff9955, white, 0x91ddfd, 0xde8aff, 0x92e0a2,
  0xefa84b, 0xfbc46d, 0x60fff2, gold, 0xcdff75, 0xffcf42, 0xf9a5d6, 0xffcc44,
  0xfbbaff, 0xd8dde6, 0x7dffb0,
];
const steel = 0xdfe6ee,
  wood = 0x8a5a3c,
  zap = 0x7ff6ff;
function frame(x, y, z, yaw, pitch, roll, k) {
  PM.compose(
    V.set(x, y, z),
    Q.setFromEuler(E.set(pitch, yaw, roll, "YXZ")),
    S.set(k, k, k),
  );
}
function part(c, dx, dy, dz, w, h, d, type = 0, rx = 0, ry = 0, rz = 0) {
  LM.compose(
    V.set(dx, dy, dz),
    Q.setFromEuler(E.set(rx, ry, rz, "XYZ")),
    S.set(w, h, d),
  );
  WM.multiplyMatrices(PM, LM);
  folk.putM(c, WM, type);
}
// A box hanging from a pivot, swung forward by rx and outward by rz. Returns its tip.
function limb(c, px, py, pz, w, len, d, rx, rz = 0, type = 0, start = 0) {
  D.set(0, -1, 0).applyEuler(E.set(rx, 0, rz, "XYZ"));
  let dx = D.x,
    dy = D.y,
    dz = D.z,
    m = start + len / 2;
  part(c, px + dx * m, py + dy * m, pz + dz * m, w, len, d, type, rx, 0, rz);
  return [px + dx * (start + len), py + dy * (start + len), pz + dz * (start + len)];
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
function weapon(u, hand, rx, rz, c, accent) {
  const r = u.r;
  if (r === 0 || r === 1) {
    tool(ink, hand, rx, rz, 0.12, 0.07);
    tool(0x9aa3b5, hand, rx, rz, 0.05, 0.26, 0.07, 0, 0.1);
    tool(steel, hand, rx, rz, 0.5, 0.1, 0.035, 0, 0.12);
  } else if (r === 2) {
    let tip = tool(ink, hand, rx, rz, 0.42, 0.13, 0.13, 0, -0.06);
    part(accent, tip[0], tip[1], tip[2], 0.11, 0.11, 0.11, 1);
    tool(c, hand, rx, rz, 0.16, 0.19, 0.2, 0, 0.02);
  } else if (r === 3 || r === 6 || r === 7 || r === 20) {
    tool(wood, hand, rx + 0.2, rz, 0.95, 0.055, 0.055, 4, -0.3);
    let tip = tool(wood, hand, rx + 0.2, rz, 0.001, 0.01, 0.01, 0, 0.66);
    part(
      r === 3 ? 0x69ff9e : r === 6 ? gold : r === 7 ? 0xc77dff : zap,
      tip[0], tip[1], tip[2], 0.19, 0.19, 0.19, 1,
    );
  } else if (r === 4) {
    tool(wood, hand, rx, rz, 0.75, 0.06, 0.06, 4, -0.1);
    let tip = tool(ink, hand, rx, rz, 0.001, 0.01, 0.01, 0, 0.6);
    part(0x6d7280, tip[0], tip[1], tip[2], 0.42, 0.26, 0.26, 0, rx);
    part(accent, tip[0], tip[1], tip[2], 0.44, 0.08, 0.28, 0, rx);
  } else if (r === 5) {
    tool(steel, hand, rx, rz, 0.28, 0.07, 0.03, 0, 0.05);
  } else if (r === 16) {
    tool(ink, hand, rx, rz, 0.16, 0.06);
    tool(gold, hand, rx, rz, 0.03, 0.17, 0.12, 0, 0.14);
    tool(0xf4f8ff, hand, rx, rz, 0.72, 0.06, 0.025, 0, 0.16);
  } else if (r === 19) {
    tool(wood, hand, rx, rz, 0.55, 0.05, 0.05, 4, -0.05);
    let tip = tool(ink, hand, rx, rz, 0.001, 0.01, 0.01, 0, 0.42);
    part(steel, tip[0], tip[1], tip[2], 0.05, 0.3, 0.22, 0, rx, 0, rz);
  }
}
function hat(style, head, c, accent) {
  if (style === 0)
    for (let i of [-1, 0, 1])
      part(gold, 0.21 * i, head + 0.5, 0, 0.135, 0.34, 0.135, 3);
  if (style === 1) {
    part(accent, 0, head + 0.2, 0, 0.42, 0.09, 0.38);
    part(accent, 0, head + 0.18, -0.3, 0.1, 0.09, 0.36, 0, -0.5);
  }
  if (style === 2)
    for (let i of [-1, 1])
      part(white, i * 0.32, head + 0.44, 0, 0.15, 0.44, 0.15, 3, 0, 0, -i * 0.63);
  if (style === 3) part(c, 0, head + 0.58, 0, 0.37, 0.69, 0.37, 3, -0.19);
  if (style === 4) {
    part(ink, 0, head + 0.06, 0.05, 0.42, 0.07, 0.36);
    for (let i of [-1, 1])
      part(zap, i * 0.12, head + 0.06, 0.21, 0.14, 0.12, 0.06, 4, Math.PI / 2);
  }
}
// pose: { phase, move, swing, hit, air, act, seat, t }
function body(u, c, accent, pose, lift = 0) {
  const r = u.r,
    walk = pose.seat ? 0 : Math.sin(pose.phase) * (pose.move ? 0.75 : 0),
    bob = pose.move && !pose.seat ? Math.abs(Math.sin(pose.phase)) * 0.06 : 0,
    breathe = Math.sin(pose.t * 0.004 + u.id) * 0.012,
    head = 1.16 + bob + breathe + lift,
    s = pose.swing,
    flail = pose.air > 0.15 ? Math.sin(pose.t * 0.04) * 0.9 : 0,
    y0 = lift + bob;
  // legs
  for (let i of [-1, 1]) {
    let rx = pose.seat ? -1.35 : pose.act === 1 ? -0.6 + i * 0.4 : i * walk + flail * i,
      rz = pose.seat ? i * 0.35 : 0;
    let foot = limb(ink, i * 0.145, 0.42 + y0, 0, 0.18, 0.34, 0.22, rx, rz);
    part(c, foot[0], foot[1] + 0.02, foot[2] + 0.05, 0.22, 0.14, 0.3);
  }
  part(c, 0, 0.68 + y0, 0, 0.34, 0.46, 0.27, 2);
  part(ink, 0, 0.5 + y0, 0, 0.5, 0.1, 0.36);
  part(accent, 0, 0.84 + y0, 0.12, 0.3, 0.1, 0.06);
  if (r === 3) {
    part(white, 0, 0.68 + y0, 0.15, 0.09, 0.26, 0.04);
    part(white, 0, 0.68 + y0, 0.15, 0.26, 0.09, 0.04);
  }
  if (r === 20) {
    part(0x4b5163, 0, 0.78 + y0, -0.2, 0.3, 0.36, 0.16);
    part(0xd68a3a, 0, 1.08 + y0, -0.22, 0.07, 0.42, 0.07, 4);
    let spark = 0.16 + 0.05 * Math.sin(pose.t * 0.05);
    part(zap, 0, 1.32 + y0, -0.22, spark, spark, spark, 1, pose.t * 0.01);
    for (let j = 0; j < 3; j++)
      part(0xd68a3a, 0, 0.95 + j * 0.11 + y0, -0.22, 0.17, 0.03, 0.17, 4);
  }
  // arms: R holds the weapon, L balances, both react to the role
  const armed = r !== 21,
    melee = [0, 1, 4, 5, 16, 17, 19].includes(r),
    ranged = [2, 6, 7, 20].includes(r),
    swingArm = melee ? -0.35 - 2.2 * s * s : ranged ? -1.45 + 0.35 * s : -0.4;
  let shoulders = 0.86 + y0;
  let armR = pose.seat
      ? -1.1
      : r === 21
        ? -2.9
        : r === 19 && s > 0
          ? -1.5
          : pose.act === 1
            ? -2.6
            : armed
              ? swingArm + (pose.move && !ranged ? walk * 0.3 : 0)
              : -walk,
    armL = pose.seat
      ? -1.1
      : r === 21
        ? -2.9
        : r === 4
          ? swingArm
          : r === 1
            ? -0.9
            : r === 19 && s > 0
              ? -1.5
              : pose.act === 1
                ? -2.6
                : walk * 0.8 - (ranged ? 0.6 : 0) + flail;
  let spread = r === 19 && s > 0 ? 1.15 : 0.29;
  let hR = limb(c, -0.3, shoulders, 0.02, 0.15, 0.42, 0.19, armR, -spread);
  let hL = limb(c, 0.3, shoulders, 0.02, 0.15, 0.42, 0.19, armL, spread);
  part(accent, ...hR, 0.15, 0.15, 0.15, 2);
  part(accent, ...hL, 0.15, 0.15, 0.15, 2);
  weapon(u, hR, armR, -spread, c, accent);
  if (r === 5 || r === 19) weapon(u, hL, armL, spread, c, accent);
  if (r === 1) {
    part(accent, hL[0] + 0.04, hL[1] + 0.06, hL[2] + 0.12, 0.44, 0.52, 0.08);
    part(c, hL[0] + 0.04, hL[1] + 0.06, hL[2] + 0.16, 0.26, 0.3, 0.04);
    part(gold, hL[0] + 0.04, hL[1] + 0.06, hL[2] + 0.19, 0.1, 0.1, 0.04, 1);
  }
  if (r === 17) {
    // lance couched under the right arm
    const la = -1.0 + 0.25 * s;
    let tip = tool(u.f === 18 ? 0xd9d9d9 : gold, hR, la, -0.1, 1.7, 0.08, 0.08, 4, -0.4);
    spike(u.f === 18 ? 0x37a04a : c, tip, la, -0.1, 0.42, 0.14);
  }
  if (r === 21) {
    let flicker = 0.08 + 0.05 * Math.abs(Math.sin(pose.t * 0.07 + u.id));
    part(0x3c3a48, 0, head + 0.68, 0.05, 0.5, 0.5, 0.5, 2);
    part(0xff7a2f, 0, head + 0.96, 0.05, 0.22, 0.2, 0.22, 3);
    part(gold, 0, head + 1.12, 0.05, flicker, flicker, flicker, 1, pose.t * 0.02);
  }
  // head
  part(cream, 0, head, 0.01, 0.36, 0.355, 0.33, 2);
  part(c, 0, head + 0.19, -0.035, 0.406, 0.288, 0.36, 2);
  if (r !== 16) part(accent, 0, head + 0.22, 0.19, 0.6, 0.08, 0.34);
  let blink = (pose.t * 0.001 + u.id * 0.37) % 4 < 0.08 ? 0.03 : 1,
    hurt = pose.hit > 0.3;
  for (let i of [-1, 1]) {
    part(white, i * 0.142, head + 0.035, 0.27, 0.137, 0.15 * blink, 0.111, 2);
    part(ink, i * 0.13, head + 0.045, 0.33, hurt ? 0.09 : 0.055, hurt ? 0.02 : 0.071 * blink, 0.035, hurt ? 0 : 2, 0, 0, hurt ? i * 0.6 : 0);
  }
  part(ink, 0, head - 0.126, 0.29, hurt || s > 0.5 ? 0.12 : 0.1, hurt || s > 0.5 ? 0.07 : 0.03, 0.04);
  if (r === 16) {
    // mask and trailing scarf
    part(ink, 0, head - 0.07, 0.16, 0.38, 0.14, 0.12);
    for (let j = 0; j < 3; j++)
      part(accent, Math.sin(pose.t * 0.012 + j) * 0.05, head + 0.2 - j * 0.04, -0.28 - j * 0.2, 0.12, 0.07, 0.22);
  }
  hat(u.f === 16 ? u.look : u.f === 18 ? 4 : u.f % 4, head, c, accent);
}
function mount(u, c, accent, pose) {
  const g = pose.phase,
    run = pose.move ? 1 : 0;
  if (u.f === 18) {
    // ride-on mower
    part(0x37a04a, 0, 0.42, 0.05, 0.82, 0.36, 1.15);
    part(0x2e8740, 0, 0.62, 0.46, 0.72, 0.24, 0.42, 0, -0.25);
    part(c, 0, 0.62, -0.25, 0.5, 0.1, 0.46);
    part(ink, 0, 0.88, -0.48, 0.5, 0.42, 0.1);
    part(ink, 0, 0.9, 0.22, 0.05, 0.5, 0.05, 0, -0.5);
    part(ink, 0, 1.12, 0.1, 0.32, 0.04, 0.32, 4, -0.5);
    part(gold, 0, 0.52, 0.66, 0.5, 0.08, 0.04);
    for (let i of [-1, 1])
      for (let j of [-1, 1])
        part(ink, i * 0.44, j > 0 ? 0.16 : 0.24, j * 0.4, j > 0 ? 0.16 : 0.24, 0.14, j > 0 ? 0.16 : 0.24, 4, g * 2, 0, Math.PI / 2);
    return 0.25;
  }
  // horse with team caparison
  const coat = u.id % 2 ? 0xf3e6cc : 0x9a6440,
    bounce = run * Math.abs(Math.sin(g)) * 0.08;
  part(coat, 0, 0.82 + bounce, 0, 0.5, 0.48, 1.08, 0);
  part(c, 0, 0.84 + bounce, -0.05, 0.58, 0.36, 0.82);
  part(accent, 0, 1.03 + bounce, -0.05, 0.6, 0.05, 0.84);
  part(coat, 0, 1.16 + bounce, 0.54, 0.26, 0.5, 0.28, 0, -0.55);
  part(coat, 0, 1.34 + bounce, 0.78, 0.25, 0.24, 0.46, 0, 0.2);
  part(ink, 0, 1.32 + bounce, 0.42, 0.08, 0.36, 0.26, 0, -0.55);
  part(ink, 0, 0.95 + bounce, -0.62, 0.1, 0.42, 0.1, 0, 0.5 + run * Math.sin(g * 2) * 0.3);
  for (let i of [-1, 1]) {
    part(white, i * 0.12, 1.4 + bounce, 0.86, 0.06, 0.07, 0.06, 1);
    for (let j of [-1, 1]) {
      let sw = run * Math.sin(g + (i * j > 0 ? 0 : Math.PI)) * 0.8;
      let hoof = limb(coat, i * 0.17, 0.66 + bounce, j * 0.4, 0.13, 0.55, 0.13, sw);
      part(ink, hoof[0], hoof[1] + 0.03, hoof[2], 0.15, 0.08, 0.17);
    }
  }
  return 0.64 + bounce;
}
function siege(u, c, accent, pose) {
  const frameC = u.f === 18 ? 0xefe4cc : wood,
    roll = pose.phase * 1.4;
  part(frameC, 0, 0.32, 0, 0.82, 0.14, 1.2);
  for (let i of [-1, 1]) {
    part(c, i * 0.42, 0.42, 0, 0.05, 0.22, 1.05);
    part(frameC, i * 0.26, 0.8, -0.15, 0.1, 0.9, 0.1, 0, 0.12);
    part(frameC, i * 0.26, 0.62, 0.22, 0.08, 0.7, 0.08, 0, -0.5);
    for (let j of [-1, 1])
      part(ink, i * 0.47, 0.22, j * 0.42, 0.22, 0.1, 0.22, 4, roll, 0, Math.PI / 2);
  }
  part(ink, 0, 1.2, -0.12, 0.62, 0.08, 0.08, 4, 0, 0, Math.PI / 2);
  // arm cocked back, snaps forward on firing
  const s = pose.swing,
    rx = Math.PI - 0.75 + 1.35 * s;
  let tip = limb(frameC, 0, 1.2, -0.12, 0.1, 1.15, 0.1, rx, 0, 0, -0.25);
  part(ink, tip[0], tip[1], tip[2], 0.3, 0.12, 0.3, 4, rx);
  if (s < 0.25)
    part(u.f === 18 ? 0x56c8ff : 0x7b6f66, tip[0], tip[1] + 0.14, tip[2], 0.26, 0.26, 0.26, u.f === 18 ? 2 : 1);
  part(ink, 0.3, 1.45, -0.5, 0.04, 0.7, 0.04);
  part(c, 0.48, 1.65, -0.5, 0.34, 0.24, 0.03, 0, 0, Math.sin(pose.t * 0.006) * 0.3);
  part(accent, 0, 0.42, 0.6, 0.6, 0.1, 0.06);
}
function structure(u, c) {
  const r = u.r,
    tall = [1, 2.3, 1.55, 0.18, 1.6, 3, 1.2, 1.35][r - 8];
  part(ink, 0, tall * 0.45, 0, 0.92, tall * 0.9, 0.9);
  part(c, 0, tall * 0.51, 0, 0.96, tall * 0.57, 0.94);
  part(gold, 0, tall * 0.8, 0, 0.98, 0.09, 0.96);
  if (r === 13 || r === 9 || r === 12) part(c, 0, tall + 0.17, 0, 0.8, 0.89, 0.8, 3);
  else part(cream, 0, tall, 0, 0.38, 0.24, 0.38, 1);
  if (r === 10) {
    part(white, 0, 0.85, 0.5, 0.58, 0.15, 0.08);
    part(white, 0, 0.85, 0.5, 0.15, 0.58, 0.08);
  }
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
    c = o.flash ? white : o.corpse ? shade(colors[team], 0.45) : colors[team],
    accent = o.corpse ? shade(accents[u.f] ?? gold, 0.45) : accents[u.f] ?? gold;
  frame(x, y, z, o.yaw ?? 0, o.pitch ?? 0, o.roll ?? 0, k);
  const pose = {
    phase: o.phase ?? 0,
    move: !!o.move,
    swing: o.swing ?? 0,
    hit: o.hit ?? 0,
    air: o.air ?? 0,
    act: o.act ?? 0,
    t: o.t ?? 0,
    seat: false,
  };
  if (u.r >= 8 && u.r < 16) structure(u, c);
  else if (u.r === 18) siege(u, c, accent, pose);
  else if (u.r === 17) {
    let seat = mount(u, c, accent, pose);
    pose.seat = true;
    body(u, c, accent, pose, seat);
  } else body(u, c, accent, pose);
  if (o.show && o.hp > 0) {
    let yy = y + (u.r >= 8 && u.r < 16 ? 3 : u.r === 17 ? 2.7 : 2.18) * k;
    folk.put(ink, x, yy, z, 0.92, 0.105, 0.12);
    folk.put(c, x - 0.44 * (1 - o.hp), yy + 0.038, z + 0.05, 0.88 * o.hp, 0.08, 0.115);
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
        ? Math.max(10, (7 * w) / h)
        : Math.max(33, ((active === "deploy" ? 17 : 19) * w) / h)) / zoom,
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
const throwPower = { 4: 1.1, 6: 0.9, 11: 1.4, 17: 1.7, 18: 1.3, 19: 0.85, 21: 1.9 };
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
    if (k < 0) {
      out[v] = { drown: true };
      continue;
    }
    let them = at(k, tk),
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
function idle(list, team, t, ghost) {
  for (let [u, x, z, id] of list)
    actor({ ...u, id }, x, 0.11, z, {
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
      else p(0x7b6f66, xx, y, zz, 0.34, 0.34, 0.34, 1, frame * 0.3, frame * 0.2);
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
          jit = j === steps ? 0 : Math.sin(at * 13.7 + j * 7.1 + Math.floor(frame)) * 0.35,
          nx = x + (X - x) * f + jit,
          nz = z + (Z - z) * f - jit * 0.5,
          ny = 1.3 - 0.4 * f + Math.cos(at + j * 3.3) * 0.25,
          len = Math.hypot(nx - px, nz - pz, ny - py),
          yaw = Math.atan2(-(nz - pz), nx - px),
          tilt = Math.asin((ny - py) / (len || 1));
        p(j % 2 ? zap : white, (px + nx) / 2, (py + ny) / 2, (pz + nz) / 2, len, 0.07, 0.07, 0, tilt, yaw);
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
        p(u < 0.25 ? 0xfff1a8 : 0xff8a2c, X, y + 0.45 + u * 0.6, Z, w, w, w, 2, frame * 0.1);
      }
      if (!wet)
        for (let j = 0; j < 4; j++) {
          let a = j * 1.57 + at,
            puff = 0.35 * Math.sin(u * Math.PI);
          p(j % 2 ? 0x8f8796 : 0xb3acb8, X + Math.cos(a) * r * 0.45, y + 0.5 + u * 1.8 + j * 0.15, Z + Math.sin(a) * r * 0.45, puff, puff, puff, 2, a);
        }
      p(wet ? 0x7fd6ff : 0x5c5560, X, y + 0.012, Z, r * 0.7, 0.006, r * 0.7, 4);
      for (let j = 0; j < 12; j++) {
        let a = j * 0.5236 + at,
          d = r * (0.8 + (j % 3) * 0.2),
          h = Math.sin(u * Math.PI) * (wet ? 1.6 : 1.2) * (1 + (j % 2));
        p(wet ? (j % 2 ? white : 0x56c8ff) : j % 3 ? 0xff6a2a : gold, X + Math.cos(a) * d, y + 0.2 + h, Z + Math.sin(a) * d, 0.16 * (1 - u * 0.6), 0.16 * (1 - u * 0.6), 0.16 * (1 - u * 0.6), 1, frame * 0.4 + j);
      }
    } else if (kind === 8 || kind === 9 || kind === 10) {
      // shock rings for leap landings, charge impacts and whirlwinds
      const y = elevation(theme, x, z),
        r = kind === 10 ? 1.15 : 0.4 + (kind === 9 ? 2.2 : 1.8) * u,
        n = kind === 10 ? 10 : 16;
      if (kind === 9) shake += (1 - u) * 0.35;
      for (let j = 0; j < n; j++) {
        let a = (j / n) * Math.PI * 2 + (kind === 10 ? -u * 6 : 0);
        p(kind === 9 ? (j % 2 ? gold : white) : kind === 10 ? white : 0xf2e6c9, x + Math.cos(a) * r, y + (kind === 10 ? 0.9 : 0.12), z + Math.sin(a) * r, 0.15 * (1 - u), (kind === 10 ? 0.06 : 0.15) * (1 - u) + 0.01, 0.15 * (1 - u) + (kind === 10 ? 0.25 : 0), kind === 10 ? 0 : 1, 0, -a);
      }
      if (kind === 9)
        for (let j = 0; j < 6; j++) {
          let a = j * 1.047 + at;
          p(gold, X + Math.cos(a) * 0.6 * u, 1.2 + u * 0.4, Z + Math.sin(a) * 0.6 * u, 0.14, 0.5 * (1 - u), 0.14, 3, 0, -a, Math.PI / 2);
        }
    } else {
      let xx = x + (X - x) * u,
        zz = z + (Z - z) * u;
      p(kind === 3 ? 0x69ff9e : kind === 2 ? gold : colors[k], xx, 1.1 + Math.sin(u * Math.PI) + elevation(theme, xx, zz), zz, 0.15, 0.15, 0.15, 1);
    }
  }
  shake = Math.min(0.7, shake);
}
export function draw(t, army, film, frame, opts = {}) {
  folk.clear();
  shake = 0;
  if (active === "home") {
    focus = [0, 0];
    tilt = 0.32;
    pan = 0.13;
    const cast = [
      [2, 22],
      [67, 68],
      [69, 73],
      [5, 71],
      [72, 13],
    ];
    for (let i of [-1, 1]) {
      let lead = units[i < 0 ? 2 : 22];
      actor({ ...lead, id: i }, i * 1.85, 0.07, 1.2, {
        team: i < 0 ? 0 : 1,
        yaw: -i * 0.55,
        pitch: 0.06 * Math.sin(t * 0.003 + i),
        phase: t * 0.002,
        swing: Math.max(0, Math.sin(t * 0.003)) ** 3,
        size: i < 0 ? 1.6 : 2.2,
        t,
      });
      for (let j = 0; j < 4; j++) {
        let u = units[cast[j + 1][i < 0 ? 0 : 1]];
        actor({ ...u, id: j * 7 + i }, i * (3 + j * 0.85), 0, -1.1 + j * 0.9, {
          team: i < 0 ? 0 : 1,
          yaw: -i * 0.7,
          phase: t * 0.009 + j,
          move: true,
          swing: Math.max(0, Math.sin(t * 0.004 + j * 1.7)) ** 4,
          size: 1.24,
          t,
        });
      }
    }
  } else if (active === "deploy") {
    for (let { army: a, team } of opts.teams || [{ army, team: side }]) {
      let list = a.list.map(([n, x, z], id) => [spec(a, n), x * (team ? 1 : -1), z, id + team * 100]);
      if (mode === 2) list.push([{ r: 13, f: 15, size: 1.5, id: 0 }, (team ? 1 : -1) * 14, 0, 900 + team]);
      idle(list, team, t, false);
    }
    if (opts.hover) {
      let [x, z] = opts.hover;
      folk.put(gold, x, 0.145, z, 0.94, 0.06, 0.94);
      if (opts.ghost && !opts.taken)
        idle([[opts.ghost, x, z, 999]], opts.side ?? side, t, Math.floor(t / 300) % 2 === 0);
      if (opts.reach)
        for (let j = 0; j < 36; j++) {
          let a = (j * Math.PI) / 18 + t * 0.0004;
          folk.put(cream, x + opts.reach * Math.cos(a), 0.45, z + opts.reach * Math.sin(a), 0.064, 0.064, 0.064, 1);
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
    rows.forEach(([x, z, hp, dir, hit, strike, face, air, act], id) => {
      let u = film.all[id],
        b = next[id] || rows[id];
      x += (b[0] - x) * f;
      z += (b[1] - z) * f;
      air += (b[7] - air) * f;
      face += turn(face, b[6]) * f;
      let ground = elevation(theme, x, z),
        moving = b[0] !== rows[id][0] || b[1] !== rows[id][1],
        hitPulse = Math.max(0, 1 - (frame - hit) / 3),
        swing = Math.max(0, 1 - (frame - strike) / (u.r === 18 ? 10 : 4)),
        speed = u.speed * (act === 2 ? 2.4 : 1);
      if (!hp) {
        let gone = Math.max(0, frame - (u.dead ?? frame)),
          info = fling[id];
        if (u.r === 21) return; // blew itself up
        if ((u.r >= 8 && u.r < 16) || info?.drown) {
          // buildings crumble, drowned units sink
          if (gone > 10) return;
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
        x += dx * power * 1.9 * e;
        z += dz * power * 1.9 * e;
        let y = elevation(theme, x, z) + Math.sin(Math.min(1, gone / 10) * Math.PI) * power * 1.5;
        folk.put(0x425058, x, elevation(theme, x, z) + 0.025, z, 0.42 * u.size, 0.018, 0.33 * u.size, 4);
        actor(u, x, y + 0.08 + 0.2 * e * u.size, z, {
          team: u.i,
          yaw: Math.atan2(-dx, -dz),
          pitch: -(Math.PI / 2 + spins) * e,
          roll: Math.sin(id * 1.7) * 0.5 * e,
          air: d < 1 ? 1 : 0,
          t: d < 1 ? t : 0,
          corpse: d >= 1,
          hit: 1,
        });
        return;
      }
      let lift = air > 0.02 ? air : 0;
      folk.put(0x425058, x, ground + 0.025, z, (0.33 * u.size * (u.r === 17 || u.r === 18 ? 1.8 : 1)) / (1 + lift * 0.4), 0.018, (0.29 * u.size * (u.r === 17 || u.r === 18 ? 2.4 : 1)) / (1 + lift * 0.4), 4);
      if (moving && !lift && (act === 2 || u.speed >= 2.5 || u.r === 17))
        for (let j = 0; j < 2; j++) {
          let q = (frame * 0.12 * speed + id * 0.37 + j * 0.5) % 1,
            back = 0.35 + q * 0.9;
          folk.put(u.f === 18 && u.r === 17 ? 0x6fcf5a : 0xeadfc7, x - Math.sin(face) * back * u.size, ground + 0.12 + q * 0.3, z - Math.cos(face) * back * u.size, 0.2 * (1 - q) * u.size, 0.2 * (1 - q) * u.size, 0.2 * (1 - q) * u.size, 1, q * 4);
        }
      let spin = u.r === 19 && swing > 0 ? (1 - swing) * Math.PI * 2 : 0,
        knocked = act !== 1 && lift > 0.15;
      actor(u, x, ground + 0.08 + lift + hitPulse * 0.12, z, {
        team: u.i,
        yaw: face + spin,
        pitch:
          (act === 1 ? 0.35 : knocked ? -Math.min(1.4, lift * 1.1) : 0) +
          (moving ? (act === 2 ? 0.32 : 0.1) : 0) +
          ([0, 1, 4, 5, 16, 17].includes(u.r) ? swing * 0.22 : -swing * 0.1) -
          hitPulse * 0.22,
        roll: moving ? 0.07 * Math.sin(frame * speed * 0.62 + id) : 0,
        phase: moving ? frame * speed * 0.62 + id : 0,
        move: moving,
        swing,
        hit: hitPulse,
        air: knocked ? lift : 0,
        act,
        t,
        hp: hp / u.max,
        show: opts.bars,
        flash: frame - hit < 1.5,
      });
    });
    effects(film, frame);
    if (opts.camera === "Cinema") {
      pan = Math.sin(frame * 0.013) * 0.38;
      tilt = 0.69;
      zoom = 1.16;
      focus = [0, 0];
    }
    if (opts.camera === "Follow" || opts.camera === "POV") {
      let a = rows[opts.follow] || rows[0],
        want = (a[6] ?? 0) + Math.PI;
      focus = [a[0], a[1]];
      zoom = opts.camera === "POV" ? 4.2 : 2.6;
      tilt = opts.camera === "POV" ? 0.22 : 0.62;
      follow = follow === null ? want : follow + turn(follow, want) * 0.06;
      pan = follow;
    } else follow = null;
  }
  fit();
  folk.flush();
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
  let pos = new T.Vector3();
  for (let i = 0; i < 3; i++)
    ray.ray.intersectPlane(new T.Plane(new T.Vector3(0, 1, 0), -0.1), pos);
  return [Math.round(pos.x), Math.round(pos.z)];
}
export function orbit(dx, dy, shift = false) {
  if (shift) {
    focus[0] = Math.max(-14, Math.min(14, focus[0] - dx * 0.03));
    focus[1] = Math.max(-7, Math.min(7, focus[1] - dy * 0.03));
  } else {
    pan += dx * 0.009;
    tilt = Math.min(1.52, Math.max(0.16, tilt + dy * 0.007));
  }
}
export function magnify(f) {
  zoom = Math.min(5, Math.max(0.65, zoom * f));
}
export function reset() {
  zoom = 1;
  pan = 0;
  tilt = active === "deploy" ? 1.04 : 0.74;
  focus = [0, 0];
}
export function low(v) {
  quality = v ? 0.65 : 1;
}
