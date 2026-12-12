
// Demo product data
const products = [
    {
        id: 1,
        name: "Fresh Tomatoes",
        category: "Vegetables",
        price: 30,
        quantity: "10 kg",
        description: "Freshly harvested farm tomatoes."
    },
    {
        id: 2,
        name: "Organic Onions",
        category: "Vegetables",
        price: 40,
        quantity: "15 kg",
        description: "Quality onions directly from farmers."
    },
    {
        id: 3,
        name: "Fresh Bananas",
        category: "Fruits",
        price: 50,
        quantity: "1 dozen",
        description: "Naturally ripened fresh bananas."
    },
    {
        id: 4,
        name: "Mangoes",
        category: "Fruits",
        price: 80,
        quantity: "5 kg",
        description: "Seasonal sweet mangoes."
    },
    {
        id: 5,
        name: "Wheat",
        category: "Grains",
        price: 45,
        quantity: "1 kg",
        description: "Good-quality farm-grown wheat."
    },
    {
        id: 6,
        name: "Rice",
        category: "Grains",
        price: 55,
        quantity: "1 kg",
        description: "Locally grown quality rice."
    },
    {
        id: 7,
        name: "Green Chillies",
        category: "Vegetables",
        price: 35,
        quantity: "1 kg",
        description: "Fresh green chillies."
    },
    {
        id: 8,
        name: "Papaya",
        category: "Fruits",
        price: 35,
        quantity: "1 piece",
        description: "Fresh farm-grown papaya."
    }
];

// Get HTML elements
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const cartCount = document.getElementById("cartCount");

// Display products
function displayProducts(productList) {
    if (productList.length === 0) {
        productGrid.innerHTML = "<p>No products found.</p>";
        return;
    }

    productGrid.innerHTML = productList.map(product => `
        <div class="product-card">
            <h3>${escapeHTML(product.name)}</h3>
            <p>${escapeHTML(product.description)}</p>
            <p><strong>Category:</strong> ${escapeHTML(product.category)}</p>
            <p><strong>Available:</strong> ${escapeHTML(product.quantity)}</p>
            <p class="price">₹${product.price} / unit</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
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

// Search and category filtering
function filterProducts() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchText);
        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filteredProducts);
}

// Add product to cart
function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem("customerCart")) || [];

    const selectedProduct = products.find(product => product.id === productId);

    if (!selectedProduct) return;

    const existingProduct = cart.find(item => item.id === productId);

    if (existingProduct) {
        existingProduct.cartQuantity += 1;
    } else {
        cart.push({
            ...selectedProduct,
            cartQuantity: 1
        });
    }

    localStorage.setItem("customerCart", JSON.stringify(cart));

    updateCartCount();

    alert(selectedProduct.name + " added to cart!");
}

// Update cart item count
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("customerCart")) || [];

    const totalItems = cart.reduce(
        (total, item) => total + item.cartQuantity,
        0
    );

    cartCount.textContent = totalItems;
}

// Event listeners
searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

// Initial display
displayProducts(products);
updateCartCount();
