/* Collection pages: search + fabric filter + pagination (20 per page) */
(function () {
  const PAGE_SIZE = 20;
  const grid = document.getElementById("product-grid");
  const chips = document.getElementById("filters");
  const count = document.getElementById("result-count");
  const pager = document.getElementById("pager");
  const input = document.getElementById("search-input");
  const form = document.getElementById("search-form");

  // which kind of product this page shows: "saree" (default) or "nightie"
  const type = grid.dataset.type || "saree";
  const nouns = { saree: ["saree", "sarees"], nightie: ["nighty", "nighties"] }[type] || ["item", "items"];
  const ofType = PRODUCTS.filter((p) => (p.type || "saree") === type);
  const cats = ["All", ...new Set(ofType.map((p) => p.category))];

  // state is kept in the address (?q=..&cat=..&page=..) so Back from a product returns to the same spot
  const params = new URLSearchParams(location.search);
  let query = params.get("q") || "";
  let active = cats.includes(params.get("cat")) ? params.get("cat") : "All";
  let page = Math.max(1, parseInt(params.get("page"), 10) || 1);
  let max = parseInt(params.get("max"), 10) || 0; // budget filter, e.g. products?max=2000
  const budgetNote = document.createElement("p");
  budgetNote.className = "budget-note";
  form.insertAdjacentElement("afterend", budgetNote);
  input.value = query;

  chips.innerHTML = cats
    .map((c) => `<button type="button" class="chip" aria-pressed="${c === active}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`)
    .join("");

  function saveState() {
    const sp = new URLSearchParams();
    if (query.trim()) sp.set("q", query.trim());
    if (active !== "All") sp.set("cat", active);
    if (max) sp.set("max", max);
    if (page > 1) sp.set("page", page);
    const qs = sp.toString();
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : ""));
  }

  function render() {
    const list = ofType.filter((p) => (active === "All" || p.category === active) && (!max || p.price <= max) && matchesQuery(p, query));
    budgetNote.hidden = !max;
    budgetNote.innerHTML = max ? `Budget: <strong>Under ${formatPrice(max)}</strong> <button type="button" id="clear-budget">Clear ✕</button>` : "";
    const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    page = Math.min(page, pages);
    const start = (page - 1) * PAGE_SIZE;
    const shown = list.slice(start, start + PAGE_SIZE);

    if (!list.length) {
      count.textContent = "";
      pager.innerHTML = "";
      grid.innerHTML = ofType.length === 0
        ? `<div class="empty" style="grid-column:1/-1"><h2>New ${nouns[1]} are on the way</h2>
            <p>Message us on WhatsApp and we will share what is available right now.</p>
            <a class="btn btn-wa" style="width:auto;display:inline-flex" href="${WA_DEFAULT_LINK}" target="_blank" rel="noopener">Chat on WhatsApp</a></div>`
        : `<div class="empty" style="grid-column:1/-1"><h2>No ${nouns[1]} found</h2>
            <p>We could not find anything for “${escapeHtml(query.trim() || active)}”${max ? " under " + formatPrice(max) : ""}. Try a different name, code or colour.</p>
            <button type="button" class="btn btn-primary" id="clear-all">Show all ${nouns[1]}</button></div>`;
      saveState();
      return;
    }

    count.textContent = list.length > PAGE_SIZE
      ? `Showing ${start + 1}–${start + shown.length} of ${list.length} ${nouns[1]}`
      : `${list.length} ${nouns[list.length === 1 ? 0 : 1]}`;
    grid.innerHTML = shown.map(productCard).join("");
    renderPager(pages);
    saveState();
  }

  function renderPager(pages) {
    if (pages <= 1) { pager.innerHTML = ""; return; }
    // 1 … 4 5 6 … 9
    const nums = [];
    for (let i = 1; i <= pages; i++) {
      if (i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i);
      else if (nums[nums.length - 1] !== "…") nums.push("…");
    }
    pager.innerHTML =
      `<button type="button" class="pg" data-page="${page - 1}" ${page === 1 ? "disabled" : ""} aria-label="Previous page">‹ Prev</button>` +
      nums.map((n) => n === "…"
        ? `<span class="pg-gap" aria-hidden="true">…</span>`
        : `<button type="button" class="pg" data-page="${n}" ${n === page ? 'aria-current="page"' : ""} aria-label="Page ${n}">${n}</button>`).join("") +
      `<button type="button" class="pg" data-page="${page + 1}" ${page === pages ? "disabled" : ""} aria-label="Next page">Next ›</button>`;
  }

  function goTop() {
    document.getElementById("search-form").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  pager.addEventListener("click", (e) => {
    const b = e.target.closest(".pg");
    if (!b || b.disabled) return;
    page = +b.dataset.page;
    render();
    goTop();
  });

  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    active = b.dataset.cat;
    page = 1;
    chips.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c === b));
    render();
  });

  input.addEventListener("input", () => { query = input.value; page = 1; render(); });
  form.addEventListener("submit", (e) => { e.preventDefault(); input.blur(); });
  grid.addEventListener("click", (e) => {
    if (!e.target.closest("#clear-all")) return;
    query = ""; active = "All"; max = 0; page = 1; input.value = "";
    chips.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c.dataset.cat === "All"));
    render();
  });

  budgetNote.addEventListener("click", (e) => {
    if (e.target.closest("#clear-budget")) { max = 0; page = 1; render(); }
  });

  render();
})();
