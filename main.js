import { createClient } from "@supabase/supabase-js";
import { key } from "./key";
import {
  arena,
  cam,
  canvas,
  s,
  r,
  world,
  hand,
  hero,
  box,
  group,
  player,
  lobby,
  blue,
  pink,
  navy,
  yellow,
} from "./scene";
import {
  passive,
  classes,
  tools,
  modes,
  rules,
  start,
  tick,
  dist,
} from "./sim";
import * as T from "three";
const db = createClient("https://awxmgiindzlwtgoxtxdt.supabase.co", key, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
});
const $ = (id) => document.getElementById(id),
  ui = $("ui"),
  hud = $("hud"),
  local = localStorage;
let timeout;
function note(t) {
  $("toast").textContent = t;
  clearTimeout(timeout);
  timeout = setTimeout(() => ($("toast").textContent = ""), 3000);
}
window.onunhandledrejection = (e) =>
  note(e.reason.message || "Connection failed");
const esc = (t) =>
  String(t).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
let me,
  room,
  ch,
  idx = 0,
  solo = true,
  map = 0,
  mode = 0,
  k = 0,
  hat = false,
  base = {},
  tool = 0,
  ready = false,
  peer = {},
  last = 0,
  g,
  phase,
  linked = false,
  paused = false,
  other = {},
  aim = 0,
  pitch = 0,
  keys = {},
  mouse = false,
  pad = true,
  events = {},
  saved,
  round = 0;
