// Restaurant Data
const restaurantsData = [
  {
    id: 1,
    name: "Pizza Palace",
    cuisine: "Italian",
    rating: 4.5,
    delivery_time: "30-40 min",
    price_range: "$$",
    image: "🍕",
    menu_items: [
      { id: 101, name: "Margherita Pizza", price: 299, category: "Main Course", veg: true, description: "Classic tomato and mozzarella" },
      { id: 102, name: "Pepperoni Pizza", price: 399, category: "Main Course", veg: false, description: "Loaded with pepperoni" },
      { id: 103, name: "Garlic Bread", price: 99, category: "Starters", veg: true, description: "Crispy garlic bread with herbs" },
      { id: 104, name: "Tiramisu", price: 149, category: "Desserts", veg: true, description: "Classic Italian dessert" },
      { id: 105, name: "Coke", price: 40, category: "Beverages", veg: true, description: "Chilled soft drink" }
    ]
  },
  {
    id: 2,
    name: "Dragon Wok",
    cuisine: "Chinese",
    rating: 4.3,
    delivery_time: "25-35 min",
    price_range: "$$$",
    image: "🥡",
    menu_items: [
      { id: 201, name: "Veg Hakka Noodles", price: 180, category: "Main Course", veg: true, description: "Stir-fried noodles with vegetables" },
      { id: 202, name: "Chicken Fried Rice", price: 220, category: "Main Course", veg: false, description: "Classic fried rice with chicken" },
      { id: 203, name: "Spring Rolls", price: 120, category: "Starters", veg: true, description: "Crispy vegetable rolls" },
      { id: 204, name: "Manchurian Dry", price: 160, category: "Starters", veg: true, description: "Indo-Chinese favorite" }
    ]
  },
  {
    id: 3,
    name: "Spice Route",
    cuisine: "Indian",
    rating: 4.6,
    delivery_time: "35-45 min",
    price_range: "$$",
    image: "🍛",
    menu_items: [
      { id: 301, name: "Butter Chicken", price: 280, category: "Main Course", veg: false, description: "Creamy tomato-based curry" },
      { id: 302, name: "Paneer Tikka Masala", price: 240, category: "Main Course", veg: true, description: "Cottage cheese in spiced gravy" },
      { id: 303, name: "Tandoori Roti", price: 20, category: "Breads", veg: true, description: "Clay oven baked bread" },
      { id: 304, name: "Gulab Jamun", price: 60, category: "Desserts", veg: true, description: "Sweet milk-based dessert" }
    ]
  },
  {
    id: 4,
    name: "Burger Hub",
    cuisine: "Fast Food",
    rating: 4.2,
    delivery_time: "20-30 min",
    price_range: "$",
    image: "🍔",
    menu_items: [
      { id: 401, name: "Classic Burger", price: 129, category: "Main Course", veg: false, description: "Beef patty with cheese" },
      { id: 402, name: "Veg Burger", price: 99, category: "Main Course", veg: true, description: "Crispy veg patty" },
      { id: 403, name: "French Fries", price: 79, category: "Starters", veg: true, description: "Crispy golden fries" },
      { id: 404, name: "Chocolate Shake", price: 99, category: "Beverages", veg: true, description: "Thick chocolate milkshake" }
    ]
  },
  {
    id: 5,
    name: "Taco Fiesta",
    cuisine: "Mexican",
    rating: 4.4,
    delivery_time: "30-40 min",
    price_range: "$$",
    image: "🌮",
    menu_items: [
      { id: 501, name: "Chicken Tacos", price: 199, category: "Main Course", veg: false, description: "3 soft tacos with chicken" },
      { id: 502, name: "Veg Burrito", price: 179, category: "Main Course", veg: true, description: "Loaded veg burrito" },
      { id: 503, name: "Nachos Supreme", price: 149, category: "Starters", veg: true, description: "Loaded nachos with cheese" },
      { id: 504, name: "Churros", price: 89, category: "Desserts", veg: true, description: "Fried dough with cinnamon" }
    ]
  },
  {
    id: 6,
    name: "Sushi Station",
    cuisine: "Japanese",
    rating: 4.7,
    delivery_time: "40-50 min",
    price_range: "$$$",
    image: "🍣",
    menu_items: [
      { id: 601, name: "California Roll", price: 320, category: "Main Course", veg: false, description: "Classic sushi roll" },
      { id: 602, name: "Veg Tempura Roll", price: 280, category: "Main Course", veg: true, description: "Crispy vegetable roll" },
      { id: 603, name: "Edamame", price: 120, category: "Starters", veg: true, description: "Steamed soybeans" },
      { id: 604, name: "Green Tea Ice Cream", price: 99, category: "Desserts", veg: true, description: "Japanese style ice cream" }
    ]
  }
];

