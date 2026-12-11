import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X, ArrowLeft, LogOut } from 'lucide-react';
import BrandLogo from '../components/common/BrandLogo';
import ThemeToggle from '../components/common/ThemeToggle';
import { useAuth } from '../context/AuthContext';

export default function DashboardLayout({ title, navItems = [] }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Mobile Top Bar */}
      <div className="lg:hidden glass-panel-strong px-4 h-16 flex items-center justify-between border-b border-white/10 sticky top-0 z-40">
        <BrandLogo size="sm" />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-xl glass-panel cursor-pointer"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-68 glass-panel-strong border-r border-white/10 p-5 flex flex-col justify-between transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <BrandLogo size="sm" />
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="px-3 py-2 rounded-xl bg-[#173FAD]/20 border border-[#5B8CFF]/25">
            <p className="text-[11px] uppercase tracking-wider font-bold text-[#5B8CFF]">{title}</p>
            <p className="text-xs font-semibold truncate mt-0.5">{user?.name || 'Demo Operator'}</p>
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-[#173FAD] to-[#2563EB] text-white shadow-md'
                        : 'opacity-80 hover:opacity-100 hover:bg-white/5'
                    }`
                  }
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2.5 pt-4 border-t border-white/10">
          <div className="hidden lg:flex items-center justify-between">
            <span className="text-xs opacity-70">Theme</span>
            <ThemeToggle />
          </div>
          <Link
            to="/"
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl glass-panel text-xs font-semibold hover:border-[#5B8CFF]"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Storefront
          </Link>
          {user && (
            <button
              onClick={logout}
              className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl bg-red-500/15 text-red-400 text-xs font-bold cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
        <Outlet />
      </div>
    </div>
  );
}
