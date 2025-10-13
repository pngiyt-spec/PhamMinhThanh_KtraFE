// Product data
const products = [
    { id: 1, name: 'T-Shirt', basePrice: 19.97 },
    { id: 2, name: 'Hoodie', basePrice: 29.97 },
    { id: 3, name: 'Cap', basePrice: 14.97 }
];

// Size price adjustment
const sizePrices = {
    S: 0,
    M: 2,
    L: 4
};

// Cart array
let cart = [];

// Update price when product, size, or quantity changes
function updatePrice() {
    const productId = parseInt(document.getElementById('product').value);
    const size = document.getElementById('size').value;
    const quantity = parseInt(document.getElementById('quantity').value);

    const product = products.find(p => p.id === productId);
    let price = product.basePrice + (sizePrices[size] || 0);
    let total = price * quantity;

    document.getElementById('price').textContent = `$${price.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// Add item to cart
function addToCart() {
    const productId = parseInt(document.getElementById('product').value);
    const size = document.getElementById('size').value;
    const quantity = parseInt(document.getElementById('quantity').value);

    const product = products.find(p => p.id === productId);
    let price = product.basePrice + (sizePrices[size] || 0);

    cart.push({
        product: product.name,
        size: size,
        quantity: quantity,
        price: price
    });

    renderCart();
}

// Render cart items
function renderCart() {
    const cartList = document.getElementById('cart');
    cartList.innerHTML = '';
    cart.forEach((item, index) => {
        const li = document.createElement('li');
        li.textContent = `${item.quantity} x ${item.product} (${item.size}) - $${(item.price * item.quantity).toFixed(2)}`;
        cartList.appendChild(li);
    });
}

// Event listeners
document.getElementById('product').addEventListener('change', updatePrice);
document.getElementById('size').addEventListener('change', updatePrice);
document.getElementById('quantity').addEventListener('input', updatePrice);
document.getElementById('addToCart').addEventListener('click', addToCart);

// Initial price update
updatePrice();