import { portraits, turntable } from "./gallery.js";
import { previewMap } from "./view.js";
import { edge, depth } from "./engine.js";
import { permitted, decide, guides, terrainTips } from "./engine.js";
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
import {
  planView,
  draw,
  ground,
  orbit,
  magnify,
  reset,
  pick,
  low,
} from "./view.js";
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
  if (id >= 22) return terrainTips[id - 22];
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
  ...guides,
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
  canvas.style.cursor = "";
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
  ...stored("school", {}),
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
  low(quality || economy, economy);
  ui.innerHTML =
    "<header>" +
    logo() +
    "<div class=row>" +
    btn("Standings", "ladder()", "plain") +
    btn("How to play", "guide()", "plain") +
    btn(me ? esc(me.name) : "Sign in", "account()") +
    "</div></header><div class=splash><main><span class=kicker>1V1 &nbsp; / &nbsp; TACTICAL AUTO BATTLER</span><h1><span>Professional</span><em>Destructions</em></h1><p>Build your army in secret. Watch the clash unfold.</p><div class=launch>" +
    btn("Host a battle <span>→</span>", "configure(false)", "primary") +
    btn("Join a room", "joinBox()") +
    btn("Solo sandbox", "configure(true)") +
    btn("My battles <small>Resume or replay ↗</small>", "rooms()", "quiet") +
    "</div></main><div class=matchup><b>Principal</b><strong>VS</strong><b>Blink Imp</b></div></div><footer><div class=row>" +
    btn("School", "school()") +
    btn("Report", "archive()") +
    btn("Unit creator", "creator()") +
    btn("Settings", "preferences()") +
    '<a class=link href="./paintball.html">Play paintball ↗</a></div><span class=muted>Silent play &nbsp; · &nbsp; No planning timer</span></footer>';
}
function guide() {
  pop(
    "Your first battle",
    "<p>Try Chaos Mode for surprise events, or pick one modifier. Watch in Cinema for slow-motion close-ups. Use ‹ and › to step through the action, Studio to inspect or bookmark, and Highlights for the best moments.</p><div class=mode><b>1 &nbsp; Enter a room</b><p>Sign in with your paintball key or create a profile. Host a room and share its code privately. Either teacher can deploy first.</p><b>2 &nbsp; Build an army</b><p>Your half is highlighted by your team colour. Pick a faction, then click or drag to place a squad. Drag a placed unit in Single mode to move it. Right-click removes pieces. Use WASD to pan, R to rotate a formation and Roster to collapse the tray. The dotted line estimates the opening route. Try Auto-fill for a starter army.</p><b>3 &nbsp; Lock in</b><p>Each submission is final. Wait for confirmation before closing. The second submission triggers the battle. Open My battles anytime to watch it.</p></div><p>Hold position lasts 20 seconds. Guard stays near its starting point for 14 seconds. Command powers trigger at your chosen time. If time expires, surviving combat health breaks ties. Buildings other than keeps and recruitment halls need active fighters to stay in play.</p>" +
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
      "<div class=form><label>Frame limit" +
      select("fps", [24, 40, 60], [24, 40, 60].indexOf(cap), "graphics()") +
      "</label><label>Potato mode" +
      select("potato", ["Off", "On"], +economy, "graphics()") +
      "</label><label>Auto optimise" +
      select("auto", ["Off", "On"], +auto, "graphics()") +
      "</label></div>" +
      btn("Fullscreen", "document.documentElement.requestFullscreen()"),
  );
}
function qualityToggle() {
  quality = !quality;
  local.lowSim = quality;
  low(quality || economy, economy);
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
      ' </label></div><canvas id="terrainCard" width="720" height="258" aria-label="Arena preview"></canvas><div class=mode><b>' +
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
  if ($("terrainCard")) previewMap(s.map, $("terrainCard"));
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
      run: crypto.randomUUID(),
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
    accept(
      await db("host", {
        settings: { ...settings, large: true, tactics: true },
      }),
    );
  } finally {
    busy = false;
  }
}
function accept(r) {
  low(quality || economy, economy);
  room = r;
  subset = [];
  box = null;
  originCell = null;
  selecting = false;
  slowFrames = 0;
  if (r.state.phase) return prep();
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
  ground(
    r.state.map,
    "deploy",
    r.side,
    r.state.mode,
    r.state.large,
    [],
    [],
    r.state.tactics,
  );
  if (r.state.mode === 16) {
    selected = r.state.picks[team][0];
    fac = units[selected].f;
  }
  planner();
  if (r.state.mode === 16)
    notice(
      "Your picks · " +
        r.state.picks[team].map((n) => units[n].name).join(", ") +
        " · Open Find for your pool",
    );
  if (r.state.mode === 4 && r.state.garrisons[r.state.target])
    notice(
      "Defending garrison · " +
        r.state.garrisons[r.state.target].map((n) => units[n].name).join(", "),
    );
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
        if (
          (phase === "prep" && data.state.revision !== room.state.revision) ||
          data.result ||
          (data.locked[data.side] && phase === "deploy")
        ) {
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
    phase === "prep" ? 4000 : phase === "wait" ? 6000 : 13000,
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
  if (room.viewer) return "<b>Screening</b>";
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
  ground(
    room.state.map,
    "deploy",
    room.side,
    room.state.mode,
    room.state.large,
    [],
    [],
    room.state.tactics,
  );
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
let navigation = "";
function cameraPlan(action) {
  navigation =
    action === "pan" || action === "orbit"
      ? navigation === action
        ? ""
        : action
      : "";
  if (!navigation && !["orbit", "pan"].includes(action))
    planView(action === "side" ? (team ? "right" : "left") : action);
  canvas.style.cursor = navigation ? "grab" : "";
  const hint = document.querySelector(".float .status:last-child");
  if (hint)
    hint.textContent = navigation
      ? "Drag to " + navigation + " · Click again to place"
      : "Drag to place · Right-click to remove";
  hover = null;
  dirty = true;
  document
    .querySelectorAll(".views button")
    .forEach((el, i) =>
      el.classList.toggle(
        "active",
        ["reset", "top", "side", "orbit", "pan"][i] ===
          (navigation || action) &&
          (!["orbit", "pan"].includes(action) || !!navigation),
      ),
    );
}
function planner() {
  const sideView =
    document.querySelector(".views .active")?.textContent === "My side";
  navigation = "";
  canvas.style.cursor = "";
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
    btn("Inspect", "showModel()") +
    btn("Find", "catalogue()") +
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
    btn("Formation", "toolsBox()") +
    btn("Command", "commandPanel()") +
    "</div></div><div class=float><span class=status>" +
    maps[s.map] +
    " · " +
    (team ? "Deploy on red →" : "← Deploy on blue") +
    "</span>" +
    (mapNote(s.map)
      ? "<span class=status>" + mapNote(s.map)
      : "<span hidden>") +
    "</span><span class=status>Drag to place · Right-click to remove</span></div><div class=views><small>View</small>" +
    btn("3D", "cameraPlan('reset')", "active") +
    btn("Top", "cameraPlan('top')") +
    btn("My side", "cameraPlan('side')") +
    btn("Orbit", "cameraPlan('orbit')") +
    btn("Pan", "cameraPlan('pan')") +
    btn("Roster", "focusMode()") +
    "<small>Scroll to zoom</small></div><div class=dock><nav id=nav></nav><div id=cards class=cards></div><div class=action><div><span class=total id=budget></span><small id=count></small></div><p id=detail></p><div class=row>" +
    btn("Auto-fill", "autoFill()") +
    btn("Orders", "ordersBox()") +
    btn(
      room.solo ? "Start battle →" : "Lock in →",
      "confirmBattle()",
      "primary",
    ) +
    "</div></div></div>";
  cameraPlan(sideView ? "side" : "reset");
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
      ["Legends", 22],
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
  $("cards").classList.toggle("many", fac === 22 || fac === 21);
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
        (n < 0
          ? "<i class=glyph>" + glyph[u.r] + "</i>"
          : '<canvas class=portrait width=112 height=112 data-model="' +
            n +
            '"></canvas>') +
          "<span>" +
          esc(u.name) +
          "<small>" +
          u.trait +
          "</small><b>◆ " +
          u.cost +
          "</b></span>",
        "chooseUnit(" + n + ")",
        selected === n && !erasing ? "active" : "",
        !permitted(room.state, team, n),
      );
    })
    .join("");
  for (let el of $("cards").children)
    el.title =
      el.innerText +
      " · " +
      stats(spec(army, ids[[...$("cards").children].indexOf(el)]));
  portraits($("cards"), team);
  $("cards")
    .querySelector(".active")
    ?.scrollIntoView({ block: "nearest", inline: "nearest" });

  updateArmy();
}
function showModel() {
  const u = spec(army, selected);
  if (selected < 0)
    return notice("Custom units can be viewed on the battlefield.");
  pop(
    esc(u.name),
    '<canvas tabindex=0 aria-label="Rotate model" id=turntable width=720 height=720></canvas><small>Drag or use ← → to rotate</small><p>' +
      stats(u) +
      "</p><p>" +
      esc(tips[u.r] || u.trait) +
      "</p>",
  );
  turntable($("turntable"), selected, team);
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
  army.squads = army.list.map((v) => army.tags?.[v.slice(1, 3)] || 0);
  $("count").textContent =
    army.list.length +
    (s.rule === 11 && !team
      ? " / 1 giant"
      : s.rule === 9
        ? " / 96 pieces"
        : " / 96 pieces · " + funds(s, team) + " budget");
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
  if (room.state.mode === 16) {
    selected = room.state.picks[i][0];
    fac = units[selected].f;
  }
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
    !permitted(room.state, i, n) ||
    (room.state.mode === 14 && a.list.length && a.list[0][0] !== n) ||
    a.list.length >= (room.state.edition === 13 ? 96 : 80) ||
    x < 4 ||
    x > edge(room.state.map, room.state.large) ||
    Math.abs(z) > depth(room.state.large) ||
    ((room.state.mode === 2 ||
      room.state.mode === 6 ||
      (room.state.mode === 12 && !i)) &&
      x === edge(room.state.map, room.state.large) &&
      !z) ||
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
  if (
    x < 4 ||
    x > edge(room.state.map, room.state.large) ||
    Math.abs(z) > depth(room.state.large)
  )
    return;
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
  pool = pool.filter((n) => permitted(room.state, i, n));
  if (room.state.mode === 14)
    pool = [a.list[0]?.[0] ?? (i === team ? selected : 4)];
  let offset = (room.turn * 11 + i * 19 + room.state.map) % pool.length;
  for (let j = 0; j < 160; j++) {
    let n = pool[(j * 7 + offset) % pool.length];
    add(
      a,
      n,
      room.state.large
        ? 6 + (j % 9) + 9 * Math.floor(j / 135)
        : 5 + (j % 5) + Math.floor(j / 75) * 5,
      room.state.large
        ? ((j * 11 + Math.floor(j / 27)) % 27) - 13
        : ((j * 7 + Math.floor(j / 15)) % 15) - 7,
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
      "</p></div><p>Press R to rotate. Scroll to zoom. Select a unit and click Inspect. Ctrl+Z undoes the last stroke.</p>",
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
  if (![1, 3, 4].includes(room.state.mode)) army.perk = 0;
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
      ([1, 3, 4].includes(s.mode)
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
      Object.entries(traits13)
        .map(
          ([id, items]) =>
            "<label>" + id + select(id, items, u[id] || 0) + "</label>",
        )
        .join("") +
      "</div><div class=between><strong id=quote class=total></strong>" +
      btn("Save recruit", "saveRecruit()", "primary") +
      '</div><div class="row wrap">' +
      btn("Training", "trial()") +
      btn("Copy design", "shareUnit()") +
      select(
        "closet",
        ["Saved designs", ...stored("closet").map((u) => u.name)],
        0,
        "dress()",
      ) +
      '</div><div class=row><input id=blueprint placeholder="Paste design">' +
      btn("Import", "importUnit()") +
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
    ...Object.fromEntries(Object.keys(traits13).map((k) => [k, +$(k).value])),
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
  storeUnit(a);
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
      teams: [11, 16].includes(room.state.mode) ? null : room.teams,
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
  let points = [3, 4].includes(s.mode)
    ? [0, 1].map((i) => s.lands.filter((t) => t === i).length)
    : s.score;
  return (
    "<p>" +
    ([3, 4].includes(s.mode) ? "Districts" : "Wins") +
    " &nbsp; " +
    points.join(" – ") +
    (s.champion !== undefined
      ? s.champion < 0
        ? " · Championship drawn"
        : " · Champion " + esc(room.names[s.champion])
      : s.done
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
      (s.mode === 4 && s.target >= 0
        ? "District " +
          (s.target + 1) +
          " · " +
          (s.garrisons[s.target] || []).map((n) => units[n].name).join(", ")
        : "") +
      (s.mode === 4
        ? district(s, false)
        : s.mode === 3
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
            ([1, 3, 4].includes(s.mode)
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
      (!room.solo && !room.viewer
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
  room.next = advance(room.state, room.armies, film.result.winner, film.result);
  record();
  ground(
    room.state.map,
    "play",
    room.side,
    room.state.mode,
    room.state.large,
    [],
    [],
    room.state.tactics,
  );
  frame = 0;
  playing = true;
  last = performance.now();
  speed = 1;
  wake();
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
    (!room.solo && !room.viewer ? btn("Room chat", "social()") : "") +
    btn("Studio", "desk()") +
    btn("Highlights", "cuts()") +
    '<button id=light onclick="light()">Day</button>' +
    btn("Results →", "results()", "primary") +
    "</div></header><div id=legends></div><div id=callout></div><div class=score><span class=blue>" +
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
  if (room.viewer) {
    freeView();
    frame = Math.min(room.elapsed * 10, film.result.tick);
    playing = frame < film.result.tick;
  }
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
    a.winner < 0
      ? "Draw"
      : room.names[a.winner] === "You"
        ? "You win!"
        : esc(room.names[a.winner]) + " wins!",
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
      "<details class=breakdown><summary>Unit performance</summary><table><thead><tr><th>Unit</th><th>Damage</th><th>KOs</th><th>HP left</th></tr></thead><tbody>" +
      film.all
        .slice()
        .sort((a, b) => b.damage - a.damage)
        .map(
          (u) =>
            '<tr><td class="' +
            (u.i ? "red" : "blue") +
            '">' +
            esc(u.name) +
            "</td><td>" +
            Math.round(u.damage) +
            "</td><td>" +
            u.kills +
            "</td><td>" +
            Math.max(0, Math.round(u.hp)) +
            "</td></tr>",
        )
        .join("") +
      "</tbody></table></details>" +
      standings(room.next) +
      '<div class="row wrap">' +
      btn("Newspaper", "headline()") +
      btn("Awards", "awards()") +
      btn("Best moment", "cuts(true)") +
      btn("Highlights", "cuts()") +
      btn("Replay", "restart()") +
      btn("Series", "worldMap()") +
      btn("Lobby", "home()") +
      (room.viewer || room.next.done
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
  opts.duel = count[0] === 1 && count[1] === 1;
  if (opts.duel && opts.duelStart === undefined) opts.duelStart = frame;
  $("alive").textContent =
    room.state.mode === 5
      ? "Hill " +
        (film.timeline[Math.max(0, Math.floor(frame) - 1)] || [0, 0])
          .map((n) => (n / 10).toFixed(1))
          .join(" / ")
      : opts.duel
        ? "FINAL DUEL"
        : count.join(" : ");
  let rows =
    film.frames[Math.min(film.frames.length - 1, Math.floor(frame / 2))];
  if ($("legends") && opts.lastRows !== rows) {
    opts.lastRows = rows;
    $("legends").innerHTML = film.all
      .filter((a) => (a.boss || a.leader) && rows[a.id]?.[2])
      .slice(0, 4)
      .map(
        (a) =>
          '<div class="' +
          (a.i ? "red" : "blue") +
          '">' +
          esc(a.name) +
          '<progress max="' +
          a.max +
          '" value="' +
          rows[a.id][2] +
          '"></progress></div>',
      )
      .join("");
  }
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
let homePair = [2, 77];
function animate(t) {
  requestAnimationFrame(animate);
  let dt = Math.max(0, Math.min(t - last, 250));
  last = t;
  if (phase !== "deploy" || modal.open) keys.clear();
  if (keys.size && !drag) {
    const step = Math.min(dt, 42) * 0.47;
    orbit(
      (+keys.has("KeyA") - keys.has("KeyD")) * step,
      (+keys.has("KeyW") - keys.has("KeyS")) * step,
      true,
    );
    hover = null;
    dirty = true;
  }
  if (document.hidden || (modal.open && !dirty)) return;
  if (phase === "play" && playing && !modal.open) {
    frame +=
      ((dt * speed) / 100) *
      (opts.camera === "Cinema" &&
      speed === 1 &&
      ((opts.shot && Math.abs(frame - opts.shot.tick) < 4) ||
        (opts.duel && frame >= opts.duelStart && frame - opts.duelStart < 4))
        ? 0.38
        : 1);
    if (opts.queue && frame >= opts.stop) {
      playCut();
      return;
    }
    if (frame >= film.result.tick) results();
    dirty = true;
  }
  if (phase === "play" && playing && t - lastDraw < 1000 / cap) return;
  if (phase === "play" && playing && auto && !economy) {
    slowFrames = Math.max(0, slowFrames + (dt > 57 ? 2 : -0.1));
    if (slowFrames >= 16 && !opts.reduced) {
      low(true, false);
      opts.reduced = 1;
    }
    if (slowFrames >= 38 && opts.reduced === 1) {
      low(true, true);
      opts.reduced = 2;
    }
    if (slowFrames === 0 && opts.reduced) {
      low(quality, false);
      opts.reduced = 0;
    }
  }
  if (!dirty && (phase !== "home" || t - lastDraw < 45)) return;
  lastDraw = t;
  dirty = false;

  if (phase === "play") hud();
  if (phase === "home") {
    let j = Math.floor(t / 10000) % 4;
    let pair = [
      [2, 77],
      [39, 27],
      [43, 46],
      [44, 95],
    ][j];
    document.querySelectorAll(".matchup b").forEach((el, i) => {
      const name = units[pair[i]].name;
      if (el.textContent !== name) el.textContent = name;
    });
    homePair = pair;
  }
  draw(
    t,
    army,
    film,
    frame,
    phase === "deploy"
      ? {
          hover,
          box,
          order: drag?.unit?.[3] ?? order,
          reach: erasing ? 0 : spec(army, drag?.unit?.[0] ?? selected).range,
          ghost: erasing ? null : spec(army, drag?.unit?.[0] ?? selected),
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
        : { homePair },
  );
}
window.onresize = () => (dirty = true);
canvas.oncontextmenu = (e) => e.preventDefault();
canvas.onpointerdown = (e) => {
  if (!["deploy", "play"].includes(phase)) return;
  canvas.setPointerCapture(e.pointerId);
  drag = { x: e.clientX, y: e.clientY, right: e.button === 2 };
  if (phase === "deploy") {
    if (navigation || e.altKey || e.button === 1) {
      drag.nav = e.shiftKey || navigation === "pan" ? "pan" : "orbit";
      hover = null;
      return;
    }
    if (selecting || e.shiftKey) {
      originCell = pick(e);
      box = [originCell, originCell];
      return;
    }
    const [x, z] = pick(e);
    if (!erasing && !drag.right && form === 0) {
      const row = army.list.find(
        (v) => v[1] === x * (team ? 1 : -1) && v[2] === z,
      );
      if (row) {
        drag.unit = row;
        return;
      }
    }
    push();
    painted = null;
    canvas.onpointermove(e);
  }
};
canvas.onpointermove = (e) => {
  if (phase === "deploy") {
    if (drag?.nav) {
      orbit(e.clientX - drag.x, e.clientY - drag.y, drag.nav === "pan");
      drag.x = e.clientX;
      drag.y = e.clientY;
      dirty = true;
      return;
    }
    if (navigation) return;
    let pos = pick(e);
    if (originCell) {
      box = [originCell, pos];
      dirty = true;
      return;
    }
    hover =
      pos[0] * (team ? 1 : -1) >= 4 &&
      Math.abs(pos[0]) <= edge(room.state.map, room.state.large) &&
      Math.abs(pos[1]) <= depth(room.state.large)
        ? pos
        : null;
    dirty = true;
    if (drag?.unit) return;
    if (drag && hover && String(pos) !== painted) {
      if (painted && form === 0) {
        let [x, z] = painted.split(",").map(Number),
          dx = pos[0] - x,
          dz = pos[1] - z,
          d = Math.max(Math.abs(dx), Math.abs(dz));
        for (let j = 1; j < d; j++)
          place(
            Math.round(x + (j * dx) / d),
            Math.round(z + (j * dz) / d),
            drag.right,
          );
      }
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
canvas.onpointerup = (e) => {
  if (!drag?.unit || phase !== "deploy") return;
  const v = drag.unit,
    [X, z] = pick(e),
    x = X * (team ? 1 : -1);
  if (v[1] === x && v[2] === z) return;
  if (
    !army.list.includes(v) ||
    x < 4 ||
    x > edge(room.state.map, room.state.large) ||
    Math.abs(z) > depth(room.state.large)
  )
    return;
  if (
    army.list.some((r) => r[1] === x && r[2] === z) ||
    (([2, 6].includes(room.state.mode) || (room.state.mode === 12 && !team)) &&
      x === edge(room.state.map, room.state.large) &&
      !z)
  )
    return notice("That square is occupied");
  push();
  const old = v.slice(1, 3);
  army.tags ??= {};
  let tag = army.tags[old];
  delete army.tags[old];
  v[1] = x;
  v[2] = z;
  army.tags[[x, z]] = tag || 0;
  updateArmy();
};
canvas.onlostpointercapture = () => {
  drag = null;
  if (!originCell) return;
  let [[x, z], [X, Z]] = box;
  originCell = box = null;
  selecting = false;
  dirty = true;
  subset = army.list.filter(
    ([, a, b]) =>
      (a * (team ? 1 : -1) - x) * (a * (team ? 1 : -1) - X) <= 0 &&
      (b - z) * (b - Z) <= 0,
  );
  if (subset.length) squadMenu();
  else notice("No units selected");
};
canvas.onpointerleave = () => {
  hover = null;
  dirty = true;
};
canvas.onwheel = (e) => {
  if (phase === "deploy" || phase === "play") {
    e.preventDefault();
    hover = null;
    magnify(Math.exp(-e.deltaY * 0.001));
    dirty = true;
  }
};
const keys = new Set();
window.addEventListener("keyup", (e) => keys.delete(e.code));
window.addEventListener("blur", () => keys.clear());
let hideTimer;
function wake() {
  document.body.classList.remove("watching");
  clearTimeout(hideTimer);
  if (phase === "play")
    hideTimer = setTimeout(() => {
      if (phase === "play" && playing && !modal.open)
        document.body.classList.add("watching");
    }, 3600);
}
window.addEventListener("pointermove", wake);
window.addEventListener("pointerdown", wake);
window.onkeydown = (e) => {
  wake();
  if (modal.open || /INPUT|SELECT/.test(e.target.tagName)) return;
  if (phase === "deploy" && !e.ctrlKey && !e.altKey && !e.metaKey) {
    if (["KeyW", "KeyA", "KeyS", "KeyD"].includes(e.code)) keys.add(e.code);
    if (e.code === "KeyR" && !e.repeat) turnGroup();
    if (e.code === "Escape") cameraPlan("reset");
  }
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
  let m = /^#screen-([a-f0-9-]{36})$/.exec(location.hash);
  if (m) {
    let enter = () => db("spectate", { invite: m[1] }).then(accept);
    if (!need(enter)) enter();
    return;
  }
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
      (room.solo || room.viewer
        ? ""
        : btn("Copy timestamp link", "shareTime()")) +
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
      " HP<br>" +
      esc(a.title || a.name) +
      " · " +
      (["Independent", "Flanker", "Protector", "Tactician"][a.mind] ||
        "Independent") +
      " · " +
      (a.veteran || 0) +
      " survival streak<br>Full battle · " +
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

let selecting = false,
  originCell = null,
  box = null,
  subset = [],
  cap = +local.rate || 40,
  economy = local.potato === "1",
  auto = local.optimise !== "0",
  slowFrames = 0;
const stored = (name, fallback = []) =>
  JSON.parse(local[key(name)] || JSON.stringify(fallback));
const save = (name, obj) => (local[key(name)] = JSON.stringify(obj));
function district(s, active) {
  return (
    "<div class=district>" +
    s.lands
      .map((n, j) =>
        btn(
          j + 1 + "<small>" + ["Lab", "Gym", "Cafe"][j % 3] + "</small>",
          "act(" + j + ")",
          "own" + n + (s.target === j ? " chosen" : ""),
          !active || s.actor === n,
        ),
      )
      .join("") +
    "</div>"
  );
}
function prep() {
  const s = room.state,
    active = room.solo || room.side === s.actor;
  go("prep");
  ground(s.map, "home");
  let msg =
    s.phase === "attack"
      ? "Choose a district"
      : s.phase === "draft"
        ? "Draft a recruit"
        : "Staff auction";
  let body =
    s.phase === "attack"
      ? district(s, active) +
        "<p>Captures earn 80 per lab, 55 per gym and 35 per cafe each round. Every ten minutes adds bank credits. Captured districts keep your first four standard fighters as permanent defenders. Lab, gym and cafe payouts stack.</p>" +
        btn(
          "Day two championship",
          "act(54)",
          "primary",
          !active || Date.now() - s.started < 86400000,
        )
      : s.phase === "draft"
        ? "<div class=lots>" +
          s.pool
            .map((n) =>
              btn(
                esc(units[n].name) + " · " + units[n].cost,
                "act(" + n + ")",
                "",
                !active,
              ),
            )
            .join("") +
          "</div>"
        : "<h2>" +
          units[s.pool[s.lot]].name +
          "</h2><p>" +
          tricks[s.pool[s.lot] - 90] +
          " · Lot " +
          (s.lot + 1) +
          " of 4 · Current bid " +
          s.offer +
          "</p>" +
          btn("Bid " + (s.offer + 50), "act(1)", "primary", !active) +
          " " +
          btn("Pass", "act(0)", "", !active) +
          "<p>Bids buy exclusive recruitment rights. Deployment costs still apply. Unaffordable lots can be skipped.</p>";
  ui.innerHTML =
    "<header>" +
    btn("Lobby", "home()") +
    roomID() +
    (room.solo ? "" : btn("Refresh", "refreshPrep()")) +
    "</header><main class=board><small>" +
    modes[s.mode] +
    " / Round " +
    room.turn +
    "</small><h2>" +
    msg +
    '</h2><p class="' +
    (s.actor ? "red" : "blue") +
    '">' +
    (s.actor ? "Red" : "Blue") +
    " to choose · " +
    (active ? "Your turn" : "Waiting for rival") +
    "</p>" +
    body +
    [0, 1]
      .map(
        (i) =>
          '<p class="' +
          (i ? "red" : "blue") +
          '">' +
          esc(room.names[i] || "Open seat") +
          " · " +
          funds(s, i) +
          " credits · " +
          s.picks[i].map((n) => units[n].name).join(" / ") +
          "</p>",
      )
      .join("") +
    "</main>";
  if (!room.solo) poll();
}
function refreshPrep() {
  openRoom(room.code);
}
async function act(choice) {
  if (busy || phase !== "prep") return;
  let r = room;
  busy = true;
  try {
    if (r.solo) {
      r.state = decide(r.state, r.state.actor, choice);
      accept(r);
    } else {
      let changed = await db("decide", {
        code: r.code,
        turn: r.turn,
        choice,
        revision: r.state.revision,
      });
      if (room?.code === r.code && phase === "prep") accept(changed);
    }
  } finally {
    busy = false;
  }
}
function catalogue() {
  pop(
    "Recruitment",
    '<div class=row><input id=query placeholder="Find a unit or faction" oninput="filterUnits()">' +
      btn("★ Favourites", "filterUnits(true)") +
      "</div><p id=summary></p><div class=lots id=lots></div>",
  );
  filterUnits();
  $("query").focus();
}
function filterUnits(only = false) {
  let f = stored("stars"),
    q = $("query").value.toLowerCase();
  let types = army.list.map((v) => spec(army, v[0])),
    r = types.filter((u) => u.range >= 3).length,
    h = types.filter((u) => u.r === 3).length;
  $("summary").textContent =
    types.length +
    " deployed · " +
    r +
    " ranged · " +
    h +
    " healers · " +
    (!types.length
      ? "Try a balanced line"
      : !r
        ? "Add range"
        : !h
          ? "No healing support"
          : r > types.length * 0.7
            ? "Add a front line"
            : "Mixed formation");
  $("lots").innerHTML = units
    .map((u, n) =>
      permitted(room.state, team, n) &&
      (!only || f.includes(n)) &&
      (u.name + " " + factions[u.f] + " " + u.trait).toLowerCase().includes(q)
        ? "<div class=row>" +
          btn(f.includes(n) ? "★" : "☆", "starUnit(" + n + ")") +
          btn(
            u.name +
              " · " +
              u.cost +
              "<small>" +
              u.trait +
              " · " +
              u.speed +
              " speed · " +
              u.range +
              " reach</small>",
            "recruit(" + n + ")",
          ) +
          "</div>"
        : "",
    )
    .join("");
}
function starUnit(n) {
  let f = stored("stars");
  save("stars", f.includes(n) ? f.filter((v) => v !== n) : [...f, n]);
  filterUnits();
}
function recruit(n) {
  fac = units[n].f;
  closeBox();
  chooseUnit(n);
}
function selectBox() {
  closeBox();
  selecting = !selecting;
  subset = [];
  box = null;
  dirty = true;
  notice(selecting ? "Drag a box around your squad" : "Placement active");
}
function squadMenu() {
  subset = subset.filter((v) => army.list.includes(v));
  if (!subset.length) subset = army.list.slice();
  if (!subset.length) return notice("Place a squad first");
  pop(
    "Squad · " + subset.length,
    "<div class=form><label>Orders" +
      select("orders2", orders, subset[0][3]) +
      "</label><label>Marker" +
      select(
        "colour",
        ["Team", "Gold", "Mint", "Violet"],
        army.tags?.[subset[0].slice(1, 3)] || 0,
      ) +
      '</label></div><div class="row wrap">' +
      btn("Apply", "editSquad(0)", "primary") +
      btn("Rotate", "editSquad(1)") +
      btn("Duplicate", "editSquad(2)") +
      btn("Remove", "editSquad(3)") +
      "</div>",
  );
}
function editSquad(op) {
  let coords = subset.map((v) => v.slice(1, 3)),
    min = (i) => Math.min(...coords.map((c) => c[i])),
    max = (i) => Math.max(...coords.map((c) => c[i]));
  if (op === 2) {
    clip = subset.map(([n, x, z, o]) => [x - min(0), z - min(1), n, o]);
    form = 5;
    $("formation").value = 5;
    closeBox();
    notice("Click a free space to paste");
    return;
  }
  let rotated = coords.map(([x, z]) => [
    min(0) + max(1) - z,
    min(1) + x - min(0),
  ]);
  if (
    op === 1 &&
    rotated.some(
      ([x, z]) =>
        x > edge(room.state.map, room.state.large) ||
        z > depth(room.state.large) ||
        (room.state.mode === 2 &&
          x === edge(room.state.map, room.state.large) &&
          !z) ||
        army.list.some((v) => !subset.includes(v) && v[1] === x && v[2] === z),
    )
  )
    return notice("No room to rotate here");
  push();
  army.tags ??= {};
  let colors = coords.map((c) => army.tags[c] || 0);
  coords.forEach((c) => delete army.tags[c]);
  subset.forEach((v, j) => {
    if (op === 1) [v[1], v[2]] = rotated[j];
    if (!op) v[3] = +$("orders2").value;
    if (op !== 3)
      army.tags[v.slice(1, 3)] = op ? colors[j] : +$("colour").value;
  });
  if (op === 3) army.list = army.list.filter((v) => !subset.includes(v));
  subset = [];
  closeBox();
  updateArmy();
}
function library() {
  let presets = stored("presets");
  pop(
    "Formation library",
    '<div class=row><input id=preset placeholder="Name your formation" maxlength=40>' +
      btn("Save", "keepArmy()", "primary") +
      "</div><p>Presets stay in this browser. Online formations can also be recalled from earlier rounds.</p>" +
      (!room.solo && room.turn > 1
        ? btn("Recall previous defence", "recall()")
        : "") +
      "<div class=lots>" +
      presets
        .map(([title, a], j) =>
          btn(esc(title) + " · " + a.list.length, "restore(" + j + ")"),
        )
        .join("") +
      "</div>",
  );
}
function keepArmy() {
  let title = $("preset").value.trim();
  if (!title) return notice("Choose a name");
  save("presets", [
    [title, army],
    ...stored("presets").filter((v) => v[0] !== title),
  ]);
  library();
}
function restore(j) {
  push();
  setArmy(stored("presets")[j][1]);
  if (!room.state.manual) army.power = 0;
  if (![1, 3, 4].includes(room.state.mode)) army.perk = 0;
  cards();
  closeBox();
}
async function recall() {
  let r = await db("get", { code: room.code, turn: room.turn - 1 }),
    a = r.armies[team];
  if (!a) return notice("No previous army");
  push();
  army.list = a.list;
  army.custom = a.custom || army.custom;
  army.tags = Object.fromEntries(
    a.list.map((v, j) => [v.slice(1, 3), a.squads?.[j] || 0]),
  );
  cards();
  closeBox();
}
function commandPanel() {
  pop(
    "Command centre",
    "<div class=lots>" +
      btn("Select squad", "selectBox()") +
      btn("Edit entire army", "subsetAll()") +
      btn("Formation library", "library()") +
      btn("School identity", "school()") +
      btn(
        "Full screen",
        "document.documentElement.requestFullscreen();closeBox()",
      ) +
      btn("Focus view", "focusMode()") +
      btn("Careers", "careers()") +
      btn("Formation tools", "toolsBox()") +
      "</div><p>Drag to draw troops. Shift-drag selects a rectangle. Use two fingers to zoom, or right-click to erase.</p>",
  );
}
function focusMode() {
  document.body.classList.toggle("focus");
  closeBox();
  dirty = true;
}
function subsetAll() {
  subset = [];
  squadMenu();
}
function school() {
  let a = phase === "deploy" ? army : stored("school", {});
  pop(
    "Your school",
    '<div class=form><label>School name<input maxlength=24 id=schoolName value="' +
      esc(a.school || "") +
      '"></label><label>Crest' +
      select("crest", badges, Math.max(0, badges.indexOf(a.logo))) +
      '</label></div><label>Match message<input id=quip maxlength=90 value="' +
      esc(a.taunt || "") +
      '"></label><p>Your opponent sees this after both armies lock in.</p>' +
      btn("Save school", "setSchool()", "primary"),
  );
}
const badges = ["🦉", "🐓", "🐉", "🏫", "🍎", "🐨", "⚡", "🦆"];
function setSchool() {
  let a = {
    school: $("schoolName").value.trim(),
    logo: badges[+$("crest").value],
    taunt: $("quip").value,
  };
  save("school", a);
  if (phase === "deploy") {
    Object.assign(army, a);
    updateArmy();
  }
  closeBox();
}
function careers() {
  let s = room.next || room.state;
  if (!s.careers) return notice("Start a new series for careers");
  pop(
    "Hall of fame",
    [0, 1]
      .map((i) => {
        let all = Object.values(s.careers[i]).sort((a, b) => b.kos - a.kos);
        return (
          '<h3 class="' +
          (i ? "red" : "blue") +
          '">' +
          esc(room.names[i] || "Open seat") +
          "</h3>" +
          all
            .slice(0, 12)
            .map(
              (a) =>
                "<p>" +
                esc(a.name) +
                " · " +
                a.kos +
                " KOs · " +
                a.played +
                " matches · " +
                (a.alive >= 3 ? "Legend" : a.alive ? "Veteran" : "Rookie") +
                (a.rival ? " · Rival " + esc(a.rival) : "") +
                "</p>",
            )
            .join("") +
          "<small>Memorial wall</small><p>" +
          all
            .filter((a) => a.deaths)
            .slice(0, 10)
            .map((a) => esc(a.name) + " ×" + a.deaths)
            .join(", ") +
          "</p>"
        );
      })
      .join(""),
  );
}
function headline() {
  let r = film.result;
  const names = room.armies.map((a, i) =>
    esc((a.logo || "") + " " + (a.school || room.names[i])),
  );
  pop(
    "The Staffroom Times",
    "<div class=paper><small>Sport / Round " +
      room.turn +
      " · " +
      maps[room.state.map] +
      "</small><h2>" +
      (r.winner < 0
        ? "Staff meeting ends in stalemate"
        : names[r.winner] + " claims victory") +
      "</h2><p>" +
      esc(r.mvp) +
      " earned employee of the match with " +
      r.damage +
      " damage. " +
      r.fallen +
      " absences have been referred to administration.</p>" +
      names
        .map(
          (n, i) =>
            "<p><b>" +
            n +
            "</b> · " +
            cost(room.armies[i]) +
            " credits · " +
            (i === r.winner
              ? "A+"
              : r.winner < 0
                ? "B"
                : "Requires improvement") +
            "<br>" +
            esc(room.armies[i].taunt || "No comment.") +
            "</p>",
        )
        .join("") +
      "</div>" +
      standings(room.next) +
      btn("Careers", "careers()") +
      " " +
      btn("Results", "results()"),
  );
}
function archive() {
  let matches = stored("records"),
    day = new Date().toLocaleDateString(),
    today = matches.filter((m) => m.day === day),
    won = today.filter((m) => m.win).length;
  pop(
    "School report",
    "<small>" +
      esc(day) +
      "</small><h2>" +
      won +
      " wins from " +
      today.length +
      " matches</h2><p>Daily challenge · Win with at least one " +
      factions[new Date().getDate() % 15] +
      " unit. " +
      (today.some((m) => m.challenge) ? "✓ Complete" : "In progress") +
      "</p><div class=mode>Achievements · " +
      [
        matches.length && "First bell",
        matches.some((m) => m.win) && "First win",
        matches.some((m) => m.sweep) && "Clean sweep",
        matches.length >= 10 && "Perfect attendance",
      ]
        .filter(Boolean)
        .join(" · ") +
      "</div><p>Head to head on this browser</p>" +
      [...new Set(matches.map((m) => m.rival))]
        .map(
          (n) =>
            "<p>" +
            esc(n) +
            " · " +
            matches.filter((m) => m.rival === n && m.win).length +
            " W / " +
            matches.filter((m) => m.rival === n && !m.win && !m.draw).length +
            " L</p>",
        )
        .join("") +
      matches
        .slice(0, 40)
        .map(
          (m) =>
            "<div class=prize>" +
            esc(m.day + " · " + m.rival) +
            "<b>" +
            (m.win ? "W" : m.draw ? "D" : "L") +
            " · " +
            esc(m.map) +
            "</b></div>",
        )
        .join(""),
  );
}
function record() {
  if (room.viewer) return;
  let matches = stored("records"),
    id = (room.solo ? room.run : room.code) + "-" + room.turn;
  if (matches.some((m) => m.id === id)) return;
  let i = room.side,
    a = room.armies[i],
    win = film.result.winner === i,
    d = new Date();
  save("records", [
    {
      id,
      win,
      draw: film.result.winner < 0,
      day: d.toLocaleDateString(),
      challenge:
        win && a.list.some((v) => spec(a, v[0]).f === d.getDate() % 15),
      sweep: win && film.result.alive[i] >= a.list.length,
      rival: room.names[1 - i],
      map: maps[room.state.map],
    },
    ...matches,
  ]);
}
function social() {
  pop(
    "Match room",
    "<p>" +
      [0, 1]
        .map(
          (i) =>
            esc(room.names[i]) +
            " · " +
            esc(room.reactions?.[i] || "No reaction"),
        )
        .join("<br>") +
      '</p><div class="row wrap">' +
      ["😂", "👏", "🤯", "Rematch!"]
        .map((v, i) => btn(v, "react(" + i + ")"))
        .join("") +
      btn("Refresh", "react(-1)") +
      "</div><p>Start a synchronised replay. Anyone signed in with your invite can view both armies and match messages for 15 minutes.</p>" +
      btn("Start screening and copy link", "screening()", "primary"),
  );
}
async function react(i) {
  let r = await db(i < 0 ? "get" : "react", {
    code: room.code,
    turn: room.turn,
    reaction: ["😂", "👏", "🤯", "Rematch!"][i],
  });
  room.reactions = r.reactions;
  social();
}
async function screening() {
  let r = await db("screen", { code: room.code, turn: room.turn });
  await navigator.clipboard.writeText(
    location.origin + location.pathname + "#screen-" + r.invite,
  );
  freeView();
  $("speed").value = 2;
  speed = 1;
  restart();
  notice("Invite copied · 15 minutes");
}
const traits13 = {
  tint: ["Team", "Sunset", "Lime", "Purple"],
  hair: ["Plain", "Spikes", "Bun", "Fringe"],
  eyes: ["Plain", "Glasses", "Visor", "Monocle"],
  gear: ["Basic", "Cape", "Backpack", "Headphones"],
  build: ["Regular", "Tall", "Stocky", "Big head"],
  gait: ["Walk", "Skip", "Waddle", "Glide"],
  mind: ["Adaptive", "Flanker", "Protector", "Tactician"],
  gift: ["None", "Shield", "Sprint", "Heal"],
  bonus: ["None", "Slow", "Stun", "Launch"],
};
async function shareUnit() {
  await navigator.clipboard.writeText(JSON.stringify(readUnit()));
  notice("Design copied. Paste it into Import on another laptop.");
}
function importUnit() {
  try {
    let a = custom(JSON.parse($("blueprint").value));
    storeUnit(a);
    creator();
  } catch {
    notice("Paste a valid design");
  }
}
function storeUnit(a) {
  save("custom", a);
  save("closet", [a, ...stored("closet").filter((v) => v.name !== a.name)]);
  if (phase === "deploy") {
    push();
    army.custom = a;
    switchFac(16);
  }
}
function dress() {
  let a = stored("closet")[+$("closet").value - 1];
  if (a) {
    storeUnit(a);
    creator();
  }
}
function trial() {
  let u = readUnit();
  custom(u);
  storeUnit(u);
  if (phase === "deploy") {
    notice("Saved. Use Training in the lobby creator to keep this formation.");
    return;
  }
  let a = fresh(),
    b = fresh();
  a.list = [[-1, 5, 0, 0]];
  b.list = [
    [4, 5, 0, 0],
    [1, 7, 2, 0],
  ];
  accept({
    solo: true,
    run: crypto.randomUUID(),
    state: state(0, 7, 5000),
    turn: 1,
    latest: 1,
    code: "SOLO",
    names: ["Training", "Practice"],
    side: 0,
    teams: [a, b],
    locked: [false, false],
    armies: [null, null],
  });
  confirmBattle();
}
function graphics() {
  local.rate = cap =
    +$("fps").value === 0 ? 24 : +$("fps").value === 1 ? 40 : 60;
  local.potato = +$("potato").value;
  economy = local.potato === "1";
  local.optimise = +$("auto").value;
  auto = local.optimise !== "0";
  low(quality || economy, economy);
  dirty = true;
}

Object.assign(window, {
  cameraPlan,
  showModel,
  act,
  refreshPrep,
  catalogue,
  filterUnits,
  starUnit,
  recruit,
  commandPanel,
  selectBox,
  subsetAll,
  editSquad,
  library,
  restore,
  keepArmy,
  recall,
  focusMode,
  school,
  setSchool,
  careers,
  archive,
  headline,
  social,
  react,
  screening,
  shareUnit,
  importUnit,
  dress,
  trial,
  graphics,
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
