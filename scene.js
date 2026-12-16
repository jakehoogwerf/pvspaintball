import * as T from "three";
export const canvas = document.querySelector("canvas"),
  r = new T.WebGLRenderer({ canvas, antialias: false }),
  s = new T.Scene(),
  cam = new T.PerspectiveCamera(70, 1, 0.035, 130);
function size() {
  r.setSize(innerWidth, innerHeight);
  cam.aspect = innerWidth / innerHeight;
  cam.updateProjectionMatrix();
}
size();
window.onresize = size;
s.background = new T.Color(0x81d8fa);
s.fog = new T.Fog(0xa3dcfa, 32, 83);
let sun = new T.DirectionalLight(0xfff4d8, 2.25);
sun.position.set(-10, 16, 6);
s.add(sun, new T.HemisphereLight(0xfffaff, 0xc2b6cb, 1.85), cam);
const cube = new T.BoxGeometry(),
  ball = new T.IcosahedronGeometry(1, 1),
  mats = {};
export const blue = 0x00bade,
  pink = 0xff3867,
  navy = 0x152438,
  yellow = 0xffcc24;
export function group(parent = s) {
  let o = new T.Group();
  parent.add(o);
  return o;
}
export function box(parent, c, x, y, z, w, h, d, round = false) {
  let o = new T.Mesh(
    round ? ball : cube,
    (mats[c] ??= new T.MeshToonMaterial({ color: c })),
  );
  o.castShadow = h > 0.14;
  o.receiveShadow = true;
  o.scale.set(w, h, d);
  o.position.set(x, y, z);
  parent.add(o);
  return o;
}
const outline = new T.MeshBasicMaterial({ color: 0x10172b, side: T.BackSide });
export function player(c, k = 0, hat = false) {
  let a = group(),
    b = (...v) => box(a, ...v);
  for (let i of [-1, 1]) {
    b(navy, i * 0.18, 0.32, 0, 0.27, 0.63, 0.33);
    b(0x293754, i * 0.18, 0.14, 0.06, 0.32, 0.26, 0.46);
    b(c, i * 0.43, 0.99, 0, 0.25, 0.39, 0.36);
    b(navy, i * 0.42, 0.81, 0.19, 0.24, 0.24, 0.53);
    b(yellow, i * 0.43, 1, 0.19, 0.17, 0.075, 0.02);
  }
  b(c, 0, 0.94, 0, 0.65, 0.77, 0.43);
  b(navy, 0, 0.73, 0.23, 0.67, 0.16, 0.07);
  b(0xffffff, 0, 1.11, 0.23, 0.3, 0.08, 0.03);
  b(0xffffff, 0, 1.11, 0.23, 0.08, 0.29, 0.03);
  b(navy, 0, 1.61, 0, 0.53, 0.49, 0.46, true);
  b(c, 0, 1.81, 0, 0.55, 0.39, 0.49, true);
  b(navy, 0, 1.66, 0.36, 0.96, 0.39, 0.27);
  b(0x075077, 0, 1.68, 0.505, 0.84, 0.27, 0.05);
  b(0x80fafd, -0.13, 1.76, 0.535, 0.47, 0.045, 0.01);
  b(0xffffff, 0.18, 1.76, 0.536, 0.09, 0.045, 0.01);
  for (let i = -2; i <= 2; i++)
    b(0x516680, i * 0.07, 1.39, 0.421, 0.035, 0.13, 0.03);
  b(hat ? yellow : c, 0, 1.94, 0.32, 1.04, 0.09, 0.64);
  b([yellow, 0xff693b, 0x92ee72, 0xbc75ff][k % 4], 0, 2.1, 0, 0.18, 0.18, 0.59);
  b(navy, 0.22, 0.95, 0.65, 0.25, 0.24, 0.85);
  b(c, 0.22, 0.95, 1.06, 0.28, 0.27, 0.24);
  b(yellow, 0.22, 1.18, 0.62, 0.19, 0.18, 0.32);
  costume(a, k, c);
  ink(a);
  return a;
}
export const hero = player(blue),
  world = group(),
  hand = group(cam);
