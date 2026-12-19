/* =========================================================
   VIHAALAYAM – shared header & footer
   Edit the menu, footer links or text HERE and every page updates.
   Each page marks itself with <body data-page="..."> so the right
   menu item is highlighted: home | sarees | nighties | product | about | contact
   ========================================================= */
(function () {
  const script = document.currentScript;
  const part = script.dataset.part;
  const page = document.body.dataset.page || "";
  const cur = (...keys) => (keys.includes(page) ? ' aria-current="page"' : "");

  const header = `
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap">
    <a class="brand" href="./" aria-label="${SHOP_NAME} home"><img src="images/logo.png" alt="${SHOP_NAME}"></a>
    <button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav class="site-nav" id="nav" aria-label="Main">
      <a href="./"${cur("home")}>Home</a>
      <div class="has-sub">
        <a href="products"${cur("sarees", "nighties", "product")}>Collection</a>
        <button type="button" class="sub-btn" aria-expanded="false" aria-controls="sub-collection" aria-label="Show collection menu"><svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true"><path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <ul class="submenu" id="sub-collection">
          <li><a href="products"${cur("sarees")}>Sarees collection</a></li>
          <li><a href="nighties"${cur("nighties")}>Nighties collection</a></li>
        </ul>
      </div>
      <a href="about"${cur("about")}>About us</a>
      <a href="contact"${cur("contact")}>Contact us</a>
    </nav>
  </div>
</header>`;

  const footer = `
<footer class="site-footer">
  <div class="wrap foot-grid">
    <div>
      <img src="images/logo-footer.png" alt="${SHOP_NAME}">
      <p>Handpicked sarees that bring heritage weaves into everyday and festive wardrobes.</p>
    </div>
    <div>
      <h3>Explore</h3>
      <ul>
        <li><a href="./">Home</a></li>
        <li><a href="products">Sarees collection</a></li>
        <li><a href="nighties">Nighties collection</a></li>
        <li><a href="about">About us</a></li>
        <li><a href="contact">Contact us</a></li>
      </ul>
    </div>
    <div>
      <h3>Get in touch</h3>
      <ul>
        <li><a href="${WA_DEFAULT_LINK}" target="_blank" rel="noopener">WhatsApp: ${PHONE_DISPLAY}</a></li>
        <li><a href="tel:+${WHATSAPP_NUMBER}">Call: ${PHONE_DISPLAY}</a></li>
        <li><a href="contact">Send us a message</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap copy">© <span data-year>2026</span> ${SHOP_NAME}. All rights reserved.</div>
</footer>
<a class="float-wa" href="${WA_DEFAULT_LINK}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
  <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2Zm5.8 14.1c-.25.7-1.45 1.33-2 1.4-.52.07-1.17.1-1.9-.12a16 16 0 0 1-1.72-.64c-3-1.3-4.95-4.33-5.1-4.53-.15-.2-1.22-1.62-1.22-3.1s.77-2.2 1.05-2.5c.27-.3.6-.37.8-.37h.57c.18 0 .43-.07.67.52.25.6.85 2.07.92 2.22.08.15.13.32.03.52-.1.2-.15.32-.3.5-.15.17-.32.38-.45.52-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.05 1.13 1 2.08 1.32 2.38 1.47.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.82 2.02.97.3.15.5.22.57.35.08.12.08.72-.17 1.42Z"/></svg>
</a>`;

  script.insertAdjacentHTML("beforebegin", part === "header" ? header : footer);
})();
