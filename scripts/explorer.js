export function initExplorer() {
  const picker = document.querySelector(".sector-picker");
  const preview = document.querySelector(".system-preview");
  const products = [...document.querySelectorAll(".product")];

  function select(product, index) {
    for (const [position, button] of [...picker.children].entries()) {
      button.setAttribute("aria-pressed", String(index === position));
    }
    preview.querySelector(".system-code").textContent = product.querySelector(".product-code").textContent;
    preview.querySelector("h2").textContent = product.querySelector("h3").textContent;
    preview.querySelector("ul").replaceWith(product.querySelector("ul").cloneNode(true));
    const link = product.querySelector(".product-link").cloneNode(true);
    link.removeAttribute("class");
    preview.querySelector("a").replaceWith(link);
  }

  products.forEach((product, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = product.querySelector("h3").textContent.replace(/^إدارة /u, "");
    button.addEventListener("click", () => select(product, index));
    picker.append(button);
  });
  select(products[0], 0);
  picker.hidden = false;
}