hero.position.set(2, 0, 8);
hero.rotation.y = -0.62;
box(hand, navy, 0.28, -0.26, -0.52, 0.19, 0.22, 0.59);
box(hand, blue, 0.28, -0.23, -0.55, 0.2, 0.12, 0.43);
box(hand, yellow, 0.28, -0.16, -0.54, 0.08, 0.04, 0.09);
hand.visible = false;
box(s, 0x68b989, 0, -0.16, 0, 85, 0.3, 85);
for (let i of [-1, 1]) {
  box(s, 0xe6ae78, 0, 4, i * 23, 43, 8, 4);
  box(s, navy, 0, 8, i * 23, 44, 0.43, 5);
  for (let j = -6; j <= 6; j++) {
    for (let y of [2, 5.8])
      box(s, 0x285474, j * 3, y, i * 20.96, 2.35, 2, 0.12);
    box(s, 0xfff1c9, j * 3 + 1.42, 4, i * 20.9, 0.25, 8, 0.28);
  }
  box(s, i < 0 ? pink : blue, 0, 0.02, i * 14, 30, 0.04, 11);
  box(s, 0xfbf4cf, i * 15.25, 1, 0, 0.5, 2, 40);
  for (let j = -3; j <= 3; j++) {
    let z = j * 6;
    box(s, 0x875744, i * 18, 2, z, 0.8, 4, 0.8);
    box(s, 0x369565, i * 18, 5, z, 2.7, 3 + (j % 2), 2.5, true);
    box(s, 0xffffff, i * 13, 14, z * 2, 6, 1, 3, true);
  }
  box(s, 0xfff5cb, i * 11, 0.05, 0, 0.13, 0.03, 39);
}
box(s, 0xffffff, 0, 0.05, 0, 30, 0.03, 0.14);
let sign = document.createElement("canvas");
sign.width = 1024;
sign.height = 128;
let ctx = sign.getContext("2d");
ctx.fillStyle = "#142943";
ctx.fillRect(0, 0, 1024, 128);
ctx.fillStyle = "white";
ctx.font = "bold 78px Arial";
ctx.textAlign = "center";
ctx.fillText("WESTSIDE  •  HIGH", 512, 93);
for (let i of [-1, 1]) {
  let o = new T.Mesh(
    new T.PlaneGeometry(14, 1.75),
    new T.MeshBasicMaterial({
      map: new T.CanvasTexture(sign),
      side: T.DoubleSide,
    }),
  );
  s.add(o);
  o.position.set(0, 8, i * 20.6);
  o.rotation.y = i > 0 ? Math.PI : 0;
}
export function lobby() {
  stretch(false);
  cam.fov = 70;
  cam.updateProjectionMatrix();
  cam.position.set(0, 1.35, 10.7);
  cam.rotation.set(0, -0.23, 0);
  hero.visible = true;
  world.visible = hand.visible = false;
  r.render(s, cam);
}
const gym = group(),
  yard = group();
