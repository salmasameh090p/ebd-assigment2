export function readForm() {
  return {
    name: document.querySelector("#name").value.trim(),
    price: Number(document.querySelector("#price").value),
  };
}

export function clearForm() {
  document.querySelector("#name").value = "";
  document.querySelector("#price").value = "";
}

export function renderList(items) {
  const list = document.querySelector("#list");
  list.textContent = "";

  for (const item of items) {
    const card = document.createElement("li");
    card.classList.add("card");

    const title = document.createElement("h3");
    title.textContent = item.name;

    const tag = document.createElement("p");
    tag.classList.add("price");
    tag.textContent = `${item.price} EGP`;

    card.append(title, tag);
    list.append(card);
  }
}

const products = [];

export function wireForm() {
  const error = document.querySelector("#error");

  document.querySelector("#product-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const item = readForm();

    if (!item.name) {
      error.textContent = "Give the product a name.";
      return;
    }

    if (!(item.price > 0)) {
      error.textContent = "Give the product a price.";
      return;
    }

    error.textContent = "";
    products.push(item);
    renderList(products);
    clearForm();
  });
}