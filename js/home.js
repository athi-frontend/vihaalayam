/* Home page: categories, shop by budget, search */
(function () {
  const money = (n) => "₹" + n.toLocaleString("en-IN");
  const sarees = PRODUCTS.filter((p) => (p.type || "saree") === "saree");

  /* ---------- categories (built from the products, so new categories appear automatically) ---------- */
  const cats = [];
  PRODUCTS.forEach((p) => {
    const type = p.type || "saree";
    let c = cats.find((x) => x.name === p.category && x.type === type);
    if (!c) cats.push((c = { name: p.category, type, items: [] }));
    c.items.push(p);
  });
  document.getElementById("category-list").innerHTML = cats
    .map((c) => {
      const page = c.type === "nightie" ? "nighties" : "products";
      const photo = CATEGORY_IMAGES[c.name] || c.items[0].images[0];
      const label = c.type === "saree" && !/saree/i.test(c.name) ? c.name + " Sarees" : c.name;
      return `<a class="circle" href="${page}?cat=${encodeURIComponent(c.name)}">
        <span class="circle-img"><img src="${imgPath(photo)}" alt="" loading="lazy"></span>
        <span class="circle-name">${escapeHtml(label)}</span>
        <span class="circle-count">${c.items.length} ${c.items.length === 1 ? "style" : "styles"}</span>
      </a>`;
    })
    .join("");

  /* ---------- shop by budget ---------- */
  document.getElementById("budget-list").innerHTML = BUDGETS.map((max) => {
    const within = sarees.filter((p) => p.price <= max);
    if (!within.length) return "";
    // photo: the highest-priced saree inside the budget
    const pick = within.reduce((a, b) => (b.price > a.price ? b : a));
    return `<a class="circle" href="products?max=${max}">
      <span class="circle-img">
        <img src="${imgPath(pick.images[0])}" alt="" loading="lazy">
        <span class="badge"><small>Under</small><strong>${money(max)}/-</strong><small>Sarees</small></span>
      </span>
      <span class="circle-name">Under ${money(max)}</span>
      <span class="circle-count">${within.length} ${within.length === 1 ? "saree" : "sarees"}</span>
    </a>`;
  }).join("");

  /* ---------- search (sarees + nighties) ---------- */
  const input = document.getElementById("home-search");
  const form = document.getElementById("home-search-form");
  const resSec = document.getElementById("search-results-section");
  const resGrid = document.getElementById("search-results");
  const summary = document.getElementById("search-summary");
  const browse = document.querySelectorAll(".browse");

  function run() {
    const q = input.value.trim();
    if (!q) { resSec.hidden = true; browse.forEach((b) => (b.hidden = false)); return; }
    const list = PRODUCTS.filter((p) => matchesQuery(p, q));
    resSec.hidden = false;
    browse.forEach((b) => (b.hidden = true));
    if (!list.length) {
      summary.textContent = "";
      resGrid.innerHTML = `<div class="empty" style="grid-column:1/-1"><h2>No match for “${escapeHtml(q)}”</h2>
        <p>Try a different name, code or colour, or ask us on WhatsApp.</p>
        <a class="btn btn-wa" style="width:auto;display:inline-flex" href="${WA_DEFAULT_LINK}" target="_blank" rel="noopener">Chat on WhatsApp</a></div>`;
      return;
    }
    summary.textContent = list.length + (list.length === 1 ? " result" : " results") + " for “" + q + "”";
    resGrid.innerHTML = list.map(productCard).join("");
  }
  input.addEventListener("input", run);
  form.addEventListener("submit", (e) => { e.preventDefault(); run(); resSec.scrollIntoView({ behavior: "smooth" }); });
})();
