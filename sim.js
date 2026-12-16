export const classes = [
  ["PE Teacher", 100, 7, "Sprint", "Double speed"],
  ["Art Teacher", 105, 5.6, "Splash", "Wide paint hits"],
  ["Maths Teacher", 90, 6, "Focus", "Rapid fire"],
  ["IT Lead", 105, 5.7, "Outage", "Disable enemy gadgets"],
  ["Principal", 130, 4.9, "Assembly", "Paint pulse within 12 m"],
  ["Relief Teacher", 100, 6, "Stand-in", "Leave a decoy"],
  ["Librarian", 85, 6.5, "Hush", "Turn invisible"],
  ["Groundskeeper", 115, 5.4, "Maintenance", "Repair your base"],
];
export const tools = [
  "Wall",
  "Barricade",
  "Tower",
  "Turret",
  "Trap",
  "Heal",
  "Tunnel",
  "Fake wall",
  "Jump pad",
  "Factory",
  "Cover",
  "Erase",
];
export const modes = [
  "Tag race",
  "Staffroom siege",
  "King of the court",
  "Taking turns",
];
export const rules = [
  "Most tags wins. Respawn after each tag.",
  "Hit the gold safe behind their base. Each hit scores.",
  "Stand alone in the centre circle to score seconds.",
  "Tag race with alternating 10-second moves. Blue starts.",
];
export const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const side = (i) => (i ? -1 : 1);
function spawn(i) {
  return {
    x: 0,
    z: 18 * side(i),
    y: 0,
    a: i ? Math.PI : 0,
    v: 0,
    pitch: 0,
    shield: 2,
  };
}
export function start(l, mode, id) {
  let g = {
    l,
    mode,
    id,
    t: 0,
    b: [],
    p: [],
    paint: [],
    drops: [-10, 10].map((x) => ({ x, z: 0, cd: 0 })),
    pause: [false, false],
  };
  for (let i of [0, 1]) {
    let c = l[i].k;
    g.p.push({
      ...spawn(i),
      hp: classes[c][1],
      cd: 0,
      ult: 40,
      skill: 0,
      buff: 0,
      slow: 0,
      score: 0,
      tags: 0,
      shots: 0,
      hits: 0,
      damage: 0,
      slide: 0,
      rest: 0,
      fire: 0,
      step: 0,
    });
    for (let [n, raw] of Object.entries(l[i].base)) {
      let k = raw % 20,
        rot = Math.floor(raw / 20) % 4,
        up = raw >= 80;
      if (k >= 11 || n < 0 || n >= 36) continue;
      g.b.push({
        i,
        k,
        rot,
        up,
        x: ((n % 9) - 4) * 3 * side(i),
        z: (9 + Math.floor(n / 9) * 2.25) * side(i),
        h: [3, 1.1, 3.6, 1.6, 0.12, 0.2, 0.12, 3, 0.18, 1.7, 2][k],
        hp: (k === 0 ? 12 : 6) * (up ? 2 : 1),
        cd: 0,
      });
    }
    if (mode === 1)
      g.b.push({ i, k: 12, x: 4 * side(i), z: 18 * side(i), hp: 9999, h: 2.6 });
    for (let x of [-8, 5])
      g.b.push({ i: 2, k: 10, x: x * side(i), z: 4 * side(i), h: 2, hp: 9 });
  }
  return g;
}
const solid = (b) => b.hp > 0 && [0, 1, 2, 3, 9, 10, 12].includes(b.k);
const clamp = (v, m) => Math.max(-m, Math.min(m, v));
function mark(g, i, x, y, z, axis = 0, block = -1) {
  g.paint.push([i, x, y, z, axis, block]);
  if (g.paint.length > 100) g.paint.shift();
}
function hit(g, i, damage) {
  let p = g.p[1 - i],
    q = g.p[i];
  if (p.shield > 0) return;
  q.lastDamage = Math.round(damage * (g.l[1 - i].k === 4 ? 0.85 : 1));
  q.damage += q.lastDamage;
  p.hp -= damage * (g.l[1 - i].k === 4 ? 0.85 : 1);
  p.hurt = 0.22;
  q.confirm = 0.16;
  if (p.hp <= 0) {
    q.tags++;
    g.tag = { i, x: p.x, y: p.y, z: p.z, t: g.t, a: p.a };
    if (g.mode === 0 || g.mode === 3) q.score++;
    Object.assign(p, spawn(1 - i), {
      hp: classes[g.l[1 - i].k][1],
      skill: 0,
      buff: g.l[1 - i].k === 6 ? 4 : 0,
      slow: 0,
    });
  }
}
function shoot(g, i, p, q, k) {
  p.shots++;
  let dx = Math.sin(p.a),
    dz = -Math.cos(p.a),
    dy = Math.tan(p.pitch);
  let wide = k === 1 && p.skill > 0 ? 0.95 : k === 1 ? 0.33 : 0.16;
  for (let d = 0.25; d < 55; d += 0.16) {
    let x = p.x + dx * d,
      z = p.z + dz * d,
      y = p.y + eye(p) + dy * d;
    if (y <= 0 || Math.abs(x) > 14.9 || Math.abs(z) > 19.9) {
      if (y <= 0) mark(g, i, x, 0.081, z);
      else if (Math.abs(x) > 14.9) mark(g, i, Math.sign(x) * 14.96, y, z, 1);
      else mark(g, i, x, y, Math.sign(z) * 19.94, 2);
      break;
    }
    let b = g.b.find(
      (b) =>
        solid(b) &&
        Math.abs(x - b.x) < (b.rot % 2 ? 1 : 1.15) &&
        Math.abs(z - b.z) < (b.rot % 2 ? 1.15 : 1) &&
        y < b.h,
    );
    if (b) {
      if (b.k === 12) {
        if (b.i !== i) p.score++;
      } else b.hp -= p.buff > 0 ? 2 : 1;
      let w = b.rot % 2 ? 1.06 : 1.19,
        l = b.rot % 2 ? 1.19 : 1.06,
        n = g.b.indexOf(b);
      if (y > b.h - 0.15 && dy < -0.2) mark(g, i, x, b.h + 0.06, z, 0, n);
      else if (w - Math.abs(x - b.x) < l - Math.abs(z - b.z))
        mark(g, i, b.x + Math.sign(x - b.x) * w, y, z, 1, n);
      else mark(g, i, x, y, b.z + Math.sign(z - b.z) * l, 2, n);
      break;
    }
    if (
      Math.hypot(q.x - x, q.z - z) < 0.55 + wide &&
      y > q.y - wide &&
      y < q.y + eye(q) + 0.66 + wide
    ) {
      if (!q.shield) p.hits++;
      hit(g, i, p.buff > 0 ? 37 : 25);
      mark(g, i, x, 0.09, z);
      break;
    }
  }
}
export function tick(g, inputs, dt) {
  if (g.pause.every(Boolean) || g.t >= 180) return;
  g.t = Math.min(180, g.t + dt);
  for (let b of [...g.b, ...g.drops]) b.cd -= dt;
  for (let i of [0, 1]) {
    let p = g.p[i],
      q = g.p[1 - i],
      u = inputs[i] || {},
      k = g.l[i].k,
      stats = classes[k];
    for (let f of [
      "shield",
      "cd",
      "ult",
      "skill",
      "buff",
      "slow",
      "fire",
      "step",
      "hurt",
      "confirm",
      "talk",
    ])
      p[f] = Math.max(0, (p[f] || 0) - dt);
    if (u.say && p.talk <= 0) {
      p.say = u.say;
      p.talk = 2;
    }
    if (g.mode === 3 && Math.floor(g.t / 10) % 2 !== i) continue;
    p.a = u.a ?? p.a;
    p.pitch = clamp(u.pitch || 0, 1.2);
    if (u.e && !p.cd) {
      p.skill = 5;
      p.cd = k === 5 ? 12 : 16;
      p.clone = { x: p.x, z: p.z, y: p.y };
      if (k === 4 && dist(p, q) < 12) hit(g, i, 48);
      if (k === 7)
        for (let b of g.b)
          if (b.i === i && b.k !== 12)
            b.hp = (b.k === 0 ? 12 : 6) * (b.up ? 2 : 1);
    }
    if (u.r && !p.ult) {
      p.ult = 50;
      p.shield = 5;
      p.buff = 8;
    }
    p.slide = Math.max(0, p.slide - dt);
    p.rest = Math.max(0, p.rest - dt);
    if (u.run && u.low && !p.rest && p.y === 0) {
      p.slide = 0.48;
      p.rest = 2;
    }
    p.low = !!(p.slide || u.low);
    p.walk = !!(u.x || u.z);
    let speed =
      (p.slide ? 1.95 : p.low ? 0.54 : u.run ? 1.36 : 1) *
      stats[2] *
      dt *
      (p.slow ? 0.42 : k === 0 && p.skill ? 2 : 1);
    let x = u.x || 0,
      z = p.slide ? 1 : u.z || 0,
      scale = speed / Math.max(1, Math.hypot(x, z));
    let move = (f, d, m) => {
      let old = p[f];
      p[f] = clamp(old + d, m);
      if (
        g.b.some(
          (b) =>
            solid(b) &&
            p.y < b.h - (b.stair ? 0.5 : 0.01) &&
            Math.abs(p.x - b.x) < (b.rot % 2 ? 1.34 : 1.51) &&
            Math.abs(p.z - b.z) < (b.rot % 2 ? 1.51 : 1.34),
        )
      )
        p[f] = old;
    };
    move("x", (x * Math.cos(p.a) + z * Math.sin(p.a)) * scale, 14.5);
    move("z", (x * Math.sin(p.a) - z * Math.cos(p.a)) * scale, 19.5);
    let floor = 0;
    for (let b of g.b) {
      if (b.hp <= 0) continue;
      let d = dist(p, b);
      if (
        solid(b) &&
        Math.abs(p.x - b.x) < (b.rot % 2 ? 1.34 : 1.51) &&
        Math.abs(p.z - b.z) < (b.rot % 2 ? 1.51 : 1.34) &&
        p.y >= b.h - (b.stair ? 0.5 : 0.01)
      )
        floor = Math.max(floor, b.h);
      if (
        g.l[1 - b.i]?.k === 3 &&
        g.p[1 - b.i]?.skill &&
        [3, 4, 5, 9].includes(b.k)
      )
        continue;
      if (
        b.i !== i &&
        b.k === 3 &&
        d < 7 &&
        b.cd <= 0 &&
        !(k === 6 && p.skill)
      ) {
        hit(g, 1 - i, 12);
        b.cd = b.up ? 0.65 : 1;
      }
      if (d > 1.95) continue;
      if (u.jump && solid(b) && b.h <= 2.6 && p.y === 0) p.v = 9.7;
      if (b.k === 2 && u.jump && p.y < 0.1) p.v = 12;
      if (k === 7 && b.i === i && b.hp > 0 && b.k !== 12)
        b.hp = Math.min(
          (b.k === 0 ? 12 : 6) * (b.up ? 2 : 1),
          b.hp + dt * 0.55,
        );
      if (k !== 3 && b.k === 4 && b.i !== i && b.cd <= 0) {
        p.slow = b.up ? 5 : 3;
        b.cd = 7;
        hit(g, 1 - i, 18);
      }
      if (b.k === 5 && b.i === i)
        p.hp = Math.min(stats[1], p.hp + dt * (b.up ? 32 : 19));
      if (b.k === 6 && b.i === i && !p.step && d < 1.35) {
        let exit = g.b.find((a) => a !== b && a.i === i && a.k === 6);
        p.x = exit?.x ?? b.x;
        p.z = exit?.z ?? 6 * side(i);
        p.step = 3;
      }
      if (b.k === 8 && p.y < 0.3 && d < 1.35) p.v = 13;
      if (b.k === 9 && b.i === i && b.cd <= 0) {
        p.buff = b.up ? 14 : 8;
        b.cd = 18;
      }
    }
    if (u.jump && p.y === floor) p.v = Math.max(p.v, k === 0 ? 9 : 7.6);
    p.v -= 16 * dt;
    p.y = Math.max(floor, p.y + p.v * dt);
    if (p.y === floor) p.v = 0;
    for (let b of g.drops)
      if (b.cd <= 0 && dist(p, b) < 1.4) {
        b.cd = 22;
        p.buff = 9;
        p.hp = stats[1];
      }
    if (g.mode === 2 && Math.hypot(p.x, p.z) < 3 && Math.hypot(q.x, q.z) >= 3)
      p.score += dt;
    if (u.fire && !p.fire) {
      p.fire = k === 2 && p.skill ? 0.11 : p.buff ? 0.2 : k === 2 ? 0.25 : 0.31;
      shoot(g, i, p, q, k);
    }
  }
}
export const passive = [
  "High jump",
  "Extra splash radius",
  "Fast reload",
  "Trap immunity",
  "Armour (−15% damage)",
  "Faster skill recharge",
  "Quick escape after tag",
  "Repair nearby cover",
];

