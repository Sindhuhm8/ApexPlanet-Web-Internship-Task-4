// ================= PRODUCTS =================
// ================= PRODUCTS =================
const products = [
  { id: 1, name: "Smartphone", category: "electronics", price: 15000, oldPrice: 18000, rating: 4.5, img: "https://images.unsplash.com/photo-1719945421298-f03d3d80c3e1?w=600&auto=format&fit=crop&q=60" },
  { id: 2, name: "Laptop", category: "electronics", price: 55000, oldPrice: 62000, rating: 4.8, img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&auto=format&fit=crop&q=80" },
  { id: 3, name: "Headphones", category: "electronics", price: 2500, oldPrice: 3200, rating: 4.2, img: "https://images.unsplash.com/photo-1577174881658-0f30ed549adc?w=600&auto=format&fit=crop&q=60" },
  { id: 4, name: "T-Shirt", category: "fashion", price: 700, oldPrice: 1000, rating: 4.0, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&auto=format&fit=crop&q=80" },

  // Sneakers with slideshow
  { 
    id: 5, 
    name: "Sneakers", 
    category: "fashion", 
    price: 2500, 
    oldPrice: 3500, 
    rating: 4.6, 
    img: [
      "https://images.unsplash.com/photo-1528701800489-20be9c1b2b48?w=600&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1606813902914-160681391111?w=600&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?w=600&auto=format&fit=crop&q=60"
    ]
  },

  { id: 6, name: "Backpack", category: "fashion", price: 1800, oldPrice: 2400, rating: 4.3, img: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&auto=format&fit=crop&q=60" },
  { id: 7, name: "Programming Book", category: "books", price: 900, oldPrice: 1200, rating: 4.7, img: "https://images.unsplash.com/photo-1580121441575-41bcb5c6b47c?w=600&auto=format&fit=crop&q=60" },
  { id: 8, name: "Novel", category: "books", price: 500, oldPrice: 800, rating: 4.1, img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&auto=format&fit=crop&q=80" },
  { id: 9, name: "Notebook", category: "books", price: 250, oldPrice: 400, rating: 3.9, img: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600&auto=format&fit=crop&q=60" }
];

// ================= CART =================
let cart = [];

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

function updateCart() {
  document.getElementById("cart-count").innerText = cart.length;

  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - ₹${item.price} 
      <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
    `;
    cartItems.appendChild(li);
  });

  cartTotal.textContent = `Total: ₹${total}`;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

// Toggle cart modal
function toggleCartModal() {
  const modal = document.getElementById("cart-modal");
  modal.style.display = modal.style.display === "block" ? "none" : "block";
}
document.getElementById("cart-btn").addEventListener("click", toggleCartModal);
document.getElementById("close-cart").addEventListener("click", () => {
  document.getElementById("cart-modal").style.display = "none";
});

// ================= DISPLAY PRODUCTS =================
function displayProducts(productsList) {
  const productList = document.getElementById("product-list");
  productList.innerHTML = "";

  productsList.forEach(p => {
    let stars = "⭐".repeat(Math.floor(p.rating));
    if (p.rating % 1 !== 0) stars += "✨";
    const discount = Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);

    let imgTag;
    if (p.id === 5 && Array.isArray(p.img)) {
      imgTag = `<img src="${p.img[0]}" alt="${p.name}" id="sneakers-img">`;
    } else {
      imgTag = `<img src="${p.img}" alt="${p.name}">`;
    }

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      ${imgTag}
      <h3>${p.name}</h3>
      <p><span class="price">₹${p.price}</span> 
         <span class="old-price">₹${p.oldPrice}</span> 
         <span class="discount">-${discount}%</span></p>
      <p class="rating">${stars} (${p.rating})</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    productList.appendChild(card);

    // Sneakers slideshow
    if (p.id === 5 && Array.isArray(p.img)) {
      let index = 0;
      setInterval(() => {
        index = (index + 1) % p.img.length;
        const sneakersImg = document.getElementById("sneakers-img");
        if (sneakersImg) sneakersImg.src = p.img[index];
      }, 3000);
    }
  });
}

// ================= FILTER & SORT =================
function filterCategory(category) {
  if (category === "all") displayProducts(products);
  else displayProducts(products.filter(p => p.category === category));
}

function sortProducts(order) {
  let sorted = [...products];
  if (order === "low-high") sorted.sort((a, b) => a.price - b.price);
  else if (order === "high-low") sorted.sort((a, b) => b.price - a.price);
  displayProducts(sorted);
}

// ================= DARK MODE =================
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}
document.getElementById("dark-mode-btn").addEventListener("click", toggleDarkMode);

// ================= HERO SLIDESHOW =================
const hero = document.querySelector('.hero');
const heroImages = [
  "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&auto=format&fit=crop&q=60",
  "https://plus.unsplash.com/premium_photo-1682435561654-20d84cef00eb?w=600&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=600&auto=format&fit=crop&q=60"
];
let heroIndex = 0;
function changeHeroBackground() {
  hero.style.backgroundImage = `url('${heroImages[heroIndex]}')`;
  heroIndex = (heroIndex + 1) % heroImages.length;
}
changeHeroBackground();
setInterval(changeHeroBackground, 5000);

// ================= INIT =================
displayProducts(products);
