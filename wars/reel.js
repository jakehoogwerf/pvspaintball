export function direct(f, names = ["Blue", "Red"]) {
  const { all, events, frames, show } = f;
  const life = (a) => (a.dead || f.result.tick) - a.born;
  let early = events[0]?.[2],
    upset,
    best = -Infinity;
  for (let [tick, k, v] of events) {
    const a = all[k],
      b = all[v];
    let chain =
      a &&
      events.filter(([t, i]) => i === k && t <= tick && t > tick - 12).length;
    if (a) {
      a.cheers ??= [];
      a.cheers.push(tick);
      if (b.cost - a.cost > best) {
        best = b.cost - a.cost;
        upset = a;
      }
    }
    let label = !a
      ? k === -1
        ? b.name + " takes an unscheduled swim"
        : b.name + " vs nature · nature wins"
      : chain > 1
        ? chain + "× KO · " + names[a.i] + "’s " + a.name
        : a.name + " retires " + b.name;
    show.push({ tick, id: v, label, rank: chain > 1 ? 5 + chain : 2 });
  }
  let peak = 0,
    star,
    last = [false, false];
  frames.forEach((rows, j) => {
    let active = [[], []];
    rows.forEach(([x, z, hp, , , , , air], id) => {
      let a = all[id];
      if (hp) active[a.i].push(id);
      if (air > 0.15) {
        let prev = frames[j - 1]?.[id] || rows[id];
        a.airMiles = (a.airMiles || 0) + Math.hypot(x - prev[0], z - prev[1]);
        if (air > peak) {
          peak = air;
          star = {
            tick: j * 2,
            id,
            label: "Cleared for takeoff · " + a.name,
            rank: 7,
          };
        }
      }
    });
    for (let i of [0, 1])
      if (!last[i] && active[i].length === 1 && active[1 - i].length >= 2) {
        last[i] = true;
        let id = active[i][0];
        show.push({
          tick: j * 2,
          id,
          label:
            "Against the odds · " +
            all[id].name +
            " vs " +
            active[1 - i].length,
          rank: 7,
        });
      }
  });
  if (star) show.push(star);
  for (let [tick, , , x, z, , kind] of f.bursts) {
    if (![7, 8, 9, 23].includes(kind)) continue;
    show.push({
      tick,
      x,
      z,
      label: {
        7: "Unscheduled fire drill",
        8: "Mind the landing",
        9: "Clear the corridor!",
        23: "Lightning interrupts PD",
      }[kind],
      rank: 4,
    });
  }
  show.sort((a, b) => a.tick - b.tick || a.rank - b.rank);
  if (!show.length)
    show.push({
      tick: Math.floor(f.result.tick / 2),
      label: "The showdown",
      rank: 1,
      id: 0,
    });
  let cuts = [];
  for (let e of [...show].sort((a, b) => b.rank - a.rank))
    if (cuts.length < 5 && !cuts.some((c) => Math.abs(c.tick - e.tick) < 25))
      cuts.push(e);
  f.best = cuts[0];
  f.cuts = cuts.sort((a, b) => a.tick - b.tick);
  const pick = (fn) => all.reduce((a, b) => (fn(b) > fn(a) ? b : a));
  f.awards = [
    ["Employee of the Month", pick((a) => a.kills)],
    ["Frequent Flyer", star && pick((a) => a.airMiles || 0)],
    ["Paid to Do Nothing", pick((a) => -a.damage)],
    ["Workplace Incident", all[f.best.id] || all[early]],
    ["Above My Pay Grade", best > 0 && upset],
    ["Early Retirement", all[early]],
    ["Outstanding Attendance", pick(life)],
    ["Budget Mismanagement", pick((a) => a.cost / (1 + a.damage))],
    [
      "Needs More PD",
      pick((a) => -a.kills * 10000 - a.damage + 1 / (life(a) + 1)),
    ],
  ].filter(([, a]) => a);
}
