// Indexed surfaces for the cast. Model space is Y-up, facing +Z.
// A fourth joint component encodes the moving part and its left/right side.
import * as T from "three";
export const team = -1;
const tau = Math.PI * 2,
  V = T.Vector3;
export function sculpt(detail = 1) {
  const pos = [],
    idx = [],
    colors = [],
    joints = [],
    masks = [],
    rgb = new T.Color();
  let joint = [0, 0, 0, 0],
    tone,
    mask;
  const sides = detail === 2 ? 20 : detail ? 10 : 6;
  function paint(c) {
    mask = +(c === team);
    tone = rgb.set(mask ? 0xffffff : c);
  }
  function point(v, light = 1) {
    pos.push(v.x, v.y, v.z);
    colors.push(tone.r * light, tone.g * light, tone.b * light);
    masks.push(mask);
    joints.push(...joint);
  }
  function pivot(k = 0, x = 0, y = 0, z = 0) {
    joint = [x, y, z, k];
  }
  function surface(c, m, n, fn, flip = false) {
    paint(c);
    const start = pos.length / 3;
    for (let i = 0; i <= m; i++)
      for (let j = 0; j < n; j++) {
        fn(i / m, (j * tau) / n, i);
        if (i < m) {
          let a = start + i * n + j,
            b = start + i * n + ((j + 1) % n);
          if (flip) idx.push(a, b, a + n, b, b + n, a + n);
          else idx.push(a, a + n, b, b, a + n, b + n);
        }
      }
  }
  const sp = (n, k) => Math.sign(n) * Math.abs(n) ** k;
  // Superellipsoids with independently controlled roundness, tilt and taper.
  function oval(
    c,
    x,
    y,
    z,
    w,
    h = w,
    d = w,
    rx = 0,
    ry = 0,
    rz = 0,
    p = 1,
    taper = 0,
  ) {
    const q = new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)),
      v = new V(),
      o = new V(x, y, z);
    let n = Math.max(
      5,
      Math.round(sides * (Math.max(w, h, d) < 0.115 ? 0.68 : 1)),
    );
    if (p < 0.8) n = Math.ceil(n / 4) * 4;
    surface(c, Math.max(4, Math.ceil(n * 0.62)), n, (u, a) => {
      let t = (u - 0.5) * 3.14,
        r = sp(Math.cos(t), p),
        s = sp(Math.sin(t), p);
      v.set(
        w * r * sp(Math.cos(a), p) * (1 + taper * s),
        h * s,
        d * r * sp(Math.sin(a), p),
      )
        .applyQuaternion(q)
        .add(o);
      point(v, 0.76 + 0.24 * u);
    });
  }
  function block(c, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
    oval(c, x, y, z, w, h, d, rx, ry, rz, 0.34);
  }
  // Horizontal sections of a garment, face or shell: y, width, depth, sagittal offset.
  function loft(c, rows, x = 0, z = 0) {
    let v = new V();
    surface(c, rows.length - 1, sides, (u, a, i) => {
      const [y, r, d = r, k = 0] = rows[i];
      point(
        v.set(x + Math.cos(a) * r, y, z + Math.sin(a) * d + k),
        0.7 + 0.3 * u,
      );
    });
  }
  // Parallel-transport a ring along a spline with a varying radius.
  function arc(c, ...knots) {
    let path = new T.CatmullRomCurve3(
        knots.map((k) => new V(...k.slice(0, 3))),
      ),
      l = knots.length - 1,
      n = Math.max(4, Math.round(sides * 0.58));
    let tangent,
      u = new V(),
      v = new V(),
      o,
      r,
      tmp = new V();
    surface(
      c,
      l * (detail === 2 ? 4 : detail ? 2 : 1),
      n,
      (t, a) => {
        if (!a) {
          o = path.getPoint(t);
          tangent = path.getTangent(t);
          if (t === 0) u.set(0, 1, 0);
          if (Math.abs(u.dot(tangent)) > 0.998) u.set(1, 0, 0);
          u.addScaledVector(tangent, -tangent.dot(u)).normalize();
          v.crossVectors(tangent, u);
          let j = Math.min(l - 1, Math.floor(t * l));
          r = T.MathUtils.lerp(knots[j][3], knots[j + 1][3], t * l - j);
        }
        point(
          tmp
            .copy(o)
            .addScaledVector(u, Math.cos(a) * r)
            .addScaledVector(v, Math.sin(a) * r),
          0.88 + 0.12 * Math.cos(a),
        );
      },
      true,
    );
  }
  function hoop(c, x, y, z, r, t, rx = 0, ry = 0) {
    const q = new T.Quaternion().setFromEuler(new T.Euler(rx, ry, 0)),
      v = new V(),
      o = new V(x, y, z);
    surface(
      c,
      detail === 2 ? 28 : 14,
      detail ? 8 : 4,
      (u, a) => {
        let k = r + t * Math.cos(a);
        point(
          v
            .set(k * Math.cos(u * tau), Math.sin(a) * t, k * Math.sin(u * tau))
            .applyQuaternion(q)
            .add(o),
        );
      },
      true,
    );
  }
  function finish() {
    const g = new T.BufferGeometry();
    for (let [key, data, n] of [
      ["position", pos, 3],
      ["color", colors, 3],
      ["badge", masks, 1],
      ["hinge", joints, 4],
    ])
      g.setAttribute(key, new T.Float32BufferAttribute(data, n));
    g.setIndex(idx);
    g.computeVertexNormals();
    g.computeBoundingBox();
    return g;
  }
  return { pivot, oval, block, arc, hoop, loft, finish, detail };
}
function bind(shader) {
  shader.vertexShader =
    "attribute vec4 joints; attribute vec4 hinge; attribute vec4 motion; attribute float eyelid; attribute float badge;\n" +
    shader.vertexShader
      .replace(
        "#include <color_vertex>",
        "vColor = mix(color.rgb,instanceColor.rgb*color.rgb,badge); vColor = motion.w<0.?vColor*.42:mix(vColor,vec3(1.),motion.w);",
      )
      .replace(
        "#include <beginnormal_vertex>",
        "#include <beginnormal_vertex>\nobjectNormal=rig()*objectNormal;",
      )
      .replace(
        "#include <begin_vertex>",
        "vec3 transformed=rig()*(position-hinge.xyz)+hinge.xyz;",
      )
      .replace(
        "void main() {",
        `
 mat3 rig(){
   float k=abs(hinge.w),s=sign(hinge.w),a=0.;
   vec3 axis=vec3(1.,0.,0.);
   if(k==1.)a=s*motion.x+(s<0.?joints.x:joints.y);
   if(k==2.)a=-s*motion.x*.7-motion.y+(s<0.?joints.z:joints.w);
   if(k==3.){a=s*motion.z;axis=vec3(0.,0.,1.);}
   if(k==4.){a=s*motion.z*.64;axis=vec3(0.,1.,0.);}
   if(k==5.)a=-motion.y*.55+motion.z*.14;
   if(k==6.){a=s*motion.z*.16;axis=vec3(0.,0.,1.);}
   if(k==7.)return mat3(1.,0.,0.,0.,eyelid,0.,0.,0.,1.);
   float c=cos(a),b=sin(a);
   return mat3(c)+outerProduct(axis,axis)*(1.-c)+mat3(0.,axis.z,-axis.y,-axis.z,0.,axis.x,axis.y,-axis.x,0.)*b;
 }
 void main() {`,
      );
}
// Shared meshes are created only for units actually in view. The shadow pass
// uses the same joint transforms as the colour pass.
export function cast(scene, build) {
  const material = new T.MeshPhongMaterial({
    vertexColors: true,
    shininess: 24,
    specular: 0x313040,
    side: T.DoubleSide,
  });
  const depth = new T.MeshDepthMaterial({
    depthPacking: T.RGBADepthPacking,
    side: T.DoubleSide,
  });
  material.onBeforeCompile = depth.onBeforeCompile = bind;
  const cache = new Map(),
    color = new T.Color();
  let serial = 0;
  function start() {
    serial++;
    for (const m of cache.values()) m.count = 0;
  }
  function render(id, level, matrix, c, o, offset) {
    let key = id * 3 + level,
      m = cache.get(key);
    if (!m) {
      let g = build(id, level);
      g.setAttribute(
        "motion",
        new T.InstancedBufferAttribute(new Float32Array(256 * 4), 4),
      );
      g.setAttribute(
        "eyelid",
        new T.InstancedBufferAttribute(new Float32Array(256), 1),
      );
      g.setAttribute(
        "joints",
        new T.InstancedBufferAttribute(new Float32Array(256 * 4), 4),
      );
      m = new T.InstancedMesh(g, material, 256);
      m.frustumCulled = false;
      m.customDepthMaterial = depth;
      m.castShadow = m.receiveShadow = true;
      m.count = 0;
      scene.add(m);
      cache.set(key, m);
    }
    m.used = serial;
    let j = m.count++,
      t = (o.t || 0) * 0.008 + offset;
    m.setMatrixAt(j, matrix);
    m.setColorAt(j, color.set(c));
    m.geometry.attributes.eyelid.setX(
      j,
      o.corpse
        ? 0.06
        : Math.max(
            0.06,
            1 -
              0.52 * (o.hit || 0) -
              0.24 * (o.swing || 0) -
              0.94 * Math.pow(Math.max(0, Math.cos(t * 0.2 + offset + 2)), 256),
          ),
    );
    const stride = o.move ? 0.71 * Math.sin(o.phase) : 0.025 * Math.sin(t),
      swing = o.swing || 0;
    const crouch =
      id === 9 && o.move ? 0.8 * Math.abs(Math.sin(o.phase * 0.47)) : 0;
    const strike = o.party ? 2.55 : swing * (1.06 + (id % 5) * 0.1);
    const joints = m.geometry.attributes.joints;
    if (o.joints) joints.setXYZW(j, ...o.joints);
    else
      joints.setXYZW(
        j,
        crouch,
        crouch,
        o.party ? 0 : strike * 0.43,
        -(o.hit || 0) * 0.4,
      );
    m.geometry.attributes.motion.setXYZW(
      j,
      o.joints
        ? 0
        : o.air > 0.15
          ? Math.sin(t * 2.4 + id) * 1.25
          : id === 9
            ? 0
            : stride,
      o.joints
        ? 0
        : strike + (o.air > 0.15 ? 0.85 + 0.55 * Math.cos(t * 2) : 0),
      o.corpse ? 0 : 0.65 * Math.sin(t),
      o.corpse ? -1 : o.flash ? 1 : 0,
    );
  }
  function flush() {
    for (let [key, m] of cache) {
      m.visible = m.count > 0;
      if (m.visible) {
        for (let a of [
          m.instanceMatrix,
          m.instanceColor,
          m.geometry.attributes.eyelid,
          m.geometry.attributes.motion,
          m.geometry.attributes.joints,
        ]) {
          a.clearUpdateRanges();
          a.addUpdateRange(0, m.count * a.itemSize);
          a.needsUpdate = true;
        }
      } else if (serial - m.used > 32) {
        scene.remove(m);
        m.geometry.dispose();
        m.dispose();
        cache.delete(key);
      }
    }
  }
  return { start, render, flush };
}