const cuisinesData = [
  { name: "Italian", icon: "🍕", color: "#FF6B35" },
  { name: "Chinese", icon: "🥡", color: "#E63946" },
  { name: "Indian", icon: "🍛", color: "#F4A261" },
  { name: "Mexican", icon: "🌮", color: "#E76F51" },
  { name: "Fast Food", icon: "🍔", color: "#FF9F1C" },
  { name: "Japanese", icon: "🍣", color: "#06FFA5" }
];

const deliveryFee = 40;
const minOrderAmount = 100;

// Global State
let cart = [];
let currentRestaurant = null;
let currentFilters = {
  cuisines: [],
  priceRanges: [],
  ratings: [],
  sort: 'popular'
};
let currentView = 'grid';
let currentMenuCategory = 'all';
let appliedDiscount = 0;

// Initialize App
function initApp() {
  renderCuisines();
  renderFeaturedRestaurants();
  renderRestaurants();
  renderCuisineFilters();
  updateCartBadge();
}

// Page Navigation
function showPage(pageName) {
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => page.classList.remove('active'));
  
  const targetPage = document.getElementById(pageName + 'Page');
  if (targetPage) {
    targetPage.classList.add('active');
  }
  
  // Scroll to top
  window.scrollTo(0, 0);
  
  // Update page-specific content
  if (pageName === 'cart') {
    renderCheckoutCart();
    renderOrderSummary();
  }
}

// Render Cuisines
function renderCuisines() {
  const grid = document.getElementById('cuisinesGrid');
  grid.innerHTML = cuisinesData.map(cuisine => `
    <div class="cuisine-card" onclick="filterByCuisine('${cuisine.name}')">
      <div class="cuisine-icon">${cuisine.icon}</div>
      <div class="cuisine-name">${cuisine.name}</div>
    </div>
  `).join('');
}

