# Proffessional Destruction

[Play on GitHub Pages](https://jakehoogwerf.github.io/pvspaintball/)

A muted-by-default first-person schoolyard paintball duel for two laptops. Use current Chrome or Edge with WebGL 2 enabled. Both laptops need an internet connection that permits Supabase HTTPS and WebSockets.

## Your first match

1. Each teacher selects **Sign in**, creates a nickname and saves their private recovery key. That key is the account password. Nicknames can repeat. Sign out on shared devices.
2. One teacher hosts. The other selects **Join a room** and enters the eight-character room code. Rooms last 48 hours.
3. The host picks one of eight themed arenas and a mode. Choose a class and place pieces. The top row is closest to midfield. Drag to place pieces. Right click to remove them. Use Rotate before placement, Reinforce for extra durability or Save and Load for three browser-local presets. Test starts a private walkthrough. Press B to return to planning. **Lock in** saves your layout and reveals it to the other client once both players commit.
4. Keep both tabs visible for the three-minute round. Press **P** on both laptops to pause. Press **P** again to continue. Use **Reconnect** on the same browser to restore a local checkpoint. The host must return for play to continue.
5. Finish duels to grow your budget from 36 to 60 credits and unlock four extra classes. The first win unlocks a gold cap. Practice is unranked and lets you try everything. Standings count wins across rooms over the past 48 hours.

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

The eight arenas share a footprint. Construction, gymnasium, shopping centre, forest camp and rooftop include raised flanking routes. School buildings are scenery. Movement, paint impacts and scoring are simulated by the host. Flying paint effects illustrate instant hit checks. Previews, cosmetics and replay are presentation features.
