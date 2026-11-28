// Small formatting helpers shared by the list and detail views.
// Money is US dollars; discounts are computed from the two prices, never
// typed in, so the percentage on screen always matches the prices.

export function usd(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
}

export function percentOff(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function saved(d) {
  return d.was - d.price;
}

export function checkedLabel(iso) {
  return (
    new Date(iso).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      timeZone: "UTC",
    }) + " UTC"
  );
}

const VERDICT_LABEL = {
  "new-low": "New low",
  strong: "Strong deal",
  routine: "Routine sale",
};

export function verdictLabel(v) {
  return VERDICT_LABEL[v] ?? v;
}

// Rank used by the "Best verdict first" sort: a new low beats a strong
// deal, which beats a routine sale.
export function verdictRank(v) {
  return { "new-low": 0, strong: 1, routine: 2 }[v] ?? 3;
}

export function escape(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}
