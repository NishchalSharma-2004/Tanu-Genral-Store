import { io } from 'socket.io-client';
import api, { IS_MOCK_MODE, SOCKET_URL } from './api';
import { INITIAL_DELIVERY_BOYS } from '../data/dummyOrders';

const RIDERS_KEY = 'tgs_riders_v1';

const getStoredRiders = () => {
  const saved = localStorage.getItem(RIDERS_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      return INITIAL_DELIVERY_BOYS;
    }
  }
  localStorage.setItem(RIDERS_KEY, JSON.stringify(INITIAL_DELIVERY_BOYS));
  return INITIAL_DELIVERY_BOYS;
};

export const deliveryService = {
  async getDeliveryBoys() {
    if (!IS_MOCK_MODE) {
      const { data } = await api.get('/delivery-boys');
      return data;
    }
    return getStoredRiders();
  },

  async saveDeliveryBoy(rider) {
    if (!IS_MOCK_MODE) {
      const { data } = await api.post('/delivery-boys', rider);
      return data;
    }
    const all = getStoredRiders();
    let updated;
    if (rider.id) {
      updated = all.map((r) => (r.id === rider.id ? { ...r, ...rider } : r));
    } else {
      const newRider = {
        ...rider,
        id: `db-${Date.now()}`,
        rating: 4.8,
        totalDeliveries: 0,
        avatar: rider.name.slice(0, 2).toUpperCase(),
        coords: { lat: 26.2252, lng: 78.2229 }
      };
      updated = [...all, newRider];
    }
    localStorage.setItem(RIDERS_KEY, JSON.stringify(updated));
    return updated;
  },

  async deleteDeliveryBoy(id) {
    if (!IS_MOCK_MODE) {
      await api.delete(`/delivery-boys/${id}`);
      return true;
    }
    const updated = getStoredRiders().filter((r) => r.id !== id);
    localStorage.setItem(RIDERS_KEY, JSON.stringify(updated));
    return updated;
  },

  // Socket.IO connection helper prepared for live GPS tracking
  createTrackingSocket(orderId, onLocationUpdate) {
    if (IS_MOCK_MODE) {
      // Simulated GPS movement along Morar road coordinates
      let step = 0;
      const interval = setInterval(() => {
        step += 1;
        const delta = Math.sin(step * 0.4) * 0.0018;
        onLocationUpdate({
          orderId,
          lat: 26.2279 + delta,
          lng: 78.2196 - delta,
          isSimulated: true,
          updatedAt: new Date().toISOString()
        });
      }, 3500);

      return {
        disconnect: () => clearInterval(interval)
      };
    }

    const socket = io(SOCKET_URL, {
      transports: ['websocket'],
      auth: { token: localStorage.getItem('tgs_auth_token') }
    });
    socket.emit('join_order_tracking', { orderId });
    socket.on('driver_location_update', onLocationUpdate);
    return socket;
  }
};
