/* Product list page */
(function () {
  const grid = document.getElementById("product-grid");
  const chips = document.getElementById("filters");
  const count = document.getElementById("result-count");
  let active = "All";

  // which kind of product this page shows: "saree" (default) or "nightie"
  const type = grid.dataset.type || "saree";
  const nouns = { saree: ["saree", "sarees"], nightie: ["nightee", "nightees"] }[type] || ["item", "items"];
  const ofType = PRODUCTS.filter((p) => (p.type || "saree") === type);

  const cats = ["All", ...new Set(ofType.map((p) => p.category))];
  chips.innerHTML = cats
    .map((c) => `<button type="button" class="chip" aria-pressed="${c === active}" data-cat="${c}">${c}</button>`)
    .join("");

  function render() {
    const list = ofType.filter((p) => active === "All" || p.category === active);
    count.textContent = list.length ? list.length + " " + nouns[list.length === 1 ? 0 : 1] : "";
    if (!list.length) {
      grid.innerHTML = `<div class="empty" style="grid-column:1/-1"><h2>New ${nouns[1]} are on the way</h2>
        <p>Message us on WhatsApp and we will share what is available right now.</p>
        <a class="btn btn-wa" style="width:auto;display:inline-flex" href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener">Chat on WhatsApp</a></div>`;
      return;
    }
    grid.innerHTML = list
      .map(
        (p) => `
      <a class="card" href="product.html?code=${p.code}">
        <div class="card-img"><img src="${imgPath(p.images[0])}" alt="${p.name}" loading="lazy"></div>
        <div class="card-body">
          <h3>${p.name}</h3>
          <p class="meta">${p.category} · ${p.colours.length} ${p.colours.length === 1 ? "colour" : "colours"}</p>
          <p class="price">${formatPrice(p.price)}</p>
        </div>
      </a>`
      )
      .join("");
  }

  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    active = b.dataset.cat;
    chips.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c === b));
    render();
  });
  render();
})();
