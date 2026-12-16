import * as T from "three";
export const canvas = document.querySelector("canvas"),
  r = new T.WebGLRenderer({ canvas, antialias: true }),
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
    (mats[c] ??= new T.MeshStandardMaterial({ color: c, flatShading: true })),
  );
  o.scale.set(w, h, d);
  o.position.set(x, y, z);
  parent.add(o);
  return o;
}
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
  return a;
}
export const hero = player(blue),
  world = group(),
  hand = group(cam);
hero.position.set(2, 0, 8);
hero.rotation.y = -0.62;
box(hand, navy, 0.28, -0.26, -0.52, 0.19, 0.22, 0.59);
box(hand, blue, 0.28, -0.23, -0.55, 0.2, 0.12, 0.43);
box(hand, yellow, 0.28, -0.134, -0.53, 0.115, 0.075, 0.17);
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
  gym.visible = !!indoor;
  yard.visible = !indoor;
}
