document.addEventListener("DOMContentLoaded", () => {
    const cartItemsDiv = document.getElementById('cart-items');
    const cartTotalDiv = document.getElementById('cart-total');
    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    function displayCartItems() {
        cartItemsDiv.innerHTML = ''; // Clear previous items
        let total = 0;
    
        if (cart.length === 0) {
            cartItemsDiv.innerHTML = '<p>Your cart is empty.</p>';
            cartTotalDiv.innerText = '';
            return;
        }
    
        cart.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.classList.add('cart-item');
            itemDiv.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h3>${item.name}</h3>
                    <p class="price">${item.price}</p>
                    <button class="remove-from-cart" data-name="${item.name}">Remove</button>
                </div>
            `;
            cartItemsDiv.appendChild(itemDiv);
            total += parseInt(item.price.replace('₹', '').replace(',', ''), 10);
        });
    
        cartTotalDiv.innerText = `Total: ₹${total.toLocaleString()}`;
    
        // Add event listeners to the "Remove" buttons (moved here to re-attach after re-rendering)
        const removeButtons = document.querySelectorAll('.remove-from-cart');
removeButtons.forEach(button => {
    button.addEventListener('click', function() {
        const itemNameToRemove = this.dataset.name;
        removeFromCart(itemNameToRemove);
    });
});
    }

    function removeFromCart(itemName) {
        const itemToRemove = document.querySelector(`.cart-item .remove-from-cart[data-name="${itemName}"]`).closest('.cart-item');
    
        if (itemToRemove) {
            itemToRemove.classList.add('removing');
    
            // Wait for the animation to complete before actually removing from the DOM and localStorage
            setTimeout(() => {
                const updatedCart = cart.filter(item => item.name !== itemName);
                localStorage.setItem('cart', JSON.stringify(updatedCart));
                cart = updatedCart; // Update the local cart array
                displayCartItems(); // Re-renders the cart, and the removed item will be gone
                updateCartCount(); // Update the cart count in the header
            }, 300); // The timeout duration should match the CSS transition duration (0.3s = 300ms)
        }
    }

    function updateCartCount() {
        const cartCountElement = document.getElementById('cart-indicator');
        if (cartCountElement) {
            cartCountElement.innerText = `🛒 (${cart.length})`;
        }
    }

    displayCartItems();
    updateCartCount(); // Update cart count on cart page load
});


// ... existing cart.js code ...

const checkoutBtn = document.getElementById('checkout-btn');
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', simulateCheckout);
}

function simulateCheckout() {
    alert("Thank you for your order! (Checkout functionality is basic in this stage)");

    // Optional: Clear the cart after checkout simulation
    localStorage.removeItem('cart');
    cart = []; // Update the local cart array
    displayCartItems(); // Re-render the empty cart
    updateCartCount(); // Update the header cart count to 0

    // Optional: Redirect to a "Thank You" page (you would need to create this)
    // window.location.href = 'thankyou.html';
}

// Call displayCartItems and updateCartCount on page load
document.addEventListener("DOMContentLoaded", () => {
    cartItemsDiv = document.getElementById('cart-items');
    cartTotalDiv = document.getElementById('cart-total');
    displayCartItems();
    updateCartCount();
});