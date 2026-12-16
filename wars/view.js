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
  folk = batch(5400);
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
function actor(
  u,
  x,
  z,
  y,
  phase,
  team,
  dir,
  lean = 0,
  swing = 0,
  size = 1,
  hp = 1,
  show = false,
  flash = false,
) {
  let c = flash ? white : colors[team],
    accent = [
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
    ][u.f];
  let r = u.r,
    k = size * u.size,
    m = Math.sin(lean),
    v = Math.cos(lean),
    p = folk.put;
  let b = (co, dx, dy, dz, w, h, d, t = 0, a = 0) =>
    p(
      co,
      x + k * (dx * v - dy * m),
      y + k * (dy * v + dx * m),
      z + dz * k,
      w * k,
      h * k,
      d * k,
      t,
      a + lean,
    );
  if (r >= 8) {
    let tall = [1, 2.3, 1.55, 0.18, 1.6, 3, 1.2, 1.35][r - 8];
    b(ink, 0, tall * 0.45, 0, 0.92, tall * 0.9, 0.9);
    b(c, 0, tall * 0.51, 0, 0.96, tall * 0.57, 0.94);
    b(gold, 0, tall * 0.8, 0, 0.98, 0.09, 0.96);
    if (r === 13 || r === 9 || r === 12)
      b(c, 0, tall + 0.17, 0, 0.8, 0.89, 0.8, 3);
    else b(cream, 0, tall, 0, 0.38, 0.24, 0.38, 1);
    if (r === 10) {
      b(white, 0, 0.85, 0.5, 0.58, 0.15, 0.08);
      b(white, 0, 0.85, 0.5, 0.15, 0.58, 0.08);
    }
  } else {
    let walk = Math.sin(phase) * 0.16,
      head = 1.16 + Math.abs(walk) * 0.21;
    for (let i of [-1, 1]) {
      b(ink, i * 0.145 + walk * i, 0.2, 0, 0.18, 0.37, 0.23, 0, walk * i);
      b(c, i * 0.145 + walk * i, 0.09, 0.05, 0.22, 0.16, 0.3);
      b(c, i * 0.355, 0.64 + i * walk, 0.025, 0.15, 0.42, 0.19, 0, i * 0.29);
      b(
        accent,
        i * 0.42 + dir * swing * 0.14,
        0.51 + i * walk + swing * 0.38,
        0.08,
        0.145,
        0.145,
        0.145,
        2,
      );
    }
    b(c, 0, 0.65, 0, 0.32, 0.44, 0.25, 2);
    b(ink, 0, 0.51, 0, 0.59, 0.11, 0.45);
    b(accent, 0, 0.84, 0.215, 0.37, 0.104, 0.06);
    b(cream, 0, head, 0.01, 0.36, 0.355, 0.33, 2);
    b(c, 0, head + 0.19, -0.035, 0.406, 0.288, 0.36, 2);
    b(accent, 0, head + 0.22, 0.19, 0.77, 0.09, 0.38);
    for (let i of [-1, 1]) {
      b(white, i * 0.142, head + 0.035, 0.301, 0.137, 0.15, 0.111, 2);
      b(
        ink,
        i * 0.142 + dir * 0.041,
        head + 0.045,
        0.401,
        0.055,
        0.071,
        0.035,
        2,
      );
    }
    b(ink, 0, head - 0.126, 0.31, 0.12, 0.033, 0.033);
    let style = u.f === 16 ? u.look : u.f % 4;
    if (style === 0)
      for (let i of [-1, 0, 1])
        b(gold, 0.21 * i, head + 0.5, 0, 0.135, 0.34, 0.135, 3);
    if (style === 1)
      b(accent, -dir * 0.36, head + 0.28, 0, 0.31, 0.112, 0.16, 0, -0.36);
    if (style === 2)
      for (let i of [-1, 1])
        b(white, i * 0.32, head + 0.44, 0, 0.15, 0.44, 0.15, 3, -i * 0.63);
    if (style === 3) b(c, 0, head + 0.58, 0, 0.37, 0.69, 0.37, 3, -0.19);
    if (r === 1) b(accent, dir * 0.39, 0.64, 0.24, 0.29, 0.405, 0.14, 2);
    if ([2, 6, 7].includes(r))
      b(accent, dir * 0.52, 0.89 + swing * 0.21, 0.12, 0.16, 0.16, 0.16, 1);
    if (r === 3) {
      b(white, 0, 0.65, 0.26, 0.09, 0.28, 0.055);
      b(white, 0, 0.65, 0.26, 0.28, 0.09, 0.055);
    }
    if (r === 4) b(ink, 0, head - 0.25, 0.19, 0.3, 0.21, 0.16, 1);
  }
  if (show && hp > 0) {
    let yy = y + (r >= 8 ? 3 : 2.18) * k;
    p(ink, x, yy, z, 0.92, 0.105, 0.12);
    p(c, x - 0.44 * (1 - hp), yy + 0.038, z + 0.05, 0.88 * hp, 0.08, 0.115);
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
  camera.updateMatrixWorld();
}
export function draw(t, army, film, frame, opts = {}) {
  folk.clear();
  if (active === "home") {
    focus = [0, 0];
    tilt = 0.32;
    pan = 0.13;
    for (let i of [-1, 1]) {
      actor(
        units[i < 0 ? 2 : 22],
        i * 1.85,
        1.2,
        0.07,
        t * 0.002,
        i < 0 ? 0 : 1,
        -i,
        0.06 * Math.sin(t * 0.003 + i),
        0.6 + 0.4 * Math.sin(t * 0.003),
        i < 0 ? 1.6 : 2.2,
      );
      for (let j = 0; j < 4; j++)
        actor(
          units[4 + j + i + 1],
          i * (3 + j * 0.85),
          -1.1 + j * 0.9,
          0,
          t * 0.005 + j,
          i < 0 ? 0 : 1,
          -i,
          0,
          0,
          1.24,
        );
    }
  } else if (active === "deploy") {
    for (let [n, x, z] of army.list) {
      let u = spec(army, n);
      x *= side ? 1 : -1;
      actor(u, x, z, 0.11, 0, side, side ? -1 : 1);
    }
    if (mode === 2)
      for (let i of [-1, 1])
        actor(
          { r: 13, f: 15, size: 1.5 },
          i * 14,
          0,
          0.12,
          0,
          i > 0 ? 1 : 0,
          -i,
        );
    if (opts.hover) {
      let [x, z] = opts.hover;
      folk.put(gold, x, 0.145, z, 0.94, 0.06, 0.94);
      if (opts.reach)
        for (let j = 0; j < 36; j++) {
          let a = (j * Math.PI) / 18;
          folk.put(
            cream,
            x + opts.reach * Math.cos(a),
            0.45,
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
      next = film.frames[i + 1] || rows;
    if (opts.camera === "Cinema") {
      pan = Math.sin(frame * 0.013) * 0.38;
      tilt = 0.69;
      zoom = 1.16;
      focus = [0, 0];
    }
    if (opts.camera === "Follow" || opts.camera === "POV") {
      let a = rows[opts.follow] || rows[0];
      focus = [a[0], a[1]];
      zoom = opts.camera === "POV" ? 5 : 2.6;
      tilt = opts.camera === "POV" ? 0.16 : 0.62;
      pan = -a[3] * 1.37;
    }
    latest = rows;
    rows.forEach(([x, z, hp, dir, hit, strike], id) => {
      let u = film.all[id],
        death = hp ? 0 : Math.min(1, (frame - (u.dead || frame)) / 7);
      if (death >= 1) return;
      let b = next[id] || rows[id],
        move = b[0] !== x || b[1] !== z;
      x += (b[0] - x) * (seq - i);
      z += (b[1] - z) * (seq - i);
      let y = elevation(theme, x, z);
      folk.put(
        0x425058,
        x,
        y + 0.025,
        z,
        0.33 * u.size,
        0.018,
        0.29 * u.size,
        4,
      );
      actor(
        u,
        x + death * dir,
        z,
        y +
          0.08 +
          Math.sin(death * Math.PI) * 1.26 +
          Math.max(0, 1 - (frame - hit) / 3) * 0.28,
        move ? frame * 1.18 : 0,
        u.i,
        dir,
        death * dir * 2.4 + (move ? 0.09 * Math.sin(frame + id) : 0),
        Math.max(0, 1 - (frame - strike) / 4),
        1,
        hp / u.max,
        opts.bars,
        frame - hit < 1.5,
      );
    });
    for (let [at, x, z, X, Z, k, kind] of film.bursts) {
      let u = (frame - at) / 4;
      if (u < 0 || u > 1) continue;
      let xx = x + (X - x) * u,
        zz = z + (Z - z) * u;
      if (kind === 4) {
        folk.put(gold, X, 1 + 7 * (1 - u), Z, 1, 0.9, 1, 2);
        folk.put(
          0xff8337,
          X + 0.64,
          1 + 7 * (1 - u),
          Z + 0.67,
          0.65,
          0.23,
          0.6,
        );
      } else
        folk.put(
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
