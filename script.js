let products = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productGrid = document.getElementById("products");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const totalPrice = document.getElementById("total-price");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");

// Fetch Products from API
async function fetchProducts(category = "") {
  let url = "https://fakestoreapi.com/products";
  if (category && category !== "all") {
    url = `https://fakestoreapi.com/products/category/${category}`;
  }
  const res = await fetch(url);
  products = await res.json();
  renderProducts(products);
}

// Render Products
function renderProducts(data) {
  productGrid.innerHTML = "";
  data.forEach((product) => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${product.image}" alt="${product.title}" />
      <h3>${product.title}</h3>
      <p>₹${Math.round(product.price * 85)}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productGrid.appendChild(div);
  });
}

// Add to Cart
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  cart.push(product);
  updateCart();
}

// Remove from Cart
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

// Update Cart
function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.title} - ₹${Math.round(item.price * 85)}
      <button onclick="removeFromCart(${index})">❌</button>
    `;
    cartItems.appendChild(li);
    total += item.price * 85;
  });

  cartCount.textContent = cart.length;
  totalPrice.textContent = total;
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Search Functionality
searchInput.addEventListener("input", () => {
  const term = searchInput.value.toLowerCase();
  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(term)
  );
  renderProducts(filtered);
});

// Category Filter
categorySelect.addEventListener("change", () => {
  const selected = categorySelect.value;
  fetchProducts(selected);
});

// Initialize
window.onload = () => {
  fetchProducts();
  updateCart();
};
