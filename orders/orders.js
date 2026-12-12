
// Get cart data
function getCart() {
    return JSON.parse(localStorage.getItem("customerCart")) || [];
}

// Display checkout summary
function displayCheckout() {
    const cart = getCart();
    const checkoutItems = document.getElementById("checkoutItems");
    const checkoutTotal = document.getElementById("checkoutTotal");

    if (!checkoutItems || !checkoutTotal) return;

    if (cart.length === 0) {
        checkoutItems.innerHTML = "<p>Your cart is empty.</p>";
        checkoutTotal.textContent = "0";
        return;
    }

    checkoutItems.innerHTML = cart.map(item => `
        <p>
            ${escapeHTML(item.name)} × ${item.cartQuantity}
            — ₹${item.price * item.cartQuantity}
        </p>
    `).join("");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.cartQuantity, 0
    );

    checkoutTotal.textContent = total;
}

// Safely display text
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Place order
function placeOrder(event) {
    event.preventDefault();

    const cart = getCart();

    if (cart.length === 0) {
        alert("Your cart is empty. Please add products first.");
        return;
    }

    const customerName =
        document.getElementById("customerName").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const address =
        document.getElementById("address").value.trim();

    const payment =
        document.getElementById("payment").value;

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.cartQuantity, 0
    );

    const order = {
        orderId: "FC" + Date.now(),
        customerName,
        phone,
        address,
        payment,
        items: cart,
        total,
        status: "Order Placed",
        date: new Date().toLocaleString()
    };

    const orders = JSON.parse(localStorage.getItem("farmOrders")) || [];

    orders.push(order);

    localStorage.setItem("farmOrders", JSON.stringify(orders));

    // Clear cart after successful demo order
    localStorage.removeItem("customerCart");

    // Save latest order for confirmation page
    localStorage.setItem("latestOrder", JSON.stringify(order));

    window.location.href = "confirmation.html";
}

// Attach form event
const checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {
    checkoutForm.addEventListener("submit", placeOrder);
}

// Display summary when checkout page opens
displayCheckout();



// Display latest order confirmation
function displayConfirmation() {
    const confirmationDetails =
        document.getElementById("confirmationDetails");

    if (!confirmationDetails) return;

    const order = JSON.parse(localStorage.getItem("latestOrder"));

    if (!order) {
        confirmationDetails.innerHTML =
            "<p>No recent order found.</p>";
        return;
    }

    const orderItems = order.items.map(item => `
        <p>
            ${escapeHTML(item.name)} × ${item.cartQuantity}
            — ₹${item.price * item.cartQuantity}
        </p>
    `).join("");

    confirmationDetails.innerHTML = `
        <h3>Thank you, ${escapeHTML(order.customerName)}!</h3>
        <p>Your demo order has been placed successfully.</p>
        <p><strong>Order ID:</strong> ${escapeHTML(order.orderId)}</p>
        <p><strong>Date:</strong> ${escapeHTML(order.date)}</p>
        <p><strong>Payment:</strong> ${escapeHTML(order.payment)}</p>
        <p><strong>Delivery Address:</strong> ${escapeHTML(order.address)}</p>
        <h3>Ordered Products</h3>
        ${orderItems}
        <h3>Total: ₹${order.total}</h3>
        <p><strong>Status:</strong> ${escapeHTML(order.status)}</p>
    `;
}

displayConfirmation();


// Display previous orders
function displayOrderHistory() {
    const orderHistory = document.getElementById("orderHistory");

    if (!orderHistory) return;

    const orders = JSON.parse(localStorage.getItem("farmOrders")) || [];

    if (orders.length === 0) {
        orderHistory.innerHTML = "<p>No orders have been placed yet.</p>";
        return;
    }

    orderHistory.innerHTML = orders.slice().reverse().map(order => `
        <div class="product-card">
            <h3>Order ID: ${escapeHTML(order.orderId)}</h3>
            <p><strong>Date:</strong> ${escapeHTML(order.date)}</p>
            <p><strong>Customer:</strong> ${escapeHTML(order.customerName)}</p>
            <p><strong>Total:</strong> ₹${order.total}</p>
            <p><strong>Payment:</strong> ${escapeHTML(order.payment)}</p>
            <p><strong>Status:</strong> ${escapeHTML(order.status)}</p>
            <h4>Products:</h4>
            ${order.items.map(item => `
                <p>${escapeHTML(item.name)} × ${item.cartQuantity}</p>
            `).join("")}
        </div>
    `).join("");
}

displayOrderHistory();

