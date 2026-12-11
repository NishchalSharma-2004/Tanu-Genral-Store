import api, { IS_MOCK_MODE } from './api';
import { INITIAL_ORDERS } from '../data/dummyOrders';
import { generateOrderId } from '../utils/helpers';

const ORDERS_KEY = 'tgs_orders_v1';

const getStoredOrders = () => {
  const saved = localStorage.getItem(ORDERS_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      return INITIAL_ORDERS;
    }
  }
  localStorage.setItem(ORDERS_KEY, JSON.stringify(INITIAL_ORDERS));
  return INITIAL_ORDERS;
};

export const orderService = {
  async getOrders() {
    if (!IS_MOCK_MODE) {
      const { data } = await api.get('/orders');
      return data;
    }
    await new Promise((r) => setTimeout(r, 200));
    return getStoredOrders();
  },

  async getOrderById(orderId) {
    if (!IS_MOCK_MODE) {
      const { data } = await api.get(`/orders/${orderId}`);
      return data;
    }
    const all = getStoredOrders();
    return all.find((o) => o.id === orderId) || null;
  },

  async placeOrder(orderPayload) {
    if (!IS_MOCK_MODE) {
      const { data } = await api.post('/orders', orderPayload);
      return data;
    }
    await new Promise((r) => setTimeout(r, 400));
    const all = getStoredOrders();
    const newOrder = {
      ...orderPayload,
      id: generateOrderId(),
      status: 'Order Placed',
      paymentStatus:
        orderPayload.paymentMethod === 'Cash on Delivery'
          ? 'Pay on Delivery'
          : 'Simulated Payment Request Logged',
      deliveryBoyId: 'db-01',
      createdAt: new Date().toISOString(),
      estimatedMinutes: 25,
      shopRated: false,
      deliveryRated: false,
    };
    const updated = [newOrder, ...all];
    localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
    return newOrder;
  },

  async updateOrder(orderId, updates) {
    if (!IS_MOCK_MODE) {
      const { data } = await api.patch(`/orders/${orderId}`, updates);
      return data;
    }
    const all = getStoredOrders();
    const updated = all.map((o) => (o.id === orderId ? { ...o, ...updates } : o));
    localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
    return updated.find((o) => o.id === orderId);
  }
};
