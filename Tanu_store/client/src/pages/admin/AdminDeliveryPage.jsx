import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Plus, Star, Trash2, Pencil } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function AdminDeliveryPage() {
  const { deliveryBoys, upsertDeliveryBoy, removeDeliveryBoy } = useStore();
  const [form, setForm] = useState({ id: null, name: '', phone: '', vehicle: '', status: 'Active' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    await upsertDeliveryBoy(form);
    setForm({ id: null, name: '', phone: '', vehicle: '', status: 'Active' });
  };

  return (
    <div className="space-y-6">
      <Helmet>
        <title>Delivery Fleet | Admin Dashboard</title>
      </Helmet>

      <div>
        <h1 className="text-2xl font-extrabold">Delivery Partners & Performance</h1>
        <p className="text-xs opacity-70 mt-1">Manage riders, vehicle details, availability & ratings</p>
      </div>

      {/* Add / Edit Rider Form */}
      <form onSubmit={handleSubmit} className="glass-panel rounded-3xl p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
        <div>
          <label className="block text-xs font-semibold mb-1">Rider Name *</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Suresh Yadav"
            className="w-full px-3 py-2 rounded-xl glass-input text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Phone *</label>
          <input
            type="text"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98260 XXXXX"
            className="w-full px-3 py-2 rounded-xl glass-input text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Vehicle Info *</label>
          <input
            type="text"
            required
            value={form.vehicle}
            onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
            placeholder="Hero Splendor (MP07-...)"
            className="w-full px-3 py-2 rounded-xl glass-input text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Status</label>
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="w-full px-3 py-2 rounded-xl glass-input text-xs"
          >
            <option value="Active">Active</option>
            <option value="Offline">Offline</option>
          </select>
        </div>
        <button
          type="submit"
          className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#173FAD] to-[#2563EB] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> {form.id ? 'Update Rider' : 'Add Rider'}
        </button>
      </form>

      {/* Riders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {deliveryBoys.map((rider) => (
          <div key={rider.id} className="glass-panel rounded-3xl p-5 space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#173FAD] text-white font-black flex items-center justify-center">
                  {rider.avatar}
                </div>
                <div>
                  <h3 className="font-extrabold text-base">{rider.name}</h3>
                  <p className="text-xs opacity-70">{rider.phone}</p>
                </div>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                  rider.status === 'Active'
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'bg-gray-500/20 text-gray-400'
                }`}
              >
                {rider.status}
              </span>
            </div>

            <p className="text-xs opacity-80">{rider.vehicle}</p>

            <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs">
              <span className="flex items-center gap-1 font-bold text-amber-400">
                <Star className="w-4 h-4 fill-amber-400" /> {rider.rating} Rating
              </span>
              <span className="font-semibold">{rider.totalDeliveries} Deliveries</span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setForm(rider)}
                className="flex-1 py-2 rounded-xl glass-panel text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" /> Edit
              </button>
              <button
                onClick={() => removeDeliveryBoy(rider.id)}
                className="py-2 px-3 rounded-xl bg-red-500/15 text-red-400 text-xs font-bold cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
