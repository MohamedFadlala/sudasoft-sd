export function initMenu() {
  const button = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");
  const mobile = window.matchMedia("(max-width: 700px)");

  function setOpen(open) {
    button.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  }

  function syncLayout() {
    button.hidden = !mobile.matches;
    setOpen(false);
  }

  document.documentElement.classList.add("js");
  syncLayout();
  mobile.addEventListener("change", syncLayout);
  button.addEventListener("click", () => setOpen(button.getAttribute("aria-expanded") === "false"));

  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!mobile.matches || !link) return;

    const section = document.querySelector(link.hash);
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
    setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || button.getAttribute("aria-expanded") !== "true") return;
    setOpen(false);
    button.focus();
  });
}
