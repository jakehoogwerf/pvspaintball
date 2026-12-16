import { direct } from "./reel.js";
import { rules } from "./engine.js";
import { api } from "./api.js";
import {
  battle,
  state,
  advance,
  valid,
  cost,
  spec,
  units,
  roles,
  funds,
  factions,
  modes,
  maps,
  powers,
  orders,
  traits,
  custom,
  designs,
  newUnits,
  newMaps,
  terrain,
} from "./engine.js";
import { draw, ground, orbit, magnify, reset, pick, low } from "./view.js";
const $ = (id) => document.getElementById(id),
  ui = $("ui"),
  modal = $("modal"),
  canvas = $("stage"),
  local = localStorage;
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (a) => "&#" + a.charCodeAt(0) + ";");
const btn = (name, fn, style = "", off = false) =>
  "<button " +
  (off ? "disabled" : "") +
  ' class="' +
  style +
  '" onclick="' +
  fn +
  '">' +
  name +
  "</button>";
const select = (id, items, i, fn = "") =>
  '<select aria-label="' +
  id +
  '" id="' +
  id +
  '" onchange="' +
  fn +
  '">' +
  items
    .map(
      (v, j) =>
        '<option value="' +
        j +
        '" ' +
        (i === j ? "selected" : "") +
        ">" +
        esc(v) +
        "</option>",
    )
    .join("") +
  "</select>";
let me,
  room,
  army,
  film,
  phase,
  dirty = true,
  toastTimer,
  nextAction,
  serial = 0,
  pollTimer,
  drag,
  hover,
  erasing = false,
  history = [],
  redo = [],
  selected = 0,
  fac = 0,
  order = 0,
  form = 0,
  spacing = 1,
  rotation = 0,
  symmetric = false,
  clip,
  painted,
  frame = 0,
  playing = false,
  speed = 1,
  opts = {},
  last = 0,
  lastDraw = 0,
  quality = local.lowSim === "true",
  busy = false,
  team = 0,
  teams = null,
  settings = { mode: 0, map: 0, budget: 1800, manual: true };
const glyph = [
  "✦",
  "⬟",
  "◎",
  "✚",
  "♛",
  "➤",
  "✹",
  "♟",
  "▦",
  "♜",
  "✚",
  "✕",
  "⌂",
  "♜",
  "◈",
  "◆",
  "⤴",
  "♞",
  "☄",
  "✺",
  "↯",
  "✸",
  "❄",
  "◍",
  "✧",
  "⊚",
  "♨",
  "☁",
  "⛰",
  "♪",
];
const liveNew = true;
const tips = {
  16: "Leaps onto enemies 2.5–7 m away every 7.5 s and slams on landing.",
  17: "Charges targets 2.6–9 m away, trampling and launching them.",
  18: "Lobs slow area shells from 10 m. Moving targets can dodge.",
  19: "Spins to hit every enemy within reach.",
  20: "Zaps a target, then chains to two more nearby.",
  21: "Sprints in and explodes, launching everything nearby.",
  22: "Ice bolts slow the target to a crawl for 4.5 s.",
  23: "Bubbles up to three nearby allies with a 60-point shield.",
  24: "Teleports behind the frailest enemy, backstabs, then vanishes for a moment.",
  25: "Yo-yo yanks enemies towards your lines.",
  26: "Below half health, flies into a sugar rage: faster and harder hitting.",
  27: "Lobs stink bombs that leave a poison cloud for 6 s.",
  28: "Stomps the ground, knocking back and stunning everyone nearby.",
  29: "Blows the whistle to stun two or more nearby enemies.",
};
const hazards = {
  ice: "slippery ice",
  lava: "lava pools",
  mud: "slowing mud",
  pit: "bottomless drops",
};
function mapNote(id) {
  let w = terrain(id),
    bits = [...new Set((w.zones || []).map((o) => hazards[o.k]))];
  if (w.wind) bits.push("gusting wind");
  if (w.storm) bits.push("lightning strikes");
  if (w.moon) bits.push("low gravity");
  return bits.length ? "Hazards: " + bits.join(", ") + "." : "";
}
const extras = () => room?.solo || liveNew;
const formations = [
  "Single",
  "Line of 5",
  "Wedge",
  "Square 3×3",
  "Column of 4",
  "Copied squad",
];
const descriptions = [
  "One independent battle at a time. Mix factions freely.",
  "First to three wins. Bank spare credits and invest in upgrades between rounds.",
  "Defend your keep and destroy theirs. Both keeps start in the back row.",
  "Win districts across a 24-territory campaign. Own 13 or lead after 24 rounds.",
];
const perks = [
  "Keep the credits",
  "+6.5% team power next round",
  "+6% team health next round",
  "Earn 300 credits next round",
];
const db = (op, args) => api(local.pdToken, op, args);
function notice(s) {
  if (modal.open) {
    $("error").textContent = s;
    return;
  }
  clearTimeout(toastTimer);
  $("toast").textContent = s;
  toastTimer = setTimeout(() => ($("toast").textContent = ""), 3300);
}
window.onunhandledrejection = (e) => {
  notice(e.reason?.message || "Connection lost. Try again.");
  busy = false;
};
function pop(title, content) {
  $("toast").textContent = "";
  modal.innerHTML =
    btn("✕", "closeBox()", "close") +
    "<small>Professional Destructions</small><h2>" +
    title +
    "</h2>" +
    content +
    "<p id=error class=err></p>";
  if (!modal.open) modal.showModal();
}
function closeBox() {
  modal.close();
}
function go(p) {
  serial++;
  clearTimeout(pollTimer);
  closeBox();
  phase = p;
  document.body.className = p;
  dirty = true;
  drag = hover = null;
  ui.innerHTML = "";
  playing = false;
}
const logo = () =>
  "<div class=brand><span class=crest>PD</span> Staffroom league</div>";
