
const products = [
    {
        name: "Fresh Tomatoes",
        category: "Vegetables",
        price: 35,
        unit: "kg",
        farmer: "Local Farmer",
        image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=600"
    },
    {
        name: "Organic Bananas",
        category: "Fruits",
        price: 50,
        unit: "dozen",
        farmer: "Local Farmer",
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600"
    },
    {
        name: "Fresh Wheat",
        category: "Grains",
        price: 42,
        unit: "kg",
        farmer: "Local Farmer",
        image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600"
    }
];

const productList = document.getElementById("product-list");

function displayProducts() {
    if (!productList) return;

    productList.innerHTML = products.map(product => `
        <article class="product-card">
            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
            >

            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.category}</p>
                <p>Sold by: ${product.farmer}</p>
                <span class="product-price">
                    ₹${product.price} / ${product.unit}
                </span>
            </div>
        </article>
    `).join("");
}

document.addEventListener("DOMContentLoaded", displayProducts);

