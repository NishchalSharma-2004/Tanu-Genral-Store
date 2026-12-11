import api, { IS_MOCK_MODE } from './api';
import { INITIAL_PRODUCTS } from '../data/products';

const STORAGE_KEY = 'tgs_products_v1';

const getStoredProducts = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      return INITIAL_PRODUCTS;
    }
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS));
  return INITIAL_PRODUCTS;
};

export const productService = {
  async getAllProducts() {
    if (!IS_MOCK_MODE) {
      const { data } = await api.get('/products');
      return data;
    }
    await new Promise((r) => setTimeout(r, 250));
    return getStoredProducts();
  },

  async getProductById(id) {
    if (!IS_MOCK_MODE) {
      const { data } = await api.get(`/products/${id}`);
      return data;
    }
    const all = getStoredProducts();
    return all.find((p) => p.id === id) || null;
  },

  async createProduct(productData) {
    if (!IS_MOCK_MODE) {
      const { data } = await api.post('/products', productData);
      return data;
    }
    const all = getStoredProducts();
    const newProd = {
      ...productData,
      id: `prod-${Date.now()}`,
      rating: 4.5,
      reviewsCount: 0,
    };
    const updated = [newProd, ...all];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return newProd;
  },

  async updateProduct(id, updates) {
    if (!IS_MOCK_MODE) {
      const { data } = await api.put(`/products/${id}`, updates);
      return data;
    }
    const all = getStoredProducts();
    const updated = all.map((p) => (p.id === id ? { ...p, ...updates } : p));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated.find((p) => p.id === id);
  },

  async deleteProduct(id) {
    if (!IS_MOCK_MODE) {
      await api.delete(`/products/${id}`);
      return true;
    }
    const all = getStoredProducts();
    const updated = all.filter((p) => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return true;
  }
};
