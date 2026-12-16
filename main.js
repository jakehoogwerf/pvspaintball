import { localLink } from "./link";
const session = crypto.randomUUID();
let peerSession,
  link,
  receivedSeq = 0,
  pendingGuest = {};
import { packet, applyPacket } from "./sync.js";
import { instanceBuildings, scaleForPlay } from "./scene.js";
let updateBuildings = () => {},
  peerMatch = "",
  ackPaint = 0,
  lastFull = -Infinity,
  lastHUD = 0,
  queuedInput = 0,
  ackInput = 0,
  historyInput = [];
function markup(id, html) {
  const el = $(id);
  if (el.saved === html) return;
  el.saved = html;
  el.innerHTML = html;
}
import { layout, arenas, eye } from "./sim.js";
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
  pad = false,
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
  preview = false;
  trial = false;
  hero.rotation.y = -0.62;
  setHero(k, hat, cfg.tint || blue);
  link?.close();
  link = null;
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
  lighting(cfg.level, cfg.sunset);
  arena(false);
  decorate(0);
  lobby();
  show(
    "<header><b class=badge>✦ &nbsp; WESTSIDE HIGH &nbsp; / &nbsp; PD CUP</b><div class=row>" +
      button("🏆 &nbsp; 48h standings", "board()") +
      button(me ? esc(me.name) : "Sign in", "account()") +
      "</div></header><main><small>01 &nbsp; / &nbsp; SCHOOLYARD PAINTBALL</small><h1><span>Proffessional</span><em>Destruction</em></h1><p>Two teachers. One private arena. No more slides.</p>" +
      button("Host a duel &nbsp; →", "online(0)", "primary") +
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
        : "Sign in for online duels") +
      "</b>" +
      button("Locker", "locker()") +
      button("Settings", "prefs()") +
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
    "Player account",
    me
      ? career() +
          "<p>Signed in as " +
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
    "<div class=guide><div><h3>Start a duel</h3><p>Sign in and host a room. Share its code with one player. Pick a base, choose your loadout and lock in. The host picks the map and rules.</p><h3>Build</h3><p>Drag to place pieces. Right-click to remove them. Move swaps two cells. Use Mirror to place pairs. Press R to turn new pieces and Ctrl+Z to undo. Test your base and press B to return.</p><h3>Connection</h3><p>Direct uses a local browser link. Relay uses Supabase. Both support two players. For low FPS, choose Laptop in Settings.</p></div><div><h3>Default controls</h3>" +
      [
        ["WASD", "Move"],
        ["Mouse / arrows", "Look"],
        ["Click / F", "Paint"],
        ["Space", "Hold to hop"],
        ["Shift / C", "Sprint / crouch"],
        ["J / H", "Dash / grapple"],
        ["Q / X", "Cycle / collect gear"],
        ["E / R", "Skill / overdrive"],
        ["G / V", "Balloon / cover"],
        ["T / Z", "Precision / zoom"],
        ["P", "Both press to pause"],
        ["B", "Exit while paused"],
        ["Esc", "Release mouse"],
      ]
        .map(
          ([key, task]) =>
            "<div class=keyrow><strong>" + key + "</strong>" + task + "</div>",
        )
        .join("") +
      "</div></div>",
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
  if (link) link.send(payload);
  else relay(payload);
}
function relay(payload) {
  if (ch && linked) ch.send({ type: "broadcast", event: "pd", payload });
}
async function connect(code) {
  resetPlan();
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
  link = localLink(!idx, relay, receive);
  receivedSeq = 0;
  ch = db
    .channel("pd-" + room.topic)
    .on("broadcast", { event: "pd" }, ({ payload }) =>
      payload.type === "link" ? link?.signal(payload) : receive(payload),
    )
    .subscribe((status) => {
      linked = status === "SUBSCRIBED";
      if (linked) link?.request();
    });
  build();
  if (saved?.g?.limit && saved.g.t < saved.g.limit) enter(saved.g);
}
function practice() {
  resetPlan();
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
  "",
  "Cross it for a speed boost.",
  "Reveals nearby rivals on your radar.",
  "A raised roof with space to pass underneath.",
];
import {
  cells,
  position,
  heights,
  mirror,
  reflect,
  rotate,
  preset,
  templates,
} from "./plans";
let tab = 0,
  undo = [],
  redo = [],
  symmetry = false,
  action = "Paint",
  picked = null,
  show3d = false;
