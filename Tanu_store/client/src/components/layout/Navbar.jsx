import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  Sparkles,
  Package,
  ShieldCheck,
  Bike,
  LogOut
} from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import ThemeToggle from '../common/ThemeToggle';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';

export default function Navbar() {
  const { totalItemsCount, setIsDrawerOpen } = useCart();
  const { user, logout } = useAuth();
  const { setIsAIOpen } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    setMobileMenuOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors ${
      isActive ? 'text-[#5B8CFF]' : 'opacity-80 hover:opacity-100 hover:text-[#5B8CFF]'
    }`;

  return (
    <header className="sticky top-0 z-40 glass-panel-strong border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="shrink-0">
          <BrandLogo />
        </Link>

        {/* Desktop Search */}
        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-60" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search atta, basmati rice, paneer, ghee..."
            className="w-full pl-10 pr-4 py-2 rounded-xl glass-input text-sm"
          />
        </form>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-5">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/products" className={navLinkClass}>
            Shop
          </NavLink>
          <NavLink to="/orders" className={navLinkClass}>
            Orders
          </NavLink>
          <NavLink to="/reviews" className={navLinkClass}>
            Reviews
          </NavLink>
          <button
            onClick={() => setIsAIOpen(true)}
            className="flex items-center gap-1 text-sm font-semibold text-[#5B8CFF] hover:underline cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" /> AI Helper
          </button>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          {/* Cart Button */}
          <button
            onClick={() => setIsDrawerOpen(true)}
            aria-label="Open Cart"
            className="relative p-2.5 rounded-xl glass-panel hover:border-[#5B8CFF] cursor-pointer"
          >
            <ShoppingCart className="w-5 h-5" />
            {totalItemsCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#2563EB] text-white text-[11px] font-extrabold flex items-center justify-center shadow">
                {totalItemsCount}
              </span>
            )}
          </button>

          {/* User / Portal Links */}
          {user ? (
            <div className="hidden sm:flex items-center gap-2">
              {user.role === 'admin' && (
                <Link
                  to="/admin"
                  className="px-3 py-2 rounded-xl bg-[#173FAD] text-white text-xs font-bold flex items-center gap-1"
                >
                  <ShieldCheck className="w-3.5 h-3.5" /> Admin
                </Link>
              )}
              {user.role === 'delivery' && (
                <Link
                  to="/delivery"
                  className="px-3 py-2 rounded-xl bg-[#173FAD] text-white text-xs font-bold flex items-center gap-1"
                >
                  <Bike className="w-3.5 h-3.5" /> Rider
                </Link>
              )}
              <button
                onClick={logout}
                title="Logout"
                className="p-2 rounded-xl glass-panel text-red-400 hover:bg-red-500/10 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#173FAD] to-[#2563EB] text-white text-xs font-bold shadow"
            >
              <User className="w-3.5 h-3.5" />
              <span>Login</span>
            </Link>
          )}

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-xl glass-panel cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-4 pb-5 pt-2 border-t border-white/10 space-y-3">
          <form onSubmit={handleSearch} className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-60" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search groceries..."
              className="w-full pl-10 pr-4 py-2 rounded-xl glass-input text-sm"
            />
          </form>

          <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-xl glass-panel">
              Home
            </Link>
            <Link to="/products" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-xl glass-panel">
              All Products
            </Link>
            <Link to="/orders" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-xl glass-panel flex items-center gap-1.5">
              <Package className="w-4 h-4 text-[#5B8CFF]" /> My Orders
            </Link>
            <Link to="/reviews" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-xl glass-panel">
              Store Reviews
            </Link>
            <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-xl glass-panel text-[#5B8CFF]">
              Owner Admin
            </Link>
            <Link to="/delivery" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-xl glass-panel text-[#5B8CFF]">
              Delivery Portal
            </Link>
          </div>

          {!user ? (
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full py-2.5 rounded-xl bg-[#2563EB] text-white text-center text-sm font-bold"
            >
              Customer / Staff Login
            </Link>
          ) : (
            <button
              onClick={() => {
                logout();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-xl bg-red-500/20 text-red-400 text-sm font-bold"
            >
              Logout ({user.name})
            </button>
          )}
        </div>
      )}
    </header>
  );
}