// Render Featured Restaurants
function renderFeaturedRestaurants() {
  const container = document.getElementById('featuredRestaurants');
  container.innerHTML = restaurantsData.slice(0, 6).map(restaurant => `
    <div class="restaurant-card" onclick="openRestaurant(${restaurant.id})">
      <div class="restaurant-image">${restaurant.image}</div>
      <div class="restaurant-info">
        <h3 class="restaurant-name">${restaurant.name}</h3>
        <p class="restaurant-cuisine">${restaurant.cuisine}</p>
        <div class="restaurant-meta">
          <span class="restaurant-rating">⭐ ${restaurant.rating}</span>
          <span>${restaurant.delivery_time}</span>
          <span>${restaurant.price_range}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// Filter by Cuisine
function filterByCuisine(cuisineName) {
  currentFilters.cuisines = [cuisineName];
  showPage('restaurants');
  applyFilters();
}

// Search Restaurants
function searchRestaurants() {
  const searchTerm = document.getElementById('searchInput').value.toLowerCase();
  if (searchTerm) {
    showPage('restaurants');
    const filtered = restaurantsData.filter(restaurant => 
      restaurant.name.toLowerCase().includes(searchTerm) ||
      restaurant.cuisine.toLowerCase().includes(searchTerm) ||
      restaurant.menu_items.some(item => item.name.toLowerCase().includes(searchTerm))
    );
    renderRestaurantList(filtered);
  }
}

// Render Restaurants
function renderRestaurants() {
  renderRestaurantList(restaurantsData);
}

function renderRestaurantList(restaurants) {
  const grid = document.getElementById('restaurantsGrid');
  grid.className = currentView === 'grid' ? 'restaurants-grid' : 'restaurants-list';
  
  if (restaurants.length === 0) {
    grid.innerHTML = '<p style="padding: 40px; text-align: center;">No restaurants found</p>';
    return;
  }
  
  grid.innerHTML = restaurants.map(restaurant => `
    <div class="restaurant-card" onclick="openRestaurant(${restaurant.id})">
      <div class="restaurant-image">${restaurant.image}</div>
      <div class="restaurant-info">
        <h3 class="restaurant-name">${restaurant.name}</h3>
        <p class="restaurant-cuisine">${restaurant.cuisine}</p>
        <div class="restaurant-meta">
          <span class="restaurant-rating">⭐ ${restaurant.rating}</span>
          <span>${restaurant.delivery_time}</span>
          <span>${restaurant.price_range}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// Render Cuisine Filters
function renderCuisineFilters() {
  const container = document.getElementById('cuisineFilters');
  container.innerHTML = cuisinesData.map(cuisine => `
    <label>
      <input type="checkbox" value="${cuisine.name}" onchange="applyFilters()">
      ${cuisine.name}
    </label>
  `).join('');
}

// Apply Filters
function applyFilters() {
  // Get selected cuisines
  const cuisineCheckboxes = document.querySelectorAll('#cuisineFilters input[type="checkbox"]:checked');
  currentFilters.cuisines = Array.from(cuisineCheckboxes).map(cb => cb.value);
  
  // Get selected price ranges
  const priceCheckboxes = document.querySelectorAll('.filter-group input[value="$"]:checked, .filter-group input[value="$$"]:checked, .filter-group input[value="$$$"]:checked');
  currentFilters.priceRanges = Array.from(priceCheckboxes).map(cb => cb.value);
  
  // Get selected ratings
  const ratingCheckboxes = document.querySelectorAll('.filter-group input[value="4.5"]:checked, .filter-group input[value="4.0"]:checked');
  currentFilters.ratings = Array.from(ratingCheckboxes).map(cb => parseFloat(cb.value));
  
  // Get sort option
  currentFilters.sort = document.getElementById('sortSelect').value;
  
  // Filter restaurants
  let filtered = restaurantsData.filter(restaurant => {
    let match = true;
    
    if (currentFilters.cuisines.length > 0) {
      match = match && currentFilters.cuisines.includes(restaurant.cuisine);
    }
    
    if (currentFilters.priceRanges.length > 0) {
      match = match && currentFilters.priceRanges.includes(restaurant.price_range);
    }
    
    if (currentFilters.ratings.length > 0) {
      match = match && currentFilters.ratings.some(rating => restaurant.rating >= rating);
    }
    
    return match;
  });
  
  // Sort restaurants
  filtered = sortRestaurants(filtered, currentFilters.sort);
  
  renderRestaurantList(filtered);
}

function sortRestaurants(restaurants, sortBy) {
  const sorted = [...restaurants];
  
  switch(sortBy) {
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case 'delivery':
      sorted.sort((a, b) => {
        const aTime = parseInt(a.delivery_time.split('-')[0]);
        const bTime = parseInt(b.delivery_time.split('-')[0]);
        return aTime - bTime;
      });
      break;
    case 'price':
      sorted.sort((a, b) => a.price_range.length - b.price_range.length);
      break;
    default:
      // Popular - keep original order or sort by rating
      sorted.sort((a, b) => b.rating - a.rating);
  }
  
  return sorted;
}

function resetFilters() {
  currentFilters = { cuisines: [], priceRanges: [], ratings: [], sort: 'popular' };
  document.querySelectorAll('.filter-group input[type="checkbox"]').forEach(cb => cb.checked = false);
  document.getElementById('sortSelect').value = 'popular';
  renderRestaurants();
}

// Toggle View
function toggleView(view) {
  currentView = view;
  renderRestaurants();
  
  document.getElementById('gridViewBtn').classList.toggle('active', view === 'grid');
  document.getElementById('listViewBtn').classList.toggle('active', view === 'list');
}

// Open Restaurant Menu
function openRestaurant(restaurantId) {
  currentRestaurant = restaurantsData.find(r => r.id === restaurantId);
  if (!currentRestaurant) return;
  
  // Render restaurant header
  const header = document.getElementById('restaurantHeader');
  header.innerHTML = `
    <div style="display: flex; align-items: center; gap: 20px;">
      <div style="font-size: 60px;">${currentRestaurant.image}</div>
      <div>
        <h1>${currentRestaurant.name}</h1>
        <p style="color: var(--color-text-secondary); margin: 8px 0;">${currentRestaurant.cuisine}</p>
        <div style="display: flex; gap: 20px; font-size: 14px;">
          <span style="color: var(--color-orange); font-weight: 600;">⭐ ${currentRestaurant.rating}</span>
          <span>${currentRestaurant.delivery_time}</span>
          <span>${currentRestaurant.price_range}</span>
        </div>
      </div>
    </div>
  `;
  
  // Reset category filter
  currentMenuCategory = 'all';
  renderMenuItems();
  renderCartSidebar();
  
  showPage('menu');
}

// Filter Menu by Category
function filterMenuCategory(category) {
  currentMenuCategory = category;
  renderMenuItems();
  
  // Update active category button
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');
}

// Render Menu Items
function renderMenuItems() {
  if (!currentRestaurant) return;
  
  let items = currentRestaurant.menu_items;
  if (currentMenuCategory !== 'all') {
    items = items.filter(item => item.category === currentMenuCategory);
  }
  
  const container = document.getElementById('menuItems');
  container.innerHTML = items.map(item => {
    const cartItem = cart.find(ci => ci.id === item.id && ci.restaurantId === currentRestaurant.id);
    const quantity = cartItem ? cartItem.quantity : 0;
    
    return `
      <div class="menu-item">
        <div class="menu-item-info">
          <h3>${item.name}</h3>
          <p class="menu-item-description">${item.description}</p>
          <div class="menu-item-meta">
            <span class="menu-item-price">₹${item.price}</span>
            <span class="veg-indicator ${item.veg ? 'veg' : 'non-veg'}">
              ${item.veg ? '🟢 Veg' : '🔴 Non-Veg'}
            </span>
          </div>
        </div>
        <div class="menu-item-actions">
          ${quantity > 0 ? `
            <div class="quantity-control">
              <button class="quantity-btn" onclick="updateCartItem(${currentRestaurant.id}, ${item.id}, -1)">−</button>
              <span class="quantity-display">${quantity}</span>
              <button class="quantity-btn" onclick="updateCartItem(${currentRestaurant.id}, ${item.id}, 1)">+</button>
            </div>
          ` : `
            <button class="btn btn-primary btn-small" onclick="addToCart(${currentRestaurant.id}, ${item.id})">Add</button>
          `}
        </div>
      </div>
    `;
  }).join('');
}

// Add to Cart
function addToCart(restaurantId, itemId) {
  const restaurant = restaurantsData.find(r => r.id === restaurantId);
  const item = restaurant.menu_items.find(i => i.id === itemId);
  
  cart.push({
    restaurantId,
    restaurantName: restaurant.name,
    id: itemId,
    name: item.name,
    price: item.price,
    quantity: 1
  });
  
  updateCartBadge();
  renderMenuItems();
  renderCartSidebar();
}

// Update Cart Item
function updateCartItem(restaurantId, itemId, change) {
  const cartItemIndex = cart.findIndex(ci => ci.id === itemId && ci.restaurantId === restaurantId);
  
  if (cartItemIndex !== -1) {
    cart[cartItemIndex].quantity += change;
    
    if (cart[cartItemIndex].quantity <= 0) {
      cart.splice(cartItemIndex, 1);
    }
  }
  
  updateCartBadge();
  renderMenuItems();
  renderCartSidebar();
}

// Remove from Cart
function removeFromCart(restaurantId, itemId) {
  cart = cart.filter(item => !(item.id === itemId && item.restaurantId === restaurantId));
  updateCartBadge();
  renderMenuItems();
  renderCartSidebar();
  renderCheckoutCart();
  renderOrderSummary();
}

// Update Cart Badge
function updateCartBadge() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById('cartBadge').textContent = totalItems;
}

// Render Cart Sidebar
function renderCartSidebar() {
  const container = document.getElementById('cartItems');
  const summaryContainer = document.getElementById('cartSummary');
  const checkoutBtn = document.getElementById('checkoutBtn');
  
  if (cart.length === 0) {
    container.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
    summaryContainer.innerHTML = '';
    checkoutBtn.disabled = true;
    return;
  }
  
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-header">
        <span class="cart-item-name">${item.name}</span>
        <button class="cart-item-remove" onclick="removeFromCart(${item.restaurantId}, ${item.id})">✕</button>
      </div>
      <div class="cart-item-footer">
        <span class="cart-item-quantity">Qty: ${item.quantity}</span>
        <span class="cart-item-price">₹${item.price * item.quantity}</span>
      </div>
    </div>
  `).join('');
  
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const total = subtotal + deliveryFee;
  
  summaryContainer.innerHTML = `
    <div class="summary-row">
      <span>Subtotal</span>
      <span>₹${subtotal}</span>
    </div>
    <div class="summary-row">
      <span>Delivery Fee</span>
      <span>₹${deliveryFee}</span>
    </div>
    <div class="summary-row total">
      <span>Total</span>
      <span>₹${total}</span>
    </div>
  `;
  
  checkoutBtn.disabled = subtotal < minOrderAmount;
}

// Render Checkout Cart
function renderCheckoutCart() {
  const container = document.getElementById('checkoutCartItems');
  
  if (cart.length === 0) {
    container.innerHTML = '<p style="text-align: center; padding: 40px;">Your cart is empty</p>';
    return;
  }
  
  container.innerHTML = cart.map(item => `
    <div class="checkout-cart-item">
      <div class="checkout-item-info">
        <div class="checkout-item-name">${item.name}</div>
        <div class="checkout-item-quantity">From ${item.restaurantName}</div>
      </div>
      <div class="checkout-item-actions">
        <div class="item-quantity-control">
          <button class="qty-btn" onclick="updateCartItem(${item.restaurantId}, ${item.id}, -1)">−</button>
          <span style="margin: 0 12px; font-weight: 600;">${item.quantity}</span>
          <button class="qty-btn" onclick="updateCartItem(${item.restaurantId}, ${item.id}, 1)">+</button>
        </div>
        <span class="checkout-item-price">₹${item.price * item.quantity}</span>
        <button class="remove-btn" onclick="removeFromCart(${item.restaurantId}, ${item.id})">Remove</button>
      </div>
    </div>
  `).join('');
}

// Render Order Summary
function renderOrderSummary() {
  const container = document.getElementById('orderSummaryDetails');
  
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = appliedDiscount;
  const total = subtotal + deliveryFee - discount;
  
  container.innerHTML = `
    <div class="order-summary-item">
      <span>Subtotal</span>
      <span>₹${subtotal}</span>
    </div>
    <div class="order-summary-item">
      <span>Delivery Fee</span>
      <span>₹${deliveryFee}</span>
    </div>
    ${discount > 0 ? `
      <div class="order-summary-item" style="color: var(--color-success);">
        <span>Discount</span>
        <span>−₹${discount}</span>
      </div>
    ` : ''}
    <div class="order-summary-total">
      <span>Total</span>
      <span>₹${total}</span>
    </div>
  `;
}

// Apply Coupon
function applyCoupon() {
  const couponCode = document.getElementById('couponCode').value.toUpperCase();
  const messageEl = document.getElementById('couponMessage');
  
  if (couponCode === 'SAVE50') {
    appliedDiscount = 50;
    messageEl.textContent = 'Coupon applied! You saved ₹50';
    messageEl.style.color = 'var(--color-success)';
  } else if (couponCode === 'FIRST100') {
    appliedDiscount = 100;
    messageEl.textContent = 'Coupon applied! You saved ₹100';
    messageEl.style.color = 'var(--color-success)';
  } else {
    appliedDiscount = 0;
    messageEl.textContent = 'Invalid coupon code';
    messageEl.style.color = 'var(--color-error)';
  }
  
  renderOrderSummary();
}

// Place Order
function placeOrder() {
  // Validate form
  const name = document.getElementById('customerName').value;
  const phone = document.getElementById('customerPhone').value;
  const address1 = document.getElementById('addressLine1').value;
  const city = document.getElementById('city').value;
  const pincode = document.getElementById('pincode').value;
  
  if (!name || !phone || !address1 || !city || !pincode) {
    alert('Please fill in all required fields');
    return;
  }
  
  // Get payment method
  const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
  
  // Generate order ID
  const orderId = 'ORD' + Date.now();
  
  // Calculate delivery time
  const now = new Date();
  now.setMinutes(now.getMinutes() + 45);
  const deliveryTime = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  
  // Store order details
  const orderDetails = {
    orderId,
    deliveryTime,
    items: cart,
    total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + deliveryFee - appliedDiscount,
    customer: { name, phone, address1, city, pincode },
    paymentMethod
  };
  
  // Show confirmation page
  showConfirmation(orderDetails);
}

// Show Confirmation
function showConfirmation(orderDetails) {
  document.getElementById('orderIdDisplay').textContent = orderDetails.orderId;
  document.getElementById('deliveryTimeDisplay').textContent = orderDetails.deliveryTime;
  
  const detailsContainer = document.getElementById('confirmationOrderDetails');
  detailsContainer.innerHTML = `
    <h3 style="margin-bottom: 16px;">Order Details</h3>
    ${orderDetails.items.map(item => `
      <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--color-card-border-inner);">
        <span>${item.name} × ${item.quantity}</span>
        <span>₹${item.price * item.quantity}</span>
      </div>
    `).join('')}
    <div style="display: flex; justify-content: space-between; padding: 12px 0; font-weight: 600; font-size: 18px; margin-top: 12px;">
      <span>Total Amount</span>
      <span style="color: var(--color-orange);">₹${orderDetails.total}</span>
    </div>
    <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid var(--color-card-border-inner);">
      <p style="margin-bottom: 8px;"><strong>Delivery Address:</strong></p>
      <p style="color: var(--color-text-secondary); font-size: 14px;">
        ${orderDetails.customer.name}<br>
        ${orderDetails.customer.address1}<br>
        ${orderDetails.customer.city}, ${orderDetails.customer.pincode}<br>
        Phone: ${orderDetails.customer.phone}
      </p>
      <p style="margin-top: 12px;"><strong>Payment Method:</strong> ${orderDetails.paymentMethod.toUpperCase()}</p>
    </div>
  `;
  
  showPage('confirmation');
}

// Track Order
function trackOrder() {
  alert('Order tracking feature will be available soon!');
}

// Reset Cart
function resetCart() {
  cart = [];
  appliedDiscount = 0;
  updateCartBadge();
  
  // Clear form
  document.getElementById('customerName').value = '';
  document.getElementById('customerPhone').value = '';
  document.getElementById('addressLine1').value = '';
  document.getElementById('addressLine2').value = '';
  document.getElementById('city').value = '';
  document.getElementById('pincode').value = '';
  document.getElementById('couponCode').value = '';
  document.getElementById('couponMessage').textContent = '';
}

// Initialize app on load
document.addEventListener('DOMContentLoaded', initApp);