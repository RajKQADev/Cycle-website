const cycles = [
  {
      name: "Hero Sprint Pro",
      price: "₹7500",
      location: "Delhi",
      image: "images/cycle-1.jpg",
      description: "A reliable and comfortable city bike...",
      category: "City",
      coordinates: { latitude: 28.6139, longitude: 77.2090 },
      brand: "Hero",
      modelYear: 2023,
      frameMaterial: "Steel",
      gears: "Single Speed",
      condition: "Used - Good"
  },
  {
      name: "Atlas Crest MTB",
      price: "₹8500",
      location: "Mumbai",
      image: "images/cycle-2.jpg",
      description: "A sturdy mountain bike...",
      category: "Mountain",
      coordinates: { latitude: 19.0760, longitude: 72.8777 },
      brand: "Atlas",
      modelYear: 2022,
      frameMaterial: "Steel",
      gears: "21 Speed",
      condition: "Used - Excellent"
  },
  {
      name: "Firefox Road Runner",
      price: "₹9500",
      location: "Delhi",
      image: "images/cycle-3.jpg",
      description: "A stylish and fast hybrid bike...",
      category: "Hybrid",
      coordinates: { latitude: 28.6139, longitude: 77.2090 },
      brand: "Firefox",
      modelYear: 2024,
      frameMaterial: "Aluminum",
      gears: "7 Speed",
      condition: "New"
  },
  {
      name: "Hero Blast Kiddo",
      price: "₹4500",
      location: "Bangalore",
      image: "images/cycle-1.jpg",
      description: "A fun and safe bike for kids...",
      category: "Kids",
      coordinates: { latitude: 12.9716, longitude: 77.5946 },
      brand: "Hero",
      modelYear: 2021,
      frameMaterial: "Steel",
      gears: "Single Speed",
      condition: "Used - Fair"
  },
  {
      name: "Giant Sedona DX",
      price: "₹12000",
      location: "Mumbai",
      image: "images/cycle-2.jpg",
      description: "An excellent touring bike...",
      category: "Touring",
      coordinates: { latitude: 19.0760, longitude: 72.8777 },
      brand: "Giant",
      modelYear: 2023,
      frameMaterial: "Aluminum",
      gears: "24 Speed",
      condition: "Used - Excellent"
  }
];

let userLatitude;
let userLongitude;
const maxDistance = 200; // Maximum distance in kilometers

function getLocation() {
  if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(showPosition, showError);
  } else {
      alert("Geolocation is not supported by this browser.");
      filterByCategory('All');
  }
}

function showPosition(position) {
  userLatitude = position.coords.latitude;
  userLongitude = position.coords.longitude;
  console.log("User's Latitude:", userLatitude);
  console.log("User's Longitude:", userLongitude);
  filterCyclesByProximity(); // Filter cycles by proximity
}

function showError(error) {
  switch (error.code) {
      case error.PERMISSION_DENIED:
          alert("User denied the request for Geolocation.");
          filterByCategory('All');
          break;
      case error.POSITION_UNAVAILABLE:
          alert("Location information is unavailable.");
          filterByCategory('All');
          break;
      case error.TIMEOUT:
          alert("The request to get user location timed out.");
          filterByCategory('All');
          break;
      case error.UNKNOWN_ERROR:
          alert("An unknown error occurred.");
          filterByCategory('All');
          break;
  }
}

function filterByCategory(category) {
  const container = document.querySelector(".cycle-list");
  container.innerHTML = "";

  const filtered = cycles.filter(cycle => {
      if (category === 'All') {
          return true;
      } else {
          return cycle.category.toLowerCase() === category.toLowerCase();
      }
  });

  renderCycles(filtered);
}

function filterCyclesByProximity() {
  const container = document.querySelector(".cycle-list");
  container.innerHTML = "";

  if (userLatitude && userLongitude) {
      const nearbyCycles = cycles.filter(cycle => {
          const distance = calculateDistance(
              userLatitude,
              userLongitude,
              cycle.coordinates.latitude,
              cycle.coordinates.longitude
          );
          return distance <= maxDistance;
      });

      const locationMessage = `<p>Cycles available within ${maxDistance} km of your current location:</p>`;
      container.insertAdjacentHTML('beforebegin', locationMessage); // Add message before the cycle list

      renderCycles(nearbyCycles);
  } else {
      filterByCategory('All');
  }
}

