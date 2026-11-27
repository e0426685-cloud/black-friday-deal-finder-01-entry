// Card rendering for the deal finder. One function builds one deal card;
// the list renderer fills a container and reports how many cards it drew.
import { CATEGORY, EVIDENCE, LINK, NAME, SALE, SIGNAL, SIGNAL_LABEL, STORE, USUAL, discountPct, savedAmount } from "./filters.js";
import { CHECKED_ON } from "./deals.js";

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const label = SIGNAL_LABEL[deal[SIGNAL]] || deal[SIGNAL];
  return (
    '<article class="card signal-' + esc(deal[SIGNAL]) + '">' +
    '<div class="card-top"><span class="cat">' + esc(deal[CATEGORY]) + '</span>' +
    '<span class="pct">-' + pct + '%</span></div>' +
    '<h3>' + esc(deal[NAME]) + '</h3>' +
    '<p class="store">' + esc(deal[STORE]) + '</p>' +
    '<p class="prices"><span class="sale">' + money(deal[SALE]) + '</span>' +
    '<span class="was">was ' + money(deal[USUAL]) + '</span>' +
    '<span class="save">save ' + money(savedAmount(deal)) + '</span></p>' +
    '<p class="verdict"><span class="chip chip-' + esc(deal[SIGNAL]) + '">' + esc(label) + '</span></p>' +
    '<p class="evidence">' + esc(deal[EVIDENCE]) + '</p>' +
    '<p class="checked">Price checked ' + esc(CHECKED_ON) + '</p>' +
    '<a class="go" href="' + esc(deal[LINK]) + '" target="_blank" rel="noopener">View at ' + esc(deal[STORE]) + ' &rarr;</a>' +
    '</article>'
  );
}

export function renderDeals(container, deals) {
  if (!deals.length) {
    container.innerHTML = '<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>';
    return 0;
  }
  container.innerHTML = deals.map(dealCard).join("");
  return deals.length;
}
