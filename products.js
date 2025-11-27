// Sample product dataset
export const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    description: "High-quality wireless headphones with noise cancellation.",
    price: 99.99,
    image: "https://via.placeholder.com/220x160?text=Headphones"
  },
  {
    id: 2,
    name: "Running Shoes",
    category: "Footwear",
    description: "Lightweight running shoes for everyday training.",
    price: 79.99,
    image: "https://via.placeholder.com/220x160?text=Shoes"
  },
  {
    id: 3,
    name: "Smart Watch",
    category: "Electronics",
    description: "Stylish smartwatch with fitness tracking features.",
    price: 129.99,
    image: "https://via.placeholder.com/220x160?text=Smart+Watch"
  },
  {
    id: 4,
    name: "Coffee Maker",
    category: "Home Appliances",
    description: "Brew the perfect cup with this easy-to-use coffee maker.",
    price: 49.99,
    image: "https://via.placeholder.com/220x160?text=Coffee+Maker"
  },
  {
    id: 5,
    name: "Leather Wallet",
    category: "Accessories",
    description: "Genuine leather wallet with multiple card slots.",
    price: 29.99,
    image: "https://via.placeholder.com/220x160?text=Wallet"
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    category: "Electronics",
    description: "Portable Bluetooth speaker with crystal-clear sound.",
    price: 59.99,
    image: "https://via.placeholder.com/220x160?text=Speaker"
  },
  {
    id: 7,
    name: "Yoga Mat",
    category: "Fitness",
    description: "Eco-friendly yoga mat with non-slip surface.",
    price: 24.99,
    image: "https://via.placeholder.com/220x160?text=Yoga+Mat"
  },
  {
    id: 8,
    name: "Backpack",
    category: "Accessories",
    description: "Durable backpack with multiple compartments.",
    price: 39.99,
    image: "https://via.placeholder.com/220x160?text=Backpack"
  }
];

// Utility function to get unique categories from products
export function getCategories(products) {
  const categories = new Set(products.map(p => p.category));
  return Array.from(categories);
}
