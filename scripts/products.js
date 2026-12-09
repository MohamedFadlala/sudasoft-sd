export function initFilters() {
  const filters = document.querySelector(".filters");
  const buttons = [...filters.querySelectorAll("[data-filter]")];
  const cards = [...document.querySelectorAll(".product[data-sector]")];
  const status = document.querySelector("#filter-status");
  const number = new Intl.NumberFormat("ar-SD-u-nu-arab");

  function applyFilter(selected) {
    const sector = selected.dataset.filter;
    buttons.forEach((button) => button.setAttribute("aria-pressed", String(button === selected)));
    cards.forEach((card) => {
      card.hidden = sector !== "all" && sector !== card.dataset.sector;
    });
    const count = cards.filter((card) => !card.hidden).length;
    status.textContent = `عدد الأنظمة المعروضة: ${number.format(count)}`;
  }

  const url = new URL(window.location.href);
  applyFilter(buttons.find((button) => button.dataset.filter === url.searchParams.get("sector")) ?? buttons[0]);
  filters.hidden = false;
  filters.addEventListener("click", (event) => {
    const selected = event.target.closest("[data-filter]");
    if (!selected) return;

    applyFilter(selected);
    const next = new URL(window.location.href);
    const sector = selected.dataset.filter;
    if (sector === "all") next.searchParams.delete("sector");
    else next.searchParams.set("sector", sector);
    history.replaceState(null, "", next);
  });
}