const quickViewModal = document.getElementById('quickViewModal');
const modalCycleDetails = document.getElementById('modal-cycle-details');
const closeButton = document.querySelector('.close-button');

function openQuickView(cycle) {
  modalCycleDetails.innerHTML = `
      <img src="${cycle.image}" alt="${cycle.name}">
      <h3>${cycle.name}</h3>
      <p class="price">${cycle.price}</p>
      <p>Location: ${cycle.location}</p>
      <p>Brand: ${cycle.brand}</p>
      <p>Model Year: ${cycle.modelYear}</p>
      <p>Frame Material: ${cycle.frameMaterial || 'N/A'}</p>
      <p>Gears: ${cycle.gears || 'N/A'}</p>
      <p>Condition: ${cycle.condition}</p>
      <p class="description">${cycle.description || 'No description available.'}</p>
      <div class="modal-actions">
          <button class="add-to-cart-btn" data-cycle='${JSON.stringify(cycle)}'>Add to Cart</button>
          <button class="view-details-btn" onclick="window.location.href='details.html'">View Full Details</button>
      </div>
  `;
  quickViewModal.classList.add('open'); // Add the 'open' class to show the modal
}


function closeQuickView() {
  quickViewModal.classList.remove('open'); // Remove the 'open' class to hide the modal
}


function renderCycles(cycleArray) {
  const container = document.querySelector(".cycle-list");
  container.innerHTML = "";

  if (cycleArray.length === 0) {
      container.innerHTML = "<p>No cycles found.</p>";
      return;
  }

  cycleArray.forEach(cycle => {
      let distanceText = "";
      if (userLatitude && userLongitude && cycle.coordinates) {
          const distance = calculateDistance(userLatitude, userLongitude, cycle.coordinates.latitude, cycle.coordinates.longitude);
          distanceText = `<br><small>Distance: ${distance.toFixed(2)} km</small>`;
      }

      container.innerHTML += `
          <div class="cycle-card">
              <div class="card-image">
                  <img src="${cycle.image}" alt="${cycle.name}">
              </div>
              <div class="card-details">
                  <h3>${cycle.name}</h3>
                  <p class="price">${cycle.price}</p>
                  <p class="location">${cycle.location}${distanceText}</p>
                  <p class="brand">Brand: ${cycle.brand}</p>
                  <p class="year">Year: ${cycle.modelYear}</p>
                  <div class="card-actions">
                      <button class="quick-view-btn" data-cycle='${JSON.stringify(cycle)}'>Quick View</button>
                      <button class="add-to-cart-btn-home" data-cycle='${JSON.stringify(cycle)}'>Add to Cart</button>
                  </div>
              </div>
          </div>
      `;
  });

  // Add event listeners for the new "Add to Cart" buttons on the homepage
  const addToCartButtons = document.querySelectorAll('.add-to-cart-btn-home');
  addToCartButtons.forEach(button => {
      button.addEventListener('click', function() {
          const cycleToAdd = JSON.parse(this.dataset.cycle);
          addToCart(cycleToAdd);
          showAddToCartNotification(cycleToAdd.name);
      });
  });

  // Add event listeners for the "Quick View" buttons
  const quickViewButtons = document.querySelectorAll('.quick-view-btn');
  quickViewButtons.forEach(button => {
      button.addEventListener('click', function() {
          const cycleDetails = JSON.parse(this.dataset.cycle);
          openQuickView(cycleDetails);
      });
  });
}

function showAddToCartNotification(cycleName) {
  const notification = document.createElement('div');
  notification.classList.add('add-to-cart-notification');
  notification.textContent = `${cycleName} added to cart!`;
  document.body.appendChild(notification);

  // Remove the notification after a short delay
  setTimeout(() => {
      notification.classList.add('fade-out');
      setTimeout(() => {
          document.body.removeChild(notification);
      }, 300); // Duration of the fade-out
  }, 1500); // Duration the notification is visible
}

