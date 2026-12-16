import { position, heights } from "./plans.js";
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
  "",
  "Speed pad",
  "Sensor",
  "Canopy",
];
export const modes = [
  "Tag race",
  "Staffroom siege",
  "King of the court",
  "Taking turns",
  "Capture the flag",
  "Paint progression",
  "Random kits",
  "Bounty hunt",
];
export const rules = [
  "Most tags wins. Respawn after each tag.",
  "Hit the gold safe behind their base. Each hit scores.",
  "Stand alone in the centre circle to score seconds.",
  "Tag race with alternating 10-second moves. Blue starts.",
  "Take the rival flag to your home pad. Getting tagged returns it.",
  "Each tag advances your paint kit. Most tags wins.",
  "Both players receive fresh gear on respawn.",
  "Collect the gold tokens left behind after tags.",
];
export const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export const flag = (i) => ({ x: 0, z: i ? -37 : 37 });
const side = (i) => (i ? -1 : 1);
function spawn(i) {
  return {
    x: 0,
    z: 36 * side(i),
    y: 0,
    a: i ? Math.PI : 0,
    v: 0,
    vx: 0,
    vz: 0,
    chain: 0,
    ground: true,
    airJump: true,
    dash: 0,
    hook: 0,
    slide: 0,
    held: false,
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
    opt: { ...defaults, ...l[0].opt },
    loot: [],
    pools: [],
    tokens: [],
    b: [],
    p: [],
    paint: [],
    drops: [-10, 10].map((x) => ({ x, z: 0, cd: 0 })),
    pause: [false, false],
  };
  for (let i of [0, 1]) {
    let c = l[i].k;
    const bag =
      mode === 5
        ? [allowed(g.opt)[0]]
        : mode === 6
          ? shuffle(g.opt)
          : loadBag(l[i].bag, g.opt);
    g.p.push({
      ...spawn(i),
      hp: classes[c][1] * g.opt.health,
      bag,
      slot: 0,
      foam: 2,
      balloons: 2,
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
      if (!heights[k] || !Number.isInteger(+n) || n < 0 || n >= 65) continue;
      g.b.push({
        i,
        k,
        rot,
        up,
        x: position(n).x * side(i),
        z: position(n).z * side(i),
        h: heights[k],
        bottom: k === 15 ? 2.08 : 0,
        hp: (k === 0 ? 12 : 6) * (up ? 2 : 1),
        cd: 0,
      });
    }
    if (mode === 1)
      g.b.push({ i, k: 12, x: 4 * side(i), z: 36 * side(i), hp: 9999, h: 2.6 });
    for (let x of [-8, 5])
      g.b.push({ i: 2, k: 10, x: x * side(i), z: 4 * side(i), h: 2, hp: 9 });
  }
  g.limit = g.opt.minutes * 60;
  return g;
}
const solid = (b) => b.hp > 0 && [0, 1, 2, 3, 9, 10, 12, 15].includes(b.k);
const clamp = (v, m) => Math.max(-m, Math.min(m, v));
function mark(g, i, x, y, z, axis = 0, block = -1) {
  g.painted = (g.painted || 0) + 1;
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
    if ([0, 3, 5, 6].includes(g.mode)) q.score++;
    if (g.mode === 5) q.bag = [allowed(g.opt)[q.tags % allowed(g.opt).length]];
    if (g.mode === 6) p.bag = shuffle(g.opt);
    if (g.mode === 7) g.tokens.push({ x: p.x, z: p.z, end: g.t + 26 });
    p.flag = false;
    p.charge = 0;
    Object.assign(p, spawn(1 - i), {
      hp: classes[g.l[1 - i].k][1] * g.opt.health,
      waiting: g.opt.delay,
      shield: g.opt.delay + 2,
      skill: 0,
      buff: g.l[1 - i].k === 6 ? 4 : 0,
      slow: 0,
    });
  }
}
export const defaults = {
  minutes: 3,
  health: 1,
  speed: 1,
  gravity: 1,
  delay: 0,
  budget: 1,
  infinite: false,
  kit: "All",
  sky: "Day",
  bonus: true,
};
export const gear = [
  ["Splatter", 15, 0.24, "Balanced"],
  ["Paintstorm", 8, 0.105, "Rapid paint"],
  ["Big Splash", 10, 0.73, "Five-paint fan"],
  ["Longshot", 31, 0.87, "Z to zoom"],
  ["Paint Hose", 5, 0.06, "Short stream"],
  ["Blobber", 24, 0.72, "Arcing splash"],
  ["Twin Splats", 11, 0.145, "Alternating pair"],
  ["Ricochet", 16, 0.35, "Two bounces"],
  ["Ink Cannon", 20, 0.6, "Hold to charge"],
  ["Rainbow Rush", 13, 0.28, "Random boost"],
  ["Slime Launcher", 9, 0.55, "Sticky puddles"],
  ["Foam Blaster", 7, 1.2, "Builds cover"],
  ["Balloon", 26, 0.8, "Area splash"],
];
export function allowed(opt) {
  return opt.kit === "Classic"
    ? [0, 1, 2, 3]
    : opt.kit === "Chaos"
      ? [5, 7, 8, 9, 10, 11]
      : gear.slice(0, 12).map((_, i) => i);
}
export function loadBag(list, opt) {
  let pool = allowed(opt);
  return [
    ...new Set([...(list || []).filter((n) => pool.includes(n)), ...pool]),
  ].slice(0, 3);
}
const width = (b) => b.w ?? (b.rot % 2 ? 1 : 1.15),
  depth = (b) => b.d ?? (b.rot % 2 ? 1.15 : 1);
