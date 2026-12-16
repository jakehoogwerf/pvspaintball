// Self-contained moving state. Only the latest paint strokes need a sequence.
const round = (n) => Math.round(n * 1000) / 1000;
function player(p) {
  const out = {};
  for (const k in p)
    if (typeof p[k] === "number") out[k] = round(p[k]);
    else out[k] = p[k];
  return out;
}
export function packet(g, paintAck = 0) {
  const count = g.painted || 0,
    missing = Math.max(0, count - paintAck);
  return {
    id: g.id,
    t: g.t,
    intro: g.intro,
    p: g.p.map(player),
    pause: g.pause,
    tag: g.tag,
    pools: g.pools,
    tokens: g.tokens,
    painted: count,
    paint: missing ? g.paint.slice(-missing).map((v) => v.map(round)) : [],
    hp: g.b.map((b) => (b.house ? 0 : round(b.hp))),
    foam: g.b.filter((b) => b.until),
    drops: g.drops.map((a) => round(a.cd)),
    loot: g.loot.map((a) => round(a.cd)),
  };
}
export function applyPacket(g, m) {
  if (g.id !== m.id || m.t < g.t) return false;
  for (let k of ["t", "intro", "p", "pause", "tag", "pools", "tokens"])
    g[k] = m[k];
  let missing = m.painted - (g.painted || 0);
  if (missing > 0) {
    g.paint = g.paint.concat(m.paint.slice(-missing)).slice(-100);
    g.painted = m.painted;
  }
  let offset = m.hp.length - m.foam.length;
  for (let i = 0; i < offset; i++) if (!g.b[i].house) g.b[i].hp = m.hp[i];
  for (let i = 0; i < m.foam.length; i++) g.b[offset + i] = m.foam[i];
  for (let k of ["drops", "loot"]) g[k].forEach((o, i) => (o.cd = m[k][i]));
  return true;
}
