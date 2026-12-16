# Professional Destructions

[Play on GitHub Pages](https://jakehoogwerf.github.io/pvspaintball/)

## School Wars and the command centre

Choose School Wars for a persistent online series. Blue and Red alternate choosing one of 54 districts. Captures add bank income and leave up to four standard defenders. Orders lets you invest in team upgrades. Income accrues in ten-minute steps and is credited when the next district is chosen. After 24 hours either side on its turn can choose a championship instead. A school that reaches 48 districts wins early. Solo uses the same rules for one browser session.

Draft and Auction have an asynchronous pick phase. Check My battles to resume. Battle Royale uses two roaming computer patrols while keeping the two player seats. The 12 campus arenas have wider deployment areas and support up to 96 pieces per side, as do the original arenas in new rooms. The original arenas retain their original dimensions.

Use Find to search and favourite units. Shift-drag a rectangle, or use Command then Select squad to set colours, orders, rotate, or duplicate the selection. Command also opens saved formations and school identity. Training in the lobby creator runs a solo match. Copy design shares a design as text. A formation uses one custom design at a time.

Careers track the unit type and its position among copies of that type within the series. Report tracks viewed battles, challenges and achievements on this browser. School messages are visible after resolution. Room chat offers reactions and a 15-minute screening link for signed-in spectators. Shared screenings open at the elapsed playback time and allow independent playback controls.

Apply wars/schools.sql after wars/schema.sql. Publish the matching engine with the pd-battles function before deploying the browser bundle. Run node wars/school.test.js for modes, state transitions and a 192-unit simulation.

A silent 3D auto battler for two teachers. Use Chrome or Edge with WebGL 2. Try **Solo sandbox** without a login, or sign in with your existing paintball recovery key. Save your private key when registering. Share only the eight-character room code.

1. Choose **Host a battle**, then send the room code to your opponent. They select **Join a room**.
2. Pick units and formations. Click or drag on your colour to place, right-click to erase, or try **Auto-fill**. The planning grid is flat for visibility. Set timed powers in **Orders**.
3. Lock in and wait for confirmation. The other player can submit later. Open **My battles** to watch the result, review earlier rounds or continue the series.
4. Drag to orbit in Free camera, Shift-drag to pan and scroll to zoom. Space pauses and the arrow keys skip three seconds.

Skirmish and Siege support rematches. League is first to three wins. Conquest assigns the next contested district automatically. Own 13 of 24 districts or lead after 24 rounds. Online results and campaigns persist in Supabase. Drafts, saved squads and your custom recruit are local to this browser. Solo series end when you leave.
## Cinema and Chaos Mode

Choose one modifier at room creation and optionally enable Chaos Mode. A random seed stored in the room keeps the surprises consistent for both teachers. Blue deploys a single mobile unit in One giant vs army. Unlimited budget keeps the 80-piece limit. Standard rules leave random events off. Existing campaigns keep their previous simulation rules.

Watch in Cinema for automatic camera moves and slow motion at 1×. Click the lighting button to cycle day, sunset and night. Comma and period step through recorded frames. Studio pauses the match to inspect unit history, bookmark a moment or copy a link for the other signed-in player. Online bookmarks stay in this browser. Solo bookmarks last for the current replay. Highlights plays up to five short clips in the game. Awards and Best moment are on the results screen.

New Staffroom recruits include the Substitute Teacher, Kindergarten Teacher, IT Technician, Deputy Principal, Canteen Lady, Librarian and Union Rep. Terrain damage depends on where units fall. Bridges retain at least one crossing. Laptop mode skips dynamic shadows and extra scenery.

Run node wars/chaos.test.js to compare 104 replay and server simulations.


## Sandbox update · Warband and Science Fair

**Solo sandbox** now works like a proper battle sandbox. Use the Blue / Red switch to place both armies yourself, or leave Red empty and Coach Byte fills it. Copy blue → red sets up a mirror match. Armies carry over between sandbox rounds.

Eight new units bring six new behaviours:

| Unit | Faction | Behaviour |
| --- | --- | --- |
| Ninja | Warband | Leaps onto back-line enemies 2.5–7 m away and slams on landing |
| Berserker | Warband | Spins to hit every enemy within reach |
| Jousting Knight | Warband | Charges from range, trampling and launching targets |
| Trebuchet | Warband | Lobs slow area shells from 10 m |
| Volcano Kid | Science Fair | Sprints in and explodes |
| Tesla Teacher | Science Fair | Zaps a target and chains to two more |
| Ride-on Mower | Science Fair | Charges and tramples |
| Balloon Launcher | Science Fair | Lobs water balloons from 10 m |

Replays have a new animation rig. Units face where they are heading, run with arm swing, swing their weapons, get knocked into the air, ragdoll when they fall and stay on the field as bodies. Explosions, lightning, leap slams and charges have their own effects and shake the camera.

### Mythic, Playground and hazard maps

| Unit | Faction | Special power |
| --- | --- | --- |
| Frost Witch | Mythic | Ice bolts slow targets for 4.5 s |
| Bubble Monk | Mythic | Shields up to three nearby allies |
| Blink Imp | Mythic | Teleports behind the frailest enemy, backstabs, then vanishes briefly |
| Stone Giant | Mythic | Ground stomp knocks back and stuns |
| Yo-yo Kid | Playground | Yanks enemies towards your lines |
| Sugar Rush Kid | Playground | Rages below half health |
| Stink Bomber | Playground | Leaves poison clouds |
| Hall Monitor | Playground | Whistle stuns groups of enemies |

Seven new maps change how battles play out: **Frozen Lake** (slippery ice), **Lava Crater** (burning pools), **Muddy Oval** (slowing mud and rain), **Cliffside Bridge** (bottomless drops and gusting wind), **Thunder Plains** (telegraphed lightning strikes), **Jungle Ruins** (pillars, mud and high ground) and **Moon Base** (low gravity sends everything flying). Each has its own sky, lighting, props and weather. The map picker lists each map's hazards.

Every model now has more detail: smoother heads and bodies, rounded limbs, faces with brows and noses, armour, capes, boots, more detailed weapons, mounts and siege engines, and layered trees and rough boulders. Laptop mode swaps in lighter shapes for older machines.

The new units and maps are available in sandbox and online rooms. Keep pd-battles and the browser bundle on the same engine version. Battles that use only the original units and maps simulate exactly as before, and Conquest still cycles through the original 15 maps, so old replays and campaigns are unaffected.

## Simulator development

Use the build dependencies described below and run sh build.sh for both bundles. Run node wars/test.js for deterministic simulation tests. Serve this folder over localhost for development. The existing Supabase account schema and pd_play RPC are prerequisites. Apply wars/schema.sql and deploy wars/index.ts with wars/engine.js together as pd-battles with JWT verification enabled. Only public client credentials belong in the browser. Keep the service role in the function environment. Replays regenerate from locked armies, so preserve the engine version when changing rules for old matches.

## [Original paintball game](https://jakehoogwerf.github.io/pvspaintball/paintball.html)

A muted-by-default first-person schoolyard paintball duel for two laptops. Use current Chrome or Edge with WebGL 2 enabled. Both laptops need an internet connection that permits Supabase HTTPS and WebSockets.

## Your first match

1. Each teacher selects **Sign in**, creates a nickname and saves their private recovery key. That key is the account password. Nicknames can repeat. Sign out on shared devices.
2. One teacher hosts. The other selects **Join a room** and enters the eight-character room code. Rooms last 48 hours.
3. The host picks one of eight themed arenas and a mode. Choose a class and place pieces. The top row is closest to midfield. Drag to place pieces. Right click to remove them. Use R before placement or Rotate on an existing piece, Reinforce for extra durability or Save and Load for three browser-local presets. Test starts a private walkthrough. Press B to return to planning. **Lock in** saves your layout and reveals it to the other client once both players commit.
4. Keep both tabs visible for the round (three minutes by default). Press **P** on both laptops to pause. Press **P** again to continue. Use **Reconnect** on the same browser to restore a local checkpoint. The host must return for play to continue.
5. Finish duels to grow your budget from 48 to 72 credits and unlock four extra classes. The first win unlocks a gold cap. Practice is unranked and lets you try everything. Standings count wins across rooms over the past 48 hours.

## Controls

| Keys | Action |
| --- | --- |
| WASD, Space | Move, jump |
| Mouse or arrow keys | Look |
| Click or F | Fire |
| T | Toggle precision sensitivity. Opponents never steer the camera |
| Shift, C, Shift + C | Sprint, crouch, slide |
| E, R | Class skill, overdrive |
| 1 through 4 | Taunt |
| Esc | Release mouse |
| P, B | Request pause, leave while paused or disconnected |

## Development

Run npm ci and sh build.sh after changing sources. Serve this directory over localhost. Run node test.mjs to check scoring and pause behaviour. GitHub Pages serves the committed bundle from main.

The SQL in schema.sql was applied once to the selected Supabase project. The browser uses a publishable key and a scoped RPC. Game accounts are separate from Supabase Auth. No email resets are available. Keep recovery keys private. The room code admits the first guest. The randomly generated Realtime topic is shared only with room members through the RPC. Broadcast traffic and host-reported scores assume trusted friends. This game has no anti-cheat server. First-person play depends on the host's connection and rendering speed. Resuming uses browser storage and may lose the last second of play.


## Visual update

Both players should refresh before starting a new match. Settings has three graphics presets, a sensitivity slider, crosshairs, sound, music, sunset and rain. Loadout previews classes and offers browser-local colour unlocks using tokens earned through duels. Saved bases, class access, wins, losses and streaks use the original account service. Match reports include damage, accuracy and a short slow-motion reconstruction of the most recent tag when available.

The eight arenas share a footprint. Construction, gymnasium, shopping centre, forest camp and rooftop include raised flanking routes. Two field buildings have walk-through interiors and rooftop stairs. The perimeter buildings are scenery. Movement, paint impacts and scoring are simulated by the host. Flying paint effects illustrate instant hit checks. Previews, cosmetics and replay are presentation features.

## 3.0 • Large duels

Each arena is 60 × 80 metres. Online rooms still have two slots. Both players should refresh before joining. Old layouts and accounts are compatible. Finish any 2.0 round before refreshing because mid-match checkpoints from 2.0 cannot be resumed on the new maps.

Use Match settings in the planner to choose duration, gravity, speed, health, respawn delay, base credits, paint pool, head bonus, ability cooldowns and lighting. In addition to the original four modes, try Capture the flag, Bounty hunt, Random kits and Paint progression. Radar flashes every 15 seconds. Green crates supply extra paint options. Yellow pickups restore health and boost paint. Purple pads near the outer lanes link opposite sides of the field.

| Default controls | Action |
| --- | --- |
| Space | Hold for repeated hops. Time a tap near landing for extra speed. Tap again while rising for a double jump. |
| A / D | Steer in the air |
| Shift by a wall | Slow your descent. Tap jump to rebound. |
| J / H | Dash or grapple to a nearby surface |
| Q / X | Cycle your three slots or replace the active slot at a green crate |
| G / V | Throw a balloon or deploy cover. Two of each per round. |
| Z | Hold for Longshot zoom |

Open Settings for control swaps, field of view, sensitivity and fullscreen. Laptop graphics is the default. Paint hits register on the host, with separate head, body and leg zones. The default Splatter takes around six to ten direct hits depending on the class and hit zone. A crouch or slide lowers the entire hit profile.

## 4.0 • Base planner and performance

Use Base for building, Loadout for the teacher and paint kit, and Match for the arena and rules. Both players should refresh the game before hosting or joining.

The 13 × 5 grid retains the original 36 locations. Drag to place, right-click to erase and select Mirror for symmetrical strokes. Move swaps a pair of cells. Upgrade toggles reinforcement. Ctrl+Z and Ctrl+Y undo and redo. Fortress, Fast lane and Ambush are editable starters. Presets stay on this device. Locking in saves the layout to your profile. Use 3D view for inspection or Test base to walk through a private copy, then press B to return.

Speed pads accelerate their owner, sensors reveal a nearby opponent, and canopies provide raised cover with space beneath. A gold border marks reinforced pieces.

Laptop mode limits the resolution of the 3D scene while keeping menus and text at screen resolution. Match traffic uses compact updates with periodic full snapshots. The browsers attempt a direct WebRTC data channel via room signalling without third-party ICE servers. If school network rules prevent a direct connection, both browsers continue using Supabase. Direct and Relay beside the FPS counter indicate the current connection. The host remains responsible for simulation and scoring.