const identity = () => me?.id || "local";
const key = (n) => "war5." + identity() + "." + n;
const draft = () => key("draft." + room.code + "." + room.turn);
const customDefault = {
  name: "Deputy Duck",
  r: 4,
  hp: 205,
  dmg: 22,
  speed: 2,
  size: 1.3,
  look: 0,
};
const fresh = () => ({
  list: [],
  power: 0,
  at: 8,
  perk: 0,
  custom: JSON.parse(local[key("custom")] || "null") || customDefault,
});
function home() {
  if (!deep && location.hash.startsWith("#watch-"))
    window.history.replaceState(null, "", location.pathname + location.search);
  go("home");
  room = null;
  film = null;
  nextAction = null;
  ground(0, "home");
  low(quality);
  ui.innerHTML =
    "<header>" +
    logo() +
    "<div class=row>" +
    btn("Standings", "ladder()", "plain") +
    btn("How to play", "guide()", "plain") +
    btn(me ? esc(me.name) : "Sign in", "account()") +
    "</div></header><div class=splash><main><span class=kicker>1V1 &nbsp; / &nbsp; AUTO BATTLER</span><h1><span>Professional</span><em>Destructions</em></h1><p>Plan in secret. Lock in. Watch the chaos later.</p><div class=launch>" +
    btn("Host a battle <span>→</span>", "configure(false)", "primary") +
    btn("Join a room", "joinBox()") +
    btn("Solo sandbox", "configure(true)") +
    btn("My battles &nbsp; · &nbsp; Resume or replay", "rooms()", "quiet") +
    "</div></main></div><footer><div class=row>" +
    btn("Unit creator", "creator()") +
    btn("Settings", "preferences()") +
    '<a class=link href="./paintball.html">Play paintball ↗</a></div><span class=muted>Silent play &nbsp; · &nbsp; No planning timer</span></footer>';
}
function guide() {
  pop(
    "Your first battle",
    "<p>Try Chaos Mode for surprise events, or pick one modifier. Watch in Cinema for slow-motion close-ups. Use ‹ and › to step through the action, Studio to inspect or bookmark, and Highlights for the best moments.</p><div class=mode><b>1 &nbsp; Enter a room</b><p>Sign in with your paintball key or create a profile. Host a room and share its code privately. Either teacher can deploy first.</p><b>2 &nbsp; Build an army</b><p>Your half is highlighted by your team colour. Pick a faction, then click or drag to place a squad. Right-click removes pieces. Try Auto-fill for a starter army.</p><b>3 &nbsp; Lock in</b><p>Each submission is final. Wait for confirmation before closing. The second submission triggers the battle. Open My battles anytime to watch it.</p></div><p>Hold position lasts 20 seconds. Guard stays near its starting point for 14 seconds. Command powers trigger at your chosen time. If time expires, surviving combat health breaks ties. Buildings other than keeps and recruitment halls need active fighters to stay in play.</p>" +
      btn("Try the sandbox", "configure(true)", "primary"),
  );
}
function preferences() {
  pop(
    "Settings",
    "<p>Sound is always off. Laptop mode lowers the 3D resolution while keeping the menus sharp.</p>" +
      btn(
        "Laptop mode · " + (quality ? "On" : "Off"),
        "qualityToggle()",
        quality ? "active" : "",
      ) +
      " " +
      btn("Fullscreen", "document.documentElement.requestFullscreen()"),
  );
}
function qualityToggle() {
  quality = !quality;
  local.lowSim = quality;
  low(quality);
  dirty = true;
  preferences();
}
function need(fn) {
  if (me) return false;
  nextAction = fn;
  account();
  return true;
}
function account() {
  if (me)
    return pop(
      "Player profile",
      "<p>Signed in as <strong>" +
        esc(me.name) +
        "</strong>. This private key restores your account on another laptop. Save it somewhere safe.</p><details><summary>Show recovery key</summary><code>" +
        esc(local.pdToken) +
        "</code>" +
        btn("Copy key", "copyKey()") +
        "</details><p></p>" +
        btn("Sign out", "logout()") +
        " " +
        btn(
          nextAction ? "Continue →" : "Back to lobby",
          "continueLogin()",
          "primary",
        ),
    );
  pop(
    "Sign in or register",
    '<p>Already played paintball here? Use the same recovery key. Your original account still works.</p><form onsubmit="event.preventDefault();login(false)" class=row><input id=token autocomplete=off type=password placeholder="Recovery key" required>' +
      btn("Sign in", "void 0", "primary") +
      '</form><div class=mode><b>New player</b><p>Create a permanent profile and save your key.</p><form class=row onsubmit="event.preventDefault();login(true)"><input id=name maxlength=16 required placeholder="Nickname">' +
      btn("Create account", "void 0") +
      "</form></div>",
  );
}
async function login(create) {
  if (busy) return;
  let name = $("name").value.trim(),
    token = create ? crypto.randomUUID() : $("token").value.trim();
  if (create && !name) return notice("Enter a name.");
  busy = true;
  try {
    me = await api(token, create ? "new" : "getUser", { name });
    local.pdToken = token;
  } finally {
    busy = false;
  }
  if (create) account();
  else continueLogin();
}
function continueLogin() {
  let fn = nextAction;
  home();
  fn?.();
}
function logout() {
  delete local.pdToken;
  delete local.pdRoom;
  me = null;
  home();
}
async function copyKey() {
  await navigator.clipboard.writeText(local.pdToken);
  $("error").textContent = "Key copied.";
}
async function ladder() {
  if (need(ladder)) return;
  pop("48-hour standings", "Loading…");
  let rows = await db("board");
  if (!modal.open) return;
  let own = rows.find((r) => r.mine);
  pop(
    "48-hour standings",
    "<p>Battle simulator wins over the last two days. Paintball has a separate table.</p>" +
      (own
        ? "<div class=mode>Career &nbsp; " +
          own.totalwins +
          " W · " +
          own.losses +
          " L · " +
          own.career +
          " games</div>"
        : "") +
      (rows
        .filter((v) => v.games)
        .map(
          (v, i) =>
            '<div class="room mode"><b>' +
            (i + 1) +
            " &nbsp; " +
            esc(v.name) +
            (v.mine ? " (you)" : "") +
            "</b><em>" +
            v.wins +
            " wins / " +
            v.games +
            " games</em></div>",
        )
        .join("") || "No duels yet."),
  );
}
async function rooms() {
  if (need(rooms)) return;
  pop("My battles", "Checking your rooms…");
  let rows = await db("list");
  if (!modal.open) return;
  pop(
    "My battles",
    rows
      .map((a) =>
        btn(
          "<span>" +
            modes[a.mode] +
            " · " +
            esc(a.rival || "Awaiting rival") +
            "<small>" +
            esc(a.code) +
            " &nbsp; / &nbsp; Round " +
            a.turn +
            "</small></span><em>" +
            a.status +
            " →</em>",
          "openRoom('" + a.code + "')",
          "room",
        ),
      )
      .join("") ||
      "<p>No rooms yet. Host a private battle or enter a friend’s code.</p>",
  );
}
function joinBox() {
  if (need(joinBox)) return;
  pop(
    "Join a room",
    '<p>Enter your co-teacher’s eight-character room code.</p><div class=row><input id=code maxlength=8 placeholder="Room code">' +
      btn(
        "Join →",
        "openRoom(document.getElementById('code').value.trim().toUpperCase(),true)",
        "primary",
      ) +
      "</div>",
  );
}
async function openRoom(code, join = false, turn) {
  if (!/^[A-F0-9]{8}$/.test(code))
    return notice("Check the eight-character code.");
  const r = await db(join ? "join" : "get", { code, turn });
  accept(r);
}
function configure(solo) {
  if (!solo && need(() => configure(false))) return;
  let s = settings;
  if (!solo && !liveNew && s.map >= newMaps) s.map = 0;
  pop(
    solo ? "Solo sandbox" : "Host a battle",
    "<div class=form><label>Mode" +
      select("mode", modes, s.mode, "changeMode(" + solo + ")") +
      "</label><label>Map" +
      select(
        "map",
        solo || liveNew ? maps : maps.slice(0, newMaps),
        s.map,
        "changeMode(" + solo + ")",
      ) +
      "</label><label>Base budget" +
      select(
        "budget",
        [1000, 1800, 3000, 5000],
        [1000, 1800, 3000, 5000].indexOf(s.budget),
      ) +
      "</label><label>Command" +
      select("manual", ["Hands off", "Scheduled powers"], +s.manual) +
      "</label><label>Modifier" +
      select("rule", rules, s.rule || 0, "changeMode(" + solo + ")") +
      "</label><label>Battle events" +
      select(
        "chaos",
        ["Off", "Chaos Mode"],
        +!!s.chaos,
        "changeMode(" + solo + ")",
      ) +
      "</label></div><div class=mode><b>" +
      (s.rule === 11
        ? "Blue’s first mobile unit becomes a giant. Red brings a full army.<br>"
        : "") +
      (s.chaos ? "A surprise event every 6.8 seconds.<br>" : "") +
      modes[s.mode] +
      "</b><p>" +
      descriptions[s.mode] +
      "</p>" +
      (mapNote(s.map)
        ? "<p><b>" + maps[s.map] + "</b> · " + mapNote(s.map) + "</p>"
        : "") +
      "</div><p>" +
      (solo
        ? "Experiment against a computer opponent. Results stay on this device for this session."
        : "There’s no deployment deadline. You’ll get a code to share.") +
      "</p>" +
      btn(
        solo ? "Plan army →" : "Create room →",
        "createRoom(" + solo + ")",
        "primary full",
      ),
  );
}
function updateSettings() {
  settings = {
    mode: +$("mode").value,
    map: +$("map").value,
    budget: [1000, 1800, 3000, 5000][+$("budget").value],
    rule: +$("rule").value,
    chaos: !!+$("chaos").value,
    manual: !!+$("manual").value,
  };
}
function changeMode(solo) {
  updateSettings();
  configure(solo);
}
async function createRoom(solo) {
  if (busy) return;
  updateSettings();
  if (solo) {
    let { mode, map, budget, manual } = settings;
    accept({
      solo: true,
      state: state(mode, map, budget, manual, settings.rule, settings.chaos),
      turn: 1,
      latest: 1,
      code: "SOLO",
      names: [me?.name || "You", "Coach Byte"],
      side: 0,
      locked: [false, false],
      armies: [null, null],
    });
    return;
  }
  busy = true;
  try {
    accept(await db("host", { settings }));
  } finally {
    busy = false;
  }
}
function accept(r) {
  room = r;
  if (r.result) return replay();
  if (r.locked[r.side]) return waitScreen();
  if (r.solo) {
    r.teams ||= [fresh(), fresh()];
    teams = r.teams;
    team = 0;
    army = teams[0];
  } else {
    teams = null;
    team = r.side;
    army = JSON.parse(local[draft()] || "null") || fresh();
  }
  history = [];
  redo = [];
  selected = 0;
  fac = 0;
  erasing = false;
  order = 0;
  form = 0;
  clip = null;
  symmetric = false;
  spacing = 1;
  rotation = 0;
  go("deploy");
  ground(r.state.map, "deploy", r.side, r.state.mode);
  planner();
  if (!r.solo) poll();
}
function poll() {
  let n = serial;
  clearTimeout(pollTimer);
  pollTimer = setTimeout(
    async () => {
      if (n !== serial) return;
      try {
        let data = await db("get", { code: room.code, turn: room.turn });
        if (n !== serial) return;
        if (data.result || (data.locked[data.side] && phase === "deploy")) {
          accept(data);
          return;
        }
        room = data;
        if ($("rival")) $("rival").textContent = rival();
      } catch {
        if (n === serial) notice("Reconnecting to your room…");
      }
      if (n === serial) poll();
    },
    phase === "wait" ? 6000 : 13000,
  );
}
function rival() {
  return (
    (room.state.rule ? rules[room.state.rule] + " · " : "") +
    (room.state.chaos ? "Chaos · " : "") +
    opponent()
  );
}
function opponent() {
  if (room.solo)
    return teams?.[1].list.length
      ? "Red · " + teams[1].list.length + " placed by you"
      : "Red · Coach Byte auto-fills";
  let i = 1 - room.side;
  return room.names[i]
    ? room.names[i] + (room.locked[i] ? " · Locked" : " · Planning")
    : "Waiting for rival";
}
function roomID() {
  return room.solo
    ? "<b>Sandbox</b>"
    : btn("Room <em>" + room.code + "</em> ⧉", "copyRoom()");
}
async function copyRoom() {
  await navigator.clipboard.writeText(room.code);
  notice("Room code copied");
}
function waitScreen() {
  go("wait");
  ground(room.state.map, "deploy", room.side, room.state.mode);
  army = room.armies[room.side];
  ui.innerHTML =
    "<header>" +
    logo() +
    btn("Lobby", "home()") +
    "</header><div class=waitbox><small>Orders received</small><h2>Army locked in</h2>" +
    roomID() +
    "<p id=rival>" +
    esc(rival()) +
    "</p><p>You can close this tab. Come back to <strong>My battles</strong> for the replay when both sides are ready.</p>" +
    btn("Back to lobby", "home()", "primary") +
    "</div>";
  poll();
}
function planner() {
  const s = room.state,
    side = room.side;
  ui.innerHTML =
    "<header><div class=row>" +
    btn("← Lobby", "home()") +
    roomID() +
    (room.solo
      ? "<div class=teams role=group aria-label='Team to place'>" +
        btn("Blue · left", "switchTeam(0)", team ? "" : "on blue") +
        btn("Red · right", "switchTeam(1)", team ? "on red" : "") +
        "</div>"
      : '<b class="' +
        (side ? "red" : "blue") +
        '">' +
        (side ? "RED · RIGHT" : "BLUE · LEFT") +
        "</b>") +
    "</div><div class=row><span id=rival class=muted>" +
    esc(rival()) +
    "</span>" +
    btn("Round " + room.turn + " · " + modes[s.mode], "worldMap()") +
    '</div></header><div class="strip between"><div class=row>' +
    select(
      "faction",
      extras() ? factions : factions.slice(0, 17),
      fac,
      "chooseFaction()",
    ) +
    select("formation", formations, form, "formationChange()") +
    select("order", orders, order, "orderChange()") +
    "</div><div class=row>" +
    btn("↶ Undo", "undoArmy()") +
    btn("Redo", "redoArmy()") +
    btn("Erase", "eraseMode()") +
    (room.solo
      ? btn(team ? "Copy blue → red" : "Copy red → blue", "mirrorTeam()") +
        btn("Clear " + (team ? "red" : "blue"), "clearArmy()")
      : "") +
    btn("Army tools", "toolsBox()") +
    "</div></div><div class=float><span class=status>" +
    maps[s.map] +
    " · " +
    (team ? "Deploy on red →" : "← Deploy on blue") +
    "</span>" +
    (mapNote(s.map)
      ? "<span class=status>" + mapNote(s.map)
      : "<span hidden>") +
    "</span><span class=status>Drag to place · Right-click to remove</span></div><div class=dock><nav id=nav></nav><div id=cards class=cards></div><div class=action><div><span class=total id=budget></span><small id=count></small></div><p id=detail></p><div class=row>" +
    btn("Auto-fill", "autoFill()") +
    btn("Orders", "ordersBox()") +
    btn(
      room.solo ? "Start battle →" : "Lock in →",
      "confirmBattle()",
      "primary",
    ) +
    "</div></div></div>";
  cards();
}
function tabs() {
  let list = [
    ["Staff", 0],
    ["Students", 1],
    ["Australia", 2],
    ["Medieval", 3],
    ["Fantasy", 6],
    ["Undead", 7],
    ["Animals", 11],
    ["Buildings", 15],
    ["Custom", 16],
  ];
  if (extras())
    list.splice(
      0,
      0,
      ["Staffroom", 21],
      ["Mythic", 19],
      ["Playground", 20],
      ["Warband", 17],
      ["Science Fair", 18],
    );
  $("nav").innerHTML =
    list
      .map(([t, i]) =>
        btn(t, "switchFac(" + i + ")", fac === i ? "tab on" : "tab"),
      )
      .join("") + btn("Unit creator +", "creator()");
}
function cards() {
  $("faction").value = fac;
  tabs();
  let ids =
    fac === 16
      ? [-1]
      : units.map((u, n) => (u.f === fac ? n : -2)).filter((n) => n !== -2);
  $("cards").innerHTML = ids
    .map((n) => {
      let u = spec(army, n);
      return btn(
        "<i class=glyph>" +
          glyph[u.r] +
          "</i><span>" +
          esc(u.name) +
          "<small>" +
          u.trait +
          "</small><b>◆ " +
          u.cost +
          "</b></span>",
        "chooseUnit(" + n + ")",
        selected === n && !erasing ? "active" : "",
      );
    })
    .join("");
  for (let el of $("cards").children)
    el.title =
      el.innerText +
      " · " +
      stats(spec(army, ids[[...$("cards").children].indexOf(el)]));
  updateArmy();
}
function stats(u) {
  return (
    u.hp +
    " HP · " +
    u.dmg +
    " power · " +
    u.range +
    " reach · " +
    u.speed +
    " speed"
  );
}
function switchFac(i) {
  fac = i;
  selected = i === 16 ? -1 : units.findIndex((v) => v.f === i);
  erasing = false;
  cards();
}
function chooseFaction() {
  switchFac(+$("faction").value);
}
function chooseUnit(n) {
  selected = n;
  erasing = false;
  cards();
}
function formationChange() {
  form = +$("formation").value;
  if (form === 5 && !clip) {
    form = 0;
    $("formation").value = 0;
    notice("Copy a squad in Army tools first.");
  }
}
function orderChange() {
  order = +$("order").value;
}
function eraseMode() {
  erasing = !erasing;
  cards();
}
function updateArmy() {
  let s = room.state,
    remaining = funds(s, team) - cost(army);
  $("budget").textContent =
    s.rule === 9 ? "◆ Unlimited" : "◆ " + remaining + " left";
  $("count").textContent =
    army.list.length +
    (s.rule === 11 && !team
      ? " / 1 giant"
      : s.rule === 9
        ? " / 80 pieces"
        : " / 80 pieces · " + funds(s, team) + " budget");
  let u = spec(army, selected);
  $("detail").textContent = erasing
    ? "Erase mode · select a unit to return"
    : ({
        "Substitute Teacher": "Occasionally runs the wrong way",
        "Kindergarten Teacher": "Summons tiny helpers",
        "IT Technician": "Reboots fallen Future units",
        "Deputy Principal": "Sends one rival to detention",
        "Canteen Lady": "Leaves slippery lunch spills",
        Librarian: "Delays nearby abilities",
        "Union Rep": "Stops nearby teams for a meeting",
        "PE Coach": "Sprints and celebrates KOs",
        Principal: "Rallies nearby staff",
        "Class Clown": "Distracts nearby rivals",
      }[u.name] || stats(u)) + (tips[u.r] ? " · " + tips[u.r] : "");
  if ($("rival")) $("rival").textContent = rival();
  if (!room.solo) local[draft()] = JSON.stringify(army);
  dirty = true;
}
function push() {
  history.push(structuredClone(army));
  if (history.length > 60) history.shift();
  redo = [];
}
function setArmy(a) {
  army = a;
  if (teams) teams[team] = a;
}
function undoArmy() {
  if (history.length) {
    redo.push(army);
    setArmy(history.pop());
    cards();
  }
}
function redoArmy() {
  if (redo.length) {
    history.push(army);
    setArmy(redo.pop());
    cards();
  }
}
function switchTeam(i) {
  if (!teams || team === i) return;
  team = i;
  army = teams[i];
  history = [];
  redo = [];
  erasing = false;
  planner();
}
function mirrorTeam() {
  if (room.state.rule === 11 && !team)
    return notice("Choose a single mobile giant for Blue.");
  let from = teams[1 - team];
  if (!from.list.length) return notice("Place the other team first.");
  push();
  army.custom = from.custom;
  army.list = [];
  for (let v of from.list)
    if (cost({ ...army, list: [...army.list, v] }) <= funds(room.state, team))
      army.list.push([...v]);
  updateArmy();
  notice("Copied " + army.list.length + " units");
}
function add(a, n, x, z, o, i) {
  if (
    (room.state.rule === 11 && !i && (a.list.length || !spec(a, n).speed)) ||
    a.list.length >= 80 ||
    x < 4 ||
    x > 14 ||
    Math.abs(z) > 7 ||
    (room.state.mode === 2 && x === 14 && !z) ||
    a.list.some((v) => v[1] === x && v[2] === z)
  )
    return false;
  if (cost(a) + spec(a, n).cost > funds(room.state, i)) return false;
  a.list.push([n, x, z, o]);
  return true;
}
function place(x, z, remove) {
  let side = team;
  x *= side ? 1 : -1;
  if (x < 4 || x > 14 || Math.abs(z) > 7) return;
  if (remove || erasing) {
    army.list = army.list.filter((v) => v[1] !== x || v[2] !== z);
    updateArmy();
    return;
  }
  let group = form === 5 ? clip : [[0, 0]];
  if (form === 1) group = [-2, -1, 0, 1, 2].map((z) => [0, z]);
  if (form === 2)
    group = [
      [0, 0],
      [1, 1],
      [1, -1],
      [2, 2],
      [2, -2],
    ];
  if (form === 3)
    group = Array.from({ length: 9 }, (_, i) => [
      (i % 3) - 1,
      Math.floor(i / 3) - 1,
    ]);
  if (form === 4)
    group = [
      [0, 0],
      [1, 0],
      [2, 0],
      [3, 0],
    ];
  for (let [a, b, n = selected, o = order] of group) {
    for (let j = 0; j < rotation; j++) [a, b] = [-b, a];
    add(army, n, x + a * spacing, z + b * spacing, o, side);
    if (symmetric) add(army, n, x + a * spacing, -z - b * spacing, o, side);
  }
  updateArmy();
}
function fill(a, i) {
  let pool = Array.from({ length: 60 }, (_, n) => n);
  if (extras()) for (let n = newUnits; n < units.length; n++) pool.push(n);
  let offset = (room.turn * 11 + i * 19 + room.state.map) % pool.length;
  for (let j = 0; j < 160; j++) {
    let n = pool[(j * 7 + offset) % pool.length];
    add(
      a,
      n,
      5 + (j % 5) + Math.floor(j / 75) * 5,
      ((j * 7 + Math.floor(j / 15)) % 15) - 7,
      j % 3 ? 0 : 4,
      i,
    );
  }
}
function autoFill() {
  push();
  fill(army, team);
  updateArmy();
}
function toolsBox() {
  pop(
    "Army tools",
    "<div class=row>" +
      btn("Rotate " + rotation * 90 + "°", "turnGroup()") +
      btn("Mirror " + (symmetric ? "on" : "off"), "mirrorGroup()") +
      btn("Spacing " + spacing, "gapGroup()") +
      "</div><p>Copy the current formation and click a new origin to stamp it. Only legal, affordable cells are filled.</p><div class=row>" +
      btn("Copy squad", "copySquad()") +
      btn("Clear army", "clearArmy()") +
      btn("Reset camera", "resetView()") +
      "</div><div class=mode><small>Saved on this device</small><p class=row>" +
      select("slot", ["Slot 1", "Slot 2", "Slot 3"], 0) +
      btn("Save army", "saveArmy()") +
      btn("Load army", "loadArmy()") +
      "</p></div><p>Press R to rotate. Scroll to zoom. Double-click a unit to inspect it. Ctrl+Z undoes the last stroke.</p>",
  );
}
function turnGroup() {
  rotation = (rotation + 1) % 4;
  if (modal.open) toolsBox();
  else notice("Rotation " + rotation * 90 + "°");
}
function gapGroup() {
  spacing = 3 - spacing;
  toolsBox();
}
function mirrorGroup() {
  symmetric = !symmetric;
  toolsBox();
}
function copySquad() {
  if (!army.list.length) return notice("Place units first.");
  let [, x, z] = army.list[0];
  clip = army.list.map(([n, a, b, o]) => [a - x, b - z, n, o]);
  form = 5;
  $("formation").value = 5;
  closeBox();
}
function clearArmy() {
  push();
  army.list = [];
  updateArmy();
  closeBox();
}
function resetView() {
  reset();
  dirty = true;
  closeBox();
}
function saveArmy() {
  local[key("slot" + $("slot").value)] = JSON.stringify(army);
  closeBox();
  notice("Army saved");
}
function loadArmy() {
  let a = local[key("slot" + $("slot").value)];
  if (!a) return notice("Empty slot");
  push();
  setArmy(JSON.parse(a));
  if (!room.state.manual) army.power = 0;
  if (![1, 3].includes(room.state.mode)) army.perk = 0;
  cards();
  closeBox();
}
function ordersBox() {
  let s = room.state;
  pop(
    "Commander orders",
    (s.manual
      ? "<div class=form><label>Power" +
        select("power", powers, army.power) +
        '</label><label>Trigger after (seconds)<input id=delay type=number min=1 max=40 value="' +
        army.at +
        '"></label></div>'
      : "<p>Hands-off match. Powers are disabled.</p>") +
      "<p>Schedule a single intervention before deployment. Both players can leave while the battle resolves.</p>" +
      ([1, 3].includes(s.mode)
        ? "<label>Investment · 200 credits" +
          select("perk", traits, army.perk) +
          "</label><p>" +
          perks.slice(1).join(" · ") +
          "</p>"
        : "") +
      btn("Save orders", "saveOrders()", "primary"),
  );
}
function saveOrders() {
  push();
  army.power = +($("power")?.value || 0);
  army.at = Math.max(1, Math.min(40, Math.round(+$("delay")?.value || 8)));
  army.perk = +($("perk")?.value || 0);
  updateArmy();
  closeBox();
}
function creator() {
  let u =
    phase === "deploy"
      ? army.custom
      : JSON.parse(local[key("custom")] || "null") || customDefault;
  pop(
    "Unit creator",
    '<div class=form><label>Name<input id=unitName maxlength=20 value="' +
      esc(u.name) +
      '"></label><label>Specialty' +
      select(
        "role",
        roles.slice(0, 8).map((t) => t[7]),
        u.r,
      ) +
      "</label><label>Appearance" +
      select("look", designs, u.look) +
      "</label>" +
      [
        ["hp", 40, 360, 5],
        ["dmg", 8, 48, 1],
        ["speed", 1, 4, 0.1],
        ["size", 0.7, 1.6, 0.1],
      ]
        .map(
          ([id, min, max, step]) =>
            "<label>" +
            { hp: "Health", dmg: "Power", speed: "Speed", size: "Size" }[id] +
            ' <em id="' +
            id +
            'val"></em><input type=range id="' +
            id +
            '" value="' +
            u[id] +
            '" min=' +
            min +
            " max=" +
            max +
            " step=" +
            step +
            "></label>",
        )
        .join("") +
      "</div><div class=between><strong id=quote class=total></strong>" +
      btn("Save recruit", "saveRecruit()", "primary") +
      "</div><p>One custom design per army. Editing updates all copies.</p>",
  );
  function price() {
    let a = readUnit();
    $("quote").textContent = "◆ " + custom(a).cost + " each";
    for (let n of ["hp", "dmg", "speed", "size"])
      $(n + "val").textContent = a[n];
  }
  modal.querySelector(".form").oninput = price;
  price();
}
function readUnit() {
  return {
    name: $("unitName").value.trim() || "Recruit",
    look: +$("look").value,
    r: +$("role").value,
    hp: +$("hp").value,
    dmg: +$("dmg").value,
    speed: +$("speed").value,
    size: +$("size").value,
  };
}
function saveRecruit() {
  let a = readUnit();
  local[key("custom")] = JSON.stringify(a);
  if (phase === "deploy") {
    push();
    army.custom = a;
    switchFac(16);
  }
  closeBox();
  notice("Recruit saved in Custom");
}
function confirmBattle() {
  if (!room.solo)
    try {
      valid(army, room.state, room.side);
    } catch (e) {
      return notice(e.message);
    }
  if (room.solo) {
    let ai = teams[1];
    if (!ai.list.length) {
      ai = fresh();
      fill(ai, 1);
      if (room.state.manual) ai.power = 1;
    }
    let bad = 0;
    try {
      room.armies = [teams[0], ai].map((a, i) => {
        bad = i;
        return valid(a, room.state, i);
      });
    } catch (e) {
      switchTeam(bad);
      return notice((bad ? "Red: " : "Blue: ") + e.message);
    }
    return replay();
  }
  pop(
    "Lock in " + army.list.length + " units?",
    "<p>Your placement is final for this round. You can leave after confirmation and watch later from My battles.</p>" +
      btn("Lock in army", "submitArmy()", "primary"),
  );
}
async function submitArmy() {
  if (busy) return;
  busy = true;
  let n = serial,
    k = draft();
  try {
    let r = await db("submit", { code: room.code, turn: room.turn, army });
    delete local[k];
    if (n === serial) accept(r);
  } finally {
    busy = false;
  }
}
async function nextRound() {
  if (room.solo)
    return accept({
      ...room,
      state: room.next,
      turn: room.turn + 1,
      latest: room.turn + 1,
      result: null,
      next: null,
      armies: [null, null],
    });
  if (room.turn < room.latest) return openRoom(room.code);
  if (busy) return;
  busy = true;
  try {
    accept(await db("next", { code: room.code, turn: room.turn }));
  } catch (e) {
    let r = await db("get", { code: room.code });
    if (r.turn === room.turn) throw e;
    accept(r);
  } finally {
    busy = false;
  }
}
function standings(s) {
  let points =
    s.mode === 3
      ? [0, 1].map((i) => s.lands.filter((t) => t === i).length)
      : s.score;
  return (
    "<p>" +
    (s.mode === 3 ? "Districts" : "Wins") +
    " &nbsp; " +
    points.join(" – ") +
    (s.done
      ? " · " +
        (points[0] === points[1]
          ? "Series drawn"
          : esc(room.names[+(points[1] > points[0])]) + " wins the series")
      : "") +
    "</p>"
  );
}
function worldMap() {
  let s = room.next || room.state;
  pop(
    modes[s.mode],
    standings(s) +
      "<p>" +
      descriptions[s.mode] +
      "</p>" +
      (s.mode === 3
        ? "<div class=world>" +
          s.lands
            .map(
              (t, i) =>
                '<div class="side' +
                t +
                (i === s.target && !s.done ? " target" : "") +
                '">' +
                (i + 1) +
                "</div>",
            )
            .join("") +
          "</div>" +
          (s.done
            ? ""
            : "Contested district " + (s.target + 1) + " · " + maps[s.map])
        : "") +
      room.names
        .map(
          (v, i) =>
            '<p class="' +
            (i ? "red" : "blue") +
            '">' +
            esc(v || "Open seat") +
            ([1, 3].includes(s.mode)
              ? " · Bank " +
                s.bank[i] +
                " · Power level " +
                s.tech[i] +
                " · Health level " +
                s.fort[i]
              : "") +
            "</p>",
        )
        .join("") +
      (!room.solo
        ? '<div class="row wrap">' +
          Array.from({ length: room.latest }, (_, j) =>
            btn(
              "R" + (j + 1),
              "openRoom('" + room.code + "',false," + (j + 1) + ")",
              "",
              room.turn === j + 1,
            ),
          ).join("") +
          "</div>"
        : "") +
      (room.result ? btn("Results", "results()") : ""),
  );
}
const cameras = ["Free", "Cinema", "Follow", "POV"],
  speeds = [0.25, 0.5, 1, 2, 5, 10];