function showDetails(cycleJSON) {
  const cycle = JSON.parse(decodeURIComponent(cycleJSON));
  localStorage.setItem('currentCycle', JSON.stringify(cycle));
  window.location.href = 'details.html';
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const cartBadge = document.getElementById('cart-badge');
  if (cartBadge) {
      cartBadge.textContent = cart.length;
  }
}


function addToCart(cycle) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const isAlreadyInCart = cart.some(item => item.name === cycle.name);

  if (!isAlreadyInCart) {
      cart.push(cycle);
      localStorage.setItem('cart', JSON.stringify(cart));
      showAddToCartNotification(cycle.name);
      console.log('Cart:', cart);
      updateCartCount(); // This line updates the header cart count
  } else {
      alert(`${cycle.name} is already in your cart.`);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  getLocation(); // Call getLocation when the page loads

  const searchButton = document.querySelector(".hero button");
  if (searchButton) {
      searchButton.addEventListener("click", () => {
          const city = document.querySelector(".hero input").value;
          const filteredByCity = cycles.filter(cycle =>
              cycle.location.toLowerCase().includes(city.toLowerCase())
          );
          renderCycles(filteredByCity);
          const container = document.querySelector(".cycle-list");
          const locationMessage = `<p>Cycles found in ${city}:</p>`;
          container.insertAdjacentHTML('beforebegin', locationMessage);
      });
  }

  const categoryButtons = document.querySelectorAll(".category-filters button");
  categoryButtons.forEach(button => {
      button.addEventListener("click", function () {
          filterByCategory(this.innerText);
      });
  });

  const sortPriceLowButton = document.querySelectorAll(".sort-options button")[0];
  if (sortPriceLowButton) {
      sortPriceLowButton.addEventListener("click", function() {
          sortByPrice('low');
      });
  }

  const sortPriceHighButton = document.querySelectorAll(".sort-options button")[1];
  if (sortPriceHighButton) {
      sortPriceHighButton.addEventListener("click", function() {
          sortByPrice('high');
      });
  }

  const filterPriceButton = document.querySelector(".price-filter button");
  if (filterPriceButton) {
      filterPriceButton.addEventListener("click", filterByPriceRange);
  }

  updateCartCount(); // Initial cart count display

  // Get modal elements
  const quickViewModal = document.getElementById('quickViewModal');
  const closeButton = document.querySelector('.close-button');

  // Event listeners to close the modal
  if (closeButton && quickViewModal) {
      closeButton.addEventListener('click', closeQuickView);
      window.addEventListener('click', function(event) {
          if (event.target == quickViewModal) {
              closeQuickView();
          }
      });
  }
});

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the Earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c; // Distance in km
  return distance;
}

function deg2rad(deg) {
  return deg * (Math.PI / 180);
}

function filterByManualLocation() {
  const city = document.getElementById("manual-location-input").value.trim();
  const container = document.querySelector(".cycle-list");

  if (city) {
      // Remove any existing location messages
      const existingMessage = document.querySelector('.location-message');
      if (existingMessage) {
          existingMessage.remove(); // Remove old message
      }

      const filteredByCity = cycles.filter(cycle =>
          cycle.location.toLowerCase().includes(city.toLowerCase())
      );

      // Add a new location message
      const locationMessage = `<p class="location-message">Cycles found in ${city}:</p>`;
      container.insertAdjacentHTML('beforebegin', locationMessage);

      renderCycles(filteredByCity);
  } else {
      alert("Please enter a city to search.");
      filterByCategory('All'); // Optionally show all cycles if no city is entered
  }
}


function sortCycles(cycles, key, order = 'asc') {
  return [...cycles].sort((a, b) => {
      const valA = key === 'price'
          ? parseInt(a[key].replace('₹', '').replace(',', ''), 10)
          : a[key];
      const valB = key === 'price'
          ? parseInt(b[key].replace('₹', '').replace(',', ''), 10)
          : b[key];

      return order === 'asc' ? valA - valB : valB - valA;
  });
}

function handleSorting(key, order) {
  const container = document.querySelector(".cycle-list");
  container.innerHTML = ""; // Clear previous listings

  const sortedCycles = sortCycles(cycles, key, order);
  renderCycles(sortedCycles); // Render the sorted cycles
}




