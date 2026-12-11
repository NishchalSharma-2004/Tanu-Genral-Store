import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Save } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function AdminSettingsPage() {
  const { shopSettings, updateShopSettings } = useStore();
  const [form, setForm] = useState({
    name: shopSettings.name,
    address: shopSettings.address,
    phone: shopSettings.phone,
    openingTime: shopSettings.openingTime,
    closingTime: shopSettings.closingTime,
    deliveryCharge: shopSettings.deliveryCharge,
    freeDeliveryThreshold: shopSettings.freeDeliveryThreshold,
    minOrderAmount: shopSettings.minOrderAmount,
    lat: shopSettings.coordinates.lat,
    lng: shopSettings.coordinates.lng
  });

  const handleSave = (e) => {
    e.preventDefault();
    updateShopSettings({
      name: form.name,
      address: form.address,
      phone: form.phone,
      openingTime: form.openingTime,
      closingTime: form.closingTime,
      deliveryCharge: Number(form.deliveryCharge),
      freeDeliveryThreshold: Number(form.freeDeliveryThreshold),
      minOrderAmount: Number(form.minOrderAmount),
      coordinates: {
        lat: Number(form.lat),
        lng: Number(form.lng)
      }
    });
  };

  return (
    <div className="max-w-3xl space-y-6">
      <Helmet>
        <title>Shop Settings | Admin Dashboard</title>
      </Helmet>

      <div>
        <h1 className="text-2xl font-extrabold">Store Configuration & Delivery Rules</h1>
        <p className="text-xs opacity-70 mt-1">
          Configure store hours, minimum order value, delivery fees, and GPS map coordinates
        </p>
      </div>

      <form onSubmit={handleSave} className="glass-panel rounded-3xl p-6 space-y-4 text-xs sm:text-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Shop Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl glass-input"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Support Phone</label>
            <input
              type="text"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl glass-input"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1">Physical Store Address</label>
          <input
            type="text"
            required
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl glass-input"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Opening Time</label>
            <input
              type="time"
              value={form.openingTime}
              onChange={(e) => setForm({ ...form, openingTime: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl glass-input"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Closing Time</label>
            <input
              type="time"
              value={form.closingTime}
              onChange={(e) => setForm({ ...form, closingTime: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl glass-input"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Delivery Fee (₹)</label>
            <input
              type="number"
              value={form.deliveryCharge}
              onChange={(e) => setForm({ ...form, deliveryCharge: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl glass-input"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Min Order (₹)</label>
            <input
              type="number"
              value={form.minOrderAmount}
              onChange={(e) => setForm({ ...form, minOrderAmount: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl glass-input"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Free Delivery Above (₹)</label>
            <input
              type="number"
              value={form.freeDeliveryThreshold}
              onChange={(e) => setForm({ ...form, freeDeliveryThreshold: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl glass-input"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Store Latitude</label>
            <input
              type="number"
              step="any"
              value={form.lat}
              onChange={(e) => setForm({ ...form, lat: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl glass-input"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Store Longitude</label>
            <input
              type="number"
              step="any"
              value={form.lng}
              onChange={(e) => setForm({ ...form, lng: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl glass-input"
            />
          </div>
        </div>

        <button
          type="submit"
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#173FAD] to-[#2563EB] text-white font-bold text-sm flex items-center gap-2 shadow-lg blue-glow cursor-pointer"
        >
          <Save className="w-4 h-4" /> Save Store Settings
        </button>
      </form>
    </div>
  );
}
