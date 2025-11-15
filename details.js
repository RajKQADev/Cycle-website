// Function to update the cart count in the header (if it exists on this page)
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCountElement = document.getElementById('cart-indicator');
    if (cartCountElement) {
        cartCountElement.innerText = `🛒 (${cart.length})`;
    }
    console.log('Cart count updated to:', cart.length); // Add this for debugging
}


document.addEventListener("DOMContentLoaded", () => {
    const cycleInfoDiv = document.getElementById("cycle-info");
    const cycleDetails = JSON.parse(localStorage.getItem('currentCycle'));

    if (cycleDetails) {
        cycleInfoDiv.innerHTML = `
    <div class="detail-image">
        <img src="${cycleDetails.image}" alt="${cycleDetails.name}">
    </div>
    <div class="detail-content">
        <h2>${cycleDetails.name}</h2>
        <p class="price">Price: ${cycleDetails.price}</p>
        <p>Location: ${cycleDetails.location}</p>
        <p>Brand: ${cycleDetails.brand}</p>
        <p>Model Year: ${cycleDetails.modelYear}</p>
        <p>Frame Material: ${cycleDetails.frameMaterial}</p>
        <p>Gears: ${cycleDetails.gears}</p>
        <p>Condition: ${cycleDetails.condition}</p>
        <p class="description">${cycleDetails.description}</p>
        <button id="add-to-cart-btn" data-cycle='${JSON.stringify(cycleDetails)}'>Add to Cart</button>
        <button onclick="window.location.href='index.html'">Back to Listings</button>
    </div>
`;

        const addToCartBtn = document.getElementById('add-to-cart-btn');
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', function() {
                const cycleToAdd = JSON.parse(this.dataset.cycle);
                addToCart(cycleToAdd);
            });
        }
    } else {
        cycleInfoDiv.innerHTML = "<p>No cycle details found.</p>";
    }

    // Call updateCartCount on page load for details page as well
    updateCartCount();
});

function addToCart(cycle) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const isAlreadyInCart = cart.some(item => item.name === cycle.name);

    if (!isAlreadyInCart) {
        cart.push(cycle);
        localStorage.setItem('cart', JSON.stringify(cart));
        console.log('Cart after adding:', cart); // Add this for debugging
        updateCartCount(); // Make sure this line is here
    } else {
        alert(`${cycle.name} is already in your cart.`);
    }
}

const addToCartBtn = document.getElementById('add-to-cart-btn');
if (addToCartBtn) {
    addToCartBtn.addEventListener('click', function() {
        const cycleToAdd = JSON.parse(this.dataset.cycle);
        addToCart(cycleToAdd);
    });
}