const paths = [
  "M3 5H21V19H3Z M3 12H21 M10 5V12 M15 12V19",
  "M3 9H21V16H3Z M6 16V20 M18 16V20 M7 9L4 15 M14 9L11 15 M21 9L18 15",
  "M4 4H20L18 10H6Z M9 10L6 21 M15 10L18 21 M8 15H16 M8 18H16",
  "M6 16H18L20 20H4Z M8 16V9L12 6L16 9V16 M12 10L20 4",
  "M2 19L5 8L9 16L12 4L15 16L19 8L22 19Z",
  "M9 3H15V9H21V15H15V21H9V15H3V9H9Z",
  "M3 19V11A9 9 0 0 1 21 11V19H17V11A5 5 0 0 0 7 11V19Z M10 17L12 14L14 17",
  "M3 5H8 M12 5H16 M19 5H21V9 M21 13V19H16 M12 19H9 M6 19H3V15 M3 11V7 M10 12H15",
  "M3 20H21 M6 10L12 4L18 10 M6 16L12 10L18 16",
  "M3 20V10L9 14V10L15 14V5H20V20Z M6 17H9 M12 17H15",
  "M3 8L12 3L21 8V17L12 22L3 17Z M3 8L12 13L21 8 M12 13V22",
  "M4 14L14 4L21 11L12 20H10Z M9 10L16 16 M12 20H21",
  "",
  "M12 2L5 13H11L9 22L19 10H13L16 2Z",
  "M12 11V21 M8 15H16 M7 12A7 7 0 1 1 17 12 M10 9A3 3 0 1 1 14 9",
  "M3 8L12 3L21 8V10H3Z M5 10V21 M19 10V21",
];
function symbol(t) {
  return (
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
    paths[t] +
    '"/></svg>'
  );
}
function resetPlan() {
  tab = 0;
  undo = [];
  redo = [];
  picked = null;
  show3d = false;
  action = "Paint";
  symmetry = false;
}
function switchTab(n) {
  tab = n;
  build();
}
function build() {
  phase = "build";
  g = null;
  hud.hidden = true;
  keys = {};
  mouse = false;
  document.exitPointerLock?.();
  const names = ["Base", "Loadout", "Match"];
  const disabled = ready ? "disabled" : "";
  const noHost = ready || idx ? "disabled" : "";
  const select = (label, fn, values, cur, off) =>
    "<label>" +
    label +
    "<select " +
    off +
    ' onchange="' +
    fn +
    '(+this.value)">' +
    values
      .map(
        (v, i) =>
          '<option value="' +
          i +
          '" ' +
          (i === cur ? "selected " : "") +
          (fn === "pick" && locked(i) ? "disabled" : "") +
          ">" +
          v +
          "</option>",
      )
      .join("") +
    "</select></label>";
  show(`<div id="studio"><header>${back()}<div class=room>${solo ? "Solo practice" : "Room <em>" + esc(room.code) + "</em>"}</div><div id=status></div></header>
 <nav>${names.map((name, i) => button("0" + (i + 1) + " &nbsp; " + name, "switchTab(" + i + ")", tab === i ? "on" : "")).join("")}<span>${arenas[map]} &nbsp; / &nbsp; ${modes[mode]} &nbsp; / &nbsp; ${opt.minutes} min</span></nav>
 <div class=workspace ${tab ? "hidden" : ""}>
 <div class=planCard>
 <div class=planHead><div><small>Hidden until both lock in</small><h2>Base planner</h2></div><div id=money></div></div>
 <div class=bar id=brush></div>
 <div id=design><div class=direction>↑ &nbsp; Midfield &nbsp; ↑</div><div id=board></div><div class=direction>↓ &nbsp; Spawn &nbsp; ↓</div></div>
 <div id=plan hidden></div>
 <div id=shortcuts class=bar></div>
 <div id=hint></div>
 </div>
 <aside><div class=planHead><h3>Structures</h3><small>Cost ◆</small></div><div id=palette></div><div id=info></div></aside>
 <div class=library><label>Start with<select id=starter><option value="">Choose a layout</option>${Object.keys(
   templates,
 )
   .map((t) => "<option>" + t + "</option>")
   .join("")}</select></label>
 <label>Device presets<select id=slot>${[1, 2, 3].map((n) => "<option value=" + n + ">Slot " + n + "</option>").join("")}</select></label>
 <button id=save>Save</button><button id=load>Load</button><button id=clear>Clear</button><button id=try>Test base →</button></div></div>
 <div class=sheet ${tab === 1 ? "" : "hidden"}><small>Choose your teacher</small><h2>Loadout</h2>
 <div class=pair>${select(
   "Class",
   "pick",
   classes.map(
     (a, i) => a[0] + (locked(i) ? " · " + (i - 3) + " duels required" : ""),
   ),
   k,
   disabled,
 )}
 ${button(hat ? "Gold cap" : "Standard cap", "cap()", "", ready || (!solo && !me?.wins))}</div>
 <div class=stats><b>${Math.round(classes[k][1] * opt.health)} HP</b> · ${classes[k][2]} speed · ${passive[k]}<p><strong>E &nbsp; ${classes[k][3]}</strong> &nbsp; ${classes[k][4]}<br><strong>R &nbsp; Overdrive</strong> &nbsp; Shield and boosted paint</p></div>
 <div id=arsenal></div>${[5, 6].includes(mode) ? "<p>This mode assigns paint gear automatically.</p>" : ""}</div>
 <div class=sheet ${tab === 2 ? "" : "hidden"}><small>${idx ? "Host controls these settings" : "Choose your rules"}</small><h2>Match</h2>
 <div class=pair>${select("Mode", "setMode", modes, mode, noHost)}${select("Arena", "setMap", arenas, map, noHost)}</div>
 <p>${rules[mode]}</p><div id=rulesPanel></div></div>
 <div id=commit><span>${classes[k][0]} &nbsp; · &nbsp; ${
   [5, 6].includes(mode)
     ? "Mode gear"
     : loadBag(bag, opt)
         .map((i) => gear[i][0])
         .join(" / ")
 }</span>${button(solo ? "Start practice →" : ready ? "Locked in" : "Lock in →", "lock()", "primary", ready)}</div></div>`);
  if (tab === 0) editor();
  else arsenal();
  statusLine();
}
window.switchTab = switchTab;
function transact(next, record = true) {
  if (ready) return false;
  if (cost(next) > credits() && cost(next) > cost(base)) {
    note("Not enough credits • remove a piece first");
    return false;
  }
  if (record && JSON.stringify(next) !== JSON.stringify(base)) {
    undo.push(base);
    if (undo.length > 60) undo.shift();
    redo = [];
  }
  base = next;
  if (!me) local.pdBase = JSON.stringify(base);
  return true;
}
function editor() {
  const board = $("board");
  let drag = null,
    hover = null;
  const categories = [
    ["Defence", [0, 1, 10, 2, 3, 4]],
    ["Support", [5, 9, 14, 15]],
    ["Movement & tricks", [6, 7, 8, 13]],
  ];
  $("palette").innerHTML = categories
    .map(
      ([name, ids]) =>
        "<small>" +
        name +
        "</small><div>" +
        ids
          .map(
            (t) =>
              "<button data-item=" +
              t +
              ">" +
              symbol(t) +
              tools[t] +
              "<i>" +
              prices[t] +
              "</i></button>",
          )
          .join("") +
        "</div>",
    )
    .join("");
  board.innerHTML = cells
    .map((n) => '<button data-cell="' + n + '"></button>')
    .join("");
  const squares = [...board.children];
  function stats() {
    $("money").innerHTML =
      "<strong>" +
      (credits() - cost(base)) +
      "</strong> / " +
      credits() +
      ' ◆ left<div><i style="width:' +
      Math.min(100, (100 * cost(base)) / credits()) +
      '%"></i></div>';
  }
  function redraw() {
    stats();
    for (let i = 0; i < cells.length; i++) {
      const n = cells[i],
        el = squares[i],
        v = base[n],
        t = v % 20,
        full = v !== undefined;
      el.className =
        (full ? "filled type" + t : "") +
        (v >= 80 ? " plus" : "") +
        (picked === n ? " picked" : "");
      el.title = el.ariaLabel =
        String.fromCharCode(65 + (i % 13)) +
        (1 + Math.floor(i / 13)) +
        " · " +
        (full ? tools[t] + (v >= 80 ? " reinforced" : "") : "Empty");
      if (el.dataset.raw !== String(v)) {
        el.dataset.raw = v;
        el.innerHTML = full
          ? symbol(t) +
            '<i style="transform:rotate(' +
            (Math.floor(v / 20) % 4) * 90 +
            'deg)">▲</i>'
          : "";
      }
    }
  }
  function controls() {
    $("brush").innerHTML =
      ["Paint", "Move", "Erase", "Upgrade", "Rotate"]
        .map(
          (n) =>
            '<button data-mode="' +
            n +
            '" class="' +
            (action === n ? "on" : "") +
            '">' +
            n +
            "</button>",
        )
        .join("") +
      '<button id=mirror class="' +
      (symmetry ? "on" : "") +
      '">Mirror ' +
      (symmetry ? "on" : "off") +
      "</button><button id=preview>" +
      (show3d ? "Edit grid" : "3D view") +
      "</button>";
    $("shortcuts").innerHTML =
      "<button id=undo>↶ Undo</button><button id=redo>↷ Redo</button><button id=spin>R · " +
      rotation * 90 +
      '°</button><button id=boost class="' +
      (upgrade ? "on" : "") +
      '">Reinforce +2</button>';
    $("undo").disabled = !undo.length || ready;
    $("redo").disabled = !redo.length || ready;
    for (let btn of $("palette").querySelectorAll("button")) {
      btn.classList.toggle(
        "on",
        action === "Paint" && +btn.dataset.item === tool,
      );
      btn.onclick = () => {
        tool = +btn.dataset.item;
        action = "Paint";
        picked = null;
        show3d = false;
        refresh();
      };
    }
    for (let btn of $("brush").querySelectorAll("[data-mode]"))
      btn.onclick = () => {
        action = btn.dataset.mode;
        picked = null;
        show3d = false;
        refresh();
      };
    $("info").innerHTML =
      "<b>" +
      tools[tool] +
      " · " +
      (prices[tool] + (upgrade ? 2 : 0)) +
      " ◆</b><p>" +
      tips[tool] +
      "</p>";
    $("hint").textContent = ready
      ? "Locked in. Waiting for the other player."
      : show3d
        ? "Orbit with the slider. Scroll over the model to zoom."
        : {
            Paint: "Drag to place. Right-click to erase. R rotates new pieces.",
            Move:
              picked === null
                ? "Select a piece, then select its destination."
                : "Pick a destination. Occupied cells will swap.",
            Erase: "Drag over pieces to refund their full cost.",
            Rotate: "Click a placed piece to turn it 90°.",
            Upgrade:
              "Click a piece to reinforce it for 2 credits. Click again for a refund.",
          }[action];
    $("spin").onclick = () => {
      rotation = (rotation + 1) % 4;
      controls();
    };
    $("boost").onclick = () => {
      upgrade = !upgrade;
      action = "Paint";
      show3d = false;
      refresh();
    };
    $("mirror").onclick = () => {
      symmetry = !symmetry;
      controls();
    };
    $("preview").onclick = () => {
      show3d = !show3d;
      refresh();
    };
    for (let [key, from, to] of [
      ["undo", undo, redo],
      ["redo", redo, undo],
    ])
      $(key).onclick = () => {
        if (ready || !from.length) return;
        to.push(base);
        transact(from.pop(), false);
        picked = null;
        refresh();
      };
  }
  function refresh() {
    redraw();
    controls();
    $("design").hidden = show3d;
    $("plan").hidden = !show3d;
    if (show3d) renderPreview();
  }
  function act(n) {
    if (ready || drag.seen.has(n)) return;
    drag.seen.add(n);
    if (symmetry && action !== "Move") drag.seen.add(mirror(n));
    let next = { ...base },
      mode = drag.erase ? "Erase" : action;
    if (mode === "Move") {
      if (picked === null) {
        if (n in base) picked = n;
        redraw();
        controls();
        return;
      }
      let src = picked;
      picked = null;
      if (n in base) next[src] = base[n];
      else delete next[src];
      next[n] = base[src];
    } else
      for (let id of new Set(symmetry ? [n, mirror(n)] : [n])) {
        if (mode === "Erase") delete next[id];
        if (mode === "Paint") {
          let v = tool + 20 * rotation + (upgrade ? 80 : 0);
          next[id] = id === n ? v : reflect(v);
        }
        if (mode === "Rotate" && id in next) next[id] = rotate(next[id]);
        if (mode === "Upgrade" && id in next)
          next[id] += next[id] >= 80 ? -80 : 80;
      }
    if (transact(next, false)) redraw();
  }
  board.oncontextmenu = (e) => e.preventDefault();
  board.onpointerdown = (e) => {
    if (ready || drag || e.button === 1) return;
    let target = e.target.closest("[data-cell]");
    if (!target) return;
    board.setPointerCapture(e.pointerId);
    drag = {
      old: base,
      seen: new Set(),
      erase: e.button === 2,
      last: cells.indexOf(+target.dataset.cell),
    };
    act(+target.dataset.cell);
  };
  board.onpointermove = (e) => {
    let el = document
      .elementFromPoint(e.clientX, e.clientY)
      ?.closest("[data-cell]");
    if (!el) return;
    let n = +el.dataset.cell;
    if (drag && (action !== "Move" || drag.erase)) {
      const to = cells.indexOf(n),
        from = drag.last ?? to;
      let dx = (to % 13) - (from % 13),
        dy = Math.floor(to / 13) - Math.floor(from / 13),
        steps = Math.max(Math.abs(dx), Math.abs(dy), 1);
      for (let i = 1; i <= steps; i++)
        act(
          cells[
            from +
              Math.round((i * dx) / steps) +
              13 * Math.round((i * dy) / steps)
          ],
        );
      drag.last = to;
    }
    if (hover !== n) {
      for (let a of squares) a.classList.remove("ghost");
      hover = n;
      if (!ready && symmetry && action !== "Move")
        squares[cells.indexOf(mirror(n))].classList.add("ghost");
    }
  };
  board.onpointerleave = () => {
    hover = null;
    for (let a of squares) a.classList.remove("ghost");
  };
  board.onpointerup =
    board.onpointercancel =
    board.onlostpointercapture =
      () => {
        if (!drag) return;
        if (JSON.stringify(base) !== JSON.stringify(drag.old)) {
          undo.push(drag.old);
          undo.splice(0, Math.max(0, undo.length - 60));
          redo = [];
        }
        drag = null;
        controls();
      };
  board.onclick = (e) => {
    if (!e.detail && e.target.dataset.cell) {
      drag = { old: base, seen: new Set() };
      act(+e.target.dataset.cell);
      board.onpointerup();
    }
  };
  $("slot").value = local.pdSlot || 1;
  $("slot").onchange = (e) => (local.pdSlot = e.target.value);
  $("save").onclick = () => {
    local[slot()] = JSON.stringify(base);
    note("Layout saved to slot " + $("slot").value);
  };
  function replace(next) {
    if (transact(next)) {
      picked = null;
      refresh();
    }
  }
  $("load").onclick = () =>
    local[slot()]
      ? replace(JSON.parse(local[slot()]))
      : note("This slot is empty");
  $("starter").onchange = (e) => {
    if (e.target.value) replace(preset(e.target.value));
    e.target.value = "";
  };
  $("clear").onclick = () => replace({});
  if (ready)
    for (let el of document.querySelectorAll(".library button,.library select"))
      el.disabled = true;
  refresh();

  $("try").onclick = () => {
    if (ready) return;
    trial = true;
    let pair = [loadout(), { k: 1, name: "Dummy", base: {} }];
    if (idx) pair.reverse();
    pair[0].opt = opt;
    let state = start(pair, mode, crypto.randomUUID());
    state.map = map;
    enter(state);
    note("Base test • B returns to planning");
  };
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
function credits() {
  return Math.max(
    Math.round(Math.min(24, 16 + (me?.games || 0)) * 3 * opt.budget),
    me ? cost(me.base) : 0,
  );
}
function loadout() {
  return {
    opt: { ...opt },
    bag: loadBag(bag, opt),
    base: { ...base },
    name: me?.name || "You",
    k,
    hat,
    color: cfg.tint || [blue, pink][idx],
  };
}
async function lock() {
  if (ready || locked(k)) return;
  if (cost(base) > credits()) return note("Reduce your base cost to lock in");
  if (me) {
    const savedBase = base;
    const first = $("commit")?.querySelector("button");
    if (first) {
      first.disabled = true;
      first.textContent = "Saving…";
    }
    try {
      await api("base", savedBase);
      me.base = savedBase;
    } finally {
      if (first) {
        first.disabled = false;
        first.textContent = solo ? "Start practice →" : "Lock in →";
      }
    }
    if (
      phase !== "build" ||
      savedBase !== base ||
      (first && !first.isConnected)
    )
      return;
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
  solo ||
  ((linked || link?.active()) && performance.now() - last < 2300 && last > 0);
function checkpoint() {
  if (!solo && !trial)
    local.setItem("pd:" + room.topic, JSON.stringify({ round, g }));
}
function receive(m) {
  if (trial) return;
  last = performance.now();
  if (m.type === "syncPause" && idx && g?.id === m.id) {
    g.pause = m.pause;
    return;
  }
  if (m.type === "echo") {
    latency = Math.round(performance.now() - m.at);
    return;
  }
  if (m.type === "ping") {
    send({ type: "echo", at: m.at });
    return;
  }
  if (m.type === "hello") {
    peer = m;
    if (!idx) peerMatch = "";
    if (!m.opt) return;
    if (
      phase === "build" &&
      idx &&
      m.round >= round &&
      (JSON.stringify(opt) !== JSON.stringify(m.opt) ||
        mode !== m.mode ||
        map !== m.map ||
        round !== m.round)
    ) {
      opt = m.opt;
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
      JSON.stringify(opt) === JSON.stringify(m.opt) &&
      mode === m.mode &&
      m.l
    )
      enter(start([loadout(), m.l], mode, crypto.randomUUID()));
    statusLine();
  } else if (
    m.type === "delta" &&
    idx &&
    m.round === round &&
    g?.id === m.d.id &&
    phase === "play"
  ) {
    if (!applyPacket(g, m.d)) return;
    stateTime = performance.now();
    historyInput = historyInput.filter((h) => h.seq > m.ack);
    if (g.t >= g.limit) finish();
  } else if (m.type === "state" && idx && m.round >= round) {
    round = m.round;
    stateTime = performance.now();
    if (g?.id !== m.g.id) enter(m.g);
    else if (m.g.t >= g.t) g = m.g;
    if (g.t >= g.limit && phase === "play") finish();
  } else if (m.type === "input" && !idx && g?.id === m.id) {
    if (m.session !== peerSession) {
      receivedSeq = 0;
      peerSession = m.session;
    }
    if (m.seq <= receivedSeq) return;
    receivedSeq = m.seq;
    peerMatch = m.id;
    ackPaint = m.paint || 0;
    for (let key of [
      "cover",
      "swap",
      "balloon",
      "dash",
      "hook",
      "e",
      "r",
      "jump",
      "fire",
      "say",
    ])
      if (m.u[key]) pendingGuest[key] = m.u[key];
    other = m.u;
    g.pause[1] = m.pause;
  }
}
setInterval(() => {
  if (phase === "build" || trial) {
    statusLine();
    if (!solo)
      send({
        type: "hello",
        opt,
        round,
        mode,
        map,
        name: me.name,
        ready,
        l: ready && peer.ready ? loadout() : null,
      });
  }
  if (phase === "play" && alive() && !trial) {
    if (Math.floor(performance.now() / 550) % 3 === 0) checkpoint();
    if (!solo) send({ type: "ping", at: performance.now() });
  }
}, 550);
function transmitInput() {
  if (solo || trial || !idx || !g || phase !== "play") return;
  let u = input(),
    seq = ++queuedInput;
  historyInput.push({ u, seq, at: performance.now() });
  if (historyInput.length > 6) historyInput.shift();
  send({
    type: "input",
    session,
    id: g.id,
    u,
    pause: paused,
    paint: g.painted || 0,
    seq,
  });
}
setInterval(() => {
  if (
    solo ||
    trial ||
    !g ||
    idx ||
    !(phase === "play" || (phase === "done" && alive()))
  )
    return;
  let now = performance.now();
  if (peerMatch !== g.id || phase === "done" || now - lastFull > 8000) {
    if (now - lastFull < 480) return;
    send({ type: "state", round, g });
    lastFull = now;
  } else if (!g.pause.every(Boolean) || now - lastFull > 7000)
    send({ type: "delta", round, d: packet(g, ackPaint), ack: ackInput });
  else send({ type: "syncPause", id: g.id, pause: g.pause });
}, 66);
setInterval(transmitInput, 45);
function predict(now, stopped) {
  if (!idx || trial || stopped || !historyInput.length) return g.p[idx];
  // Replay unacknowledged local motion on a private copy. Scoring stays on the host.
  const copy = {
    ...g,
    p: g.p.map((p) => ({ ...p, bag: [...p.bag] })),
    b: g.b.map((b) => ({ ...b })),
    drops: g.drops.map((b) => ({ ...b })),
    loot: g.loot.map((b) => ({ ...b })),
    tokens: g.tokens.slice(),
    paint: [],
    pools: g.pools.slice(),
  };
  let cursor = now - 165;
  for (let i = 0; i < historyInput.length; i++) {
    let { at, u } = historyInput[i],
      end = historyInput[i + 1]?.at || now;
    cursor = Math.max(cursor, at);
    while (end > cursor) {
      let step = Math.min(30, end - cursor);
      tick(
        copy,
        [
          {},
          {
            ...u,
            fire: false,
            balloon: false,
            cover: false,
            e: false,
            r: false,
          },
        ],
        step / 1000,
      );
      cursor += step;
    }
  }
  return copy.p[idx];
}
function enter(state) {
  peerMatch = "";
  ackPaint = 0;
  ackInput = 0;
  lastFull = -Infinity;
  historyInput = [];
  g = state;
  opt = g.opt;
  lighting(cfg.level, opt.sky === "Sunset");
  for (let p of g.p)
    for (let key of ["damage", "shots", "hits", "rest", "slide"]) p[key] ??= 0;
  map = g.map ?? map;
  g.map = map;
  if (g.l[0].color === g.l[1].color && g.l[0].color) g.l[1].color = pink;
  layout(g);
  arena([1, 2, 5].includes(map));
  decorate(map);
  phase = "play";
  mode = g.mode;
  paused = g.pause[idx];
  ready = false;
  peer = {};
  other = {};
  pendingGuest = {};
  keys = {};
  mouse = false;
  aim = g.p[idx].a;
  pitch = g.p[idx].pitch;
  ui.hidden = true;
  hud.hidden = false;
  hero.visible = false;
  events = {};
  world.visible = hand.visible = true;
  scaleForPlay(cfg.level);
  setup();
  extras();
  begin(g);
  checkpoint();
}
async function finish() {
  if (trial) {
    trial = false;
    build();
    return;
  }
  phase = "done";
  document.exitPointerLock?.();
  hud.hidden = true;
  checkpoint();
  remember(g, idx);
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
      "</h3>" +
      report(g, win) +
      "<p>" +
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
  resetFX();
  for (let o of world.children)
    if (o.isInstancedMesh) {
      o.dispose();
      o.material.dispose();
    }
  world.clear();
  let color = (i) => (i === 2 ? 0xffaa36 : g.l[i].color || [blue, pink][i]);
  equip(g.l[idx].k, color(idx));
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
  objects = g.b.map((b) => structure(world, b, color(b.i), map));
  updateBuildings = instanceBuildings(objects);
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
  let u = {
    x: +!!keys.KeyD - !!keys.KeyA,
    z: +!!keys.KeyW - !!keys.KeyS,
    a: aim,
    pitch,
    low: keys.KeyC,
    run: keys.ShiftLeft || keys.ShiftRight,
    jump: keys.Space,
    take: keys.KeyX,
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
    target =
      mode === 4
        ? flag(p.flag ? 1 : 0)
        : mode === 7 && g.tokens.length
          ? g.tokens[0]
          : mode === 1
            ? { x: 4, z: 36 }
            : mode === 2 && Math.hypot(p.x, p.z) > 2
              ? { x: 0, z: 0 }
              : q;
  return {
    a: Math.atan2(target.x - p.x, p.z - target.z) + Math.sin(t * 3) * 0.083,
    pitch: Math.atan2(q.y - p.y - 0.4, d),
    x: Math.sin(t * 1.9),
    z: target !== q ? 1 : mode === 2 ? 0 : d > 8 ? 1 : 0,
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
const bindings = {
  KeyW: "Forward",
  KeyA: "Left",
  KeyS: "Back",
  KeyD: "Right",
  Space: "Hop",
  KeyC: "Crouch",
  KeyJ: "Dash",
  KeyH: "Grapple",
  KeyQ: "Cycle",
  KeyG: "Balloon",
  KeyV: "Cover",
  KeyX: "Take",
  KeyE: "Skill",
  KeyR: "Ultimate",
  KeyF: "Paint",
  KeyZ: "Zoom",
};
function control(code) {
  return (
    Object.keys(bindings).find((k) => (cfg.binds?.[k] || k) === code) || code
  );
}
function remap() {
  let binds = (cfg.binds ??= {});
  let choices = Object.keys(bindings);
  $("binds").innerHTML = choices
    .map(
      (k) =>
        "<label>" +
        bindings[k] +
        '<select data-bind="' +
        k +
        '">' +
        choices
          .map(
            (c) =>
              '<option value="' +
              c +
              '" ' +
              ((binds[k] || k) === c ? "selected" : "") +
              ">" +
              c.replace("Key", "") +
              "</option>",
          )
          .join("") +
        "</select></label>",
    )
    .join("");
  for (let el of $("binds").querySelectorAll("select"))
    el.onchange = () => {
      let k = el.dataset.bind,
        other = control(el.value);
      binds[other] = binds[k] || k;
      binds[k] = el.value;
      storeCfg();
      remap();
    };
}
window.onkeydown = (e) => {
  if (
    phase === "build" &&
    tab === 0 &&
    !ready &&
    e.target.tagName !== "SELECT" &&
    e.target.tagName !== "INPUT"
  ) {
    if (e.code === "KeyR" && !e.ctrlKey && !e.metaKey) $("spin")?.click();
    if ((e.ctrlKey || e.metaKey) && ["KeyZ", "KeyY"].includes(e.code)) {
      e.preventDefault();
      $(e.shiftKey || e.code === "KeyY" ? "redo" : "undo")?.click();
    }
  }
  if (phase !== "play") return;
  let code = control(e.code);

  keys[code] = true;
  if (code === "Space" || code.startsWith("Arrow")) e.preventDefault();
  if (e.repeat) return;
  if (code === "KeyP") {
    paused = !paused;
    g.pause[idx] = paused;
    if (solo || trial) g.pause[1] = paused;
  }
  if (trial && code === "KeyB") {
    trial = false;
    ready = false;
    build();
    return;
  }
  if (code === "KeyB" && (!alive() || paused)) return home();
  if (code === "KeyT") {
    pad = !pad;
    note("Precision " + (pad ? "on" : "off"));
  }
  let bind = {
    KeyQ: "swap",
    KeyG: "balloon",
    KeyV: "cover",
    KeyH: "hook",
    KeyJ: "dash",
    Space: "jump",
  }[code];
  if (bind) events[bind] = true;
  if (code === "KeyF") events.fire = true;
  if (code === "KeyE") events.e = true;
  if (code === "KeyR") events.r = true;
  if (+e.key >= 1 && +e.key <= 4) events.say = +e.key;
  transmitInput();
};
window.onkeyup = (e) => {
  keys[control(e.code)] = false;
  transmitInput();
};
window.onblur = () => {
  keys = {};
  mouse = false;
};
canvas.onmousedown = () => {
  if (phase === "play") {
    mouse = true;
    events.fire = true;
    transmitInput();
    canvas.requestPointerLock?.()?.catch(() => {});
  }
};
window.onmouseup = () => {
  if (mouse) {
    mouse = false;
    transmitInput();
  }
};
window.onmousemove = (e) => {
  if (
    phase === "play" &&
    !g.pause.every(Boolean) &&
    (document.pointerLockElement || mouse)
  ) {
    aim += e.movementX * 0.003 * cfg.sens * (pad ? 0.45 : 1);
    pitch = Math.max(
      -1.2,
      Math.min(1.2, pitch - e.movementY * 0.003 * cfg.sens * (pad ? 0.45 : 1)),
    );
  }
};
let then = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  let elapsed = Math.min(1, (now - then) / 1000),
    dt = Math.min(0.08, elapsed);
  then = now;
  if (phase !== "play") {
    idle(now);
    return;
  }
  let p = g.p[idx],
    q = g.p[1 - idx],
    stopped = g.intro > 0 || (!trial && !alive()) || g.pause.every(Boolean);
  if (!idx && alive() && g.intro > 0) g.intro = Math.max(0, g.intro - elapsed);
  if (!stopped) {
    aim += (!!keys.ArrowRight - !!keys.ArrowLeft) * dt * (pad ? 0.85 : 2.1);
    pitch = Math.max(
      -1.2,
      Math.min(
        1.2,
        pitch + (!!keys.ArrowUp - !!keys.ArrowDown) * dt * (pad ? 0.7 : 1.6),
      ),
    );
    if (!idx || trial) {
      let u = input();
      const guest = { ...other, ...pendingGuest };
      pendingGuest = {};
      ackInput = receivedSeq;
      while (elapsed > 0) {
        let step = Math.min(0.035, elapsed);
        tick(
          g,
          trial ? (idx ? [{}, u] : [u, {}]) : [u, solo ? bot() : guest],
          step,
        );
        elapsed -= step;
      }
      if (g.t >= g.limit) {
        finish();
        return;
      }
    }
  }
  if (g.tag && g.tag.i !== idx && g.tag.t !== lastTag) {
    aim = p.a;
    pitch = 0;
  }

  let projected = predict(now, stopped);
  let target = new T.Vector3(
    projected.x,
    projected.y + eye(projected),
    projected.z,
  );
  if (!idx || trial || stopped || cam.position.distanceTo(target) > 3)
    cam.position.copy(target);
  else cam.position.lerp(target, 1 - Math.exp(-45 * dt));
  cam.rotation.set(pitch, -aim, 0, "YXZ");
  battlefield(p, q, now);
  hand.position.z = Math.min(0.06, p.fire * 0.21);
  for (let [a, o] of [
    [p, flash],
    [q, foeFlash],
  ]) {
    let speed = a.fire > 0 ? (a.interval || 0.24) - a.fire : 1;
    o.visible = speed < 0.24;
    let d = 0.75 + speed * 62;
    o.position.set(
      a.x + Math.sin(a.a) * d,
      a.y + eye(a) + Math.tan(a.pitch) * d,
      a.z - Math.cos(a.a) * d,
    );
  }

  let rivalPos = new T.Vector3(q.x, q.y, q.z);
  if (!idx || foe.position.distanceTo(rivalPos) > 4)
    foe.position.copy(rivalPos);
  else foe.position.lerp(rivalPos, 1 - Math.exp(-21 * dt));
  foe.rotation.y = Math.PI - q.a;
  let enemy = g.l[1 - idx].k;
  foe.visible = !q.waiting && !(enemy === 6 && q.skill);
  clone.visible = enemy === 5 && !!q.skill;
  if (clone.visible) clone.position.set(q.clone.x, q.clone.y, q.clone.z);
  while (objects.length < g.b.length) {
    let b = g.b[objects.length];
    objects.push(structure(world, b, g.l[b.i].color || blue, map));
  }
  let changed = false;
  objects.forEach((o, i) => {
    let b = g.b[i];
    if (b.until) o.position.set(b.x, 0, b.z);
    if (o.visible !== b.hp > 0) changed = true;
    if (o.visible && b.hp <= 0) burst(b.x, b.h / 2, b.z, yellow);
    o.visible = b.hp > 0;
  });
  pickups.forEach((o, i) => {
    o.visible = g.drops[i].cd <= 0;
    o.position.y = 1 + Math.sin(now * 0.004) * 0.23;
    o.rotation.y = now * 0.002;
  });
  g.paint.forEach(([j, x, y, z, axis = 0, block = -1], i) => {
    let o = (marks[i] ??= stain());
    o.visible = block < 0 || g.b[block]?.hp > 0;
    o.material = splat(g.l[j].color || [blue, pink][j]);
    o.position.set(x, y, z);
    o.rotation.set(
      axis === 0 ? -Math.PI / 2 : 0,
      axis === 1 ? Math.PI / 2 : 0,
      axis === 0 ? i : 0,
    );
  });
  breeze(now, cfg.rain && ![1, 2, 5].includes(map));
  effects(g, idx, foe, objects, now, stopped);
  updateBuildings(changed);
  r.render(s, cam);
  $("cross").textContent = p.confirm ? "✕" : cfg.reticle;
  hud.className = p.hurt ? "hit" : "";
  if (now - lastHUD < 90) return;
  lastHUD = now;
  let sec = Math.ceil(g.limit - g.t),
    msg =
      g.intro > 0
        ? arenas[map]
        : trial
          ? "Base test"
          : !alive()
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
  markup(
    "topbar",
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
      (q.talk ? sayings[q.say] : ""),
  );

  overlay(g, idx);
  hud.className = p.hurt ? "hit" : "";
}
import { lighting, setHero, equip } from "./scene";
import {
  stain,
  splat,
  breeze,
  price as prices,
  structure,
  decorate,
} from "./art";
const cfg = {
  level: 0,
  sens: 1,
  tint: 0,
  reticle: "+",
  ...JSON.parse(local.pdConfig || "{}"),
  audio: false,
};
lighting(cfg.level, cfg.sunset);
let rotation = 0,
  upgrade = false,
  view = 0.04,
  zoom = 1,
  mini,
  preview,
  ac,
  trial = false;
const cost = (b) =>
  Object.values(b).reduce(
    (s, v) => s + (prices[v % 20] || 0) + (v >= 80 ? 2 : 0),
    0,
  );
const storeCfg = () => (local.pdConfig = JSON.stringify(cfg));
const slot = () => "base." + (me?.id || "guest") + "." + $("slot").value;
function renderPreview() {
  const target = $("plan");
  target.innerHTML =
    '<input aria-label="Orbit camera" id=orbit type=range min=-3.14 max=3.14 step=.02 value="' +
    view +
    '">';
  mini ??= new T.WebGLRenderer({ antialias: true });
  let el = mini.domElement;
  target.append(el);
  let scene = new T.Scene(),
    camera = new T.OrthographicCamera(-21, 21, 9.5, -9.5, 0.1, 90);
  mini.setSize(1000, 450, false);
  scene.background = new T.Color(0x0a1829);
  scene.add(new T.HemisphereLight(0xffffff, 0xa7baca, 1.85));
  let lamp = new T.DirectionalLight(0xffffff, 2);
  lamp.position.set(-5, 12, 4);
  scene.add(lamp);
  let pos = (n) => ({
    x: position(n).x,
    z: position(n).z - 29.25,
  });
  function model(n, v) {
    let k = v % 20;
    return structure(
      scene,
      {
        ...pos(n),
        k,
        h: heights[k],
        rot: Math.floor(v / 20) % 4,
        up: v >= 80,
      },
      cfg.tint || [blue, pink][idx],
    );
  }

  for (let n of cells) {
    let { x, z } = pos(n);
    box(scene, n % 2 ? 0x25536a : 0x326277, x, -0.12, z, 2.91, 0.24, 2.15);
    if (n in base) model(n, base[n]);
  }
  box(scene, pink, 0, 0.01, -5.82, 39, 0.05, 0.12);
  function draw() {
    camera.position.set(22 * Math.sin(view), 26, 22 * Math.cos(view));
    camera.lookAt(0, 0, 0);
    camera.zoom = zoom / (1 + Math.abs(Math.sin(view)) * 0.68);
    camera.updateProjectionMatrix();
    mini.render(scene, camera);
  }
  draw();
  $("orbit").oninput = (e) => {
    view = +e.target.value;
    draw();
  };
  el.onwheel = (e) => {
    e.preventDefault();
    zoom = Math.max(0.6, Math.min(1.7, zoom - e.deltaY * 0.001));
    draw();
  };
}
function prefs() {
  panel(
    "Settings",
    "<p>Graphics &nbsp; <select id=quality>" +
      ["Laptop · fastest", "Balanced", "High"]
        .map(
          (x, i) =>
            "<option value=" +
            i +
            (cfg.level === i ? " selected" : "") +
            ">" +
            x +
            "</option>",
        )
        .join("") +
      "</select></p><p>Mouse sensitivity <input type=range min=.25 max=2.5 step=.05 value=" +
      cfg.sens +
      " id=sens></p><p>Crosshair <select id=ret>" +
      ["+", "•", "⊕", "◇"]
        .map(
          (t) =>
            "<option " +
            (cfg.reticle === t ? "selected" : "") +
            ">" +
            t +
            "</option>",
        )
        .join("") +
      "</select></p><div class=row>" +
      ["rain", "audio", "music"]
        .map((x) =>
          button(
            x + " " + (cfg[x] ? "ON" : "OFF"),
            "toggleOpt('" + x + "')",
            cfg[x] ? "on" : "",
          ),
        )
        .join("") +
      "</div><p>Sound starts muted each session. T switches precision aiming during matches.</p>",
  );
  $("quality").parentElement.insertAdjacentHTML(
    "afterend",
    "<p>Field of view <input type=range min=70 max=120 id=fov value=" +
      (cfg.fov || 80) +
      "><output id=fovnumber>" +
      (cfg.fov || 80) +
      '</output> <button onclick="document.documentElement.requestFullscreen()">Fullscreen</button></p>',
  );
  $("fov").oninput = (e) => {
    cfg.fov = +e.target.value;
    $("fovnumber").textContent = cfg.fov;
    storeCfg();
  };
  $("quality").onchange = (e) => {
    cfg.level = +e.target.value;
    apply();
  };
  $("sens").oninput = (e) => {
    cfg.sens = +e.target.value;
    storeCfg();
  };
  $("ret").onchange = (e) => {
    cfg.reticle = e.target.value;
    storeCfg();
  };
}
function apply() {
  storeCfg();
  lighting(cfg.level, cfg.sunset);
  lobby();
}
function tone(hz, d = 0.11) {
  if (!cfg.audio || !ac) return;
  let o = ac.createOscillator(),
    a = ac.createGain();
  o.frequency.value = hz;
  a.gain.setValueAtTime(0.045, ac.currentTime);
  a.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + d);
  o.connect(a).connect(ac.destination);
  o.start();
  o.stop(ac.currentTime + d);
}
setInterval(() => {
  if (cfg.music && phase === "play")
    tone(
      [196, 293, 392, 247, 330, 293, 220, 247][
        Math.floor(Date.now() / 330) % 8
      ],
      0.32,
    );
}, 330);
function locker() {
  preview = true;
  let profile = me?.id || "guest",
    owned = JSON.parse(local["looks" + profile] || "[]"),
    balance =
      (me?.games || 0) * 100 + (me?.wins || 0) * 50 - owned.length * 100;
  show(
    "<section class=locker>" +
      back() +
      "<h2>Staff locker</h2><p>" +
      classes[k][0] +
      " • " +
      classes[k][1] +
      ' HP</p><div class="row tools">' +
      classes
        .map((a, i) => button(a[0], "dress(" + i + ")", k === i ? "on" : ""))
        .join("") +
      "</div><p>" +
      passive[k] +
      " · " +
      classes[k][4] +
      "</p><small>" +
      balance +
      " tokens • +100 per duel · +50 per win</small><p class=row>" +
      [0, 0x9954fa, 0x65d451, 0xff782e]
        .map((x, i) =>
          button(
            ["Team", "Violet", "Lime", "Orange"][i] +
              (x && !owned.includes(x) ? " 100" : ""),
            "buy(" + x + ")",
            cfg.tint === x ? "on" : "",
          ),
        )
        .join("") +
      "</p><p>Skins and presets are saved in this browser. Locked classes are available in practice.</p></section>",
  );
  window.buy = (x) => {
    if (x && !owned.includes(x)) {
      if (balance < 100) return note("Finish a duel to earn tokens");
      owned.push(x);
      local["looks" + profile] = JSON.stringify(owned);
    }
    cfg.tint = x;
    storeCfg();
    locker();
  };
  setHero(k, hat, cfg.tint || blue);
  lobby();
}
Object.assign(window, {
  prefs,
  locker,
  dress: (i) => {
    k = i;
    locker();
  },
  toggleOpt: (x) => {
    cfg[x] = !cfg[x];
    if (cfg.audio) {
      ac ??= new AudioContext();
      ac.resume();
      tone(430);
    }
    apply();
    prefs();
  },
});
let lastRender = 0;
function idle(now) {
  if (phase !== "home" || !preview || now - lastRender < 80) return;
  breeze(now, cfg.rain);
  lastRender = now;
  hero.rotation.y = preview
    ? now * 0.0006
    : -0.66 + Math.sin(now * 0.0006) * 0.12;
  hero.position.y = 0.03 + Math.sin(now * 0.003) * 0.018;
  r.render(s, cam);
}
let particles = [],
  lastTag = -1,
  previousShots = 0,
  replayFrames = [],
  lastReplay = [],
  oldHits = 0;
function resetFX() {
  particles = [];
  lastTag = -1;
  previousShots = 0;
  replayFrames = [];
  lastReplay = [];
  oldHits = 0;
}
function begin(state) {
  if (!state.t) state.intro = trial ? 0 : 3;
  else state.intro = 0;
}
function burst(x, y, z, c) {
  for (let i = 0; i < 12; i++) {
    let o = box(world, c, x, y, z, 0.09, 0.09, 0.09, true);
    particles.push({
      o,
      t: performance.now(),
      x,
      y,
      z,
      v: Math.random() * 4 + 1,
      a: i * 2.4,
    });
  }
}
function effects(game, id, enemy, blocks, now, stopped) {
  let p = game.p[id],
    q = game.p[1 - id],
    run = !!(keys.KeyW || keys.KeyA || keys.KeyS || keys.KeyD);
  hand.position.x = run && !stopped ? Math.sin(now * 0.013) * 0.013 : 0;
  hand.position.y = 0.009 * Math.cos(now * (run ? 0.02 : 0.003));
  hand.rotation.z = p.low ? -0.18 : 0;
  enemy.scale.set(0.65, 0.75 * (q.low ? 0.68 : 1), 0.65);
  clone.scale.copy(enemy.scale);
  for (let j of [0, 5])
    enemy.children[j].rotation.x =
      Math.sin(now * 0.014) * (j ? 1 : -1) * (q.walk ? 0.55 : 0.03);
  if (p.shots !== previousShots) {
    previousShots = p.shots;
    tone(165, 0.08);
  }
  if (p.hits !== oldHits) {
    oldHits = p.hits;
    tone(770);
    $("damage").textContent =
      (p.part === "head" ? "HEAD " : "") + "−" + p.lastDamage;
    $("damage").animate(
      [
        { opacity: 1, transform: "translateY(0)" },
        { opacity: 0, transform: "translateY(-52px)" },
      ],
      500,
    );
  }
  if (
    !stopped &&
    (!replayFrames.length || game.t - replayFrames.at(-1).t > 0.065)
  ) {
    replayFrames.push({ t: game.t, p: game.p.map((a) => ({ ...a })) });
    if (replayFrames.length > 32) replayFrames.shift();
  }
  if (game.tag && game.tag.t !== lastTag) {
    let t = game.tag;
    lastTag = t.t;
    lastReplay = replayFrames.slice(0, -1);
    burst(t.x, t.y + 1, t.z, t.i ? pink : blue);
    let body = enemy.clone();
    body.visible = true;
    world.add(body);
    particles.push({
      o: body,
      t: now,
      x: t.x,
      y: t.y,
      z: t.z,
      v: 1,
      a: t.a,
      body: true,
    });
  }
  particles = particles.filter((f) => {
    let u = (now - f.t) / 1000;
    if (u > 0.68) {
      world.remove(f.o);
      return false;
    }
    f.o.position.set(
      f.x + Math.sin(f.a) * u * 2,
      Math.max(0.1, f.y + u * f.v - 6 * u * u),
      f.z + Math.cos(f.a) * u * 2,
    );
    f.o.rotation.z = u * (f.body ? 2.4 : 7);
    return true;
  });
  if (game.intro > 0) {
    let t = game.intro / 3;
    blocks.forEach((o) => (o.scale.y = Math.max(0.02, 1 - t * t)));
  } else blocks.forEach((o) => (o.scale.y = 1));
}
function overlay(game, id) {
  let p = game.p[id],
    q = game.p[1 - id],
    max = classes[game.l[id].k][1] * game.opt.health;
  markup(
    "bottom",
    "<div class=health><small>" +
      classes[game.l[id].k][0] +
      "</small><strong>♥ " +
      Math.ceil(p.hp) +
      '</strong><meter value="' +
      p.hp +
      '" max="' +
      max +
      '"></meter></div><div class=skills>' +
      [
        ["E", classes[game.l[id].k][3], p.cd, 16],
        ["R", "Overdrive", p.ult, 50],
      ]
        .map(
          ([key, name, v, m]) =>
            "<div><b>" +
            key +
            " · " +
            name +
            "</b> " +
            (Math.ceil(v) || "✓") +
            '<meter value="' +
            (m - v) +
            '" max="' +
            m +
            '"></meter></div>',
        )
        .join("") +
      "</div><b>" +
      (trial
        ? "B · Back to base"
        : (p.shield ? "Shield · " : "") +
          (p.buff ? "Boost · " : "") +
          "P Pause · T " +
          (pad ? "Precision" : "Aim")) +
      "</b>",
  );
  $("count").textContent = game.intro > 0 ? Math.ceil(game.intro) : "";
  $("feed").textContent =
    game.tag && game.t - game.tag.t < 3
      ? game.tag.i === id
        ? "You tagged " + game.l[1 - id].name
        : game.l[1 - id].name + " tagged you"
      : "";
  let ctx = $("radar").getContext("2d");
  ctx.clearRect(0, 0, 120, 152);
  ctx.save();
  ctx.translate(60, 76);
  if (id) ctx.rotate(Math.PI);
  for (let b of game.b)
    if (b.hp > 0) {
      ctx.fillStyle = ["#23deed", "#ff4777", "#cbd7e3"][b.i];
      ctx.fillRect(b.x * 1.8 - 2, b.z * 1.8 - 2, 4, 4);
    }
  if (mode === 4)
    for (let i of [0, 1]) {
      ctx.fillStyle = i ? "#ff4577" : "#27deff";
      ctx.fillRect(-5, flag(i).z * 1.8 - 3, 10, 6);
    }
  for (let a of game.tokens) {
    ctx.fillStyle = "gold";
    ctx.fillRect(a.x * 1.8 - 2, a.z * 1.8 - 2, 4, 4);
  }
  for (let a of [q, p]) {
    if (
      a === q &&
      ((game.t % 15 >= 2 && !q.scanned) ||
        q.waiting ||
        (q.skill && game.l[1 - id].k === 6))
    )
      continue;
    ctx.fillStyle = a === p ? "white" : "#ff4265";
    ctx.beginPath();
    ctx.arc(a.x * 1.8, a.z * 1.8, 4, 0, 7);
    ctx.fill();
  }
  ctx.restore();
}
function career() {
  let v = JSON.parse(local["stats" + me.id] || "{}");
  return (
    "<p>" +
    me.games +
    " duels · " +
    me.wins +
    " wins · Best streak " +
    me.best +
    "</p><small>This device, including practice · " +
    (v.tags || 0) +
    " tags · " +
    Math.round((100 * (v.hits || 0)) / (v.shots || 1)) +
    "% accuracy</small>"
  );
}
function remember(game, id) {
  if (trial) return;
  let key = "stats" + (me?.id || "guest"),
    v = JSON.parse(local[key] || '{"tags":0,"shots":0,"hits":0}');
  for (let f of ["tags", "shots", "hits"]) v[f] += game.p[id][f] || 0;
  local[key] = JSON.stringify(v);
}
function report(game, win) {
  return (
    "<p>MVP · " +
    (win < 0 ? "Shared honours" : esc(game.l[win].name)) +
    "</p>" +
    game.p
      .map(
        (a, i) =>
          "<p>" +
          esc(game.l[i].name) +
          " · " +
          a.tags +
          " tags · " +
          a.damage +
          " damage · " +
          Math.round((100 * a.hits) / (a.shots || 1)) +
          "% accuracy</p>",
      )
      .join("") +
    (lastReplay.length ? button("Last tag replay", "replay()") : "")
  );
}
window.replay = () => {
  let start = performance.now(),
    who = g.tag.i;
  ui.hidden = true;
  function play(now) {
    if (phase !== "done") return;
    let f = lastReplay[Math.floor((now - start) / 135)];
    if (!f) {
      ui.hidden = false;
      return;
    }
    let p = f.p[who],
      q = f.p[1 - who];
    cam.position.set(p.x, p.y + eye(p), p.z);
    cam.rotation.set(p.pitch, -p.a, 0, "YXZ");
    foe.visible = true;
    foe.position.set(q.x, q.y, q.z);
    foe.rotation.y = Math.PI - q.a;
    r.render(s, cam);
    requestAnimationFrame(play);
  }
  requestAnimationFrame(play);
};

import { flag, gear, defaults, loadBag, allowed } from "./sim";
let stateTime = 0,
  banners = [],
  tokens = [],
  rope;
let opt = { ...defaults },
  bag = JSON.parse(local.pdBag || "[0,3,7]"),
  crates = [],
  slicks = [],
  trail = [],
  clock = 0,
  latency = 0,
  rate = 0,
  frames = 0,
  oldItem = -1;
const settings = {
  minutes: ["Minutes", 3, 5, 10, 15],
  speed: ["Movement speed", 0.85, 1, 1.25, 1.5],
  gravity: ["Gravity", 0.65, 1, 1.3],
  health: ["Health", 0.75, 1, 1.5, 2],
  delay: ["Respawn (s)", 0, 2, 5],
  budget: ["Build budget", 1, 1.5, 2],
  kit: ["Paint options", "All", "Classic", "Chaos"],
  bonus: ["Head bonus", true, false],
  infinite: ["Unlimited skills", false, true],
  sky: ["Time of day", "Day", "Sunset"],
};
function choices(vals, current) {
  return vals
    .map(
      (v) =>
        '<option value="' +
        v +
        '" ' +
        (v === current ? "selected" : "") +
        ">" +
        (typeof v === "boolean" ? (v ? "On" : "Off") : v) +
        "</option>",
    )
    .join("");
}
function arsenal() {
  let list = loadBag(bag, opt);
  $("arsenal").innerHTML =
    "<small>Paint kit · Q to cycle</small><div class=slots>" +
    list
      .map(
        (n, i) =>
          '<label><select aria-label="Slot ' +
          (i + 1) +
          '" data-slot=' +
          i +
          " " +
          (ready ? "disabled" : "") +
          ">" +
          allowed(opt)
            .map(
              (v) =>
                "<option value=" +
                v +
                " " +
                (v === n ? "selected" : "") +
                ">" +
                gear[v][0] +
                "</option>",
            )
            .join("") +
          "</select><span>" +
          gear[n][3] +
          "</span></label>",
      )
      .join("") +
    "</div><details id=ruleset><summary>Match settings · " +
    opt.minutes +
    " min · " +
    opt.kit +
    "</summary><div class=slots>" +
    Object.entries(settings)
      .map(
        ([key, [label, ...values]]) =>
          "<label>" +
          label +
          "<select data-rule=" +
          key +
          " " +
          (idx || ready ? "disabled" : "") +
          ">" +
          choices(values, opt[key]) +
          "</select></label>",
      )
      .join("") +
    "</div></details>";
  $("rulesPanel").replaceChildren($("ruleset"));
  $("ruleset").open = true;
  for (let el of document.querySelectorAll("[data-slot]"))
    el.onchange = () => {
      let n = +el.value,
        i = +el.dataset.slot,
        j = list.indexOf(n);
      if (j >= 0) list[j] = list[i];
      list[i] = n;
      bag = list;
      local.pdBag = JSON.stringify(bag);
      build();
    };
  for (let el of document.querySelectorAll("[data-rule]"))
    el.onchange = () => {
      let k = el.dataset.rule;
      opt[k] = settings[k][el.selectedIndex + 1];
      build();
      $("ruleset").open = true;
    };
}
function extras() {
  oldItem = -1;
  trail = [];
  slicks = [];
  tokens = [];
  banners = [];
  rope = box(world, 0xf9db36, 0, 0, 0, 0.035, 0.035, 1);
  if (mode === 4)
    for (let i of [0, 1]) {
      let pole = group(world);
      banners.push(pole);
      box(pole, navy, 0, 1, 0, 0.09, 2, 0.09);
      box(pole, i ? pink : blue, 0.63, 1.66, 0, 1.2, 0.74, 0.09);
      box(pole, i ? pink : blue, 0, 0.088, 0, 2.8, 0.055, 2.8);
    }

  crates = g.loot.map((a, i) => {
    let o = group(world);
    o.position.set(a.x, 0, a.z);
    box(o, navy, 0, 0.06, 0, 1.3, 0.12, 1.3);
    box(o, 0x89ffbb, 0, 0.17, 0, 1.1, 0.09, 1.1);
    box(o, 0x40e2aa, 0, 1, 0, 0.84, 0.85, 0.84);
    for (let f of [-1, 1]) box(o, navy, 0, 1, f * 0.43, 0.22, 0.85, 0.03);
    box(o, 0xffffcd, 0, 1.16, 0, 0.86, 0.13, 0.86);
    return o;
  });
}
function battlefield(p, q, now) {
  for (let [i, b] of banners.entries()) {
    let carrier = g.p[1 - i],
      a = carrier.flag ? carrier : flag(i);
    b.position.set(a.x, carrier.flag ? a.y + 1.75 : 0, a.z);
  }
  g.tokens.forEach((a, i) => {
    let o = (tokens[i] ??= box(
      world,
      yellow,
      0,
      0.7,
      0,
      0.48,
      0.48,
      0.19,
      true,
    ));
    o.position.set(a.x, 0.7, a.z);
    o.rotation.y = now * 0.004;
  });
  tokens.forEach((o, i) => (o.visible = i < g.tokens.length));
  rope.visible = p.hook > 4.55 && !!p.anchor;
  if (rope.visible) {
    let y = p.y + eye(p) - 0.35,
      b = new T.Vector3(p.anchor.x, p.anchor.y, p.anchor.z),
      a = new T.Vector3(p.x, y, p.z);
    rope.scale.z = a.distanceTo(b);
    rope.position.lerpVectors(a, b, 0.5);
    rope.lookAt(b);
  }
  frames++;
  if (now - clock >= 1000) {
    rate = Math.round((1000 * frames) / (now - clock));
    frames = 0;
    clock = now;
  }
  let id = p.bag[p.slot],
    item = gear[id],
    hint = "";
  if (oldItem !== id) {
    oldItem = id;
    equip(id % 8, g.l[idx].color || [blue, pink][idx]);
    hand.children[1].material = box(
      new T.Group(),
      g.l[idx].color || [blue, pink][idx],
      0,
      0,
      0,
      1,
      1,
      1,
    ).material;
    for (let j = 0; j < 1 + (id % 4); j++)
      box(
        hand,
        [yellow, pink, blue, 0x69ff99][Math.floor(id / 3)],
        0.17,
        -0.23,
        -0.53 - 0.047 * j,
        0.03,
        0.12,
        0.027,
      );
  }
  let fov = keys.KeyZ && id === 3 ? 34 : cfg.fov || 80;
  if (cam.fov !== fov) {
    cam.fov = fov;
    cam.updateProjectionMatrix();
  }
  crates.forEach((o, i) => {
    let a = g.loot[i];
    o.visible = a.cd <= 0 && mode !== 5;
    o.rotation.y = now * 0.0015;
    o.position.y = 0.035 * Math.sin(i + now * 0.005);
    if (o.visible && dist(p, a) < 2.8) hint = "X · " + gear[a.id][0];
  });
  g.pools.forEach((a, i) => {
    let o = (slicks[i] ??= box(
      world,
      0x8ddc35,
      0,
      0.1,
      0,
      2.5,
      0.055,
      2.5,
      true,
    ));
    o.position.set(a.x, 0.1, a.z);
  });
  slicks.forEach((o, i) => (o.visible = i < g.pools.length));
  let hidden = q.waiting || (g.l[1 - idx].k === 6 && q.skill);
  if (!hidden && q.walk && (!trail.length || g.t - trail.at(-1).t > 0.23)) {
    let o = box(
      world,
      g.l[1 - idx].color || pink,
      q.x,
      0.075,
      q.z,
      0.13,
      0.018,
      0.26,
      true,
    );
    trail.push({ o, t: g.t });
  }
  while (trail.length && g.t - trail[0].t > 3) world.remove(trail.shift().o);
  let angle = Math.atan2(q.x - p.x, p.z - q.z) - aim;
  let steps =
    !hidden && q.walk && dist(p, q) < 16
      ? ["↑", "↗", "→", "↘", "↓", "↙", "←", "↖"][
          ((Math.round((angle * 4) / Math.PI) % 8) + 8) % 8
        ] + " Steps"
      : "";
  let pulse = p.flag
    ? "Bring the flag home"
    : q.flag
      ? "Your flag is taken"
      : g.t % 15 < 2
        ? "Radar pulse"
        : "Pulse in " + Math.ceil(15 - (g.t % 15)) + "s";
  if (now - lastHUD < 90) return;
  $("telemetry").textContent =
    rate +
    " FPS · " +
    (solo
      ? "Solo"
      : (link?.active() ? "Direct " : "Relay ") + latency + " ms") +
    "   /   " +
    Math.hypot(p.vx, p.vz).toFixed(1) +
    " m/s";
  markup(
    "gear",
    "<strong>" +
      item[0] +
      "</strong> · " +
      (p.charge ? Math.round(100 * p.charge) + "%" : item[3]) +
      "<br>Q Cycle · G " +
      p.balloons +
      " balloons · V " +
      p.foam +
      " walls<br>Dash " +
      (Math.ceil(p.dash) || "✓") +
      " · Grapple " +
      (Math.ceil(p.hook) || "✓"),
  );
  $("signal").textContent = p.waiting
    ? "Respawn " + Math.ceil(p.waiting)
    : hint || steps || pulse;
}

home();
requestAnimationFrame(frame);
if (local.pdToken)
  api("get").then((data) => {
    me = data.me;
    if (phase === "home" && ui.querySelector("main")) {
      base = me.base;
      home();
    }
  });
