/* Shared: mobile menu + footer year */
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
