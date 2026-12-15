// AI-assisted (Claude), checked by me
// Loads products, shows cards, and handles search and category filter.

let products = [];
let selectedCategory = "All";

const grid = document.getElementById("product-grid");
const statusBox = document.getElementById("status");
const searchInput = document.getElementById("search-input");
const resultCount = document.getElementById("result-count");
const filterBox = document.getElementById("filter-buttons");

function formatPrice(amount) {
  return amount.toLocaleString("en-IN", { style: "currency", currency: "INR" });
}

async function loadProducts() {
  statusBox.textContent = "Loading products…";
  try {
    const response = await fetch("data/products.json");
    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }
    products = await response.json();
    statusBox.textContent = "";
    showProducts();
  } catch (error) {
    statusBox.textContent = "Sorry, products could not be loaded. Please refresh.";
    console.error(error);
  }
}

function createCard(product) {
  const card = document.createElement("article");
  card.className = "card";

  const image = document.createElement("img");
  image.src = "https://placehold.co/300x200?text=" + product.id;
  image.alt = product.name;
  image.width = 300;
  image.height = 200;

  const name = document.createElement("h3");
  name.textContent = product.name;

  const category = document.createElement("p");
  category.textContent = product.category;

  const price = document.createElement("p");
  price.textContent = formatPrice(product.price);

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Add to cart";

  card.append(image, name, category, price);

  if (!product.inStock) {
    const label = document.createElement("p");
    const strong = document.createElement("strong");
    strong.textContent = "Out of stock";
    label.appendChild(strong);
    card.appendChild(label);
    button.disabled = true;
  } else {
    button.addEventListener("click", function () {
      addToCart(product);
    });
  }

  card.appendChild(button);
  return card;
}

function showProducts() {
  if (products.length === 0) {
    return;
  }
  const text = searchInput.value.trim().toLowerCase();

  const matches = products.filter(function (product) {
    const categoryOk = selectedCategory === "All" || product.category === selectedCategory;
    const nameOk = product.name.toLowerCase().includes(text);
    return categoryOk && nameOk;
  });

  grid.innerHTML = "";
  if (matches.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No products match your search.";
    grid.appendChild(message);
  } else {
    matches.forEach(function (product) {
      grid.appendChild(createCard(product));
    });
  }
  resultCount.textContent = "Showing " + matches.length + " of " + products.length + " products";
}

filterBox.addEventListener("click", function (event) {
  const clicked = event.target.closest("button");
  if (!clicked) {
    return;
  }
  selectedCategory = clicked.textContent;
  filterBox.querySelectorAll("button").forEach(function (button) {
    button.setAttribute("aria-pressed", button === clicked ? "true" : "false");
  });
  showProducts();
});

searchInput.addEventListener("input", showProducts);

loadProducts();