async function api(op, arg = {}, token = local.pdToken) {
  let hash = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(token),
  );
  let keyhash = Array.from(new Uint8Array(hash), (n) =>
    n.toString(16).padStart(2, "0"),
  ).join("");
  let { data, error } = await db.rpc("pd_play", { keyhash, op, arg });
  if (error) throw error;
  return data;
}
function button(t, fn, c = "", disabled = false) {
  return (
    "<button " +
    (disabled ? "disabled" : "") +
    ' class="' +
    c +
    '" onclick="' +
    fn +
    '">' +
    t +
    "</button>"
  );
}
function show(t) {
  ui.hidden = false;
  ui.innerHTML = t;
}
const back = () => button("← Lobby", "home()");
function home() {
  if (ch) db.removeChannel(ch);
  ch = null;
  last = 0;
  linked = false;
  solo = true;
  idx = 0;
  g = null;
  peer = {};
  ready = false;
  phase = "home";
  hud.hidden = true;
  document.exitPointerLock?.();
  arena(false);
  lobby();
  show(
    "<header><b class=badge>✦ &nbsp; WESTSIDE HIGH &nbsp; / &nbsp; PD CUP</b><div class=row>" +
      button("🏆 &nbsp; 48h standings", "board()") +
      button(me ? esc(me.name) : "Sign in", "account()") +
      "</div></header><main><small>01 &nbsp; / &nbsp; SCHOOLYARD PAINTBALL</small><h1><span>Proffessional</span><em>Destruction</em></h1><p>Two teachers. Three minutes. No more slides.</p>" +
      button("Host a duel &nbsp; ↗", "online(0)", "primary") +
      "<br>" +
      button("Join a room &nbsp; →", "online(1)") +
      "<br>" +
      button("Solo practice", "practice()") +
      "</main><footer><b class=badge>" +
      (me
        ? me.wins +
          " W &nbsp; " +
          me.losses +
          " L &nbsp; · &nbsp; " +
          me.streak +
          " streak &nbsp; · &nbsp; Best " +
          me.best
        : "Guest • Practice available") +
      "</b>" +
      button("Field guide", "guide()") +
      (me && local.pdRoom
        ? button(
            "Reconnect " + esc(local.pdRoom),
            "connect(localStorage.pdRoom)",
          )
        : "") +
      "</footer>",
  );
}
function panel(title, body) {
  show(
    "<section>" +
      back() +
      '<h2 style="margin-top:24px">' +
      title +
      "</h2>" +
      body +
      "</section>",
  );
}
function account() {
  panel(
    "Staff ID",
    me
      ? "<p>Signed in as " +
          esc(me.name) +
          ". Keep this recovery key private. It grants full access to your game account.</p><code>" +
          esc(local.pdToken) +
          "</code><p>" +
          button("Copy key", "copyKey()") +
          button("Sign out", "logout()") +
          "</p>"
      : '<p>Create a permanent profile. Save the recovery key shown after signing up.</p><div class=row><input id=name maxlength=16 placeholder="Staff nickname">' +
          button("Create account", "login(true)", "primary") +
          '</div><p>Already registered?</p><div class=row><input id=token type=password placeholder="Recovery key">' +
          button("Sign in", "login(false)") +
          "</div>",
  );
}
async function login(fresh) {
  let token = fresh ? crypto.randomUUID() : $("token").value.trim(),
    name = fresh ? $("name").value.trim() : "";
  if (fresh && !name) return note("Enter a nickname");
  me = (await api(fresh ? "new" : "get", { name }, token)).me;
  local.pdToken = token;
  base = me.base;
  fresh ? account() : home();
}
async function board() {
  if (!me) return account();
  let data = await api("board");
  panel(
    "PD Cup <em>/ 48h</em>",
    "<p>Most wins in the last two days • All duel rooms</p>" +
      (data
        .map(
          (a, i) =>
            "<p class=badge>" +
            (i + 1) +
            " &nbsp; " +
            esc(a.name) +
            " &nbsp; · &nbsp; " +
            a.wins +
            " wins in " +
            a.games +
            "</p>",
        )
        .join("") || "First win takes the lead."),
  );
}
function guide() {
  panel(
    "Field guide",
    "<p>Host a duel and share your code privately. Build on your half, then lock in. The top row faces midfield. Each completed duel increases your budget up to 20 pieces. Damage resets between matches.</p><p>WASD moves. Click the field for mouse look, or drag to look. Arrows aim, F or click fires, Space jumps. E activates your class. R gives 5s protection and 8s boosted paint. Gold pickups heal and boost. 1–4 send taunts. Both press P to pause and again to resume.</p><p>Trackpad assist starts on. Press T to toggle vertical aim assist. Esc releases the cursor. B returns to the lobby during a pause or disconnection.</p><p>" +
      tools
        .slice(0, -1)
        .map((t, i) => "<b>" + t + "</b> " + tips[i])
        .join(" · ") +
      "</p>",
  );
}
function online(join) {
  if (!me) return account();
  if (locked(k)) k = 0;
  if (!me.wins) hat = false;
  if (!join) return connect();
  panel(
    "Join a room",
    '<input id=code placeholder="8-character code" maxlength=8> ' +
      button(
        "Join",
        "connect(document.getElementById(&quot;code&quot;).value.trim().toUpperCase())",
        "primary",
      ),
  );
}
function send(payload) {
  if (ch && linked) ch.send({ type: "broadcast", event: "pd", payload });
}
async function connect(code) {
  if (code === "") return note("Enter a room code");
  let data = await api(code ? "join" : "host", { code });
  me = data.me;
  if (locked(k)) k = 0;
  if (!me.wins) hat = false;
  room = data.room;
  idx = +(room.host !== me.id);
  local.pdRoom = room.code;
  solo = false;
  base = me.base;
  saved = JSON.parse(local.getItem("pd:" + room.topic) || "null");
  round = saved?.round || 0;
  ch = db
    .channel("pd-" + room.topic)
    .on("broadcast", { event: "pd" }, ({ payload }) => receive(payload))
    .subscribe((status) => {
      linked = status === "SUBSCRIBED";
    });
  build();
  if (saved?.g && saved.g.t < 180) enter(saved.g);
}
function practice() {
  solo = true;
  idx = 0;
  base = me?.base || JSON.parse(local.pdBase || "{}");
  build();
}
const tips = [
  "12 hits to break",
  "Jump over it",
  "Hold jump beside it to climb",
  "Auto-tags within 7 m",
  "Slows visitors",
  "Stand here to recover",
  "Pairs with another or exits at midfield",
  "Walk and shoot through",
  "Launch upwards",
  "Approach for a boost",
  "6 hits to break",
  "Remove a piece",
];
const icons = ["▦", "▬", "♜", "✹", "✕", "✚", "◉", "▧", "↑", "⚙", "◆", "⌫"];
function build() {
  phase = "build";
  g = null;
  hud.hidden = true;
  keys = {};
  mouse = false;
  document.exitPointerLock?.();
  arena(false);
  lobby();
  let budget = Math.min(20, 12 + (me?.games || 0));
  panel(
    solo ? "Practice" : "Room <em>" + room.code + "</em>",
    '<div class=row style="gap:30px"><article><small>01 / Your secret base &nbsp; · &nbsp; ' +
      Object.keys(base).length +
      " / " +
      budget +
      "</small><div class=grid>" +
      Array.from({ length: 36 }, (_, n) =>
        button(
          icons[base[n]] || "·",
          "place(" + n + ")",
          n in base ? "on" : "",
          ready,
        ),
      ).join("") +
      '</div><div class="row tools">' +
      tools
        .map((t, i) =>
          button(
            icons[i] + " " + t,
            "choose(" + i + ")",
            i === tool ? "on" : "",
          ),
        )
        .join("") +
      "</div><p>" +
      tips[tool] +
      "</p></article><article><small>02 / Class &nbsp; · &nbsp; " +
      (me?.games || 0) +
      ' duels played</small><p><select onchange="pick(+this.value)" ' +
      (ready ? "disabled" : "") +
      ">" +
      classes
        .map(
          (c, i) =>
            "<option value=" +
            i +
            (k === i ? " selected" : "") +
            (locked(i) ? " disabled" : "") +
            ">" +
            c[0] +
            (locked(i) ? " • " + (i - 3) + " duels" : "") +
            "</option>",
        )
        .join("") +
      "</select> " +
      button(
        hat ? "Gold cap" : "Standard",
        "cap()",
        "",
        ready || (!solo && !me?.wins),
      ) +
      "</p><b>" +
      classes[k][1] +
      " HP · " +
      classes[k][2] +
      " speed</b><p>Passive / " +
      passive[k] +
      "<br>E / " +
      classes[k][3] +
      " — " +
      classes[k][4] +
      "<br>R / Overdrive — shield + boosted paint</p><small>03 / Mode &amp; arena</small><p><select " +
      (idx || ready ? "disabled" : "") +
      ' onchange="setMode(+this.value)">' +
      modes
        .map(
          (m, i) =>
            "<option " +
            (i === mode ? "selected" : "") +
            " value=" +
            i +
            ">" +
            m +
            "</option>",
        )
        .join("") +
      "</select> <select " +
      (idx || ready ? "disabled" : "") +
      ' onchange="setMap(+this.value)"><option value=0>Courtyard</option><option value=1 ' +
      (map ? "selected" : "") +
      ">Gym</option></select></p><p>" +
      rules[mode] +
      "</p><p id=status></p>" +
      button(
        solo ? "Start practice →" : ready ? "Locked in" : "Lock in →",
        "lock()",
        "primary",
        ready,
      ) +
      "</article></div><small>WASD move · Arrows aim · F fire · Space jump · E skill · R ultimate · P pause · 1–4 taunts</small>",
  );
  statusLine();
}
function locked(i) {
  return !solo && i > 3 + (me?.games || 0);
}
function statusLine() {
  if ($("status"))
    $("status").textContent = solo
      ? "All classes unlocked • Unranked"
      : !linked
        ? "Connecting…"
        : !alive()
          ? "Waiting for your rival…"
          : peer.name + (peer.ready ? " • Locked in" : " • Planning");
}
function place(n) {
  if (ready) return;
  if (tool === 11 || base[n] === tool) delete base[n];
  else if (
    n in base ||
    Object.keys(base).length < Math.min(20, 12 + (me?.games || 0))
  )
    base[n] = tool;
  else return note("Budget full • erase a piece");
  if (!me) local.pdBase = JSON.stringify(base);
  build();
}
function loadout() {
  return { base: { ...base }, name: me?.name || "You", k, hat };
}
async function lock() {
  if (locked(k)) return;
  if (me) {
    await api("base", base);
    me.base = base;
  }
  ready = true;
  if (solo)
    enter(
      start(
        [
          loadout(),
          {
            base: { 3: 1, 5: 1, 11: 0, 15: 10, 20: 3 },
            name: "Coach Byte",
            k: 0,
          },
        ],
        mode,
        crypto.randomUUID(),
      ),
    );
  else build();
}
Object.assign(window, {
  home,
  guide,
  login,
  board,
  account,
  online,
  connect,
  practice,
  place,
  lock,
  choose: (i) => {
    tool = i;
    build();
  },
  pick: (i) => {
    k = i;
    build();
  },
  cap: () => {
    hat = !hat;
    build();
  },
  setMap: (i) => {
    map = i;
    build();
  },
  setMode: (i) => {
    mode = i;
    build();
  },
  copyKey: async () => {
    await navigator.clipboard.writeText(local.pdToken);
    note("Key copied");
  },
  logout: () => {
    delete local.pdToken;
    delete local.pdRoom;
    location.reload();
  },
});
const alive = () =>
  solo || (linked && performance.now() - last < 2300 && last > 0);