export const eye = (p) => (p.low ? 0.84 : 1.54);
export const arenas = [
  "Courtyard",
  "Gymnasium",
  "Classroom",
  "Construction",
  "Forest camp",
  "Shopping centre",
  "Rooftop",
  "Paint park",
];
export function layout(g) {
  if (g.laid) return;
  g.laid = true;
  for (let sign of [-1, 1]) {
    let put = (x, z, h, stair = false) =>
      g.b.push({
        x: x * sign,
        z: z * sign,
        h,
        i: 2,
        k: 10,
        hp: stair ? 99999 : 10,
        cd: 0,
        stair,
      });
    for (let [x, z, h] of [
      [],
      [[8, 6, 1.1]],
      [
        [3, 2, 0.95],
        [-4, 6, 0.95],
        [9, -1, 2.4],
      ],
      [
        [6, 1, 3],
        [9, 5, 2.5],
      ],
      [
        [4, 1, 1.6],
        [-7, 1, 3.5],
        [8, 6, 2],
      ],
      [
        [4, 6, 2.7],
        [-6, 1, 1.2],
      ],
      [
        [6, 0, 2.2],
        [3, 6, 1.4],
      ],
      [
        [4, 0, 1.4],
        [8, 6, 2.8],
        [-4, 5, 1.5],
      ],
    ][g.map] || [])
      put(x, z, h);
    if ([1, 3, 4, 5, 6].includes(g.map))
      for (let n = 0; n < 7; n++)
        put(13, 6 - n * 2, Math.min(5, n + 1) * 0.46, true);
  }
}