for (let sign of [-1, 1]) {
  box(gym, 0xf9d9a3, sign * 15.51, 6, 0, 0.5, 12, 41);
  box(gym, navy, sign * 15.18, 2, 0, 0.26, 4, 41);
  box(gym, 0xf9d9a3, 0, 6, sign * 20.55, 32, 12, 0.5);
  box(gym, sign > 0 ? blue : pink, 0, 2, sign * 20.15, 31, 4, 0.35);
  box(gym, 0xffffff, 0, 5.1, sign * 19.84, 4, 2.4, 0.22);
  box(gym, navy, 0, 5, sign * 19.71, 1.7, 1.1, 0.1);
  box(gym, 0xffffff, 0, 5, sign * 19.64, 1.53, 0.94, 0.1);
  box(gym, 0xff532d, 0, 4.5, sign * 19.2, 1.25, 0.13, 1);
  for (let i = -2; i <= 2; i++) {
    box(gym, 0x87c6ef, sign * 15.18, 8, i * 7, 0.2, 3, 5.5);
    box(gym, 0xfdfbf2, sign * 7, 11.45, i * 7, 5, 0.14, 1);
    box(yard, 0x418c57, sign * 16, 1, i * 7, 1.2, 1.2, 2, true);
  }
  for (let x of [-10, 10]) {
    let post = group(yard);
    post.position.set(x, 0, sign * 20);
    box(post, navy, 0, 3.1, 0, 0.13, 6.2, 0.13);
    box(post, sign > 0 ? blue : pink, 1.2, 5.4, 0, 2.4, 1.5, 0.09);
    box(post, 0xffffff, 1.2, 5.4, 0, 0.6, 0.6, 0.11).rotation.z = 0.78;
  }
}
box(gym, 0x41566b, 0, 12, 0, 32, 0.5, 41);
for (let i = -7; i <= 7; i++)
  box(gym, i % 2 ? 0xd8a572 : 0xe8b888, i * 2, 0.002, 0, 1.99, 0.02, 40);