function checkpoint() {
  if (!solo) local.setItem("pd:" + room.topic, JSON.stringify({ round, g }));
}
function receive(m) {
  last = performance.now();
  if (m.type === "hello") {
    peer = m;
    if (
      phase === "build" &&
      idx &&
      m.round >= round &&
      (mode !== m.mode || map !== m.map || round !== m.round)
    ) {
      map = m.map;
      mode = m.mode;
      round = m.round;
      ready = false;
      build();
    }
    if (
      !idx &&
      phase === "build" &&
      ready &&
      m.ready &&
      round === m.round &&
      map === m.map &&
      mode === m.mode &&
      m.l
    )
      enter(start([loadout(), m.l], mode, crypto.randomUUID()));
    statusLine();
  } else if (m.type === "state" && idx && m.round >= round) {
    round = m.round;
    if (g?.id !== m.g.id) enter(m.g);
    else if (m.g.t >= g.t || g.t - m.g.t < 2) g = m.g;
    if (g.t >= 180 && phase === "play") finish();
  } else if (m.type === "input" && !idx && g?.id === m.id) {
    other = m.u;
    g.pause[1] = m.pause;
  }
}
setInterval(() => {
  if (phase === "build") {
    statusLine();
    if (!solo)
      send({
        type: "hello",
        round,
        mode,
        map,
        name: me.name,
        ready,
        l: ready && peer.ready ? loadout() : null,
      });
  }
  if (phase === "play" && alive()) checkpoint();
}, 550);
setInterval(() => {
  if (solo || !g) return;
  if (!idx && (phase === "play" || (phase === "done" && alive())))
    send({ type: "state", round, g });
  if (idx && phase === "play")
    send({ type: "input", id: g.id, u: input(), pause: paused });
}, 125);
function enter(state) {
  g = state;
  map = g.map ?? map;
  g.map = map;
  arena(map);
  phase = "play";
  mode = g.mode;
  paused = g.pause[idx];
  ready = false;
  peer = {};
  other = {};
  keys = {};
  mouse = false;
  aim = g.p[idx].a;
  pitch = g.p[idx].pitch;
  ui.hidden = true;
  hud.hidden = false;
  hero.visible = false;
  world.visible = hand.visible = true;
  setup();
  checkpoint();
}
async function finish() {
  phase = "done";
  document.exitPointerLock?.();
  hud.hidden = true;
  checkpoint();
  let [a, b] = g.p.map((p) => Math.floor(p.score)),
    win = a === b ? -1 : a > b ? 0 : 1;
  panel(
    win < 0 ? "Draw" : win === idx ? "You win!" : "Detention!",
    "<h3>" +
      esc(g.l[0].name) +
      " &nbsp; " +
      a +
      " — " +
      b +
      " &nbsp; " +
      esc(g.l[1].name) +
      "</h3><p>" +
      g.p[idx].tags +
      " tags · " +
      modes[mode] +
      "</p><p id=result>" +
      (solo ? "Practice • Unranked" : "Saving result…") +
      "</p>" +
      button("Build again", "again()", "primary"),
  );
  if (!solo) {
    if (!idx) {
      send({ type: "state", round, g });
      await api("finish", { code: room.code, match: g.id, win });
    } else await new Promise((resolve) => setTimeout(resolve, 1300));
    me = (await api("get")).me;
    if ($("result"))
      $("result").textContent =
        me.wins + " wins · " + me.losses + " losses · " + me.streak + " streak";
  }
}
window.again = () => {
  round++;
  peer = {};
  ready = false;
  build();
  checkpoint();
};
let objects, foe, clone, marks, pickups, flash, foeFlash;
function setup() {
  world.clear();
  let color = (i) => [blue, pink, 0xffaa36][i];
  hand.children[1].material = box(
    new T.Group(),
    color(idx),
    0,
    0,
    0,
    1,
    1,
    1,
  ).material;
  foe = player(color(1 - idx), g.l[1 - idx].k, g.l[1 - idx].hat);
  world.add(foe);
  clone = foe.clone();
  world.add(clone);
  flash = box(world, color(idx), 0, 0, 0, 0.085, 0.085, 0.085, true);
  foeFlash = box(world, color(1 - idx), 0, 0, 0, 0.13, 0.13, 0.13, true);
  objects = g.b.map((b) => {
    let o = group(world),
      c = color(b.i),
      h = b.h;
    o.position.set(b.x, 0, b.z);
    box(
      o,
      b.k === 12 ? yellow : b.k === 5 ? 0x35e087 : b.k === 6 ? navy : c,
      0,
      h / 2,
      0,
      2.3,
      h,
      2,
    );
    box(o, navy, 0, h * 0.78, 0, 2.32, h * 0.12, 2.02);
    if (b.k === 1 || b.k === 10)
      for (let j of [-1, 1])
        box(o, navy, j * 0.88, h / 2, 0, 0.13, h + 0.03, 2.04);
    if (b.k === 0 || b.k === 7)
      for (let j of [-1, 1])
        box(o, 0xffffff, j * 0.85, h * 0.78, 0, 0.12, 0.18, 2.05);
    if (b.k === 5)
      for (let j of [-1, 1])
        box(o, 0x35e087, j * 0.95, 0.55, 0, 0.22, 1.1, 0.22);
    if (b.k === 3) {
      box(o, navy, 0, h + 0.23, 0, 1, 0.5, 1.15);
      box(o, yellow, 0, h + 0.25, b.i ? 0.68 : -0.68, 0.35, 0.35, 0.5);
    }
    if (b.k === 2) box(o, navy, 0, h, 0, 2.7, 0.16, 2.4);
    if (b.k === 9 || b.k === 12)
      box(o, yellow, 0, h + 0.25, 0, 0.45, 0.45, 0.45, true);
    if (h < 1) {
      box(o, 0xffffff, 0, h + 0.02, 0, 1, 0.025, 0.22);
      if (b.k !== 4) box(o, 0xffffff, 0, h + 0.02, 0, 0.22, 0.03, 1);
    }
    return o;
  });
  pickups = g.drops.map((b) =>
    box(world, yellow, b.x, 1, b.z, 0.55, 0.55, 0.55, true),
  );
  marks = [];
  if (mode === 2) {
    let ring = new T.Mesh(
      new T.RingGeometry(2.85, 3, 48),
      new T.MeshBasicMaterial({ color: yellow }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.09;
    world.add(ring);
  }
}
function input() {
  let p = g.p[idx],
    q = g.p[1 - idx],
    v = pitch;
  if (pad && !(q.skill && g.l[1 - idx].k === 6))
    v = Math.atan2(q.y - p.y - 0.22, dist(p, q));
  let u = {
    x: +!!keys.KeyD - !!keys.KeyA,
    z: +!!keys.KeyW - !!keys.KeyS,
    a: aim,
    pitch: v,
    jump: keys.Space,
    fire: mouse || keys.KeyF,
    ...events,
  };
  events = {};
  return u;
}
function bot() {
  let [q, p] = g.p,
    d = dist(p, q),
    t = g.t,
    target = mode === 2 && Math.hypot(p.x, p.z) > 2 ? { x: 0, z: 0 } : q;
  return {
    a: Math.atan2(target.x - p.x, p.z - target.z) + Math.sin(t * 3) * 0.083,
    pitch: Math.atan2(q.y - p.y - 0.4, d),
    x: Math.sin(t * 1.9),
    z: mode === 2 ? (target === q ? 0 : 1) : d > 8 ? 1 : 0,
    fire: t % 1.2 < 0.25,
    jump: t % 2 < 0.3,
  };
}
const sayings = [
  "",
  "👋 Present!",
  "☕ Coffee break?",
  "📎 See attached.",
  "💀 Could’ve been an email.",
];
window.onkeydown = (e) => {
  if (phase !== "play") return;

  keys[e.code] = true;
  if (e.repeat) return;
  if (e.code === "KeyP") {
    paused = !paused;
    g.pause[idx] = paused;
    if (solo) g.pause[1] = paused;
  }
  if (e.code === "KeyB" && (!alive() || paused)) return home();
  if (e.code === "KeyT") {
    pad = !pad;
    note("Aim assist " + (pad ? "on" : "off"));
  }
  if (e.code === "KeyF") events.fire = true;
  if (e.code === "KeyE") events.e = true;
  if (e.code === "KeyR") events.r = true;
  if (+e.key >= 1 && +e.key <= 4) events.say = +e.key;
};
window.onkeyup = (e) => (keys[e.code] = false);
window.onblur = () => {
  keys = {};
  mouse = false;
};
canvas.onmousedown = () => {
  if (phase === "play") {
    mouse = true;
    events.fire = true;
    canvas.requestPointerLock?.()?.catch(() => {});
  }
};
window.onmouseup = () => (mouse = false);
window.onmousemove = (e) => {
  if (phase === "play" && (document.pointerLockElement || mouse)) {
    aim += e.movementX * 0.003;
    pitch = Math.max(-1.2, Math.min(1.2, pitch - e.movementY * 0.003));
  }
};
let then = performance.now(),
  prevHP = 0;
function frame(now) {
  requestAnimationFrame(frame);
  let elapsed = Math.min(1, (now - then) / 1000),
    dt = Math.min(0.08, elapsed);
  then = now;
  if (phase !== "play") return;
  let p = g.p[idx],
    q = g.p[1 - idx],
    stopped = !alive() || g.pause.every(Boolean);
  if (!stopped) {
    aim += (!!keys.ArrowRight - !!keys.ArrowLeft) * dt * 2.1;
    pitch = Math.max(
      -1.2,
      Math.min(1.2, pitch + (!!keys.ArrowUp - !!keys.ArrowDown) * dt * 1.6),
    );
    if (!idx) {
      let u = input();
      while (elapsed > 0) {
        let step = Math.min(0.035, elapsed);
        tick(g, [u, solo ? bot() : other], step);
        elapsed -= step;
      }
      if (g.t >= 180) {
        finish();
        return;
      }
    }
  }
  if (p.hp > prevHP && p.shield > 1.7 && p.z * (idx ? -1 : 1) === 18) aim = p.a;
  prevHP = p.hp;
  cam.position.set(p.x, p.y + 1.54, p.z);
  cam.rotation.set(
    pad && !(q.skill && g.l[1 - idx].k === 6)
      ? Math.atan2(q.y - p.y - 0.22, dist(p, q))
      : pitch,
    -aim,
    0,
    "YXZ",
  );
  hand.position.z = p.fire * 0.21;
  for (let [a, o] of [
    [p, flash],
    [q, foeFlash],
  ]) {
    let speed = a.fire > 0 ? (a.buff ? 0.2 : 0.31) - a.fire : 1;
    o.visible = speed < 0.24;
    let d = 0.75 + speed * 62;
    o.position.set(
      a.x + Math.sin(a.a) * d,
      a.y + 1.46 + Math.tan(a.pitch) * d,
      a.z - Math.cos(a.a) * d,
    );
  }

  foe.position.set(q.x, q.y, q.z);
  foe.rotation.y = Math.PI - q.a;
  let enemy = g.l[1 - idx].k;
  foe.visible = !(enemy === 6 && q.skill);
  clone.visible = enemy === 5 && !!q.skill;
  if (clone.visible) clone.position.set(q.clone.x, q.clone.y, q.clone.z);
  objects.forEach((o, i) => {
    let b = g.b[i];
    o.visible = b.hp > 0;
    if (b.k === 3)
      o.rotation.y =
        Math.atan2(g.p[1 - b.i].x - b.x, g.p[1 - b.i].z - b.z) +
        (b.i ? 0 : Math.PI);
  });
  pickups.forEach((o, i) => {
    o.visible = g.drops[i].cd <= 0;
    o.position.y = 1 + Math.sin(now * 0.004) * 0.23;
    o.rotation.y = now * 0.002;
  });
  g.paint.forEach(([j, x, y, z], i) => {
    let o = (marks[i] ??= box(world, blue, 0, 0, 0, 0.31, 0.31, 0.31, true));
    o.material = foe.children[2].material;
    if (j === idx) o.material = hand.children[1].material;
    o.position.set(x, y, z);
    o.scale.y = y < 0.12 ? 0.045 : 0.31;
  });
  r.render(s, cam);
  let sec = Math.ceil(180 - g.t),
    msg = !alive()
      ? "Reconnecting • B for lobby"
      : stopped
        ? "Paused • P to resume · B for lobby"
        : paused
          ? "Pause requested"
          : g.pause[1 - idx]
            ? "Rival requests pause • P to accept"
            : mode === 3
              ? Math.floor(g.t / 10) % 2 === idx
                ? "Your turn"
                : "Their turn"
              : modes[mode];
  $("topbar").innerHTML =
    "<span class=badge>" +
    Math.floor(p.score) +
    " &nbsp; YOU &nbsp; · &nbsp; " +
    Math.floor(sec / 60) +
    ":" +
    String(sec % 60).padStart(2, "0") +
    " &nbsp; · &nbsp; RIVAL &nbsp; " +
    Math.floor(q.score) +
    "</span><p>" +
    msg +
    "</p>" +
    (q.talk ? sayings[q.say] : "");
  $("bottom").innerHTML =
    "<span class=badge>♥ " +
    Math.ceil(p.hp) +
    " &nbsp; " +
    (p.shield ? "SHIELD " : "") +
    (p.buff ? "BOOST " : "") +
    " · E " +
    classes[g.l[idx].k][3] +
    " " +
    (Math.ceil(p.cd) || "READY") +
    " · R " +
    (Math.ceil(p.ult) || "READY") +
    " · P Pause · T Assist " +
    (pad ? "ON" : "OFF") +
    "</span>";
  $("cross").textContent = p.confirm ? "✕" : "+";
  hud.className = p.hurt ? "hit" : "";
}
home();
requestAnimationFrame(frame);
if (local.pdToken)
  api("get").then((data) => {
    me = data.me;
    base = me.base;
    if (phase === "home") home();
  });