export function zone(q, x, y, z) {
  let h = (y - q.y) / (q.low ? 0.68 : 1),
    r = Math.hypot(q.x - x, q.z - z);
  if (h < 0 || h > 1.65 || q.waiting) return "";
  return h > 1
    ? r < 0.35
      ? "head"
      : ""
    : h > 0.48
      ? r < 0.34
        ? "body"
        : ""
      : r < 0.23
        ? "legs"
        : "";
}
function shuffle(opt) {
  let pool = allowed(opt),
    bag = [];
  while (bag.length < 3)
    bag.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  return bag;
}
function foam(g, p, i, x, z) {
  if (
    Math.abs(x) > 28 ||
    Math.abs(z) > 38 ||
    g.p.some((a) => Math.hypot(x - a.x, z - a.z) < 1.8) ||
    g.b.some(
      (b) =>
        solid(b) &&
        Math.abs(b.x - x) < width(b) + 1.15 &&
        Math.abs(b.z - z) < depth(b) + 1,
    )
  )
    return false;
  let n = g.b.findIndex((b) => b.until && b.hp <= 0),
    b = { x, z, i, h: 1.45, hp: 5, cd: 0, k: 10, until: g.t + 9 };
  if (n < 0) g.b.push(b);
  else g.b[n] = b;
  return true;
}
function shoot(g, i, p, q, k, id) {
  p.shots++;
  let landed = false;
  let power =
    gear[id][1] * (p.buff ? 1.3 : 1) * (id === 8 ? 1 + 1.4 * p.charge : 1);
  if (id === 9) {
    let n = Math.floor(Math.random() * 3);
    if (!n) power *= 1.6;
    else if (n === 1) p.hp = Math.min(classes[k][1] * g.opt.health, p.hp + 4);
    else p.shield = 0.1;
  }
  function score(n, part) {
    if (!landed && !q.shield) {
      p.hits++;
      landed = true;
    }
    p.part = part;
    hit(g, i, n);
  }
  for (let a of id === 2 ? [-0.09, -0.045, 0, 0.045, 0.09] : [0]) {
    let dx = Math.sin(p.a + a),
      dz = -Math.cos(p.a + a),
      dy = Math.tan(p.pitch),
      bounce = id === 7 ? 2 : 0;
    let x = p.x,
      z = p.z,
      y = p.y + eye(p),
      step = 0.15;
    if (id === 6) {
      x += dz * (p.shots % 2 ? 0.1 : -0.1);
      z -= dx * (p.shots % 2 ? 0.1 : -0.1);
    }
    const nearby = bounce
      ? g.b
      : g.b.filter(
          (b) =>
            solid(b) &&
            Math.abs((b.x - x) * dz - (b.z - z) * dx) <=
              width(b) * Math.abs(dz) + depth(b) * Math.abs(dx) + 0.01,
        );
    for (
      let d = 0;
      d < (id === 4 ? 13 : id === 2 ? 23 : id === 11 ? 7 : 108);
      d += step
    ) {
      x += dx * step;
      z += dz * step;
      y += dy * step;
      if (id === 5 || id === 12) dy -= 0.0018;
      let b = nearby.find(
        (b) =>
          solid(b) &&
          y >= (b.bottom || 0) &&
          y < b.h &&
          Math.abs(x - b.x) < width(b) &&
          Math.abs(z - b.z) < depth(b),
      );
      if (b || y <= 0.08 || Math.abs(x) >= 29.9 || Math.abs(z) >= 39.9) {
        let axis =
          y <= 0.08
            ? 0
            : b
              ? y > b.h - 0.14 && dy < 0
                ? 0
                : width(b) - Math.abs(x - b.x) < depth(b) - Math.abs(z - b.z)
                  ? 1
                  : 2
              : Math.abs(x) > 29.9
                ? 1
                : 2;
        if (b) {
          if (b.k === 12) {
            if (b.i !== i) p.score++;
          } else if (!b.house) b.hp -= p.buff ? 2 : 1;
        }
        if (axis === 0) y = b ? b.h + 0.055 : 0.085;
        if (axis === 1)
          x = b
            ? b.x + Math.sign(x - b.x) * (width(b) + 0.05)
            : Math.sign(x) * 29.95;
        if (axis === 2)
          z = b
            ? b.z + Math.sign(z - b.z) * (depth(b) + 0.05)
            : Math.sign(z) * 39.94;
        mark(g, i, x, y, z, axis, b ? g.b.indexOf(b) : -1);
        if (bounce-- > 0 && axis) {
          if (axis === 1) dx *= -1;
          else dz *= -1;
          continue;
        }
        if (
          (id === 5 || id === 12 || (k === 1 && p.skill)) &&
          Math.hypot(q.x - x, q.z - z, q.y + 0.75 - y) < (id === 12 ? 4 : 2.4)
        )
          score(power * 0.8, "splash");
        break;
      }
      let part = zone(q, x, y, z);
      if (part) {
        score(
          power *
            (part === "head" && g.opt.bonus
              ? 1.18
              : part === "legs"
                ? 0.85
                : 1),
          part,
        );
        mark(g, i, x, 0.09, z);
        break;
      }
    }
    if (id === 10) g.pools.push({ x, z, i, end: g.t + 5 });
    if (id === 11) foam(g, p, i, x - dx * 1.5, z - dz * 1.5);
  }
}
export function tick(g, inputs, dt) {
  if (g.pause.every(Boolean) || g.t >= g.limit) return;
  g.t = Math.min(g.limit, g.t + dt);
  for (let b of [...g.b, ...g.drops, ...g.loot]) {
    if (b.cd > 0) b.cd = Math.max(0, b.cd - dt);
    if (b.until && g.t > b.until) b.hp = 0;
  }
  g.pools = g.pools.filter((a) => a.end > g.t);
  for (let i of [0, 1]) {
    let p = g.p[i],
      q = g.p[1 - i],
      u = inputs[i] || {},
      k = g.l[i].k,
      stats = classes[k];
    for (let f of [
      "boost",
      "scanned",
      "dash",
      "hook",
      "waiting",
      "swap",
      "wall",
      "air",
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
    if (p.waiting) continue;
    if (g.opt.infinite) {
      p.cd = 0;
      p.ult = 0;
    }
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
    const wasGround = p.ground,
      pressed = u.jump && !p.held;
    if (pressed) p.tap = g.t;
    if (wasGround && u.jump && p.walk) {
      let timed = p.landed > 0 && Math.abs((p.tap ?? -1) - p.landed) < 0.13;
      p.chain = Math.min(1, p.chain + (timed ? 0.28 : 0.115));
    }
    let x = u.x || 0,
      z = p.slide ? 1 : u.z || 0,
      dx = Math.sin(p.a),
      dz = -Math.cos(p.a);
    let speed =
      (stats[2] *
        1.24 *
        g.opt.speed *
        (p.slide ? 1.85 : p.low ? 0.54 : u.run ? 1.32 : 1) *
        (p.slow ? 0.45 : p.boost ? 1.55 : k === 0 && p.skill ? 1.65 : 1) *
        (1 + p.chain * 0.8)) /
      Math.max(1, Math.hypot(x, z));
    let steer =
      p.air > 0
        ? 0.02
        : Math.min(1, dt * (wasGround && !u.jump ? 18 : p.walk ? 4.6 : 0.13));
    p.vx += ((-x * dz + z * dx) * speed - p.vx) * steer;
    p.vz += ((x * dx + z * dz) * speed - p.vz) * steer;
    if (u.dash && !p.dash) {
      p.air = 0.19;
      p.dash = 3;
      p.vx = dx * 25;
      p.vz = dz * 25;
    }
    if (u.hook && !p.hook) {
      for (let d = 2; d < 30; d += 0.4) {
        let X = p.x + dx * d,
          Z = p.z + dz * d,
          Y = p.y + eye(p) + Math.tan(p.pitch) * d;
        if (
          Math.abs(X) > 29.8 ||
          Math.abs(Z) > 39.8 ||
          g.b.some(
            (b) =>
              solid(b) &&
              Y < b.h &&
              Y >= (b.bottom || 0) &&
              Math.abs(X - b.x) < width(b) &&
              Math.abs(Z - b.z) < depth(b),
          )
        ) {
          p.anchor = { x: X, y: Math.max(0, Y), z: Z };
          p.hook = 5;
          p.vx = dx * 28;
          p.vz = dz * 28;
          p.v = 10;
          p.air = 0.42;
          break;
        }
      }
    }
    let touching = false;
    for (let f of ["x", "z"]) {
      let old = p[f],
        bound = f === "x" ? 29.65 : 39.65;
      p[f] = clamp(old + p["v" + f] * dt, bound);
      let obstacle = g.b.find(
        (b) =>
          solid(b) &&
          p.y + eye(p) + 0.43 > (b.bottom || 0) &&
          p.y < b.h - (b.stair ? 0.5 : 0.01) &&
          Math.abs(p.x - b.x) < width(b) + 0.3 &&
          Math.abs(p.z - b.z) < depth(b) + 0.3,
      );
      if (obstacle || Math.abs(p[f]) === bound) {
        if (obstacle) p[f] = old;
        touching = true;
        if (!wasGround && pressed && !p.wall) {
          p["v" + f] = -Math.sign(p["v" + f]) * 11;
          p.v = 9;
          p.wall = 0.3;
        } else p["v" + f] = 0;
      }
    }
    if (!wasGround && pressed && !touching && p.airJump && p.v > -0.9) {
      p.v = 7.8;
      p.airJump = false;
    }
    if (touching && u.run && !wasGround) p.v = Math.max(-1, p.v);
    let floor = 0;
    for (let b of g.b) {
      if (b.hp <= 0) continue;
      let d = dist(p, b);
      if (
        solid(b) &&
        Math.abs(p.x - b.x) < width(b) + 0.3 &&
        Math.abs(p.z - b.z) < depth(b) + 0.3 &&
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
      if (b.k === 14 && b.i !== i && d < (b.up ? 12 : 8)) p.scanned = 1.5;
      if (b.k === 13 && b.i === i && d < 1.42 && p.y < 0.45)
        p.boost = b.up ? 4 : 2;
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
        p.hp = Math.min(stats[1] * g.opt.health, p.hp + dt * (b.up ? 32 : 19));
      if (b.k === 6 && b.i === 2 && !p.step && d < 1.3 && p.y < 0.5) {
        p.z = -b.z;
        p.x = -b.x;
        p.step = 3;
      }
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
    p.v -= 18 * g.opt.gravity * dt;
    let nextY = p.y + p.v * dt;
    for (let b of g.b)
      if (
        b.bottom &&
        p.y + eye(p) + 0.46 <= b.bottom + 0.001 &&
        nextY + eye(p) + 0.46 > b.bottom &&
        Math.abs(p.x - b.x) < width(b) + 0.3 &&
        Math.abs(p.z - b.z) < depth(b) + 0.3
      ) {
        p.v = 0;
        nextY = b.bottom - eye(p) - 0.46;
      }
    p.y = Math.max(floor, nextY);
    p.ground = p.y === floor;
    if (p.ground) {
      p.v = 0;
      p.airJump = true;
      if (!wasGround) p.landed = g.t;
      if (!u.jump && g.t - (p.landed || 0) > 0.16) p.chain = 0;
    }
    p.held = !!u.jump;
    if (p.y < 0.6)
      for (let a of g.pools) if (a.i !== i && dist(p, a) < 2.5) p.slow = 0.45;
    if (g.mode === 4) {
      if (dist(p, flag(1 - i)) < 1.9) p.flag = true;
      if (p.flag && dist(p, flag(i)) < 1.9) {
        p.score++;
        p.flag = false;
      }
    }
    if (g.mode === 7)
      g.tokens = g.tokens.filter((a) => {
        if (a.end < g.t) return false;
        if (dist(a, p) < 1.6) {
          p.score++;
          return false;
        }
        return true;
      });
    if (g.mode !== 5)
      for (let a of g.loot)
        if (a.cd <= 0 && dist(a, p) < 1.8 && u.take) {
          p.bag[p.slot] = a.id;
          a.cd = 15;
        }
    if (u.slot != null && p.bag[u.slot] != null) p.slot = u.slot;
    if (u.swap && !p.swap) {
      p.charge = 0;
      p.slot = (p.slot + 1) % p.bag.length;
      p.swap = 0.3;
    }
    if (
      u.cover &&
      p.foam &&
      !p.swap &&
      foam(g, p, i, p.x + Math.sin(p.a) * 2.6, p.z - Math.cos(p.a) * 2.6)
    ) {
      p.foam--;
      p.swap = 0.45;
    }

    for (let b of g.drops)
      if (b.cd <= 0 && dist(p, b) < 1.4) {
        b.cd = 22;
        p.buff = 9;
        p.hp = stats[1] * g.opt.health;
      }
    if (g.mode === 2 && Math.hypot(p.x, p.z) < 3 && Math.hypot(q.x, q.z) >= 3)
      p.score += dt;
    let id = p.bag[p.slot];
    if (id === 8 && u.fire) p.charge = Math.min(1, (p.charge || 0) + dt);
    if (
      !p.fire &&
      ((u.balloon && p.balloons) ||
        (u.fire && id !== 8) ||
        (id === 8 && p.charge && (!u.fire || p.charge >= 1)))
    ) {
      if (u.balloon && p.balloons) {
        p.balloons--;
        id = 12;
      }
      p.interval = p.fire =
        gear[id][2] *
        (k === 2 && p.skill ? 0.46 : k === 2 ? 0.9 : 1) *
        (p.buff ? 0.75 : 1);
      shoot(g, i, p, q, k, id);
      p.charge = 0;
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

export const eye = (p) => (p.low ? 0.78 : 1.16);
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
  for (let n = 0; n < 12; n++) {
    let a = (n * Math.PI) / 6;
    g.loot.push({
      x: Math.sin(a) * 17,
      z: Math.cos(a) * 21,
      id: allowed(g.opt)[n % allowed(g.opt).length],
      cd: 0,
    });
  }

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
    let x0 = [18, 21, 16, 19, 22, 17, 20, 18][g.map],
      z0 = [14, -16, 12, -12, 17, -15, 14, -17][g.map];
    function wall(x, z, w, d, h, bottom = 0) {
      g.b.push({
        i: 2,
        k: 10,
        x: x * sign,
        z: z * sign,
        w,
        d,
        h,
        bottom,
        house: true,
        hp: 99999,
        cd: 0,
      });
    }
    // Two open-ended buildings with rooftop routes and side exits.
    for (let t of [-1, 1]) {
      wall(x0 + 3.5 * t, z0, 0.25, 5, 3.5);
      wall(x0 + 1.9 * t, z0 + 5, 1.45, 0.25, 3.5);
    }
    wall(x0, z0, 3.8, 5.3, 3.8, 3.5);
    for (let n = 0; n < 9; n++)
      wall(x0 + 5, z0 + 5 - n * 1.25, 1, 0.65, ((n + 1) * 3.8) / 9);
    for (let a of g.b) if (a.house && a.d === 0.65) a.stair = true;
    for (let n = 0; n < 4; n++)
      put(
        (n % 2 ? 1 : -1) * (5 + ((n + g.map) % 6)),
        11 + n * 4,
        1.3 + ((n + g.map) % 3) * 0.65,
      );
    put(24, 28, 2);
    put(-22, 29, 2.6);
    g.b.push({ i: 2, k: 6, x: 26 * sign, z: 23 * sign, h: 0.12, hp: 6, cd: 0 });
    g.b.push({ i: 2, k: 8, x: 15 * sign, z: 0, h: 0.18, hp: 6, cd: 0 });
    if ([1, 3, 4, 5, 6].includes(g.map))
      for (let n = 0; n < 7; n++)
        put(13, 6 - n * 2, Math.min(5, n + 1) * 0.46, true);
  }
}
