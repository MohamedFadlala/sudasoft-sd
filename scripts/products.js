export function initFilters() {
  const filters = document.querySelector(".filters");
  const buttons = [...filters.querySelectorAll("[data-filter]")];
  const cards = [...document.querySelectorAll(".product[data-sector]")];
  const status = document.querySelector("#filter-status");
  const number = new Intl.NumberFormat("ar-SD-u-nu-arab");

  filters.hidden = false;
  filters.addEventListener("click", (event) => {
    const selected = event.target.closest("[data-filter]");
    if (!selected) return;

    buttons.forEach((button) => button.setAttribute("aria-pressed", String(button === selected)));

    const sector = selected.dataset.filter;
    cards.forEach((card) => {
      card.hidden = sector !== "all" && sector !== card.dataset.sector;
    });

    const count = cards.filter((card) => !card.hidden).length;
    status.textContent = `عدد الأنظمة المعروضة: ${number.format(count)}`;
  });
}
