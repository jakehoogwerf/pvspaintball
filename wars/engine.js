// Fixed steps, seeded randomness and fixed-point positions keep server and replay in sync.
export const factions = [
  "School staff",
  "Students",
  "Australia",
  "Medieval",
  "Ancient",
  "Nordic",
  "Fantasy",
  "Undead",
  "Pirates",
  "Prehistoric",
  "Future",
  "Animals",
  "Modern",
  "Divine",
  "Secret",
  "Buildings",
  "Custom",
  "Warband",
  "Science Fair",
  "Mythic",
  "Playground",
  "Staffroom",
];
export const roles = [
  // vitality, power, reach, pace, interval, size, cost, trait
  [82, 15, 1.05, 2.4, 9, 0.85, 70, "Front line"],
  [172, 19, 1.25, 1.53, 12, 1.06, 145, "Guard"],
  [58, 18, 5.5, 1.82, 15, 0.9, 130, "Long range"],
  [76, 12, 4.6, 1.8, 13, 0.95, 160, "Heals allies"],
  [315, 40, 1.7, 1.35, 17, 1.48, 315, "Heavy push"],
  [80, 23, 1.1, 3.65, 9, 0.88, 125, "Rush"],
  [85, 24, 4.7, 1.6, 20, 1, 215, "Area burst"],
  [160, 15, 3.1, 1.42, 14, 1.1, 250, "Summons allies"],
  [245, 0, 0, 0, 20, 1, 65, "Blocks movement"],
  [165, 18, 6, 0, 15, 1, 190, "Watch tower"],
  [120, 13, 4, 0, 16, 1, 145, "Healing shrine"],
  [60, 55, 1, 0, 1, 1, 60, "One-use trap"],
  [220, 0, 0, 0, 60, 1, 245, "Recruitment hall"],
  [550, 16, 5, 0, 16, 1.5, 0, "Keep"],
  [185, 0, 0, 0, 20, 1, 110, "Protective field"],
  [95, 0, 0, 0, 20, 1, 95, "Income next round"],
  // Roles 16+ belong to the Warband and Science Fair units only.
  [74, 21, 1.1, 2.7, 10, 0.86, 150, "Leaps to back line"],
  [160, 26, 1.35, 2.25, 14, 1.28, 235, "Charges & tramples"],
  [120, 30, 10, 0.75, 30, 1.38, 230, "Siege lob"],
  [130, 14, 1.25, 2.5, 8, 1.05, 180, "Whirlwind"],
  [76, 18, 5, 1.6, 15, 0.98, 175, "Chain zap"],
  [62, 72, 0.9, 3.1, 1, 0.92, 120, "Explodes"],
  // Roles 22+ belong to the Mythic and Playground units only.
  [78, 17, 5, 1.6, 14, 0.95, 155, "Freezes"],
  [110, 8, 4.5, 1.6, 15, 1, 160, "Shields allies"],
  [80, 24, 1, 2.2, 9, 0.8, 140, "Teleports"],
  [84, 17, 4.2, 1.8, 13, 0.92, 150, "Pulls enemies"],
  [95, 16, 1.1, 2.4, 10, 0.9, 140, "Rages when hurt"],
  [72, 10, 4.4, 1.7, 26, 0.95, 165, "Poison cloud"],
  [380, 34, 1.5, 1.1, 18, 1.6, 340, "Ground stomp"],
  [120, 15, 3.6, 1.9, 14, 1, 150, "Whistle stun"],
];
const roster = [
  ["PE Coach", "School Nurse", "Principal", "Art Teacher"],
  ["Class Clown", "Prefect", "Tablet Kid", "Exchange Student"],
  ["Bin Chicken", "Kangaroo", "Emu", "Outback Giant"],
  ["Squire", "Royal Guard", "Court Jester", "Queen"],
  ["Runner", "Legionnaire", "Oracle", "Colossus"],
  ["Raider", "Shield Bearer", "Storm Caller", "Frost Giant"],
  ["Goblin", "Forest Sprite", "Wizard", "Dragon"],
  ["Skeleton", "Spectre", "Necromancer", "Bone Giant"],
  ["Deckhand", "Parrot", "Captain", "Sea Monster"],
  ["Gatherer", "Raptor", "Stone Caller", "Mammoth"],
  ["Mini Bot", "Hover Drone", "Mechanic", "Mech"],
  ["Chicken", "Cheetah", "Gorilla", "Elephant"],
  ["Courier", "Rescuer", "Medic", "Sky Drone"],
  ["Cherub", "Guardian", "Thunder God", "Titan"],
  ["Rubber Duck", "Printer Jam", "Giant Stapler", "The Superintendent"],
  [
    "Barricade",
    "Bell Tower",
    "Shrine",
    "Glue Trap",
    "Staff Tent",
    "Force Field",
    "Treasury",
  ],
];
const jobs = [
  [5, 3, 4, 6],
  [0, 1, 2, 5],
  [0, 5, 2, 4],
  [0, 1, 2, 7],
  [5, 1, 3, 4],
  [0, 1, 6, 4],
  [0, 3, 6, 4],
  [0, 5, 7, 4],
  [0, 5, 2, 6],
  [0, 5, 6, 4],
  [0, 2, 3, 4],
  [0, 5, 1, 4],
  [5, 1, 3, 2],
  [3, 1, 6, 4],
  [0, 6, 4, 7],
  [8, 9, 10, 11, 12, 14, 15],
];
function unit(name, f, r, hp, dmg, speed, size, look = 0) {
  const [, , , , cd, , cost, trait] = roles[r];
  return {
    name,
    f,
    r,
    hp,
    dmg,
    speed,
    size,
    cd,
    cost,
    trait,
    range: roles[r][2],
    look,
  };
}
export const units = [
  ...roster.flatMap((names, f) =>
    names.map((name, i) => {
      let r = jobs[f][i],
        [hp, dmg, , speed, , ,] = roles[r],
        size = roles[r][5];
      let u = unit(
        name,
        f,
        r,
        hp + (f % 3) * 5,
        dmg + (r < 8 ? f % 3 : 0),
        speed,
        size,
        i,
      );
      u.cost += 5 * (f % 3);
      return u;
    }),
  ),
  // Appended so saved armies keep their unit numbers.
  ...[
    ["Ninja", 17, 16, 74, 21, 2.7, 0.86, 140],
    ["Berserker", 17, 19, 130, 14, 2.5, 1.05, 195],
    ["Jousting Knight", 17, 17, 190, 28, 2.25, 1.3, 205],
    ["Trebuchet", 17, 18, 150, 40, 0.7, 1.42, 200],
    ["Volcano Kid", 18, 21, 55, 58, 3.0, 0.92, 150],
    ["Tesla Teacher", 18, 20, 76, 17, 1.6, 0.98, 185],
    ["Ride-on Mower", 18, 17, 185, 26, 2.5, 1.25, 180],
    ["Balloon Launcher", 18, 18, 120, 32, 0.85, 1.3, 170],
    ["Frost Witch", 19, 22, 85, 21, 1.6, 0.95, 140],
    ["Bubble Monk", 19, 23, 110, 8, 1.6, 1, 160],
    ["Blink Imp", 19, 24, 85, 24, 2.2, 0.8, 145],
    ["Stone Giant", 19, 28, 380, 34, 1.1, 1.6, 310],
    ["Yo-yo Kid", 20, 25, 84, 17, 1.8, 0.92, 150],
    ["Sugar Rush Kid", 20, 26, 95, 16, 2.4, 0.9, 140],
    ["Stink Bomber", 20, 27, 72, 10, 1.7, 0.95, 155],
    ["Hall Monitor", 20, 29, 120, 15, 1.9, 1, 150],
    ...[
      "Substitute Teacher",
      "Kindergarten Teacher",
      "IT Technician",
      "Deputy Principal",
      "Canteen Lady",
      "Librarian",
      "Union Rep",
    ].map((name, j) => [
      name,
      21,
      [0, 7, 2, 1, 2, 4, 1][j],
      j === 0 ? 85 : 140,
      16,
      2,
      0.98,
      [65, 245, 180, 185, 155, 190, 175][j],
    ]),
  ].map(([name, f, r, hp, dmg, speed, size, price], i) => {
    let u = unit(name, f, r, hp, dmg, speed, size, i % 4);
    u.cost = price;
    return u;
  }),
];
export const newUnits = 67;
const keep = unit("Keep", 15, 13, 550, 16, 0, 1.5);
export const orders = [
  "Advance",
  "Hold",
  "Left flank",
  "Right flank",
  "Weakest",
  "Largest",
  "Guard",
  "Retreat",
  "Delay 5s",
];
export const powers = [
  "None",
  "Healing rain",
  "Speed surge",
  "Reinforcements",
  "Duck drop",
];
export const maps = [
  "Green Commons",
  "Old Town",
  "Glacier Gap",
  "Sun Temple",
  "Lava Run",
  "Pine Hollow",
  "Sky Islands",
  "Grand Arena",
  "Port Royale",
  "Neon Plaza",
  "Westside High",
  "The Arcade",
  "Red Centre",
  "Staffroom",
  "Twin Castles",
  "Frozen Lake",
  "Lava Crater",
  "Muddy Oval",
  "Cliffside Bridge",
  "Thunder Plains",
  "Jungle Ruins",
  "Moon Base",
];
export const newMaps = 15;
// Hazard zones are [x, z, radius, kind]. Maps 0–14 have none.
const worlds = [
  {
    zones: [
      [0, 0, 4.3, "ice"],
      [-7, -4.5, 1.6, "ice"],
      [7, 4.5, 1.6, "ice"],
    ],
    blocks: [
      [-2.6, -5.8, 0.7],
      [2.6, 5.8, 0.7],
    ],
  },
  {
    zones: [
      [0, -4.3, 1.7, "lava"],
      [0, 4.3, 1.7, "lava"],
      [-5.5, 0.6, 1.15, "lava"],
      [5.5, -0.6, 1.15, "lava"],
    ],
    blocks: [[0, 0, 0.9]],
  },
  {
    zones: [
      [-2.5, -3, 1.9, "mud"],
      [2.5, 3, 1.9, "mud"],
      [0, 0, 1.5, "mud"],
      [-7, 4, 1.4, "mud"],
      [7, -4, 1.4, "mud"],
    ],
    blocks: [],
  },
  {
    zones: [
      [0, -5.3, 2.3, "pit"],
      [0, 5.3, 2.3, "pit"],
    ],
    blocks: [],
    wind: true,
  },
  {
    zones: [],
    blocks: [
      [-2, -4, 0.8],
      [2, 4, 0.8],
      [0, 0, 0.6],
    ],
    storm: true,
  },
  {
    zones: [
      [-3, 4.6, 1.5, "mud"],
      [3, -4.6, 1.5, "mud"],
    ],
    blocks: [
      [-1.8, -1.6, 0.6],
      [1.8, 1.6, 0.6],
      [-1.8, 3, 0.6],
      [1.8, -3, 0.6],
      [0, -6, 0.75],
      [0, 6, 0.75],
    ],
  },
  {
    zones: [],
    blocks: [
      [-2.5, -2.2, 0.9],
      [2.5, 2.2, 0.9],
    ],
    moon: true,
  },
];
export const modes = ["Skirmish", "League", "Siege", "Conquest"];
export const traits = ["No upgrade", "Research", "Fortify", "Supply"];
export const designs = ["Crown", "Headband", "Horns", "Wizard hat"];
export function custom(c) {
  if (
    !c ||
    !Number.isInteger(c.r) ||
    c.r < 0 ||
    c.r > 7 ||
    ![0, 1, 2, 3].includes(c.look)
  )
    throw Error("Choose a valid custom role.");
  for (let [key, min, max] of [
    ["hp", 40, 360],
    ["dmg", 8, 48],
    ["speed", 1, 4],
    ["size", 0.7, 1.6],
  ])
    if (!Number.isFinite(c[key]) || c[key] < min || c[key] > max)
      throw Error("Invalid recruit stats");
  const u = unit(
    String(c.name || "Recruit").slice(0, 20),
    16,
    c.r,
    c.hp,
    c.dmg,
    c.speed,
    c.size,
    c.look,
  );
  u.cost =
    Math.ceil(
      (40 +
        c.hp * 0.49 +
        c.dmg * 3 +
        c.speed * 15 +
        c.size * 15 +
        [0, 26, 60, 80, 50, 15, 95, 140][c.r]) /
        5,
    ) * 5;
  return u;
}
export function terrain(id) {
  if (id >= newMaps) {
    let w = worlds[id - newMaps];
    return {
      river: false,
      lanes: [-5, 0, 5],
      blocks: w.blocks.map(([x, z, r]) => ({ x, z, r })),
      zones: w.zones.map(([x, z, r, k]) => ({ x, z, r, k })),
      storm: !!w.storm,
      wind: !!w.wind,
      moon: !!w.moon,
    };
  }
  const blocks = [],
    river = [2, 4, 6, 8, 14].includes(id);
  let lanes = id === 14 ? [0] : id === 6 ? [-5, 5] : [-5, 0, 5];
  for (let side of [-1, 1]) {
    if (!river)
      for (let j = 0; j < (id === 7 ? 1 : 3); j++)
        blocks.push({
          x: side * (1.6 + ((id + j) % 3) * 0.42),
          z: side * ([-5, -1, 4][j] + (id % 3) - 1),
          r: id === 1 || id === 10 ? 1.02 : 0.72,
        });
  }
  return { river, lanes, blocks, zones: [] };
}
export function elevation(id, x, z) {
  return [0, 3, 5, 12, 20].includes(id)
    ? Math.max(
        0,
        1.25 - Math.abs(Math.abs(x) - 6) * 0.28 - Math.abs(z - 3) * 0.17,
      )
    : 0;
}
export const rules = [
  "Standard",
  "Low gravity",
  "Everyone is enormous",
  "Tiny armies",
  "10× knockback",
  "Explosive eliminations",
  "Double speed",
  "Random mutations",
  "Zombie infection",
  "Unlimited budget",
  "Mystery modifier",
  "One giant vs army",
  "Reinforcement waves",
];
export const disasters = [
  "Tornado",
  "Runaway bus",
  "Volcano",
  "Chicken invasion",
  "Flash flood",
  "UFO abduction",
  "Lunch bell",
  "Departmental inspection",
];
export function state(
  mode = 0,
  map = 0,
  budget = 1800,
  manual = true,
  rule = 0,
  chaos = false,
) {
  if (!Number.isInteger(rule) || !rules[rule]) throw Error("Invalid modifier");
  if (!modes[mode] || !maps[map] || ![1000, 1800, 3000, 5000].includes(budget))
    throw Error("Invalid rules");
  return {
    mode,
    map,
    budget,
    manual: !!manual,
    rule,
    chaos: !!chaos,
    edition: 8,
    surprise:
      chaos || rule === 10 || rule === 7
        ? crypto.getRandomValues(new Uint32Array(1))[0]
        : 0,
    round: 1,
    score: [0, 0],
    bank: [0, 0],
    tech: [0, 0],
    fort: [0, 0],
    lands: Array.from({ length: 24 }, (_, i) =>
      i % 6 === 0 ? 0 : i % 6 === 5 ? 1 : -1,
    ),
    target: 8,
    done: false,
  };
}
export const funds = (s, i) =>
  s.rule === 9
    ? 1000000
    : s.budget +
      s.bank[i] +
      (s.mode === 3 ? s.lands.filter((n) => n === i).length * 45 : 0);
