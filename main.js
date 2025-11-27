import { products, getCategories } from './products.js';
import { addToCart, getCartCount, getCartTotal, getCartItems, clearCart } from './cart.js';

// DOM Elements
const productListEl = document.getElementById('productList');
const searchInputEl = document.getElementById('searchInput');
const categoryFilterEl = document.getElementById('categoryFilter');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');
const checkoutBtnEl = document.getElementById('checkoutBtn');
const checkoutSummaryEl = document.getElementById('checkoutSummary');
const checkoutItemsEl = document.getElementById('checkoutItems');
const checkoutTotalCountEl = document.getElementById('checkoutTotalCount');
const checkoutTotalPriceEl = document.getElementById('checkoutTotalPrice');
const closeCheckoutBtnEl = document.getElementById('closeCheckoutBtn');

let filteredProducts = products;

// Initialize category filter options
function initCategoryFilter() {
  const categories = getCategories(products);
  categories.forEach(category => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categoryFilterEl.appendChild(option);
  });
}

// Render product cards based on filteredProducts
function renderProducts() {
  productListEl.innerHTML = '';
  if (filteredProducts.length === 0) {
    productListEl.innerHTML = '<p>No products found.</p>';
    return;
  }
  filteredProducts.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p class="price">$${product.price.toFixed(2)}</p>
      <button data-id="${product.id}">Add to Cart</button>
    `;

    const btn = card.querySelector('button');
    btn.addEventListener('click', () => {
      addToCart(product);
      updateCartSummary();
    });

    productListEl.appendChild(card);
  });
}

// Update cart summary counts and totals in UI
function updateCartSummary() {
  cartCountEl.textContent = getCartCount();
  cartTotalEl.textContent = getCartTotal().toFixed(2);
}

// Handle search and filter inputs to update filteredProducts
function filterProducts() {
  const searchText = searchInputEl.value.toLowerCase();
  const category = categoryFilterEl.value;

  filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchText) ||
                          product.description.toLowerCase().includes(searchText);
    const matchesCategory = category === 'all' || product.category === category;
    return matchesSearch && matchesCategory;
  });

  renderProducts();
}

// Show the checkout summary modal
function showCheckoutSummary() {
  const cartItems = getCartItems();
  checkoutItemsEl.innerHTML = '';
  cartItems.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} x ${item.quantity}`;
    const priceSpan = document.createElement('span');
    priceSpan.textContent = `$${(item.price * item.quantity).toFixed(2)}`;
    li.appendChild(priceSpan);
    checkoutItemsEl.appendChild(li);
  });
  checkoutTotalCountEl.textContent = getCartCount();
  checkoutTotalPriceEl.textContent = getCartTotal().toFixed(2);

  checkoutSummaryEl.classList.remove('hidden');
}

// Hide the checkout summary modal
function hideCheckoutSummary() {
  checkoutSummaryEl.classList.add('hidden');
}

// Setup event listeners
function setupEventListeners() {
  searchInputEl.addEventListener('input', filterProducts);
  categoryFilterEl.addEventListener('change', filterProducts);
  checkoutBtnEl.addEventListener('click', showCheckoutSummary);
  closeCheckoutBtnEl.addEventListener('click', hideCheckoutSummary);
}

// Initialize app
function init() {
  initCategoryFilter();
  renderProducts();
  updateCartSummary();
  setupEventListeners();
}

init();
