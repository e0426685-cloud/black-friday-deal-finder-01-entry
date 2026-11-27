// Wiring for the deal finder: reads the URL hash into filter state,
// fills the filter controls, renders the deal grid and the summary bar,
// and keeps the hash in step so a filtered view can be linked or shot.
import { DEALS, CHECKED_NOTE } from "./deals.js";
import { CATEGORY, STORE, discountPct, distinctValues, emptyState, filterDeals, sortDeals } from "./filters.js";
import { renderDeals } from "./render.js";

const state = emptyState();
const grid = document.getElementById("grid");
const countLine = document.getElementById("count-line");
const searchBox = document.getElementById("q");
const catBox = document.getElementById("cat");
const storeBox = document.getElementById("store");
const minBox = document.getElementById("min");
const sortBox = document.getElementById("sort");
const newLowCount = document.getElementById("stat-newlow");
const dealCount = document.getElementById("stat-deals");
const avgOff = document.getElementById("stat-avg");
const totalSaved = document.getElementById("stat-saved");

function readHash() {
  const params = new URLSearchParams(location.hash.slice(1));
  if (params.get("q")) state.q = params.get("q");
  if (params.get("cat")) state.cat = params.get("cat");
  if (params.get("store")) state.store = params.get("store");
  if (params.get("min")) state.min = Number(params.get("min")) || 0;
  if (params.get("sort")) state.sort = params.get("sort");
}

function writeHash() {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.cat !== "All") params.set("cat", state.cat);
  if (state.store !== "All") params.set("store", state.store);
  if (state.min) params.set("min", String(state.min));
  if (state.sort !== "best") params.set("sort", state.sort);
  const next = params.toString();
  history.replaceState(null, "", next ? "#" + next : location.pathname);
}

function fillOptions(select, values) {
  for (const v of values) {
    const opt = document.createElement("option");
    opt.value = v;
    opt.textContent = v;
    select.appendChild(opt);
  }
}

function renderStats() {
  const newLows = DEALS.filter((d) => d[6] === "new-low").length;
  const avg = Math.round(DEALS.reduce((s, d) => s + discountPct(d), 0) / DEALS.length);
  const saved = DEALS.reduce((s, d) => s + (d[4] - d[3]), 0);
  newLowCount.textContent = String(newLows);
  dealCount.textContent = String(DEALS.length);
  avgOff.textContent = avg + "%";
  totalSaved.textContent = "$" + Math.round(saved).toLocaleString("en-US");
}

function apply() {
  const shown = sortDeals(filterDeals(DEALS, state), state.sort);
  const n = renderDeals(grid, shown);
  countLine.textContent =
    "Showing " + n + " of " + DEALS.length + " deals" +
    (state.cat !== "All" ? " in " + state.cat : "") +
    (state.store !== "All" ? " at " + state.store : "") +
    (state.min ? " at " + state.min + "% off or more" : "") +
    (state.q ? ' matching "' + state.q + '"' : "") + ".";
  writeHash();
}

function bind() {
  searchBox.addEventListener("input", () => { state.q = searchBox.value; apply(); });
  catBox.addEventListener("change", () => { state.cat = catBox.value; apply(); });
  storeBox.addEventListener("change", () => { state.store = storeBox.value; apply(); });
  minBox.addEventListener("change", () => { state.min = Number(minBox.value); apply(); });
  sortBox.addEventListener("change", () => { state.sort = sortBox.value; apply(); });
  document.getElementById("clear").addEventListener("click", () => {
    Object.assign(state, emptyState());
    searchBox.value = "";
    catBox.value = "All";
    storeBox.value = "All";
    minBox.value = "0";
    sortBox.value = "best";
    apply();
  });
}

readHash();
fillOptions(catBox, ["All"].concat(distinctValues(DEALS, CATEGORY)));
fillOptions(storeBox, ["All"].concat(distinctValues(DEALS, STORE)));
searchBox.value = state.q;
catBox.value = state.cat;
storeBox.value = state.store;
minBox.value = String(state.min);
sortBox.value = state.sort;
document.getElementById("checked-note").textContent = CHECKED_NOTE;
renderStats();
bind();
apply();
