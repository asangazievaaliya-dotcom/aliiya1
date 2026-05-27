const products = [
    { id: 1, name: "Wireless Headphones", description: "Comfortable headphones with clear sound.", price: 49.99, icon: "🎧" },
    { id: 2, name: "Smart Watch", description: "A stylish watch for daily activity tracking.", price: 79.99, icon: "⌚" },
    { id: 3, name: "Laptop Backpack", description: "Modern backpack for school, work, and travel.", price: 39.99, icon: "🎒" },
    { id: 4, name: "Phone Case", description: "Protective case with a simple clean design.", price: 14.99, icon: "📱" },
    { id: 5, name: "Desk Lamp", description: "Minimal desk lamp for study and productivity.", price: 24.99, icon: "💡" },
    { id: 6, name: "Coffee Mug", description: "Reusable mug for coffee, tea, or hot chocolate.", price: 9.99, icon: "☕" }
];

let cart = [];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const totalPrice = document.getElementById("total-price");

function displayProducts() {
    productList.innerHTML = "";

    products.forEach(product => {
        const productCard = document.createElement("div");
        productCard.className = "product-card";

        productCard.innerHTML = `
            <div class="product-icon">${product.icon}</div>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="price">$${product.price.toFixed(2)}</div>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;

        productList.appendChild(productCard);
    });
}

function addToCart(productId) {
    const selectedProduct = products.find(product => product.id === productId);
    cart.push(selectedProduct);
    updateCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function updateCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    } else {
        cart.forEach((item, index) => {
            const cartItem = document.createElement("div");
            cartItem.className = "cart-item";

            cartItem.innerHTML = `
                <span>${item.icon} ${item.name}</span>
                <strong>$${item.price.toFixed(2)}</strong>
                <button onclick="removeFromCart(${index})">Remove</button>
            `;

            cartItems.appendChild(cartItem);
        });
    }

    cartCount.textContent = cart.length;
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    totalPrice.textContent = total.toFixed(2);
}

function clearCart() {
    cart = [];
    updateCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add items before checkout.");
    } else {
        alert("Thank you for shopping with Aliia Store! This is a demo checkout.");
        clearCart();
    }
}

displayProducts();
