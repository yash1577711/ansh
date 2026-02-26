import { create } from 'zustand';
import Cookies from 'js-cookie';

export const useAuthStore = create((set) => ({
  user: null,
  token: Cookies.get('token') || null,
  isAuthenticated: !!Cookies.get('token'),
  isLoading: false,
  error: null,

  setUser: (user) => set({ user }),
  
  setToken: (token) => {
    if (token) {
      Cookies.set('token', token, { expires: 7 });
    } else {
      Cookies.remove('token');
    }
    set({ token, isAuthenticated: !!token });
  },

  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),

  logout: () => {
    Cookies.remove('token');
    set({
      user: null,
      token: null,
      isAuthenticated: false,
    });
  },
}));

export const useCartStore = create((set, get) => ({
  items: JSON.parse(localStorage.getItem('cart')) || [],
  
  addItem: (product, quantity = 1) => {
    const { items } = get();
    const existingItem = items.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      items.push({ ...product, quantity });
    }
    
    localStorage.setItem('cart', JSON.stringify(items));
    set({ items: [...items] });
  },

  removeItem: (productId) => {
    const items = get().items.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(items));
    set({ items });
  },

  updateQuantity: (productId, quantity) => {
    const { items } = get();
    const item = items.find(item => item.id === productId);
    if (item) {
      item.quantity = Math.max(1, quantity);
      localStorage.setItem('cart', JSON.stringify(items));
      set({ items: [...items] });
    }
  },

  clearCart: () => {
    localStorage.removeItem('cart');
    set({ items: [] });
  },

  getTotalPrice: () => {
    return get().items.reduce((total, item) => {
      const price = item.discount_price || item.price;
      return total + (price * item.quantity);
    }, 0);
  },

  getTotalItems: () => {
    return get().items.reduce((total, item) => total + item.quantity, 0);
  },
}));
