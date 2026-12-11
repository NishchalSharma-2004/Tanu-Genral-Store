import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Bike,
  Settings
} from 'lucide-react';

import CustomerLayout from './layouts/CustomerLayout';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './components/common/ProtectedRoute';
import StoreLoader from './components/loading/StoreLoader';
import { useStore } from './context/StoreContext';
import { useDelayedLoader } from './hooks/useDelayedLoader';

// Customer Pages
import HomePage from './pages/customer/HomePage';
import ProductListingPage from './pages/customer/ProductListingPage';
import ProductDetailsPage from './pages/customer/ProductDetailsPage';
import CategoryPage from './pages/customer/CategoryPage';
import SearchPage from './pages/customer/SearchPage';
import CartPage from './pages/customer/CartPage';
import CheckoutPage from './pages/customer/CheckoutPage';
import OrderConfirmationPage from './pages/customer/OrderConfirmationPage';
import OrderHistoryPage from './pages/customer/OrderHistoryPage';
import OrderTrackingPage from './pages/customer/OrderTrackingPage';
import ReviewsPage from './pages/customer/ReviewsPage';
import NotFoundPage from './pages/customer/NotFoundPage';

// Auth Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

// Delivery Pages
import DeliveryLoginPage from './pages/delivery/DeliveryLoginPage';
import DeliveryDashboardPage from './pages/delivery/DeliveryDashboardPage';

// Admin Pages
import AdminOverviewPage from './pages/admin/AdminOverviewPage';
import AdminProductsPage from './pages/admin/AdminProductsPage';
import AdminOrdersPage from './pages/admin/AdminOrdersPage';
import AdminDeliveryPage from './pages/admin/AdminDeliveryPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';

const ADMIN_NAV = [
  { to: '/admin', label: 'Overview & Analytics', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Products & Stock', icon: Package },
  { to: '/admin/orders', label: 'Orders & Dispatch', icon: ShoppingBag },
  { to: '/admin/delivery', label: 'Delivery Fleet', icon: Bike },
  { to: '/admin/settings', label: 'Shop Settings', icon: Settings }
];

const DELIVERY_NAV = [
  { to: '/delivery', label: 'Active Deliveries & Map', icon: Bike, end: true }
];

export default function App() {
  const { isLoadingData } = useStore();
  const showDelayedGame = useDelayedLoader(isLoadingData, 2000);

  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0c0e14',
            color: '#fff',
            border: '1px solid rgba(91, 140, 255, 0.35)'
          }
        }}
      />

      <StoreLoader isLoading={isLoadingData} showGame={showDelayedGame} />

      <Routes>
        {/* Customer Storefront Routes */}
        <Route element={<CustomerLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductListingPage />} />
          <Route path="/products/:id" element={<ProductDetailsPage />} />
          <Route path="/category/:categoryId" element={<CategoryPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
          <Route path="/orders" element={<OrderHistoryPage />} />
          <Route path="/track/:orderId" element={<OrderTrackingPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Delivery Boy Routes */}
        <Route path="/delivery/login" element={<DeliveryLoginPage />} />
        <Route
          path="/delivery"
          element={
            <ProtectedRoute allowedRoles={['delivery', 'admin']}>
              <DashboardLayout title="Delivery Partner App" navItems={DELIVERY_NAV} />
            </ProtectedRoute>
          }
        >
          <Route index element={<DeliveryDashboardPage />} />
        </Route>

        {/* Shop Owner / Admin Dashboard Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardLayout title="Store Owner Admin" navItems={ADMIN_NAV} />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminOverviewPage />} />
          <Route path="products" element={<AdminProductsPage />} />
          <Route path="orders" element={<AdminOrdersPage />} />
          <Route path="delivery" element={<AdminDeliveryPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