for (let j = -3; j <= 3; j++) box(gym, navy, 0, 11.7, j * 6, 31, 0.4, 0.25);
gym.visible = false;
export function arena(indoor) {
  stretch(true);
  gym.visible = !!indoor;
  yard.visible = !indoor;
}
export function lighting(level, sunset) {
  r.setPixelRatio([0.68, 1, Math.min(devicePixelRatio, 1.6)][level]);
  size();
  r.shadowMap.enabled = level > 0;
  r.shadowMap.type = T.PCFSoftShadowMap;
  sun.castShadow = level > 0;
  Object.assign(sun.shadow.camera, {
    left: -28,
    right: 28,
    bottom: -28,
    top: 28,
    near: 0.1,
    far: 95,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.035;
  sun.position.set(-18, sunset ? 14 : 32, 15);
  sun.color.set(sunset ? 0xffab70 : 0xfff6df);
  s.background.set(sunset ? 0xffac98 : 0x76cff7);
  s.fog.color.set(sunset ? 0xffceaf : 0xb0e3fc);
}
export function setHero(k, hat, c = blue) {
  let fresh = player(c, k, hat);
  hero.clear();
  hero.add(...fresh.children.slice());
  s.remove(fresh);
}
function costume(a, k, c) {
  const b = (...v) => box(a, ...v),
    white = 0xffffed,
    accent = [
      0xffdd34, 0xff7687, 0x7aeac9, 0xb774ff, 0xffb72e, 0xff7740, 0xb5ec55,
      0x99e987,
    ][k];
  b(navy, 0, 0.95, -0.29, 0.67, 0.71, 0.29);
  b(accent, 0, 1.08, -0.44, 0.53, 0.08, 0.04);
  for (let i of [-1, 1]) {
    b(navy, i * 0.52, 1.66, 0.04, 0.13, 0.48, 0.32);
    b(accent, i * 0.593, 1.68, 0.06, 0.05, 0.28, 0.19);
    b(c, i * 0.18, 0.14, 0.296, 0.25, 0.07, 0.035);
    b(white, i * 0.32, 0.46, 0, 0.022, 0.31, 0.12);
    b(navy, i * 0.42, 0.81, 0.48, 0.26, 0.28, 0.21, true);
    b(accent, i * 0.44, 0.88, 0.43, 0.23, 0.06, 0.17);
  }
  if (!k) {
    b(yellow, 0, 1.99, 0.32, 1.06, 0.1, 0.57);
    for (let i of [-1, 1]) b(white, i * 0.26, 0.99, 0.23, 0.045, 0.55, 0.03);
    b(navy, 0, 1.08, 0.27, 0.11, 0.17, 0.06);
  }
  if (k === 1) {
    b(white, 0, 0.93, 0.26, 0.56, 0.66, 0.05);
    for (let i = 0; i < 6; i++) {
      b(
        [pink, yellow, blue][i % 3],
        0.17 * Math.sin(i * 5),
        0.74 + i * 0.085,
        0.295,
        0.068,
        0.064,
        0.02,
        true,
      );
      b(
        [pink, yellow, 0xbf6aff][i % 3],
        (i - 2.5) * 0.13,
        2.17,
        0.12,
        0.16,
        0.21,
        0.23,
        true,
      );
    }
  }
  if (k === 2 || k === 6)
    for (let i of [-1, 1]) {
      b(k === 2 ? navy : 0x9e4930, i * 0.22, 1.68, 0.54, 0.438, 0.345, 0.04);
      b(0x247ba0, i * 0.22, 1.69, 0.57, 0.35, 0.27, 0.03);
      b(white, i * 0.22, 1.75, 0.59, 0.2, 0.035, 0.01);
    }
  if (k === 2)
    for (let n = 0; n < 9; n++)
      b(
        white,
        ((n % 3) - 1) * 0.085,
        0.8 + Math.floor(n / 3) * 0.075,
        0.28,
        0.061,
        0.05,
        0.04,
      );
  if (k === 3) {
    b(navy, 0, 2.14, 0, 1.16, 0.13, 0.23);
    for (let i of [-1, 1]) b(0xcd73ff, i * 0.6, 1.8, 0, 0.18, 0.68, 0.32);
    for (let i = 0; i < 4; i++)
      b(
        [blue, pink, yellow, 0x75ffaa][i],
        0,
        0.75 + i * 0.1,
        -0.47,
        0.57,
        0.06,
        0.07,
      );
  }
  if (k === 4) {
    b(navy, 0, 1, 0.255, 0.66, 0.55, 0.07);
    b(white, 0, 1.15, 0.3, 0.25, 0.23, 0.04);
    b(pink, 0, 1, 0.34, 0.1, 0.43, 0.04);
    b(navy, 0, 2.11, 0, 1.03, 0.27, 0.87);
    b(yellow, 0, 2.06, 0.45, 0.82, 0.047, 0.04);
  }
  if (k === 5)
    for (let i = 0; i < 9; i++)
      b(
        i % 2 ? white : yellow,
        Math.sin(i * 4) * 0.26,
        0.76 + 0.056 * i,
        0.29,
        0.07,
        0.07,
        0.04,
        true,
      );
  if (k === 6) {
    b(0x6a3828, 0, 2.25, -0.22, 0.33, 0.3, 0.32, true);
    b(0x953345, 0, 1.29, 0, 0.84, 0.18, 0.68);
  }
  if (k === 7) {
    b(yellow, 0, 2.09, 0, 0.59, 0.32, 0.51, true);
    b(yellow, 0, 2.14, 0, 0.09, 0.31, 1);
    for (let i of [-1, 1]) b(0x3a5364, i * 0.24, 1, 0.28, 0.14, 0.61, 0.06);
  }
}
export function equip(k, c) {
  while (hand.children.length > 3) hand.remove(hand.children.at(-1));
  let b = (...v) => box(hand, ...v),
    accent = [
      yellow,
      0xff76af,
      0x70ffcc,
      0xb373ff,
      0xffaf2a,
      0xff7940,
      0xb5ec55,
      0x99e987,
    ][k];
  b(navy, 0.29, -0.26, -0.89, 0.145, 0.15, 0.54);
  b(c, 0.29, -0.26, -1.09, 0.18, 0.18, 0.13);
  b(navy, 0.28, -0.17, -0.65, 0.115, 0.08, 0.12);
  b(navy, 0.28, -0.104, -0.6, 0.138, 0.086, 0.19, true);
  b(accent, 0.28, -0.08, -0.6, 0.14, 0.049, 0.18, true);
  for (let j = 0; j <= (k % 4) + 2; j++)
    b(navy, 0.177, -0.22, -0.43 - j * 0.045, 0.016, 0.077, 0.022);
  b(c, -0.023, -0.446, -0.48, 0.177, 0.16, 0.51).rotation.y = -0.7;
  b(navy, 0.13, -0.345, -0.695, 0.103, 0.108, 0.13, true);
  for (let j = 0; j < 4; j++)
    b(0x364462, 0.157, -0.302, -0.76 + 0.042 * j, 0.053, 0.055, 0.021, true);
  b(c, 0.369, -0.412, -0.238, 0.138, 0.141, 0.317).rotation.x = 0.52;
  b(navy, 0.32, -0.333, -0.337, 0.12, 0.105, 0.114, true);
  b(accent, 0.34, -0.392, -0.29, 0.17, 0.045, 0.16);
}
// Back-facing shells outline the largest forms without a full-screen pass.
function ink(a) {
  for (let child of [...a.children]) {
    if (child.scale.length() < 0.62) continue;
    let edge = new T.Mesh(child.geometry, outline);
    edge.scale.set(...child.scale.toArray().map((v) => 1 + 0.023 / v));
    child.add(edge);
  }
}
const environment = group();
for (let o of [...s.children])
  if (o !== environment && o !== hero && o !== world && o !== cam && !o.isLight)
    environment.add(o);
export function stretch(active) {
  environment.scale.set(active ? 2 : 1, 1, active ? 2 : 1);
  s.fog.near = active ? 60 : 32;
  s.fog.far = active ? 115 : 83;
}
// Batch repeated static scenery without merging independently destructible pieces.
export function batch(root) {
  const bins = new Map();
  for (let o of root.children) {
    if (
      !o.isMesh ||
      o.isInstancedMesh ||
      o.children.length ||
      o.geometry !== cube
    )
      continue;
    if (!bins.has(o.material)) bins.set(o.material, []);
    bins.get(o.material).push(o);
  }
  for (let [mat, list] of bins) {
    if (list.length < 3) continue;
    let mesh = new T.InstancedMesh(cube, mat, list.length);
    mesh.receiveShadow = true;
    mesh.castShadow = list.some((o) => o.castShadow);
    list.forEach((o, i) => {
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
      root.remove(o);
    });
    root.add(mesh);
  }
}
batch(environment);
batch(gym);
batch(yard);
export const skyObjects = environment.children;
// One draw per geometry for base pieces. Individual models still own their transforms.
export function instanceBuildings(models) {
  const batches = new Map(),
    matrix = new T.Matrix4();
  for (let root of models) {
    if (!root.parent) continue;
    root.removeFromParent();
    root.traverse((o) => {
      if (!o.isMesh) return;
      o.updateMatrix();
      if (!batches.has(o.geometry)) batches.set(o.geometry, []);
      batches.get(o.geometry).push({ root, o });
    });
  }
  const records = [];
  for (let [geometry, list] of batches) {
    const mesh = new T.InstancedMesh(
      geometry,
      new T.MeshToonMaterial(),
      list.length,
    );
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    list.forEach(({ o }, i) => mesh.setColorAt(i, o.material.color));
    world.add(mesh);
    records.push({ list, mesh });
  }
  let height = -1;
  return function update(force = false) {
    let h = models[0]?.scale.y;
    if (!force && height === h) return;
    height = h;
    for (let root of models) root.updateMatrix();
    for (let { list, mesh } of records) {
      list.forEach(({ root, o }, i) => {
        if (root.visible) matrix.multiplyMatrices(root.matrix, o.matrix);
        else matrix.makeScale(0, 0, 0);
        mesh.setMatrixAt(i, matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
    }
  };
}
export function scaleForPlay(level) {
  if (level === 0)
    r.setPixelRatio(Math.min(0.68, 850 / innerWidth, 510 / innerHeight));
}
