import { anon } from "./anon.js";
const url = "https://awxmgiindzlwtgoxtxdt.supabase.co";
export async function api(token, op, body = {}) {
  const hash = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(token),
  );
  const keyhash = Array.from(new Uint8Array(hash), (x) =>
    x.toString(16).padStart(2, "0"),
  ).join("");
  const auth = ["getUser", "new"].includes(op);
  let res = await fetch(
    url + (auth ? "/rest/v1/rpc/pd_play" : "/functions/v1/pd-battles"),
    {
      method: "POST",
      headers: {
        apikey: anon,
        authorization: "Bearer " + anon,
        "content-type": "application/json",
      },
      body: JSON.stringify(
        auth
          ? { keyhash, op: op === "new" ? "new" : "get", arg: body }
          : { keyhash, op, ...body },
      ),
    },
  );
  let data = await res.json();
  if (!res.ok || data.error)
    throw Error(data.error || data.message || "Network error");
  return auth ? data.me : data;
}
