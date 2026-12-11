import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Package, MapPin, Star } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatDate, formatINR } from '../../utils/helpers';

export default function OrderHistoryPage() {
  const { orders } = useStore();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <Helmet>
        <title>My Orders | Tanu General Store Plus</title>
      </Helmet>

      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">Your Grocery Orders</h1>
        <p className="text-xs sm:text-sm opacity-70 mt-1">
          Track active deliveries or review past orders
        </p>
      </div>

      <div className="space-y-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="glass-panel rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-extrabold text-base text-[#5B8CFF]">{order.id}</span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#173FAD]/30 text-[#5B8CFF]">
                  {order.status}
                </span>
                <span className="text-xs opacity-60">{formatDate(order.createdAt)}</span>
              </div>

              <p className="text-xs opacity-80">
                {order.items.map((i) => `${i.name} (${i.quantity})`).join(', ')}
              </p>
              <p className="text-xs opacity-65">
                Total: <strong className="text-sm">{formatINR(order.total)}</strong> • {order.paymentMethod}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                to={`/track/${order.id}`}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#173FAD] to-[#2563EB] text-white text-xs font-bold flex items-center gap-1.5"
              >
                <MapPin className="w-3.5 h-3.5" /> Track Order
              </Link>
              {order.status === 'Delivered' && (
                <Link
                  to={`/reviews?orderId=${order.id}`}
                  className="px-4 py-2 rounded-xl glass-panel text-xs font-bold flex items-center gap-1.5 hover:border-[#5B8CFF]"
                >
                  <Star className="w-3.5 h-3.5 text-amber-400" /> Rate Experience
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
