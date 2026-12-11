import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../../context/AuthContext';
import BrandLogo from '../../components/common/BrandLogo';

export default function LoginPage() {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') || 'customer';
  const [role, setRole] = useState(initialRole);
  const [email, setEmail] = useState('aarav@tanustore.in');
  const [password, setPassword] = useState('password123');
  const { login, authLoading } = useAuth();
  const navigate = useNavigate();

  const handleRoleSwitch = (nextRole) => {
    setRole(nextRole);
    if (nextRole === 'admin') setEmail('owner@tanugeneralstore.in');
    else if (nextRole === 'delivery') setEmail('rahul.delivery@tanugeneralstore.in');
    else setEmail('aarav@tanustore.in');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = await login({ email, password, role });
    if (user.role === 'admin') navigate('/admin');
    else if (user.role === 'delivery') navigate('/delivery');
    else navigate('/');
  };

  return (
    <div className="min-h-[82vh] flex items-center justify-center px-4 py-12">
      <Helmet>
        <title>Sign In | Tanu General Store Plus</title>
      </Helmet>

      <div className="w-full max-w-md glass-panel rounded-3xl p-6 sm:p-8 space-y-6 border border-[#5B8CFF]/25">
        <div className="flex justify-center">
          <BrandLogo />
        </div>

        <div className="text-center">
          <h1 className="text-xl font-extrabold">Welcome Back</h1>
          <p className="text-xs opacity-70 mt-1">Select portal role for instant frontend demo sign-in</p>
        </div>

        {/* Role Switcher */}
        <div className="grid grid-cols-3 gap-2 p-1 rounded-2xl glass-panel">
          {[
            { id: 'customer', label: 'Customer' },
            { id: 'admin', label: 'Store Owner' },
            { id: 'delivery', label: 'Delivery Boy' }
          ].map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => handleRoleSwitch(r.id)}
              className={`py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                role === r.id ? 'bg-[#2563EB] text-white shadow' : 'opacity-75'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={authLoading}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#173FAD] to-[#2563EB] text-white font-bold text-sm shadow-lg blue-glow cursor-pointer"
          >
            {authLoading ? 'Signing in...' : `Sign In as ${role.toUpperCase()}`}
          </button>
        </form>

        <p className="text-center text-xs opacity-75">
          New customer?{' '}
          <Link to="/register" className="text-[#5B8CFF] font-bold hover:underline">
            Create an Account
          </Link>
        </p>
      </div>
    </div>
  );
}
