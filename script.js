let total = 0;

function addToCart(productName, price) {
    const cart = document.getElementById("cart");
    const item = document.createElement("li");
    item.textContent = productName + " - Ksh " + price;
    cart.appendChild(item);

    total += price;
    document.getElementById("total").textContent = total;
}
