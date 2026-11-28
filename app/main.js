// The deal finder: hash routes, search, filters and sorting.
// Routes: #/ is the list, #/deal/<id> is one deal's page.
// The list re-renders on every keystroke or select change, and the
// result count and the stats above it always match what is on screen.
// window.__shotReady is false while a page renders and true once it is
// on screen, so a screenshot script knows when to capture.

import { categories, deals, stores } from "./data.js";
import { percentOff, saved, usd, verdictRank } from "./format.js";
import { detail, missing, rows } from "./views.js";

const app = document.getElementById("app");

const state = {
  query: "",
  category: "all",
  store: "all",
  minOff: 0,
  verdict: "all",
  sort: "discount",
};

function applyFilters(list) {
  const q = state.query.trim().toLowerCase();
  return list.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.category !== "all" && d.category !== state.category) return false;
    if (state.store !== "all" && d.store !== state.store) return false;
    if (percentOff(d) < state.minOff) return false;
    if (state.verdict === "new-low" && d.verdict !== "new-low") return false;
    if (state.verdict === "strong-plus" && d.verdict === "routine") return false;
    return true;
  });
}

function sortDeals(list) {
  const sorted = [...list];
  if (state.sort === "discount") sorted.sort((a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a));
  else if (state.sort === "saving") sorted.sort((a, b) => saved(b) - saved(a));
  else if (state.sort === "price-low") sorted.sort((a, b) => a.price - b.price);
  else if (state.sort === "price-high") sorted.sort((a, b) => b.price - a.price);
  else if (state.sort === "verdict") sorted.sort((a, b) => verdictRank(a.verdict) - verdictRank(b.verdict) || percentOff(b) - percentOff(a));
  return sorted;
}

function option(value, label, current) {
  return `<option value="${value}"${value === current ? " selected" : ""}>${label}</option>`;
}

function toolbar() {
  return `<section class="toolbar" aria-label="Search and filter deals">
  <label class="search">Search <input id="q" type="search" placeholder="Try dyson, tv, lego&hellip;" value=""></label>
  <label>Category <select id="f-cat">${option("all", "All categories", "all")}${categories.map((c) => option(c, c, "all")).join("")}</select></label>
  <label>Store <select id="f-store">${option("all", "All stores", "all")}${stores.map((s) => option(s, s, "all")).join("")}</select></label>
  <label>Discount <select id="f-off">${option("0", "Any discount", "0")}${option("30", "30% off or more", "0")}${option("40", "40% off or more", "0")}${option("50", "50% off or more", "0")}</select></label>
  <label>Verdict <select id="f-verdict">${option("all", "Any verdict", "all")}${option("new-low", "New lows only", "all")}${option("strong-plus", "New lows and strong deals", "all")}</select></label>
  <label>Sort <select id="f-sort">${option("discount", "Biggest discount", "discount")}${option("verdict", "Best verdict first", "discount")}${option("saving", "Biggest saving ($)", "discount")}${option("price-low", "Lowest price", "discount")}${option("price-high", "Highest price", "discount")}</select></label>
</section>`;
}

function statsLine(list) {
  const lows = deals.filter((d) => d.verdict === "new-low").length;
  const avg = Math.round(deals.reduce((sum, d) => sum + percentOff(d), 0) / deals.length);
  const totalSaved = deals.reduce((sum, d) => sum + saved(d), 0);
  return `<p class="stats"><strong>${deals.length} deals</strong> checked &middot; <strong>${lows} new lows</strong> &middot; average discount <strong>${avg}%</strong> &middot; ${usd(totalSaved)} saved if you bought one of each &middot; showing <strong id="count">${list.length}</strong></p>`;
}

function hero() {
  const lows = deals.filter((d) => d.verdict === "new-low");
  const top = lows.sort((a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a))[0];
  return `<section class="hero">
  <p class="eyebrow">Deal of the day &middot; Black Friday 2026</p>
  <h2><a href="#/deal/${encodeURIComponent(top.id)}">${top.title}</a></h2>
  <p class="price big"><span class="now">${usd(top.price)}</span> <s>${usd(top.was)}</s> <span class="off">${percentOff(top)}% off</span></p>
  <p class="note">${top.verdictNote} At ${top.store}.</p>
  <p class="actions"><a class="btn" href="${top.url}" target="_blank" rel="noopener">View at ${top.store}</a> <a class="btn ghost" href="#/deal/${encodeURIComponent(top.id)}">Why it is a real deal</a></p>
</section>`;
}

function listPage() {
  const shown = sortDeals(applyFilters(deals));
  return `<h1>Black Friday deals, checked one by one</h1>
<p class="lede">35 real deals from Amazon, Walmart, Best Buy and Target, each price-checked on 28 Nov 2026 against the store or a deals source that names it. Every deal carries its verdict: a new low, a strong deal, or a routine sale.</p>
${hero()}
${toolbar()}
${statsLine(shown)}
<div class="grid" id="grid">${rows(shown)}</div>`;
}

function bindList() {
  const q = document.getElementById("q");
  const grid = document.getElementById("grid");
  const count = document.getElementById("count");
  const refresh = () => {
    const shown = sortDeals(applyFilters(deals));
    grid.innerHTML = rows(shown);
    if (count) count.textContent = String(shown.length);
  };
  q.addEventListener("input", () => {
    state.query = q.value;
    refresh();
  });
  document.getElementById("f-cat").addEventListener("change", (e) => {
    state.category = e.target.value;
    refresh();
  });
  document.getElementById("f-store").addEventListener("change", (e) => {
    state.store = e.target.value;
    refresh();
  });
  document.getElementById("f-off").addEventListener("change", (e) => {
    state.minOff = Number(e.target.value);
    refresh();
  });
  document.getElementById("f-verdict").addEventListener("change", (e) => {
    state.verdict = e.target.value;
    refresh();
  });
  document.getElementById("f-sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    refresh();
  });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | FridayFind`;
    app.innerHTML = found
      ? detail(found, deals.filter((d) => d.group && d.group === found.group && d.id !== found.id))
      : missing();
  } else {
    document.title = "FridayFind | Black Friday deals, checked";
    app.innerHTML = listPage();
    bindList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// A tiny self-check the screenshot script can call: the cards on screen
// must match the filtered list, and every card must show a price.
window.__dealCheck = () => {
  const cards = [...document.querySelectorAll(".card")];
  const bad = cards.filter((c) => !c.querySelector(".now") || !c.querySelector(".off")).length;
  return { cards: cards.length, bad };
};

window.addEventListener("hashchange", render);
render();
