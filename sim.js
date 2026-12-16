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
      fire: 0,
      step: 0,
    });
    for (let [n, k] of Object.entries(l[i].base)) {
      if (k >= 11 || n < 0 || n >= 36) continue;
      g.b.push({
        i,
        k,
        x: ((n % 9) - 4) * 3 * side(i),
        z: (9 + Math.floor(n / 9) * 2.25) * side(i),
        h: [3, 1.1, 3.6, 1.6, 0.12, 0.2, 0.12, 3, 0.18, 1.7, 2][k],
        hp: k === 0 ? 12 : 6,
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
function mark(g, i, x, y, z) {
  g.paint.push([i, x, y, z]);
  if (g.paint.length > 100) g.paint.shift();
}
function hit(g, i, damage) {
  let p = g.p[1 - i],
    q = g.p[i];
  if (p.shield > 0) return;
  p.hp -= damage * (g.l[1 - i].k === 4 ? 0.85 : 1);
  p.hurt = 0.22;
  q.confirm = 0.16;
  if (p.hp <= 0) {
    q.tags++;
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
  let dx = Math.sin(p.a),
    dz = -Math.cos(p.a),
    dy = Math.tan(p.pitch);
  let wide = k === 1 && p.skill > 0 ? 0.95 : k === 1 ? 0.33 : 0.16;
  for (let d = 0.25; d < 55; d += 0.16) {
    let x = p.x + dx * d,
      z = p.z + dz * d,
      y = p.y + 1.54 + dy * d;
    if (y <= 0 || Math.abs(x) > 14.9 || Math.abs(z) > 19.9) {
      mark(g, i, x, Math.max(0.08, y), z);
      break;
    }
    let b = g.b.find(
      (b) =>
        solid(b) &&
        Math.abs(x - b.x) < 1.15 &&
        Math.abs(z - b.z) < 1 &&
        y < b.h,
    );
    if (b) {
      if (b.k === 12) {
        if (b.i !== i) p.score++;
      } else b.hp -= p.buff > 0 ? 2 : 1;
      mark(g, i, x - dx * 0.16, y, z - dz * 0.16);
      break;
    }
    if (
      Math.hypot(q.x - x, q.z - z) < 0.55 + wide &&
      y > q.y - wide &&
      y < q.y + 2.2 + wide
    ) {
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
          if (b.i === i && b.k !== 12) b.hp = b.k === 0 ? 12 : 6;
    }
    if (u.r && !p.ult) {
      p.ult = 50;
      p.shield = 5;
      p.buff = 8;
    }
    let speed = stats[2] * dt * (p.slow ? 0.42 : k === 0 && p.skill ? 2 : 1);
    let x = u.x || 0,
      z = u.z || 0,
      scale = speed / Math.max(1, Math.hypot(x, z));
    let move = (f, d, m) => {
      let old = p[f];
      p[f] = clamp(old + d, m);
      if (
        g.b.some(
          (b) =>
            solid(b) &&
            p.y < b.h - 0.01 &&
            Math.abs(p.x - b.x) < 1.51 &&
            Math.abs(p.z - b.z) < 1.34,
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
        Math.abs(p.x - b.x) < 1.51 &&
        Math.abs(p.z - b.z) < 1.34 &&
        p.y >= b.h - 0.01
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
        b.cd = 1;
      }
      if (d > 1.95) continue;
      if (b.k === 2 && u.jump && p.y < 0.1) p.v = 12;
      if (k === 7 && b.i === i && b.hp > 0 && b.k !== 12)
        b.hp = Math.min(b.k === 0 ? 12 : 6, b.hp + dt * 0.55);
      if (k !== 3 && b.k === 4 && b.i !== i && b.cd <= 0) {
        p.slow = 3;
        b.cd = 7;
        hit(g, 1 - i, 18);
      }
      if (b.k === 5 && b.i === i) p.hp = Math.min(stats[1], p.hp + dt * 19);
      if (b.k === 6 && b.i === i && !p.step && d < 1.35) {
        let exit = g.b.find((a) => a !== b && a.i === i && a.k === 6);
        p.x = exit?.x ?? b.x;
        p.z = exit?.z ?? 6 * side(i);
        p.step = 3;
      }
      if (b.k === 8 && p.y < 0.3 && d < 1.35) p.v = 13;
      if (b.k === 9 && b.i === i && b.cd <= 0) {
        p.buff = 8;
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
