import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Bike } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import BrandLogo from '../../components/common/BrandLogo';

export default function DeliveryLoginPage() {
  const [email, setEmail] = useState('rahul.delivery@tanugeneralstore.in');
  const [password, setPassword] = useState('rider123');
  const { login, authLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login({ email, password, role: 'delivery' });
    navigate('/delivery');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <Helmet>
        <title>Delivery Partner Login | Tanu General Store Plus</title>
      </Helmet>

      <div className="w-full max-w-md glass-panel rounded-3xl p-6 sm:p-8 space-y-6 border border-[#5B8CFF]/25">
        <div className="flex justify-center">
          <BrandLogo />
        </div>

        <div className="text-center space-y-1">
          <div className="w-12 h-12 rounded-2xl bg-[#173FAD]/30 text-[#5B8CFF] flex items-center justify-center mx-auto mb-2">
            <Bike className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-extrabold">Delivery Partner Portal</h1>
          <p className="text-xs opacity-70">Sign in to manage assigned neighborhood deliveries</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Rider ID / Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Passcode</label>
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
            {authLoading ? 'Connecting...' : 'Enter Rider Dashboard'}
          </button>
        </form>

        <div className="text-center">
          <Link to="/" className="text-xs text-[#5B8CFF] hover:underline">
            ← Return to Customer Store
          </Link>
        </div>
      </div>
    </div>
  );
}