export const spec = (a, n) => (n === -1 ? custom(a.custom) : units[n]);
export const cost = (a) =>
  a.list.reduce((v, [n]) => v + spec(a, n).cost, 0) + (a.perk ? 200 : 0);
export function valid(a, s, i) {
  if (
    !a ||
    !Array.isArray(a.list) ||
    !a.list.length ||
    a.list.length > 80 ||
    !Number.isInteger(a.power) ||
    !Number.isInteger(a.perk) ||
    !powers[a.power] ||
    !traits[a.perk] ||
    !Number.isInteger(a.at) ||
    a.at < 1 ||
    a.at > 40
  )
    throw Error("Choose 1–80 units and valid orders.");
  if (
    s.rule === 11 &&
    !i &&
    (!Array.isArray(a.list[0]) ||
      a.list.length !== 1 ||
      !spec(a, a.list[0]?.[0])?.speed)
  )
    throw Error("Deploy one mobile giant on Blue.");
  if ((!s.manual && a.power) || (a.perk && ![1, 3].includes(s.mode)))
    throw Error("That upgrade is disabled.");
  let set = new Set();
  for (let row of a.list) {
    if (!Array.isArray(row) || row.length !== 4 || !row.every(Number.isInteger))
      throw Error("Invalid formation.");
    let [n, x, z, o] = row,
      key = x * 100 + z;
    if (
      !spec(a, n) ||
      !orders[o] ||
      x < 4 ||
      x > 14 ||
      z < -7 ||
      z > 7 ||
      set.has(key) ||
      (s.mode === 2 && x === 14 && !z)
    )
      throw Error("Check placement and remove overlaps.");
    set.add(key);
  }
  if (cost(a) > funds(s, i)) throw Error("Over budget.");
  return {
    list: a.list,
    custom: a.list.some((v) => v[0] === -1) ? custom(a.custom) : null,
    power: a.power,
    at: a.at,
    perk: a.perk,
  };
}
export function advance(s, armies, winner) {
  let n = JSON.parse(JSON.stringify(s));
  n.round++;
  if (winner >= 0) n.score[winner]++;
  if ([1, 3].includes(s.mode))
    for (let i of [0, 1]) {
      let a = armies[i],
        saved = funds(s, i) - cost(a);
      n.bank[i] = Math.min(
        850,
        Math.floor(saved * 0.25) +
          a.list.filter((v) => spec(a, v[0]).r === 15).length * 125 +
          (a.perk === 3 ? 300 : 0) +
          (winner === i ? 75 : 125),
      );
      if (a.perk === 1) n.tech[i] = Math.min(5, n.tech[i] + 1);
      if (a.perk === 2) n.fort[i] = Math.min(5, n.fort[i] + 1);
    }
  if (s.mode === 1) n.done = Math.max(...n.score) >= 3;
  if (s.mode === 3) {
    if (winner >= 0) n.lands[s.target] = winner;
    n.done =
      [0, 1].some((i) => n.lands.filter((t) => t === i).length >= 13) ||
      n.round > 24;
    let open = n.lands.map((t, i) => ({ t, i })).filter((a) => a.t === -1);
    let pool = open.length
      ? open
      : n.lands
          .map((t, i) => ({ t, i }))
          .filter((a) => a.t !== (winner < 0 ? s.round % 2 : winner));
    n.target = pool[(s.round * 7) % pool.length].i;
    n.map = n.target % newMaps;
  }
  return n;
}
const clamp = (v, n) => Math.max(-n, Math.min(n, v)),
  fix = (v) => Math.round(v * 1000) / 1000;
