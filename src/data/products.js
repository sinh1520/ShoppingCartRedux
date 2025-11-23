
export const MOCK_PRODUCTS = [
  {
    id: 1,
    title: "Fjallraven - Foldsack No. 1 Backpack",
    price: 109.95,
    description: "Your perfect pack for everyday use and walks in the forest.",
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
  },
  {
    id: 2,
    title: "Mens Casual Premium Slim Fit T-Shirts",
    price: 22.3,
    description: "Slim-fitting style, contrast raglan long sleeve.",
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/71-3HJGNDUL._AC_SY879._SX._UX._SY._UY_.jpg",
  },
  {
    id: 3,
    title: "Mens Cotton Jacket",
    price: 55.99, 
    description: "Great outerwear jackets for Spring/Autumn/Winter.",
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg",
  },
  {
    id: 4,
    title: "Mens Casual Slim Fit",
    price: 15.99,
    description: "The color could be slightly different between on the screen and in practice.",
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/71YXze Dus IL._AC_UY879_.jpg",
  },
  {
    id: 5,
    title: "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet",
    price: 695,
    description: "From our Legends Collection, the Naga was inspired by the mythical water dragon.",
    category: "jewelery",
    image: "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg",
  },
  {
    id: 6,
    title: "Solid Gold Petite Micropave",
    price: 168,
    description: "Satisfaction Guaranteed. Return or exchange any order within 30 days.",
    category: "jewelery",
    image: "https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_.jpg",
  },
  {
    id: 7,
    title: "White Gold Plated Princess",
    price: 9.99,
    description: "Classic Created Wedding Engagement Solitaire Diamond Promise Ring.",
    category: "jewelery",
    image: "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_.jpg",
  },
  {
    id: 8,
    title: "Pierced Owl Rose Gold Plated Stainless Steel Double",
    price: 10.99,
    description: "Rose Gold Plated Double Flared Tunnel Plug Earrings.",
    category: "jewelery",
    image: "https://fakestoreapi.com/img/51UDEzMJVpL._AC_UL640_QL65_ML3_.jpg",
  },
  {
    id: 9,
    title: "WD 2TB Elements Portable External Hard Drive USB 3.0",
    price: 64,
    description: "USB 3.0 and USB 2.0 Compatibility Fast data transfers.",
    category: "electronics",
    image: "https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_.jpg",
  },
  {
    id: 10,
    title: "SanDisk SSD PLUS 1TB Internal SSD SATA 111 6 Gb/s",
    price: 109,
    description: "Easy upgrade for faster boot up, shutdown, application load and response.",
    category: "electronics",
    image: "https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_.jpg",
  }
];

// ===
// PRODUCT CATEGORIES
// List of all available product categories
export const CATEGORIES = [
  "all",
  "electronics",
  "jewelery",
  "men's clothing",
  "women's clothing"
];

// ===
// HELPER FUNCTIONS (Included for completeness, though not heavily used by the slices)
// ===

export const getCategories = (products) => {
  if (!products || products.length === 0) return CATEGORIES;
  const categories = products.map(product => product.category);
  return ['all', ...new Set(categories)];
};

export const filterByCategory = (products, category) => {
  if (!products) return [];
  if (category === 'all') return products;
  return products.filter(product =>
    product.category.toLowerCase() === category.toLowerCase()
  );
};

export const searchProducts = (products, searchTerm) => {
  if (!products) return [];
  if (!searchTerm || searchTerm.trim() === '') return products;
  const term = searchTerm.toLowerCase().trim();
  return products.filter(product =>
    product.title.toLowerCase().includes(term) ||
    product.description.toLowerCase().includes(term)
  );
};

export const sortByPrice = (products, order = 'asc') => {
  if (!products) return [];
  return [...products].sort((a, b) => {
    return order === 'asc' ? a.price - b.price : b.price - a.price;
  });
};

export const getProductById = (products, id) => {
  if (!products) return undefined;
  return products.find(product => product.id === id);
};

export const formatPrice = (price) => {
  return `$${parseFloat(price).toFixed(2)}`;
};

export const calculateDiscount = (price, discountPercent) => {
  return price - (price * (discountPercent / 100));
};

export const isValidProduct = (product) => {
  return (
    product &&
    typeof product.id !== 'undefined' &&
    typeof product.title === 'string' &&
    typeof product.price === 'number' &&
    typeof product.category === 'string' &&
    typeof product.image === 'string'
  );
};

export default {
  MOCK_PRODUCTS,
  CATEGORIES,
  getCategories,
  filterByCategory,
  searchProducts,
  sortByPrice,
  getProductById,
  formatPrice,
  calculateDiscount,
  isValidProduct
};