/* Product detail page + WhatsApp order */
(function () {
  const root = document.getElementById("product");
  const code = new URLSearchParams(location.search).get("code");
  const p = PRODUCTS.find((x) => x.code === code);

  if (!p) {
    root.innerHTML = `<div class="empty"><h1>We couldn't find that saree</h1>
      <p>The link may be old. Browse the collection to find it.</p>
      <a class="btn" href="products.html">View collection</a></div>`;
    return;
  }

  document.title = p.name + " | VIHAALAYAM";
  const isNightie = p.type === "nightie";
  const noun = isNightie ? "nightee" : "saree";
  const listPage = isNightie ? "nightees.html" : "products.html";
  const listLabel = isNightie ? "Nightees collection" : "Sarees collection";

  // Which photo belongs to which colour.
  // 1) explicit: colourImages: { "Olive Green": "VHL002-2.jpeg" } in products.js
  // 2) otherwise: the Nth colour uses the Nth photo (when the counts match)
  function imageForColour(c) {
    if (p.colourImages && p.colourImages[c]) return p.colourImages[c];
    const i = p.colours.indexOf(c);
    if (p.images.length === p.colours.length && i > -1) return p.images[i];
    return null;
  }
  let colour = p.colours[0];
  let qty = 1;

  root.innerHTML = `
    <div class="gallery">
      <div class="thumbs" role="tablist" aria-label="Product photos">
        ${p.images.map((f, i) => `<button type="button" class="thumb" role="tab" aria-selected="${i === 0}" data-i="${i}"><img src="${imgPath(f)}" alt="${p.name} view ${i + 1}"></button>`).join("")}
      </div>
      <div class="main-img"><img id="main-img" src="${imgPath(p.images[0])}" alt="${p.name}"></div>
    </div>
    <div class="info">
      <p class="crumbs"><a href="${listPage}">${listLabel}</a> / ${p.category}</p>
      
      <fieldset class="opt">
        <legend>Colour: <strong id="colour-label">${colour}</strong></legend>
        <div class="options">
          ${p.colours.map((c, i) => `<button type="button" class="opt-btn" aria-pressed="${i === 0}" data-colour="${c}">${c}</button>`).join("")}
        </div>
      </fieldset>
      <h1>${p.name}</h1>
      <p class="code">Product code: ${p.code}</p>
      <p class="price big">${formatPrice(p.price)}</p>
      <p class="tax">Inclusive of all taxes. Delivery charges are confirmed on WhatsApp.</p>
      <p class="desc">${p.description}</p>

      <div class="opt">
        <span class="legend">Quantity</span>
        <div class="qty">
          <button type="button" id="minus" aria-label="Decrease quantity">−</button>
          <output id="qty" aria-live="polite">1</output>
          <button type="button" id="plus" aria-label="Increase quantity">+</button>
        </div>
      </div>

      <button type="button" class="btn btn-wa" id="buy">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2Zm5.8 14.1c-.25.7-1.45 1.33-2 1.4-.52.07-1.17.1-1.9-.12a16 16 0 0 1-1.72-.64c-3-1.3-4.95-4.33-5.1-4.53-.15-.2-1.22-1.62-1.22-3.1s.77-2.2 1.05-2.5c.27-.3.6-.37.8-.37h.57c.18 0 .43-.07.67.52.25.6.85 2.07.92 2.22.08.15.13.32.03.52-.1.2-.15.32-.3.5-.15.17-.32.38-.45.52-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.05 1.13 1 2.08 1.32 2.38 1.47.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.82 2.02.97.3.15.5.22.57.35.08.12.08.72-.17 1.42Z"/></svg>
        Buy now on WhatsApp
      </button>

      <div class="details">
        <h2>Product details</h2>
        <dl>${Object.entries(p.details).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
      </div>
    </div>`;

  const main = document.getElementById("main-img");
  function showImage(file) {
    const i = Math.max(0, p.images.indexOf(file));
    main.src = imgPath(p.images[i]);
    root.querySelectorAll(".thumb").forEach((t) => t.setAttribute("aria-selected", +t.dataset.i === i));
  }
  root.querySelector(".thumbs").addEventListener("click", (e) => {
    const b = e.target.closest(".thumb");
    if (!b) return;
    showImage(p.images[+b.dataset.i]);
  });

  root.querySelector(".options").addEventListener("click", (e) => {
    const b = e.target.closest(".opt-btn");
    if (!b) return;
    colour = b.dataset.colour;
    document.getElementById("colour-label").textContent = colour;
    root.querySelectorAll(".opt-btn").forEach((o) => o.setAttribute("aria-pressed", o === b));
    const file = imageForColour(colour);
    if (file) showImage(file);
  });

  const qtyEl = document.getElementById("qty");
  document.getElementById("minus").onclick = () => { qty = Math.max(1, qty - 1); qtyEl.textContent = qty; };
  document.getElementById("plus").onclick = () => { qty = Math.min(20, qty + 1); qtyEl.textContent = qty; };

  document.getElementById("buy").addEventListener("click", () => {
    const msg =
`Hello ${SHOP_NAME},

I am interested in purchasing this ${noun}.
- Product: ${p.name}
- Product Code: ${p.code}
- Price: ${formatPrice(p.price)}
- Colour: ${colour}
- Quantity: ${qty}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });
})();
