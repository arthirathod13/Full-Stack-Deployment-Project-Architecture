let products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Phone", price: 20000 },
  { id: 3, name: "Headphones", price: 2000 }
];

// CART STORAGE
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// PRODUCTS PAGE
if (document.getElementById("productList")) {
  const list = document.getElementById("productList");

  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;

    list.appendChild(div);
  });
}

// ADD TO CART
function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart!");
}

// CART PAGE
if (document.getElementById("cartList")) {
  const cartList = document.getElementById("cartList");

  let total = 0;

  cart.forEach(c => {
    total += c.price;

    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<h3>${c.name}</h3><p>₹${c.price}</p>`;
    cartList.appendChild(div);
  });

  cartList.innerHTML += `<h2>Total: ₹${total}</h2>`;
}