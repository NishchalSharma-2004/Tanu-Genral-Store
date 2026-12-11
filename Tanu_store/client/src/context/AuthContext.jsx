import React, { createContext, useContext, useState } from 'react';
import toast from 'react-hot-toast';
import { authService } from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('tgs_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [authLoading, setAuthLoading] = useState(false);

  const login = async (credentials) => {
    setAuthLoading(true);
    try {
      const loggedUser = await authService.login(credentials);
      setUser(loggedUser);
      localStorage.setItem('tgs_user', JSON.stringify(loggedUser));
      toast.success(`Welcome back, ${loggedUser.name}!`);
      return loggedUser;
    } catch (err) {
      toast.error(err?.message || 'Login failed');
      throw err;
    } finally {
      setAuthLoading(false);
    }
  };

  const register = async (payload) => {
    setAuthLoading(true);
    try {
      const newUser = await authService.register(payload);
      setUser(newUser);
      localStorage.setItem('tgs_user', JSON.stringify(newUser));
      toast.success('Account created! Welcome to Tanu General Store Plus.');
      return newUser;
    } catch (err) {
      toast.error(err?.message || 'Registration failed');
      throw err;
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    toast.success('Logged out successfully');
  };

  return (
    <AuthContext.Provider value={{ user, authLoading, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
