/* Shared: mobile menu + footer year */

// Clean URLs (about, contact ...) need a web host. When the site is opened straight from a
// folder on your computer (file://), add ".html" on click so local testing still works.
if (location.protocol === "file:") {
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || a.target === "_blank") return;
    const href = a.getAttribute("href");
    if (/^([a-z]+:|#)/i.test(href)) return;
    const [, path, rest] = href.match(/^([^?#]*)(.*)$/);
    let file = path;
    if (path === "" || path === "./" || path === "/") file = "index.html";
    else if (!/\.[a-z0-9]+$/i.test(path)) file = path + ".html";
    if (file === path) return;
    e.preventDefault();
    location.href = file + rest;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".menu-btn");
  const nav = document.querySelector(".site-nav");
  if (btn && nav) {
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  }
  // Collection submenu (click/tap + keyboard; hover is handled in CSS)
  document.querySelectorAll(".has-sub").forEach((box) => {
    const toggle = box.querySelector(".sub-btn");
    const setOpen = (open) => {
      box.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open);
    };
    toggle.addEventListener("click", (e) => { e.stopPropagation(); setOpen(!box.classList.contains("open")); });
    document.addEventListener("click", (e) => { if (!box.contains(e.target)) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") { setOpen(false); } });
  });
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
});
