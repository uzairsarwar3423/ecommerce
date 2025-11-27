// Shopping cart management module

let cartItems = [];

// Add product to cart or update quantity if already exists
export function addToCart(product) {
  const existingItem = cartItems.find(item => item.id === product.id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cartItems.push({...product, quantity: 1});
  }
}

// Remove product from cart
export function removeFromCart(productId) {
  cartItems = cartItems.filter(item => item.id !== productId);
}

// Get all items in the cart
export function getCartItems() {
  return cartItems;
}

// Get total count of all items in cart
export function getCartCount() {
  return cartItems.reduce((total, item) => total + item.quantity, 0);
}

// Get total price of all items in cart
export function getCartTotal() {
  return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
}

// Clear the cart
export function clearCart() {
  cartItems = [];
}
