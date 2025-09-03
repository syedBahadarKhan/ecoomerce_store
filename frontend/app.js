// Fetch products from backend
async function loadProducts() {
  const res = await fetch("/api/products");
  const products = await res.json();
  const container = document.getElementById("products");
  container.innerHTML = products.map(p => `
    <div class="product">
      <h3>${p.name}</h3>
      <p>💲${p.price}</p>
      <button onclick="addToCart('${p._id}')">Add to Cart</button>
    </div>
  `).join("");
}

// Add product to cart
async function addToCart(id) {
  await fetch(`/api/cart/${id}`, { method: "POST" });
  loadCart();
}

// Load cart
async function loadCart() {
  const res = await fetch("/api/cart");
  const cart = await res.json();
  document.getElementById("cart").innerHTML = cart.map(id => `<li>${id}</li>`).join("");
}

loadProducts();
loadCart();
