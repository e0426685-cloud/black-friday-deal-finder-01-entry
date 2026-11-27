// Filtering and sorting for the deal finder.
// A deal row is [name, store, category, sale, usual, link, signal, evidence].
// Field positions are named here so the rest of the app never uses magic numbers.
export const NAME = 0;
export const STORE = 1;
export const CATEGORY = 2;
export const SALE = 3;
export const USUAL = 4;
export const LINK = 5;
export const SIGNAL = 6;
export const EVIDENCE = 7;

export const SIGNAL_ORDER = { "new-low": 0, strong: 1, routine: 2, inflated: 3 };

export const SIGNAL_LABEL = {
  "new-low": "New low",
  strong: "Strong deal",
  routine: "Routine cut",
  inflated: "Inflated sale",
};

export function discountPct(deal) {
  if (deal[USUAL] <= 0) return 0;
  return Math.round((1 - deal[SALE] / deal[USUAL]) * 100);
}

export function savedAmount(deal) {
  return deal[USUAL] - deal[SALE];
}

// The finder's state: text query, one category, one store, a minimum
// discount, and a sort key. Everything is plain data so the URL hash can
// carry it and a screenshot can open a filtered view directly.
export function emptyState() {
  return { q: "", cat: "All", store: "All", min: 0, sort: "best" };
}

export function filterDeals(deals, state) {
  const q = state.q.trim().toLowerCase();
  return deals.filter((d) => {
    if (state.cat !== "All" && d[CATEGORY] !== state.cat) return false;
    if (state.store !== "All" && d[STORE] !== state.store) return false;
    if (discountPct(d) < state.min) return false;
    if (q) {
      const hay = (d[NAME] + " " + d[STORE] + " " + d[CATEGORY] + " " + d[EVIDENCE]).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function sortDeals(deals, sort) {
  const list = deals.slice();
  if (sort === "discount") {
    list.sort((a, b) => discountPct(b) - discountPct(a) || a[SALE] - b[SALE]);
  } else if (sort === "price-low") {
    list.sort((a, b) => a[SALE] - b[SALE]);
  } else if (sort === "saved") {
    list.sort((a, b) => savedAmount(b) - savedAmount(a));
  } else {
    // "best": the honest signal first, then the deepest discount.
    list.sort(
      (a, b) =>
        SIGNAL_ORDER[a[SIGNAL]] - SIGNAL_ORDER[b[SIGNAL]] ||
        discountPct(b) - discountPct(a),
    );
  }
  return list;
}

export function distinctValues(deals, field) {
  const seen = [];
  for (const d of deals) if (!seen.includes(d[field])) seen.push(d[field]);
  return seen.sort();
}
