import * as T from "three";
import {
  batch,
  skyObjects,
  box,
  group,
  navy,
  yellow,
  blue,
  pink,
  s,
  world,
} from "./scene";
export const price = [3, 2, 5, 6, 2, 4, 3, 1, 2, 5, 2, 0, 0, 3, 4, 4];
export function structure(parent, b, c, map = 0) {
  let o = group(parent),
    h = b.h,
    t = b.k,
    white = 0xfffbe0;
  let d = (...v) => box(o, ...v);
  o.position.set(b.x, 0, b.z);
  if (b.house) {
    let y = b.bottom || 0,
      h = b.h - y;
    d(
      b.stair
        ? navy
        : [
            0xe18551, 0x24547d, 0x3e8e80, 0xeba53e, 0x896048, 0x885bad,
            0x6a8197, 0xe2577a,
          ][map],
      0,
      y + h / 2,
      0,
      b.w * 2,
      h,
      b.d * 2,
    );
    d(
      b.stair ? yellow : 0xffedce,
      0,
      b.h - 0.06,
      0,
      b.w * 2 + 0.03,
      0.12,
      b.d * 2 + 0.03,
    );
    if (!b.stair && !y) d(navy, 0, 1, 0, b.w * 2 + 0.04, 0.24, b.d * 2 + 0.04);
    return o;
  }
  o.rotation.y = ((b.rot || 0) * Math.PI) / 2;
  if (b.i === 2)
    c = [
      0xffa426, 0xe86930, 0xbd7951, 0xffbe16, 0x996642, 0x9e69ed, 0x607892,
      0xfe527c,
    ][map];
  if (b.stair) {
    d(navy, 0, h / 2, 0, 2.3, h, 2);
    d(c, 0, h, 0, 2.35, 0.05, 2);
    d(white, 0, h + 0.025, 0.9, 2.33, 0.03, 0.08);
    return o;
  }
  if (t === 15) {
    d(navy, 0, 2.17, 0, 2.3, 0.18, 2);
    d(c, 0, 2.355, 0, 2.3, 0.19, 2);
    for (let x of [-1, 1])
      for (let z of [-0.9, 0.9]) d(navy, x, 1.05, z, 0.13, 2.1, 0.13);
    return o;
  }
  if (t === 14) {
    d(navy, 0, 0.12, 0, 2.3, 0.24, 2);
    d(c, 0, 0.39, 0, 0.68, 0.38, 0.68, true);
    d(yellow, 0, 0.62, 0, 0.22, 0.22, 0.22, true);
    return o;
  }
  if (t === 13) {
    d(navy, 0, 0.07, 0, 2.3, 0.14, 2);
    for (let z of [-0.45, 0.18])
      for (let j of [-1, 1])
        d(0x62ffba, j * 0.38, 0.16, z, 0.98, 0.04, 0.19).rotation.y = -j * 0.59;
    return o;
  }
  if (t === 12) c = yellow;
  if (t === 5) c = 0x48da93;
  if (t === 6) c = 0x632abd;
  d(navy, 0, 0.055, 0, 2.32, 0.11, 2.03);
  if (b.i === 2 && map === 2 && h < 1.2) {
    d(0xe7a55a, 0, h, 0, 2.3, 0.15, 2);
    for (let i of [-1, 1])
      for (let j of [-1, 1]) d(navy, i * 0.91, h / 2, j * 0.83, 0.15, h, 0.15);
    d(pink, 0, h + 0.11, 0, 0.76, 0.09, 0.62);
    return o;
  }
  if (b.i === 2 && map === 4) {
    for (let i of [-1, 1]) d(0x8e593c, i * 0.87, h / 2, 0, 0.38, h, 1.94);
    for (let j = 0; j < 4; j++)
      d(0xad6a38, 0, (h * (j + 0.5)) / 4, 0, 2.25, h * 0.23, 2);
    return o;
  }
  if (b.i === 2 && map === 7) {
    d(c, 0, h / 2, 0, 1.18, h * 0.57, 1.02, true);
    d(white, 0, h * 0.55, 0, 1.22, 0.18, 1.05, true);
    return o;
  }
  d(c, 0, h / 2, 0, 2.26, h, 1.99);
  if (h < 1) {
    d(navy, 0, h + 0.02, 0, 1.76, 0.03, 1.6);
    for (let i of [-1, 1]) {
      let p = d(t === 4 ? pink : white, 0, h + 0.05, 0, 1.42, 0.04, 0.26);
      p.rotation.y =
        t === 5
          ? (i * Math.PI) / 4 + Math.PI / 4
          : t === 8
            ? i * 0.65
            : i * 0.8;
      if (t === 8) p.position.x = i * 0.48;
    }
    return o;
  }
  for (let i of [-1, 1]) {
    d(navy, i * 1.01, h / 2, 0, 0.21, h + 0.03, 2.045);
    d(c, i * 1.01, h * 0.82, 0, 0.22, 0.17, 2.07);
    d(navy, 0, h * 0.27, i, 0.82, 0.34, 0.036);
    for (let j = -1; j < 2; j++)
      d(
        b.up ? yellow : white,
        j * 0.23,
        h * 0.27,
        i * 1.025,
        0.1,
        0.21,
        0.027,
      ).rotation.z = -0.4;
  }
  d(navy, 0, h - 0.065, 0, 2.32, 0.14, 2.07);
  d(b.up ? yellow : c, 0, h + 0.015, 0, 2.11, 0.04, 1.84);
  if (t === 3) {
    d(navy, 0, h + 0.3, 0, 0.8, 0.64, 0.8, true);
    d(c, 0, h + 0.37, 0.42, 0.87, 0.42, 0.54);
    d(yellow, 0, h + 0.4, 0.74, 0.31, 0.25, 0.17);
  }
  if (t === 2) {
    d(navy, 0, h, 0, 2.7, 0.15, 2.4);
    for (let i = 1; i <= 6; i++)
      d(white, 0, i * 0.47, 1.045, 0.73, 0.085, 0.12);
  }
  if (t === 9 || t === 12) d(yellow, 0, h + 0.27, 0, 0.4, 0.4, 0.4, true);
  return o;
}
let decor = group();
export function decorate(m) {
  decor.scale.set(2, 1, 2);
  for (let o of decor.children) if (o.isInstancedMesh) o.dispose();
  decor.clear();
  let d = (...v) => box(decor, ...v);
  for (let i of [-1, 1]) {
    let col = i < 0 ? pink : blue;
    for (let n = -3; n <= 3; n++) {
      let z = n * 5.5;
      if (m === 0 || m === 2) {
        d(n % 2 ? 0x417393 : 0x2e5b78, i * 15.67, 1.55, z, 0.93, 3.1, 4.9);
        for (let j = -1; j <= 1; j++) {
          d(0x274a68, i * 15.17, 1.55, z + j * 1.54, 0.06, 3, 0.075);
          d(yellow, i * 15.12, 1.4, z + j * 1.54 + 0.3, 0.1, 0.29, 0.11);
        }
      }
      if (m === 1)
        for (let j = 0; j < 3; j++)
          d(
            j === 2 ? col : 0xffaa55,
            i * (15.25 + j * 0.05),
            2.55 + j * 0.44,
            z,
            0.25,
            0.37,
            5.4,
          );
      if (m === 2 && n === 0) {
        d(0x154944, 0, 3, i * 19.99, 15, 4, 0.25);
        d(0xffd8a8, 0, 1, i * 19.9, 15, 0.2, 0.42);
      }
      if (m === 3) {
        d(yellow, i * 16, 6, z, 0.55, 12, 0.55);
        d(navy, i * 16, 7, z, 0.66, 0.54, 0.66);
        d(yellow, i * 16, 10, z, 1, 0.6, 6);
      }
      if (m === 4) {
        d(0x71472e, i * 15.85, 3, z, 0.85, 6, 0.85);
        for (let j = 0; j < 3; j++)
          d(
            j % 2 ? 0x3b914e : 0x207659,
            i * 16,
            4 + 2 * j,
            z,
            3 - j * 0.56,
            2.6,
            3 - j * 0.56,
            true,
          );
      }
      if (m === 5) {
        d(0x305d82, i * 15.48, 3, z, 0.45, 6, 5.35);
        d(
          [yellow, pink, blue][Math.abs(n) % 3],
          i * 15.18,
          5,
          z,
          0.5,
          0.92,
          5.2,
        );
        d(white, i * 15.16, 2, z, 0.4, 4, 0.16);
      }
      if (m === 6) {
        d(0x527396, i * 21, 6, z, 6, 9 + Math.abs(n) * 6, 5);
        for (let j = 0; j < 6; j++)
          d(yellow, i * 17.94, j * 1.6 + 2, z, 0.2, 0.62, 4);
      }
      if (m === 7) d(n % 2 ? pink : blue, i * 15.9, 2, z, 1.12, 3, 2, true);
    }
    if (m === 4) {
      d(0x74472c, 0, 3.7, i * 20.95, 34, 7.4, 0.5);
      for (let x = -15; x < 16; x += 3) {
        d(0x945631, x, 3.9, i * 20.61, 0.33, 7.8, 0.25);
        d(0x35573a, x, 7.4, i * 20.9, 3.9, 3.6, 2.9, true);
      }
      d(0xffcc89, 0, 4.2, i * 20.22, 7, 2, 0.25);
    }
    if (m === 6) {
      d(0x284661, 0, 6, i * 20.53, 36, 12, 0.4);
      for (let x = -14; x < 15; x += 4)
        for (let k = 0; k < 3; k++)
          d(
            k === 1 ? 0x67acbc : 0xffdeb0,
            x,
            4 + k * 2.5,
            i * 20.26,
            2.9,
            1,
            0.12,
          );
    }
    if (m === 1 || m === 5) {
      for (let x of [-11, 11]) {
        d(0x122339, x, 6, i * 20, 5.3, 3.6, 0.35);
        d(col, x, 7, i * 19.8, 4.8, 0.47, 0.1);
        for (let z of [-1, 1])
          d(yellow, x + z, 5.7, i * 19.78, 1.18, 1.34, 0.1);
      }
    }
    if (m === 0) {
      for (let x of [-10, 10]) {
        d(0x273f55, x, 1.75, i * 20.58, 4.8, 3.5, 0.52);
        for (let j of [-1, 1])
          d(0x67bcce, x + j * 1.09, 2.13, i * 20.3, 1.95, 1.83, 0.14);
        d(col, x, 3.64, i * 20.48, 5.45, 0.36, 1.1);
      }
    }
    for (let n = -2; n <= 2; n++) {
      d(n % 2 ? white : col, n * 6, 2.85, i * 20.22, 5.94, 0.4, 0.28);
      d(navy, n * 6, 1.35, i * 20.28, 0.21, 2.7, 0.29);
    }
  }
  if ([3, 6].includes(m)) d(0x899db2, 0, 0, 0, 30, 0.033, 40);
  batch(decor);
}
const white = 0xfef7d6;
const geom = new T.PlaneGeometry(1.25, 1.25),
  inks = {};
