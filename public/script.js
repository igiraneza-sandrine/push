// ===============================
// BASIC E-COMMERCE SCRIPT
// ===============================

// CART STORAGE
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ===============================
// ADD TO CART FUNCTION
// ===============================
function addToCart(product) {
  cart.push(product);
  saveCart();
  updateCartCount();
  alert(`${product.name} added to cart 🛒`);
}

// ===============================
// REMOVE FROM CART
// ===============================
function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartCount();
  renderCart();
}

// ===============================
// SAVE CART TO LOCAL STORAGE
// ===============================
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ===============================
// UPDATE CART ICON COUNT
// ===============================
function updateCartCount() {
  const cartCount = document.querySelector("#cart-count");
  if (cartCount) {
    cartCount.textContent = cart.length;
  }
}

// ===============================
// RENDER CART ITEMS (if cart page exists)
// ===============================
function renderCart() {
  const cartContainer = document.querySelector("#cart-items");

  if (!cartContainer) return;

  cartContainer.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    cartContainer.innerHTML += `
      <div class="cart-item">
        <h4>${item.name}</h4>
        <p>$${item.price}</p>
        <button onclick="removeFromCart(${index})">Remove</button>
      </div>
    `;
  });

  const totalDisplay = document.querySelector("#cart-total");
  if (totalDisplay) {
    totalDisplay.textContent = "Total: $" + total;
  }
}

// ===============================
// INITIAL LOAD
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  renderCart();
});