export function battle(s, armies, capture = true) {
  let seed = (s.surprise || 0) + 9931 + s.round * 397 + s.map * 31;
  const rand = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const { river, lanes, blocks, zones, storm, wind, moon } = terrain(s.map),
    clouds = [],
    strikes = [],
    all = [],
    frames = [],
    events = [],
    bursts = [],
    shells = [],
    effects = [0, 0],
    sign = (i) => (i ? 1 : -1);
  const rule =
      s.rule === 10
        ? [1, 2, 3, 4, 5, 6, 7, 8, 11, 12][Math.floor(rand() * 10)]
        : s.rule || 0,
    show = [],
    hits = [],
    wreck = [],
    broken = [],
    spots = [],
    freshGame = s.edition === 8;
  const note = (label, a, rank = 2, kind = -1) => {
    if (capture)
      show.push({ tick, label, id: a.id, x: a.x, z: a.z, rank, kind });
  };
  let cursor = 0,
    tick = 0,
    winner = -1,
    reason = "Time limit",
    fallen = 0;
  function add(i, u, x, z, order = 0) {
    let hp = Math.round(u.hp * (1 + s.fort[i] * 0.06));
    if (u.speed) {
      const k =
        rule === 2
          ? 1.65
          : rule === 3
            ? 0.55
            : rule === 7
              ? 0.55 + rand() * 1.25
              : 1;
      u = {
        ...u,
        size: u.size * k,
        speed: u.speed * (rule === 6 ? 2 : rule === 7 ? 0.6 + rand() * 1.4 : 1),
        dmg: rule === 7 ? Math.round(u.dmg * k) : u.dmg,
      };
      if (rule === 11 && !i && !tick) {
        hp *= 12;
        u.size *= 2.6;
        u.dmg *= 5;
        u.range += 2;
      }
    }
    all.push({
      ...u,
      i,
      id: all.length,
      x,
      z,
      start: x,
      order,
      hp,
      max: hp,
      next: tick + Math.floor(rand() * 6),
      vx: 0,
      vz: 0,
      damage: 0,
      kills: 0,
      born: tick,
      dir: i ? -1 : 1,
      // Cosmetic only: heading and airtime for replays. Never read by the rules.
      face: i ? -1.571 : 1.571,
      y: 0,
      vy: 0,
      skill: 0,
      rush: 0,
      jump: null,
    });
  }
  for (let i = 0; i < 2; i++) {
    if (s.mode === 2) add(i, keep, sign(i) * 14, 0);
    for (let [n, x, z, o] of armies[i].list)
      add(i, spec(armies[i], n), sign(i) * x, z, o);
  }
  const sq = (a, b) => (a.x - b.x) ** 2 + (a.z - b.z) ** 2;
  function flash(a, b, style, time = 4) {
    if (capture) bursts.push([tick, a.x, a.z, b.x, b.z, a.i, style, time]);
  }
  function harm(b, a, d, push = 0, from = a) {
    if (b.hp <= 0) return;
    if (moon || rule === 1) push *= 1.5;
    if (rule === 4) push *= 10;
    if (
      freshGame &&
      a.size >= 1.45 &&
      a.speed &&
      b.speed &&
      sq(a, b) < 7 &&
      tick >= (a.toss || 0)
    ) {
      a.toss = tick + 50;
      push += 2.3;
      if (capture) (b.throws ??= []).push({ tick, k: a.id });
      note(a.name + " throws " + b.name, b, 6);
    }
    let dealt = Math.max(
      1,
      Math.round(
        d *
          (1 + s.tech[a.i] * 0.065) *
          (b.guard ? 0.65 : 1) *
          (b.r === 1 ? 0.84 : 1),
      ),
    );
    if (b.shield > 0) {
      let soak = Math.min(b.shield, dealt);
      b.shield -= soak;
      dealt -= soak;
      if (!dealt) {
        b.hit = tick;
        return;
      }
    }
    if (capture) hits.push([tick, a.id, b.id, Math.min(dealt, b.hp)]);
    a.damage += Math.min(dealt, b.hp);
    b.hp = Math.max(0, b.hp - dealt);
    b.hit = tick;
    let length = Math.sqrt(sq(b, from)) || 1;
    if (b.speed) {
      b.vx += (push * (b.x - from.x)) / length / b.size;
      b.vz += (push * (b.z - from.z)) / length / b.size;
      if (push > 0.3)
        b.vy = Math.min(
          rule === 1 || rule === 4 ? 0.95 : moon ? 0.8 : 0.55,
          Math.max(b.vy, (push * 0.3) / b.size),
        );
    }
    if (!b.hp) {
      a.kills++;
      b.dead = tick;
      events.push([tick, a.id, b.id]);
      fallen++;
    }
  }
  const near = (list, c, r2) => list.filter((v) => v.hp > 0 && sq(v, c) < r2);
  // Damage from the map itself. Killer -1 means a fall, -2 means nature.
  function burn(b, d, cause = -2) {
    if (b.hp <= 0) return;
    if (capture) hits.push([tick, cause, b.id, Math.min(b.hp, d)]);
    b.hp = Math.max(0, b.hp - d);
    b.hit = tick;
    if (!b.hp) {
      b.dead = tick;
      events.push([tick, cause, b.id]);
      fallen++;
    }
  }
  const zoneAt = (a) => zones.find((o) => sq(a, o) < o.r * o.r);
  const footing = (a) => {
    let o = zoneAt(a);
    return o?.k === "mud" ? 0.5 : o?.k === "ice" ? 1.15 : 1;
  };
  function special(a, b, enemies, range) {
    if (a.r === 17) {
      if (a.rush > tick) {
        a.rush = 0;
        flash(a, b, 9, 6);
        for (let v of near(enemies, b, 1.8))
          if (v !== b) harm(v, a, Math.round(a.dmg * 0.8), 1.3);
        harm(b, a, a.dmg * 2 + Math.floor(rand() * 6), 2.3);
      } else harm(b, a, a.dmg + Math.floor(rand() * 4), 0.35);
    } else if (a.r === 18) {
      let land = tick + 6 + Math.round(Math.sqrt(sq(a, b)) * 0.9);
      shells.push([land, b.x, b.z, a]);
      flash(a, b, 5, land - tick);
    } else if (a.r === 19) {
      flash(a, a, 10);
      for (let v of near(enemies, a, (range + 0.35) ** 2))
        harm(v, a, a.dmg + Math.floor(rand() * 3), 0.4);
    } else if (a.r === 20) {
      let hit = [b],
        from = b,
        power = a.dmg;
      flash(a, b, 6, 3);
      harm(b, a, power, 0.12);
      for (let k = 0; k < 2; k++) {
        let next = null,
          best = 10.3;
        for (let v of enemies)
          if (v.hp > 0 && !hit.includes(v) && sq(from, v) < best) {
            best = sq(from, v);
            next = v;
          }
        if (!next) break;
        power = Math.round(power * 0.7);
        flash(from, next, 6, 3);
        harm(next, a, power, 0.12, from);
        hit.push(next);
        from = next;
      }
    } else if (a.r === 21) {
      flash(a, a, 7, 7);
      for (let v of near(enemies, a, 6.5)) harm(v, a, a.dmg, 1.7);
      a.hp = 0;
      a.dead = tick;
    } else if (a.r === 22) {
      flash(a, b, 14, 4);
      harm(b, a, a.dmg + Math.floor(rand() * 3), 0.1);
      b.slow = tick + 45;
    } else if (a.r === 25) {
      flash(a, b, 17, 5);
      harm(b, a, a.dmg + Math.floor(rand() * 3), 0);
      if (b.speed && b.hp > 0) {
        let len = Math.sqrt(sq(a, b)) || 1;
        b.vx += (((a.x - b.x) / len) * 0.75) / b.size;
        b.vz += (((a.z - b.z) / len) * 0.75) / b.size;
      }
    } else if (a.r === 26) {
      harm(
        b,
        a,
        Math.round((a.dmg + Math.floor(rand() * 4)) * (a.rage ? 1.6 : 1)),
        0.2,
      );
      if (a.rage) a.next = tick + (a.cd >> 1);
    } else if (a.r === 27) {
      clouds.push([tick + 60, b.x, b.z, a]);
      flash(a, b, 19, 5);
      flash(b, b, 24, 65);
    } else if (a.r === 28) {
      harm(b, a, a.dmg + Math.floor(rand() * 5), 0.6);
    } else harm(b, a, a.dmg + Math.floor(rand() * 4), 0.16);
  }
  const fix2 = (v) => Math.round(v * 100) / 100;
  function snap() {
    if (capture)
      frames.push(
        all.map((a) => [
          a.x,
          a.z,
          a.hp,
          a.dir,
          a.hit ?? -10,
          a.strike ?? -10,
          fix2(a.face),
          fix2(a.y),
          (a.jump ? 1 : a.rush > tick ? 2 : 0) |
            (a.rage ? 4 : 0) |
            (a.stun > tick ? 8 : 0) |
            (a.slow > tick ? 16 : 0) |
            (a.shield > 0 ? 32 : 0),
        ]),
      );
  }
  snap();
  for (tick = 1; tick <= 600; tick++) {
    let teams = [[], []];
    for (let a of all) if (a.hp > 0) teams[a.i].push(a);
    if (rule === 12 && tick % 85 === 0 && tick < 360)
      for (let i of [0, 1])
        for (let j = -2; j <= 2 && all.length < 194; j++) {
          add(i, units[(tick + j + 7) % 60], sign(i) * 13, j * 2);
          if (!j) note("Reinforcements arrive", all.at(-1), 4);
        }
    if (s.chaos && tick % 68 === 28) {
      let kind = (Math.floor(rand() * 8) + s.round) % 8,
        pool = all.filter((a) => a.hp && a.speed);
      if (pool.length) {
        let v = pool[Math.floor(rand() * pool.length)];
        note(disasters[kind], v, 8, kind);
        if (kind === 3)
          for (let j = 0; j < 20 && all.length < 194; j++)
            add(j % 2, units[44], sign(j % 2) * 7, (j % 10) - 5);
        for (let b of pool) {
          let close = sq(v, b) < 16;
          if (kind === 0 && close) {
            b.vx += (v.z - b.z) * 0.36 + 0.3;
            b.vz += (b.x - v.x) * 0.36;
            b.vy = 0.78;
            b.stun = tick + 9;
          }
          if (kind === 1 && Math.abs(b.z - v.z) < 1.6) {
            b.vx += 2;
            b.vy = 0.65;
            burn(b, 25);
          }
          if (kind === 2 && close) {
            flash(b, b, 8, 8);
            burn(b, 38);
          }
          if (kind === 4) {
            b.vz += 1;
            b.slow = tick + 26;
          }
          if (kind === 5 && b === v) {
            b.vy = 1;
            b.hide = tick + 28;
            b.stun = tick + 28;
          }
          if (kind === 6 && [1, 20].includes(b.f)) {
            b.vx = sign(b.i) * 2;
            b.rush = tick + 24;
            b.order = 0;
          }
          if (kind === 7 && [0, 21].includes(b.f)) b.stun = tick + 22;
        }
      }
    }
    if (storm) {
      if (tick % 50 === 40) {
        let pool = teams[0].concat(teams[1]);
        if (pool.length) {
          let v = pool[Math.floor(rand() * pool.length)];
          strikes.push([tick + 12, v.x, v.z]);
          flash(v, v, 22, 12);
        }
      }
      for (let k = strikes.length; k--;) {
        let [at, x, z] = strikes[k];
        if (at !== tick) continue;
        strikes.splice(k, 1);
        let spot = { x, z, i: 0 };
        flash(spot, spot, 23, 6);
        for (let v of all)
          if (v.hp > 0 && sq(v, spot) < 3) {
            let len = Math.sqrt(sq(v, spot)) || 1;
            if (v.speed) {
              v.vx += ((v.x - x) / len) * 0.6;
              v.vz += ((v.z - z) / len) * 0.6;
              v.vy = 0.45;
            }
            burn(v, 35);
          }
      }
    }
    for (let i of [0, 1]) {
      let army = armies[i];
      if (army.at * 10 === tick) {
        if (army.power === 1)
          for (let a of teams[i]) {
            a.hp = Math.min(a.max, a.hp + 43);
            flash(a, a, 3);
          }
        if (army.power === 2) effects[i] = tick + 70;
        if (army.power === 3)
          for (let z of [-2, 0, 2]) add(i, units[4], sign(i) * 13, z);
        if (army.power === 4 && teams[1 - i].length && teams[i].length) {
          let b = teams[1 - i][Math.floor(rand() * teams[1 - i].length)],
            a = teams[i][0];
          flash(a, b, 4);
          for (let v of teams[1 - i]) if (sq(b, v) < 12) harm(v, a, 68, 1.05);
        }
      }
      for (let k = shells.length; k--;) {
        let [land, x, z, a] = shells[k];
        if (land !== tick || a.i !== i) continue;
        shells.splice(k, 1);
        let spot = { x, z, i };
        flash(spot, spot, 7, 6);
        for (let v of near(teams[1 - i], spot, 4))
          harm(v, a, a.dmg, 0.95, spot);
      }
      for (let k = clouds.length; k--;) {
        let [until, x, z, a] = clouds[k];
        if (a.i !== i) continue;
        if (tick >= until) clouds.splice(k, 1);
        else if (tick % 5 === 0)
          for (let v of near(teams[1 - i], { x, z }, 2.6))
            harm(v, a, 4, 0, { x, z });
      }
      let guards = teams[i].filter((a) => a.r === 14);
      for (let a of teams[i])
        a.guard = guards.some((b) => sq(a, b) < 12 && b !== a);
    }
    let alive = teams.flat();
    for (let j = 0; j < alive.length; j++) {
      let a = alive[tick % 2 ? j : alive.length - j - 1];
      if (!a.hp) continue;
      if (
        (a.r === 7 || a.r === 12) &&
        tick % 66 === 0 &&
        tick <= 330 &&
        all.length < 194
      )
        add(a.i, units[a.r === 7 ? 28 : 4], a.x, a.z + 0.4);
      if (a.jump) {
        let [t0, time, x0, z0, x1, z1] = a.jump,
          u = (tick - t0) / time;
        if (u >= 1) {
          a.x = fix(x1);
          a.z = fix(z1);
          a.jump = null;
          a.y = a.vy = 0;
          a.next = tick + 3;
          flash(a, a, 8, 5);
          for (let v of near(teams[1 - a.i], a, 2.6))
            harm(v, a, Math.round(a.dmg * 1.5), 0.55);
        } else {
          a.x = fix(x0 + (x1 - x0) * u);
          a.z = fix(z0 + (z1 - z0) * u);
          a.y = 6.4 * u * (1 - u);
        }
        continue;
      }
      if (a.stun > tick) continue;
      if (freshGame && a.f !== 16 && tick % 72 === 18 && !(a.quiet > tick)) {
        let foe = teams[1 - a.i]
            .filter((v) => v.hp && v.speed)
            .sort((b, c) => sq(a, b) - sq(a, c)),
          b = foe[0];
        if (b)
          switch (a.name) {
            case "Principal":
              a.strike = tick;
              for (let v of near(teams[a.i], a, 30)) v.rush = tick + 16;
              note("Principal · Motivational speech", a);
              break;
            case "PE Coach":
              a.rush = tick + 18;
              break;
            case "Class Clown":
              for (let v of near(foe, a, 14)) v.stun = tick + 9;
              note("Class Clown · Look over here!", a);
              break;
            case "Substitute Teacher":
              if (rand() < 0.45) {
                a.vx = sign(a.i) * 1.6;
                note("Wrong classroom!", a);
              }
              break;
            case "Kindergarten Teacher":
              for (let j = -1; j <= 1 && all.length < 194; j++)
                add(
                  a.i,
                  {
                    ...units[4],
                    name: "Tiny helper",
                    size: 0.52,
                    hp: 28,
                    dmg: 7,
                  },
                  a.x,
                  a.z + j * 0.5,
                );
              break;
            case "IT Technician":
              {
                let bot = all.find(
                  (v) => !v.hp && v.i === a.i && v.f === 10 && !v.reboot,
                );
                if (bot && all.length < 194) {
                  bot.reboot = true;
                  add(
                    a.i,
                    units.find((u) => u.name === bot.name),
                    a.x,
                    a.z,
                  );
                  note("IT · Reboot complete", a, 4);
                }
              }
              break;
            case "Deputy Principal":
              b.stun = tick + 19;
              b.hide = tick + 19;
              note(b.name + " sent to detention", b, 4);
              break;
            case "Canteen Lady":
              spots.push({ x: b.x, z: b.z, tick });
              note("Slippery lunch!", b, 3, 8);
              break;
            case "Librarian":
              for (let v of foe.slice(0, 4)) {
                v.skill = tick + 36;
                v.quiet = tick + 36;
              }
              note("Quiet in the library", a);
              break;
            case "Union Rep":
              for (let v of near(teams[0].concat(teams[1]), a, 25))
                v.stun = tick + 12;
              note("Stop work meeting", a);
              break;
          }
      }
      if (a.r === 26 && !a.rage && a.hp < a.max * 0.5) {
        a.rage = true;
        flash(a, a, 18, 8);
      }
      if (!a.dmg) continue;
      let b = null,
        rank = Infinity,
        enemies = teams[1 - a.i];
      const heal = a.r === 3 || a.r === 10;
      if (heal)
        for (let v of teams[a.i])
          if (
            v.hp > 0 &&
            v.hp < v.max &&
            sq(a, v) < a.range ** 2 &&
            v.hp / v.max < rank
          ) {
            b = v;
            rank = v.hp / v.max;
          }
      if (!b && a.r !== 10)
        for (let v of enemies) {
          if (!v.hp || v.hide > tick) continue;
          let d = sq(a, v),
            r =
              d *
              (a.order === 4
                ? 0.3 + v.hp / 160
                : a.order === 5
                  ? 1 / v.size ** 2
                  : 1);
          if (r < rank) {
            rank = r;
            b = v;
          }
        }
      if (!b) continue;
      let waiting =
        (a.order === 1 && tick < 200) || (a.order === 8 && tick < 50);
      if (a.r === 16 && tick >= a.skill && !waiting) {
        let far = null,
          best = 6.25;
        for (let v of enemies) {
          let e = v.hp > 0 ? sq(a, v) : 0;
          if (e > best && e < 49) {
            best = e;
            far = v;
          }
        }
        if (far) {
          let gap = Math.sqrt(best),
            x1 = clamp(far.x - ((far.x - a.x) / gap) * 0.7, 14.6),
            z1 = clamp(far.z - ((far.z - a.z) / gap) * 0.7, 7.6);
          a.jump = [tick, 9, a.x, a.z, x1, z1];
          a.skill = tick + 75;
          a.face = Math.atan2(x1 - a.x, z1 - a.z);
          a.dir = x1 > a.x ? 1 : -1;
          continue;
        }
      }
      if (a.r === 24 && tick >= a.skill && !waiting) {
        // pick the frailest enemy in range, then vanish briefly after the stab
        let mark = b;
        for (let v of enemies)
          if (v.hp > 0 && sq(a, v) < 81 && v.hp < mark.hp) mark = v;
        b = mark;
        let gap = Math.sqrt(sq(a, b));
        if (gap > 2.2 && gap < 9) {
          a.hide = tick + 12;
          flash(a, a, 16, 5);
          a.x = fix(clamp(b.x + ((b.x - a.x) / gap) * 0.8, 14.6));
          a.z = fix(clamp(b.z + ((b.z - a.z) / gap) * 0.8, 7.6));
          a.face = Math.atan2(b.x - a.x, b.z - a.z);
          a.skill = tick + 60;
          a.next = tick + a.cd;
          a.strike = tick;
          flash(a, a, 16, 5);
          harm(b, a, Math.round(a.dmg * 1.6), 0.5);
        }
      }
      if (a.r === 23 && tick >= a.skill) {
        let need = teams[a.i]
          .filter(
            (v) =>
              v.hp > 0 && v !== a && !(v.shield > 0) && sq(a, v) < 20 && v.dmg,
          )
          .sort((p, q) => p.hp / p.max - q.hp / q.max || p.id - q.id)
          .slice(0, 3);
        for (let v of need) {
          v.shield = 60;
          flash(a, v, 15, 5);
        }
        if (need.length) a.skill = tick + 60;
      }
      if (a.r === 28 && tick >= a.skill) {
        let hits = near(enemies, a, 7);
        if (hits.length) {
          a.skill = tick + 50;
          a.strike = tick;
          flash(a, a, 20, 7);
          for (let v of hits) {
            harm(v, a, Math.round(a.dmg * 0.8), 1.4);
            v.stun = tick + 10;
          }
        }
      }
      if (a.r === 29 && tick >= a.skill) {
        let hits = near(enemies, a, 13);
        if (hits.length >= 2) {
          a.skill = tick + 70;
          flash(a, a, 21, 8);
          for (let v of hits) v.stun = tick + 22;
        }
      }
      if (a.r === 17 && tick >= a.skill && !waiting) {
        let gap = Math.sqrt(sq(a, b));
        if (gap > 2.6 && gap < 9) {
          a.rush = tick + 30;
          a.skill = tick + 95;
        }
      }
      let d = Math.sqrt(sq(a, b)),
        range =
          a.range +
          0.18 * b.size +
          Math.max(0, elevation(s.map, a.x, a.z) - elevation(s.map, b.x, b.z)) *
            0.6;
      if (d <= range && tick >= a.next) {
        a.next = tick + a.cd;
        a.strike = tick;
        if (a.i === b.i) {
          b.hp = Math.min(b.max, b.hp + a.dmg * 2);
          flash(a, b, 3);
        } else if (a.r >= 16) special(a, b, enemies, range);
        else {
          flash(a, b, a.r === 6 ? 2 : 1);
          if (a.r === 11 || a.r === 6) {
            for (let v of enemies)
              if (sq(v, b) < (a.r === 11 ? 5 : 3)) harm(v, a, a.dmg, 0.44);
            if (a.r === 11) {
              a.hp = 0;
              a.dead = tick;
            }
          } else
            harm(b, a, a.dmg + Math.floor(rand() * 4), a.r === 4 ? 1.05 : 0.16);
        }
      }
      if (!a.speed) continue;
      let x = b.x,
        z = b.z;
      if (
        (a.order === 2 || a.order === 3) &&
        a.x * sign(a.i) > 1.3 &&
        tick < 110
      ) {
        x = 0;
        z = a.order === 2 ? -6 : 6;
      }
      if (a.order === 7 && a.hp < a.max * 0.3 && tick < 170) x = sign(a.i) * 13;
      if (river && Math.abs(a.x) > 1.1 && a.x * x <= 0) {
        let lane = lanes.reduce((n, k) =>
          Math.abs(k - a.z) < Math.abs(n - a.z) ? k : n,
        );
        z = lane;
        if (Math.abs(a.z - lane) > 1) x = sign(a.x > 0 ? 1 : 0) * 1.35;
      } else if (river && Math.abs(a.x) <= 1.1)
        z = lanes.reduce((n, k) =>
          Math.abs(k - a.z) < Math.abs(n - a.z) ? k : n,
        );
      let dx = x - a.x,
        dz = z - a.z,
        len = Math.sqrt(dx * dx + dz * dz) || 1;
      let hold =
        (a.order === 1 && tick < 200) ||
        (a.order === 8 && tick < 50) ||
        (a.order === 6 && Math.abs(a.x - a.start) > 3 && tick < 140);
      if (d > range && !hold) {
        let pace =
          a.speed *
          0.1 *
          (effects[a.i] > tick ? 1.55 : 1) *
          (a.rush > tick ? 2.6 : 1) *
          (a.slow > tick ? 0.4 : 1) *
          (a.rage ? 1.5 : 1) *
          (zones.length ? footing(a) : 1);
        a.x += (dx / len) * pace;
        a.z += (dz / len) * pace;
      }
      if (Math.abs(dx) > 0.08) a.dir = dx > 0 ? 1 : -1;
      if (capture && (dx || dz)) a.face = Math.atan2(dx, dz);
    }
    for (let a of alive) {
      if (!a.hp || !a.speed || a.jump) continue;
      if (a.vy || a.y) {
        a.y = Math.max(0, a.y + a.vy);
        a.vy = a.y ? a.vy - (rule === 1 ? 0.035 : 0.07) : 0;
      }
      if (wind && a.speed) a.vz += tick % 240 < 120 ? 0.012 : -0.012;
      let force = Math.abs(a.vx) + Math.abs(a.vz);
      if (freshGame) {
        if (
          tick % 4 === 0 &&
          !(a.trip > tick) &&
          !a.y &&
          all.some(
            (b) =>
              b.i === a.i && b.dead && tick - b.dead < 32 && sq(a, b) < 0.4,
          )
        ) {
          a.trip = tick + 50;
          a.stun = tick + 6;
          a.vy = 0.25;
          a.vx = a.dir * 0.47;
          note(a.name + " trips over a teammate", a, 3);
        }
        if (spots.some((o) => tick - o.tick < 42 && sq(o, a) < 3)) {
          a.vx += 0.21 * a.dir;
          a.vz += 0.11;
        }
        if (a.y === 0 && force > 0.16 && elevation(s.map, a.x, a.z) > 0.2) {
          a.vx += Math.sign(Math.abs(a.x) - 6) * Math.sign(a.x) * 0.13;
          a.vz += Math.sign(a.z - 3) * 0.1;
        }
        if (force > 0.55) {
          a.flight = Math.max(a.flight || 0, force);
          a.stun = Math.max(a.stun || 0, tick + 4);
        }
        if (Math.abs(a.x + a.vx) > 14.6) a.vx *= -0.75;
        if (Math.abs(a.z + a.vz) > 7.6) a.vz *= -0.75;
      }
      a.x += a.vx;
      a.z += a.vz;
      let grip = moon
        ? 0.72
        : zones.length && zoneAt(a)?.k === "ice"
          ? 0.86
          : 0.55;
      a.vx *= grip;
      a.vz *= grip;
      for (let b of alive) {
        if (
          a === b ||
          !b.hp ||
          Math.abs(a.x - b.x) > 1.7 ||
          Math.abs(a.z - b.z) > 1.7
        )
          continue;
        let r = (a.size + b.size) * 0.32,
          d = sq(a, b);
        if (d >= r * r) continue;
        let len = Math.sqrt(d) || 0.01,
          push = (r - len) * (b.speed ? 0.36 : 0.88);
        if (freshGame && force > 0.65 && b.speed && !(b.chain > tick)) {
          b.vx += a.vx * 0.85;
          b.vz += a.vz * 0.85;
          b.vy = 0.38;
          b.chain = tick + 8;
          burn(b, 7);
        }
        a.x += (push * (a.x - b.x)) / len;
        a.z += push * ((a.z - b.z) / len || 0.09);
      }
      for (let b of blocks)
        if (!b.gone && sq(a, b) < (b.r + 0.28) ** 2) {
          if (freshGame && force > 0.38) {
            a.vx *= -1.4;
            a.vz *= -1.4;
            a.vy = 0.32;
          }
          let dx = a.x - b.x,
            dz = a.z - b.z + (a.z >= b.z ? 0.18 : -0.18),
            len = Math.sqrt(dx * dx + dz * dz) || 1;
          a.x = b.x + (dx / len) * (b.r + 0.29);
          a.z = b.z + (dz / len) * (b.r + 0.29);
        }
      for (let o of zones) {
        if (sq(a, o) >= o.r * o.r) continue;
        if (o.k === "lava" && tick % 5 === 0) burn(a, 5);
        if (o.k === "pit") {
          if (force > 0.26) burn(a, a.hp, -1);
          else {
            let dx = a.x - o.x,
              dz = a.z - o.z,
              len = Math.sqrt(dx * dx + dz * dz) || 1;
            a.x = o.x + (dx / len) * (o.r + 0.02);
            a.z = o.z + (dz / len) * (o.r + 0.02);
          }
        }
      }
      if (!a.hp) continue;
      if (
        river &&
        Math.abs(a.x) < 1 &&
        !lanes.some((z) => Math.abs(a.z - z) < 1.35)
      ) {
        if (force > 0.33) {
          a.hp = 0;
          a.dead = tick;
          events.push([tick, -1, a.id]);
          fallen++;
        } else a.x = Math.sign(a.x || 1) * 1.02;
      }
      a.x = fix(clamp(a.x, 14.6));
      a.z = fix(clamp(a.z, 7.6));
    }
    while (cursor < events.length) {
      let [at, k, id] = events[cursor++],
        v = all[id];
      if (rule === 5) {
        flash(v, v, 8, 6);
        for (let b of near(all, v, 5)) {
          b.vy = 0.5;
          b.vx += (b.x - v.x) * 0.5;
          b.vz += (b.z - v.z) * 0.5;
          burn(b, 32);
        }
      }
      if (rule === 8 && k >= 0 && v.speed && all.length < 194) {
        add(all[k].i, units[28], v.x, v.z);
        note("Infection spreads", v);
      }
      if (freshGame) {
        for (let o of blocks)
          if (!o.gone && sq(o, v) < 5) {
            o.gone = true;
            wreck.push({ tick, x: o.x, z: o.z });
            note("Property damage!", o, 4);
          }
        for (let z of [...lanes])
          if (
            river &&
            lanes.length > 1 &&
            Math.abs(v.x) < 2 &&
            Math.abs(z - v.z) < 1.7
          ) {
            lanes.splice(lanes.indexOf(z), 1);
            broken.push({ tick, z });
            note("Bridge down!", { x: 0, z }, 6);
          }
      }
    }
    let values = teams.map((t) =>
      t.reduce(
        (n, a) =>
          n +
          (a.hp > 0 && (s.mode === 2 ? a.r === 13 : a.dmg || a.r === 12)
            ? a.hp
            : 0),
        0,
      ),
    );
    if (freshGame)
      for (let v of all)
        if (v.born === tick && v.hp && s.mode !== 2 && v.dmg)
          values[v.i] += v.hp;
    if (tick % 2 === 0) snap();
    if (!values[0] || !values[1] || tick === 600) {
      winner = values[0] === values[1] ? -1 : values[0] > values[1] ? 0 : 1;
      if (!values[0] || !values[1])
        reason = s.mode === 2 ? "Keep fell" : "Last squad standing";
      if (tick % 2) snap();
      break;
    }
  }
  let mvp = all.reduce((a, b) => (a.damage >= b.damage ? a : b));
  let result = {
    winner,
    reason,
    tick,
    fallen,
    mvp: mvp.name,
    star: mvp.i,
    damage: mvp.damage,
    kills: mvp.kills,
    alive: [0, 1].map((i) => all.filter((a) => a.i === i && a.hp > 0).length),
  };
  return {
    result,
    all,
    frames,
    events,
    bursts,
    show,
    hits,
    broken,
    wreck,
    rule,
  };
}