export function splat(c) {
  if (!inks[c]) {
    let image = document.createElement("canvas");
    image.width = image.height = 128;
    let ctx = image.getContext("2d");
    ctx.fillStyle = "white";
    for (let j = 0; j < 28; j++) {
      let a = j * 2.4,
        rad = j === 0 ? 0 : (j * 19) % 55;
      ctx.beginPath();
      ctx.arc(
        64 + rad * Math.cos(a),
        60 + rad * Math.sin(a),
        j === 0 ? 29 : Math.max(2, 16 - rad * 0.29),
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
    for (let j of [44, 57, 80]) {
      ctx.fillRect(j, 73, 4, (j % 3) * 12 + 22);
      ctx.beginPath();
      ctx.arc(j + 2, 95 + (j % 3) * 12, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    inks[c] = new T.MeshBasicMaterial({
      color: c,
      map: new T.CanvasTexture(image),
      transparent: true,
      alphaTest: 0.3,
      side: T.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
  }
  return inks[c];
}
export function stain() {
  let m = new T.Mesh(geom, splat(blue));
  world.add(m);
  return m;
}
const rainGeo = new T.BufferGeometry(),
  positions = new Float32Array(1200);
for (let i = 0; i < positions.length; i += 3) {
  positions[i] = Math.random() * 31 - 15.5;
  positions[i + 1] = Math.random() * 14;
  positions[i + 2] = Math.random() * 40 - 20;
}
rainGeo.setAttribute("position", new T.BufferAttribute(positions, 3));
const drops = new T.Points(
  rainGeo,
  new T.PointsMaterial({
    color: 0xd3f4ff,
    size: 0.055,
    opacity: 0.76,
    transparent: true,
  }),
);
s.add(drops);
drops.scale.set(2, 1, 2);
drops.visible = false;
const clouds = skyObjects.filter((o) => o.position.y === 14),
  leaves = skyObjects.filter(
    (o) => o.position.y === 5 && Math.abs(o.position.x) === 18,
  );
export function breeze(now, rain) {
  clouds.forEach(
    (o, i) =>
      (o.position.x = (i < 7 ? -13 : 13) + Math.sin(now * 0.00013 + i) * 4),
  );
  leaves.forEach((o, i) => (o.rotation.z = 0.045 * Math.sin(now * 0.001 + i)));
  drops.visible = rain;
  if (rain) {
    for (let j = 1; j < positions.length; j += 3)
      positions[j] = 14 - ((now * 0.009 + j * 0.38) % 14);
    rainGeo.attributes.position.needsUpdate = true;
  }
}
