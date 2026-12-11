import api, { IS_MOCK_MODE } from './api';

export const authService = {
  async login({ email, password, role = 'customer' }) {
    if (!IS_MOCK_MODE) {
      const { data } = await api.post('/auth/login', { email, password, role });
      if (data.token) localStorage.setItem('tgs_auth_token', data.token);
      return data.user;
    }
    await new Promise((r) => setTimeout(r, 300));
    const roleProfiles = {
      customer: {
        id: 'usr-cust-01',
        name: email?.split('@')[0]?.replace('.', ' ') || 'Aarav Sharma',
        email: email || 'aarav@tanustore.in',
        phone: '+91 98260 11223',
        role: 'customer',
        address: 'C-24, Govindpuri, Gwalior, MP'
      },
      admin: {
        id: 'usr-admin-01',
        name: 'Tanu Gupta (Store Owner)',
        email: email || 'owner@tanugeneralstore.in',
        phone: '+91 98260 54321',
        role: 'admin'
      },
      delivery: {
        id: 'db-01',
        name: 'Rahul Sharma',
        email: email || 'rahul.delivery@tanugeneralstore.in',
        phone: '+91 98931 22011',
        role: 'delivery',
        vehicle: 'Hero Splendor+ (MP07-SM-4412)'
      }
    };
    const user = roleProfiles[role] || roleProfiles.customer;
    localStorage.setItem('tgs_auth_token', `mock-jwt-${role}-${Date.now()}`);
    return user;
  },

  async register(payload) {
    if (!IS_MOCK_MODE) {
      const { data } = await api.post('/auth/register', payload);
      if (data.token) localStorage.setItem('tgs_auth_token', data.token);
      return data.user;
    }
    await new Promise((r) => setTimeout(r, 350));
    const user = {
      id: `usr-${Date.now()}`,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      role: 'customer',
      address: payload.address || ''
    };
    localStorage.setItem('tgs_auth_token', `mock-jwt-customer-${Date.now()}`);
    return user;
  },

  logout() {
    localStorage.removeItem('tgs_auth_token');
    localStorage.removeItem('tgs_user');
  }
};
