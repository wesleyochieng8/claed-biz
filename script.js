<<<<<<< HEAD
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart");
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  if (!cartItems) return;

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - KSh ${item.price}`;
    cartItems.appendChild(li);
    total += item.price;
  });

  cartTotal.textContent = "Total: KSh " + total;
}

function checkout() {
  alert("Order placed successfully!");
  cart = [];
  localStorage.removeItem("cart");
  renderCart();
}

renderCart();

const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("formMessage").textContent =
      "Message sent successfully!";
    this.reset();
  });
}






=======
let total = 0;

function addToCart(productName, price) {
    const cart = document.getElementById("cart");
    const item = document.createElement("li");
    item.textContent = productName + " - Ksh " + price;
    cart.appendChild(item);

    total += price;
    document.getElementById("total").textContent = total;
}
>>>>>>> afe8000330db8db014a97e1abb9a8d116187edab
