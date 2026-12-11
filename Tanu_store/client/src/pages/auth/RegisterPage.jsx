import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../../context/AuthContext';
import BrandLogo from '../../components/common/BrandLogo';

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    password: ''
  });
  const { register, authLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await register(form);
    navigate('/');
  };

  return (
    <div className="min-h-[82vh] flex items-center justify-center px-4 py-12">
      <Helmet>
        <title>Create Account | Tanu General Store Plus</title>
      </Helmet>

      <div className="w-full max-w-md glass-panel rounded-3xl p-6 sm:p-8 space-y-6 border border-[#5B8CFF]/25">
        <div className="flex justify-center">
          <BrandLogo />
        </div>

        <div className="text-center">
          <h1 className="text-xl font-extrabold">Create Customer Account</h1>
          <p className="text-xs opacity-70 mt-1">Save addresses and track home deliveries effortlessly</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold mb-1">Full Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Aarav Sharma"
              className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">Mobile Number</label>
            <input
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+91 98260 XXXXX"
              className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">Default Delivery Address</label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="Colony, Area, City"
              className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">Password</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={authLoading}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#173FAD] to-[#2563EB] text-white font-bold text-sm shadow-lg blue-glow cursor-pointer"
          >
            {authLoading ? 'Creating Account...' : 'Register Now'}
          </button>
        </form>

        <p className="text-center text-xs opacity-75">
          Already registered?{' '}
          <Link to="/login" className="text-[#5B8CFF] font-bold hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
