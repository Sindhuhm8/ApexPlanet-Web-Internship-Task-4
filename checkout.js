// Load cart data from localStorage
const orderSummary = document.getElementById("order-summary");
let cart = JSON.parse(localStorage.getItem("cart")) || [];

if (cart.length === 0) {
  orderSummary.innerHTML = "<p>Your cart is empty. Go back and shop!</p>";
} else {
  let total = 0;
  let html = "<h2>Your Items:</h2><ul>";

  cart.forEach(item => {
    total += item.price;
    html += `<li>${item.name} - ₹${item.price}</li>`;
  });

  html += `</ul><h3>Total: ₹${total}</h3>`;
  html += `<button onclick="placeOrder()">Place Order</button>`;

  orderSummary.innerHTML = html;
}

function placeOrder() {
  alert("✅ Order placed successfully!");
  localStorage.removeItem("cart");
  window.location.href = "index.html";
}