function replay() {
  go("play");
  film = battle(room.state, room.armies);
  room.result = film.result;
  room.next = advance(room.state, room.armies, film.result.winner);
  ground(room.state.map, "play", room.side, room.state.mode);
  frame = 0;
  playing = true;
  last = performance.now();
  speed = 1;
  direct(film, room.names);
  let markKey = key("marks." + room.code + "." + room.turn);
  opts = {
    camera: "Cinema",
    follow: 0,
    bars: false,
    light: 0,
    key: markKey,
    marks: room.solo ? [] : JSON.parse(local[markKey] || "[]"),
  };
  ui.innerHTML =
    "<header><div class=row>" +
    btn("← Lobby", "home()") +
    roomID() +
    "</div>" +
    btn(modes[room.state.mode] + " · Round " + room.turn, "worldMap()") +
    "<div class=row>" +
    btn("Studio", "desk()") +
    btn("Highlights", "cuts()") +
    '<button id=light onclick="light()">Day</button>' +
    btn("Results →", "results()", "primary") +
    "</div></header><div id=callout></div><div class=score><span class=blue>" +
    esc(room.names[0]) +
    "</span><b id=alive></b><span class=red>" +
    esc(room.names[1]) +
    "</span></div><div class=feed id=feed></div><div class=toolbar><div class=row>" +
    btn("↺", "restart()") +
    btn("‹", "step(-1)") +
    btn("›", "step(1)") +
    '<button id=toggle onclick="toggle()">Pause</button><b id=time></b><input aria-label="Replay time" type=range min=0 step=0.1 max=' +
    film.result.tick +
    ' id=seek oninput="seekTo(+this.value)">' +
    select(
      "speed",
      speeds.map((x) => x + "×"),
      2,
      "setSpeed()",
    ) +
    select("camera", cameras, 1, "setCamera()") +
    select(
      "follow",
      film.all.map(
        (a, i) => (a.i ? "Red" : "Blue") + " " + (i + 1) + " · " + a.name,
      ),
      0,
      "followUnit()",
    ) +
    btn("Health", "bars()") +
    btn("Reset", "freeView()") +
    "</div></div>";
  if (deep && deep[1] === room.code && +deep[2] === room.turn) {
    seekTo(+deep[3]);
    deep = null;
  }
}
function setSpeed() {
  speed = speeds[+$("speed").value];
}
function setCamera() {
  opts.camera = cameras[+$("camera").value];
  reset();
  dirty = true;
}
function freeView() {
  $("camera").value = 0;
  setCamera();
}
function followUnit() {
  opts.follow = +$("follow").value;
  if (opts.camera !== "POV") $("camera").value = 2;
  setCamera();
}
function bars() {
  opts.bars = !opts.bars;
  dirty = true;
}
function seekTo(t) {
  opts.queue = null;
  playing = false;
  frame = Math.max(0, Math.min(t, film.result.tick));
  dirty = true;
}
function toggle() {
  if (frame >= film.result.tick) frame = 0;
  playing = !playing;
  dirty = true;
}
function restart() {
  opts.queue = null;
  closeBox();
  frame = 0;
  playing = true;
  dirty = true;
}
function results() {
  seekTo(film.result.tick);
  let a = film.result;
  pop(
    a.winner < 0 ? "Draw" : esc(room.names[a.winner]) + " wins!",
    "<p>" +
      esc(a.reason) +
      " · " +
      a.tick / 10 +
      " seconds · " +
      a.alive.join(" – ") +
      " remaining</p><div class=mode><small>Most valuable unit</small><h2>" +
      esc(a.mvp) +
      "</h2>" +
      esc(room.names[a.star]) +
      " · " +
      a.damage +
      " damage · " +
      a.kills +
      " KOs</div>" +
      standings(room.next) +
      '<div class="row wrap">' +
      btn("Awards", "awards()") +
      btn("Best moment", "cuts(true)") +
      btn("Highlights", "cuts()") +
      btn("Replay", "restart()") +
      btn("Series", "worldMap()") +
      btn("Lobby", "home()") +
      (room.next.done
        ? ""
        : btn(
            room.turn < room.latest ? "Latest round" : "Next round →",
            "nextRound()",
            "primary",
          )) +
      "</div>",
  );
}
function hud() {
  directShot();
  let count = [0, 0];
  film.frames[
    frame >= film.result.tick
      ? film.frames.length - 1
      : Math.min(film.frames.length - 1, Math.floor(frame / 2))
  ].forEach((v, i) => {
    if (v[2] > 0) count[film.all[i].i]++;
  });
  $("alive").textContent = count.join(" : ");
  $("seek").value = frame;
  $("time").textContent = (frame / 10).toFixed(1) + "s";
  $("toggle").textContent = playing ? "Pause" : "Play";
  let feed = film.events
    .filter((e) => e[0] <= frame && e[0] > frame - 36)
    .slice(-4)
    .map(
      ([, a, b]) =>
        "<div>" +
        esc(film.all[a]?.name || (a === -2 ? "Hazard" : "Fall")) +
        " › " +
        esc(film.all[b].name) +
        "</div>",
    )
    .join("");
  if (opts.feed !== feed) {
    $("feed").innerHTML = feed;
    opts.feed = feed;
  }
}
function animate(t) {
  requestAnimationFrame(animate);
  let dt = Math.max(0, Math.min(t - last, 250));
  last = t;
  if (document.hidden || (modal.open && !dirty)) return;
  if (phase === "play" && playing && !modal.open) {
    frame +=
      ((dt * speed) / 100) *
      (opts.camera === "Cinema" &&
      speed === 1 &&
      opts.shot &&
      Math.abs(frame - opts.shot.tick) < 4
        ? 0.38
        : 1);
    if (opts.queue && frame >= opts.stop) {
      playCut();
      return;
    }
    if (frame >= film.result.tick) results();
    dirty = true;
  }
  if (!dirty && (phase !== "home" || t - lastDraw < 45)) return;
  lastDraw = t;
  dirty = false;
  if (phase === "play") hud();
  draw(
    t,
    army,
    film,
    frame,
    phase === "deploy"
      ? {
          hover,
          reach: erasing ? 0 : spec(army, selected).range,
          ghost: erasing ? null : spec(army, selected),
          side: team,
          taken:
            hover &&
            army.list.some(
              (v) => v[1] === hover[0] * (team ? 1 : -1) && v[2] === hover[1],
            ),
          teams: teams
            ? teams.map((a, i) => ({ army: a, team: i }))
            : [{ army, team: room.side }],
        }
      : phase === "play"
        ? opts
        : {},
  );
}
window.onresize = () => (dirty = true);
canvas.oncontextmenu = (e) => e.preventDefault();
canvas.onpointerdown = (e) => {
  if (!["deploy", "play"].includes(phase)) return;
  canvas.setPointerCapture(e.pointerId);
  drag = { x: e.clientX, y: e.clientY, right: e.button === 2 };
  if (phase === "deploy") {
    push();
    painted = null;
    canvas.onpointermove(e);
  }
};
canvas.onpointermove = (e) => {
  if (phase === "deploy") {
    let pos = pick(e);
    hover =
      pos[0] * (team ? 1 : -1) >= 4 &&
      Math.abs(pos[0]) <= 14 &&
      Math.abs(pos[1]) <= 7
        ? pos
        : null;
    dirty = true;
    if (drag && hover && String(pos) !== painted) {
      painted = String(pos);
      place(...pos, drag.right);
    }
  } else if (phase === "play" && drag) {
    if (opts.camera !== "Free") freeView();
    orbit(e.clientX - drag.x, e.clientY - drag.y, e.shiftKey || drag.right);
    drag.x = e.clientX;
    drag.y = e.clientY;
    dirty = true;
  }
};
canvas.onlostpointercapture = () => (drag = null);
canvas.onpointerleave = () => {
  hover = null;
  dirty = true;
};
canvas.onwheel = (e) => {
  if (phase === "deploy" || phase === "play") {
    e.preventDefault();
    magnify(Math.exp(-e.deltaY * 0.001));
    dirty = true;
  }
};
window.onkeydown = (e) => {
  if (modal.open || /INPUT|SELECT/.test(e.target.tagName)) return;
  if (phase === "deploy" && e.ctrlKey && e.key === "z") {
    e.preventDefault();
    e.shiftKey ? redoArmy() : undoArmy();
  }
  if (phase === "play") {
    if (e.key === "," || e.key === ".") step(e.key === "," ? -1 : 1);
    if (e.code === "Space") {
      e.preventDefault();
      toggle();
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowRight")
      seekTo(frame + (e.key === "ArrowLeft" ? -30 : 30));
  }
};
let deep = /^#watch-([A-F0-9]{8})-(\d+)-(\d+)$/.exec(location.hash);
function visit() {
  if (!deep) return;
  let goTo = () => openRoom(deep[1], false, +deep[2]);
  if (!need(goTo)) goTo();
}
function cuts(single = false) {
  closeBox();
  $("camera").value = 1;
  setCamera();
  speed = 1;
  $("speed").value = 2;
  opts.queue = single ? [film.best] : [...film.cuts];
  playCut();
}
function playCut() {
  let c = opts.queue.shift();
  if (!c) {
    results();
    return;
  }
  frame = Math.max(0, c.tick - 14);
  opts.stop = Math.min(film.result.tick, c.tick + 13);
  playing = true;
  dirty = true;
}
function jump(t) {
  closeBox();
  seekTo(t);
}
function step(n) {
  seekTo((n < 0 ? Math.ceil(frame / 2) - 1 : Math.floor(frame / 2) + 1) * 2);
}
function desk() {
  playing = false;
  dirty = true;
  let a = film.all[opts.follow],
    id = a.id;
  const stamp = (t) => btn((t / 10).toFixed(1) + "s", "jump(" + t + ")");
  let rows =
    film.frames[Math.min(film.frames.length - 1, Math.floor(frame / 2))];
  let log = film.hits
    .filter(([, k, v]) => k === id || v === id)
    .map(([t, k, v, d]) => [
      t,
      (k === id ? "+" + d + " to " : "−" + d + " from ") +
        (film.all[k === id ? v : k]?.name || "the arena"),
    ]);
  for (let [t, k, v] of film.events)
    if (k === id || v === id)
      log.push([
        t,
        k === id
          ? "KO · " + film.all[v].name
          : "Eliminated by " + (film.all[k]?.name || "the arena"),
      ]);
  pop(
    "Replay studio",
    '<div class="row wrap">' +
      btn("★ Bookmark", "markTime()") +
      (room.solo ? "" : btn("Copy timestamp link", "shareTime()")) +
      btn("Highlights", "cuts()") +
      btn("Best moment", "cuts(true)") +
      "</div><p>" +
      opts.marks.map(stamp).join(" ") +
      '</p><div class="mode">' +
      select(
        "inspect",
        film.all.map(
          (u, j) => (u.i ? "Red " : "Blue ") + (j + 1) + " · " + u.name,
        ),
        id,
        "inspectUnit()",
      ) +
      " " +
      btn("Follow", "closeBox();followUnit()") +
      "<p>At " +
      (frame / 10).toFixed(1) +
      "s · " +
      (rows[id]?.[2] ?? "Off field") +
      " HP<br>Full battle · " +
      a.damage +
      " damage · " +
      a.kills +
      " KOs · " +
      (a.airMiles || 0).toFixed(1) +
      " m airborne</p></div><div class=history>" +
      log
        .sort((a, b) => a[0] - b[0])
        .map(([t, msg]) => "<div>" + stamp(t) + " " + esc(msg) + "</div>")
        .join("") +
      "</div>" +
      btn("Awards", "awards()"),
  );
}
function inspectUnit() {
  opts.follow = +$("inspect").value;
  $("follow").value = opts.follow;
  desk();
}
function markTime() {
  opts.marks = [...new Set([...opts.marks, Math.round(frame)])].slice(-20);
  if (!room.solo) local[opts.key] = JSON.stringify(opts.marks);
  desk();
}
async function shareTime() {
  await navigator.clipboard.writeText(
    location.origin +
      location.pathname +
      "#watch-" +
      room.code +
      "-" +
      room.turn +
      "-" +
      Math.round(frame),
  );
  notice("Link copied for your opponent. Sign in to open it.");
}
function awards() {
  pop(
    "Staff awards",
    film.awards
      .map(
        ([title, a]) =>
          '<div class="prize"><b>' +
          title +
          '</b><span class="' +
          (a.i ? "red" : "blue") +
          '">' +
          esc(a.name) +
          " #" +
          (a.id + 1) +
          "</span></div>",
      )
      .join("") +
      btn("Results", "results()") +
      " " +
      btn("Highlights", "cuts()", "primary"),
  );
}
function light() {
  opts.light = (opts.light + 1) % 3;
  $("light").textContent = ["Day", "Sunset", "Night"][opts.light];
  dirty = true;
}
function directShot() {
  let shot = film.cuts.find((c) => Math.abs(frame - c.tick) < 14);
  opts.shot = shot;
  let event =
    shot && frame >= shot.tick
      ? shot
      : film.show.findLast((c) => frame >= c.tick && frame - c.tick < 15);
  let line =
    frame < 15
      ? maps[room.state.map] +
        " · " +
        rules[film.rule] +
        (room.state.chaos ? " · CHAOS" : "")
      : event?.label || "";
  if (opts.line !== line) {
    $("callout").textContent = line;
    opts.line = line;
  }
}

Object.assign(window, {
  desk,
  inspectUnit,
  markTime,
  shareTime,
  step,
  light,
  cuts,
  jump,
  awards,
  closeBox,
  home,
  account,
  ladder,
  guide,
  joinBox,
  rooms,
  creator,
  preferences,
  qualityToggle,
  configure,
  createRoom,
  changeMode,
  openRoom,
  copyRoom,
  login,
  continueLogin,
  copyKey,
  logout,
  chooseFaction,
  formationChange,
  orderChange,
  undoArmy,
  redoArmy,
  eraseMode,
  toolsBox,
  switchFac,
  switchTeam,
  mirrorTeam,
  chooseUnit,
  autoFill,
  ordersBox,
  confirmBattle,
  turnGroup,
  mirrorGroup,
  gapGroup,
  copySquad,
  clearArmy,
  resetView,
  saveArmy,
  loadArmy,
  saveOrders,
  saveRecruit,
  worldMap,
  submitArmy,
  nextRound,
  results,
  restart,
  toggle,
  seekTo,
  setSpeed,
  setCamera,
  followUnit,
  bars,
  freeView,
});
home();
requestAnimationFrame(animate);
if (local.pdToken)
  db("getUser").then((v) => {
    me = v;
    if (phase === "home" && !modal.open) {
      home();
      visit();
    }
  });
else visit();
