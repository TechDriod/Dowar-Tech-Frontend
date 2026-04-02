// API Configuration
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api/v1';
export const API_TIMEOUT = parseInt(process.env.REACT_APP_API_TIMEOUT) || 10000;

// App Info
export const APP_NAME = process.env.REACT_APP_NAME || 'Dowar Tech';

// Local Storage Keys
export const AUTH_TOKEN_KEY = 'dowar_auth_token';
export const CART_STORAGE_KEY = 'dowar_cart';
export const USER_STORAGE_KEY = 'dowar_user';

// Theme Colors
export const COLORS = {
  neonPurple: '#b537f2',
  neonCyan: '#00f5ff',
  neonGreen: '#39ff14',
  dark900: '#0a0a0f',
  dark800: '#12121a',
};

// Product Categories
export const PRODUCT_CATEGORIES = [
  { id: 'all', label: 'All Products' },
  { id: 'gaming-pc', label: 'Gaming PCs' },
  { id: 'components', label: 'Components' },
  { id: 'peripherals', label: 'Peripherals' },
  { id: 'accessories', label: 'Accessories' },
];

// Sort Options
export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A-Z' },
  { value: 'rating', label: 'Top Rated' },
];

// Price Ranges
export const PRICE_RANGES = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under $500', min: 0, max: 500 },
  { label: '$500 - $1000', min: 500, max: 1000 },
  { label: '$1000 - $2000', min: 1000, max: 2000 },
  { label: 'Over $2000', min: 2000, max: Infinity },
];

// Order Status
export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
};

// Nav Links
export const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/products', label: 'Products' },
  { path: '/order-history', label: 'Orders' },
];
