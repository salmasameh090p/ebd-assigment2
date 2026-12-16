import { items } from "./items.js";

export function renderItems(list) {
  const container = document.querySelector("#list");
  container.textContent = "";

  for (const item of list) {
    const li = document.createElement("li");
    li.classList.add("stock-line");
    li.textContent = `${item.name} (${item.category})`;
    container.append(li);
  }
}

export function matching() {
  return items.filter((item) => item.inStock === true);
}

export function start() {
  renderItems(items);

  document.querySelector("#show-some").addEventListener("click", () => {
    renderItems(matching());
  });
}