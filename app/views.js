// HTML for the list cards and the detail page. Every value from the
// deal data is escaped before it goes into the page. A card shows what
// a shopper needs at a glance: product, store, sale price, usual price,
// discount, saving, the honest verdict, when it was checked, and the
// store link. The detail page adds the verdict's reasoning, the source,
// and the same product at other stores when the data has it.

import { checkedLabel, escape, percentOff, saved, usd, verdictLabel } from "./format.js";

export function card(d) {
  return `<article class="card">
  <p class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></p>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="price"><span class="now">${usd(d.price)}</span> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saved(d))}</p>
  <p class="verdict verdict-${escape(d.verdict)}">${verdictLabel(d.verdict)}</p>
  <p class="note">${escape(d.verdictNote)}</p>
  <p class="meta">Checked ${checkedLabel(d.checked)} &middot; ${escape(d.source)}</p>
  <p class="actions"><a class="btn" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)}</a> <a class="btn ghost" href="#/deal/${encodeURIComponent(d.id)}">Details</a></p>
</article>`;
}

export function rows(list) {
  if (list.length === 0) {
    return '<p class="empty">No deal matches. Clear the search or loosen a filter.</p>';
  }
  return list.map(card).join("");
}

export function compareTable(deal, others) {
  if (others.length === 0) return "";
  const rowsHtml = [deal, ...others]
    .sort((a, b) => a.price - b.price)
    .map(
      (d) =>
        `<tr${d.id === deal.id ? ' class="here"' : ""}><td>${escape(d.store)}</td><td>${usd(d.price)}</td><td>${percentOff(d)}% off</td><td><a href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)}</a></td></tr>`,
    )
    .join("");
  return `<section class="compare"><h2>Same product, other stores</h2>
<p>The same ${escape(deal.title)} at every store we checked, cheapest first. Prices were all checked ${checkedLabel(deal.checked)}.</p>
<table><thead><tr><th>Store</th><th>Price</th><th>Discount</th><th></th></tr></thead><tbody>${rowsHtml}</tbody></table></section>`;
}

export function detail(d, others) {
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <p class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></p>
  <h1>${escape(d.title)}</h1>
  <p class="price big"><span class="now">${usd(d.price)}</span> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saved(d))} off the usual price of ${usd(d.was)}.</p>
  <p class="verdict verdict-${escape(d.verdict)}">${verdictLabel(d.verdict)}</p>
  <p class="note big">${escape(d.verdictNote)}</p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${percentOff(d)}% off, saving ${usd(saved(d))}</dd>
    <dt>Price checked</dt><dd>${checkedLabel(d.checked)}</dd>
    <dt>Where the price was read</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p class="actions"><a class="btn" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)}</a> <a class="btn ghost" href="#/">Back to all deals</a></p>
</article>
${compareTable(d, others)}`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
