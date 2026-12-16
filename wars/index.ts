import { battle, state, valid, advance, decide } from "./engine.js";
const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "apikey, authorization, content-type, x-client-info",
  "Content-Type": "application/json",
};
function reply(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers });
}
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return reply({});
  try {
    const {
      keyhash,
      op,
      code,
      turn,
      army,
      settings,
      choice,
      revision,
      invite,
      reaction,
    } = await req.json();
    if (
      !/^[a-f0-9]{64}$/.test(keyhash) ||
      ![
        "list",
        "board",
        "host",
        "join",
        "get",
        "submit",
        "next",
        "decide",
        "react",
        "screen",
        "spectate",
      ].includes(op)
    )
      throw Error("Invalid request");
    const auth = await fetch(
      Deno.env.get("SUPABASE_URL") + "/rest/v1/rpc/pd_play",
      {
        method: "POST",
        headers: {
          apikey: Deno.env.get("SUPABASE_ANON_KEY")!,
          authorization: req.headers.get("authorization") || "",
          "content-type": "application/json",
        },
        body: JSON.stringify({ keyhash, op: "get" }),
      },
    );
    if (!auth.ok || !(await auth.json()).me?.id)
      return reply({ error: "Sign in again." }, 401);
    const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    async function rpc(action: string, data: Record<string, unknown> = {}) {
      const res = await fetch(
        Deno.env.get("SUPABASE_URL") + "/rest/v1/rpc/pd_wars",
        {
          method: "POST",
          headers: {
            apikey: service,
            authorization: "Bearer " + service,
            "content-type": "application/json",
          },
          body: JSON.stringify({
            keyhash,
            op: action,
            arg: { code, turn, ...data },
          }),
        },
      );
      const row = await res.json();
      if (!res.ok)
        throw Error(
          row.code === "P0001" ? row.message : "Room service unavailable",
        );
      return row;
    }
    if (op === "list" || op === "board") return reply(await rpc(op));
    if (op === "host") {
      let { mode, map, budget, manual } = settings;
      if (!Number.isInteger(mode) || !Number.isInteger(map))
        throw Error("Choose a mode and arena");
      return reply(
        await rpc(op, {
          state: state(
            mode,
            map,
            budget,
            manual,
            settings.rule,
            settings.chaos,
            settings.large === true,
            settings.tactics === true,
          ),
        }),
      );
    }
    if (op === "spectate") return reply(await rpc(op, { invite }));
    if (op === "react")
      return reply(await rpc(op, { reaction: String(reaction).slice(0, 48) }));
    if (op === "screen") return reply(await rpc(op));
    let room = await rpc(["decide", "submit"].includes(op) ? "get" : op);
    if (op === "decide") {
      if (room.state.revision !== revision)
        throw Error("Turn changed. Refresh the room.");
      return reply(
        await rpc(op, {
          revision,
          state: decide(room.state, room.side, choice),
        }),
      );
    }
    if (op === "submit")
      room = await rpc("submit", { army: valid(army, room.state, room.side) });
    if (room.locked.every(Boolean) && !room.result) {
      const result = battle(room.state, room.armies, false).result;
      room = await rpc("resolve", {
        turn: room.turn,
        result,
        next: advance(room.state, room.armies, result.winner, result),
      });
    }
    return reply(room);
  } catch (e) {
    return reply({ error: e.message }, 400);
  }
});