function filterByPriceRange() {
  const minPriceInput = document.getElementById("min-price").value;
  const maxPriceInput = document.getElementById("max-price").value;

  const minPrice = minPriceInput ? parseInt(minPriceInput, 10) : 0;
  const maxPrice = maxPriceInput ? parseInt(maxPriceInput, 10) : Infinity;

  const container = document.querySelector(".cycle-list");
  container.innerHTML = ""; // Clear previous listings

  const filteredCycles = cycles.filter(cycle => {
      const cyclePrice = parseInt(cycle.price.replace('₹', '').replace(',', ''), 10);
      return cyclePrice >= minPrice && cyclePrice <= maxPrice;
  });

  // Handle empty state
  if (filteredCycles.length === 0) {
      container.innerHTML = "<p>No cycles available within the selected price range.</p>";
      return;
  }

  renderCycles(filteredCycles); // Render the filtered cycles
}


function applyAdditionalFilters() {
  const brandFilter = document.getElementById("brand-filter").value;
  const conditionFilter = document.getElementById("condition-filter").value;
  const modelYearFilter = document.getElementById("model-year-filter").value;
  const frameMaterialFilter = document.getElementById("frame-material-filter").value;

  const container = document.querySelector(".cycle-list");
  container.innerHTML = ""; // Clear previous listings

  const filteredCycles = cycles.filter(cycle => {
      const brandMatch = !brandFilter || cycle.brand.toLowerCase() === brandFilter.toLowerCase();
      const conditionMatch = !conditionFilter || cycle.condition.toLowerCase() === conditionFilter.toLowerCase();
      const modelYearMatch = !modelYearFilter || cycle.modelYear.toString() === modelYearFilter;
      const frameMaterialMatch = !frameMaterialFilter || cycle.frameMaterial.toLowerCase() === frameMaterialFilter.toLowerCase();
      return brandMatch && conditionMatch && modelYearMatch && frameMaterialMatch;
  });

  // Handle empty state
  if (filteredCycles.length === 0) {
      container.innerHTML = "<p>No cycles match the selected criteria. Try adjusting the filters.</p>";
      return;
  }

  renderCycles(filteredCycles); // Render the filtered cycles
}


  // ... your existing script.js code ...

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCountElement = document.getElementById('cart-indicator');
    if (cartCountElement) {
        cartCountElement.innerText = `🛒 (${cart.length})`;
    }
}

function addToCart(cycle) {
  // ... existing code ...
  if (!isAlreadyInCart) {
      cart.push(cycle);
      localStorage.setItem('cart', JSON.stringify(cart));
      alert(`${cycle.name} added to cart! (Cart functionality is basic in this stage)`);
      console.log('Cart:', cart);
      updateCartCount(); // This line updates the header cart count
  } else {
      alert(`${cycle.name} is already in your cart.`);
  }
}

// Call updateCartCount on page load to display any existing cart items
document.addEventListener("DOMContentLoaded", () => {
  // Sort by price: Low to High
  const sortPriceLowButton = document.querySelector(".sort-options button[data-sort='price-low']");
  sortPriceLowButton.addEventListener("click", () => handleSorting('price', 'asc'));

  // Sort by price: High to Low
  const sortPriceHighButton = document.querySelector(".sort-options button[data-sort='price-high']");
  sortPriceHighButton.addEventListener("click", () => handleSorting('price', 'desc'));

  // Sort by year: Newest First
  const sortYearButton = document.querySelector(".sort-options button[data-sort='year-newest']");
  sortYearButton.addEventListener("click", () => handleSorting('modelYear', 'desc'));

  // Sort by year: Oldest First
  const sortYearOldButton = document.querySelector(".sort-options button[data-sort='year-oldest']");
  sortYearOldButton.addEventListener("click", () => handleSorting('modelYear', 'asc'));
});

// ... rest of your script.js code ...

function closeQuickView() {
  quickViewModal.style.display = "none";
}


function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
      toast.classList.add('fade-out');
      setTimeout(() => toast.remove(), 300);
  }, 2000);
}

function showLoader() {
  document.getElementById('loader').classList.remove('hidden');
}

function hideLoader() {
  document.getElementById('loader').classList.add('hidden');
}
