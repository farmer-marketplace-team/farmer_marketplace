
function getCart() {
    return JSON.parse(localStorage.getItem("customerCart")) || [];
}

function displayCart() {
    const cart = getCart();
    const cartItems = document.getElementById("cartItems");
    const cartSummary = document.getElementById("cartSummary");

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty. Start shopping!</p>";
        cartSummary.style.display = "none";
        return;
    }

    cartSummary.style.display = "block";

    cartItems.innerHTML = cart.map(item => `
        <div class="product-card">
            <h3>${escapeHTML(item.name)}</h3>
            <p>Price: ₹${item.price}</p>
            <p>Quantity: ${item.cartQuantity}</p>
            <p>Subtotal: ₹${item.price * item.cartQuantity}</p>
            <button onclick="changeQuantity(${item.id}, -1)">−</button>
            <button onclick="changeQuantity(${item.id}, 1)">+</button>
            <button onclick="removeItem(${item.id})">Remove</button>
        </div>
    `).join("");

    const totalItems = cart.reduce(
        (sum, item) => sum + item.cartQuantity, 0
    );

    const totalAmount = cart.reduce(
        (sum, item) => sum + item.price * item.cartQuantity, 0
    );

    document.getElementById("totalItems").textContent = totalItems;
    document.getElementById("totalAmount").textContent = totalAmount;
}

function changeQuantity(id, change) {
    let cart = getCart();
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.cartQuantity += change;

    if (item.cartQuantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    localStorage.setItem("customerCart", JSON.stringify(cart));
    displayCart();
}

function removeItem(id) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== id);

    localStorage.setItem("customerCart", JSON.stringify(cart));
    displayCart();
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function proceedToCheckout() {
    alert("Checkout simulation will be implemented in the next module.");
}

displayCart();
