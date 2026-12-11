import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2, MapPin, Package, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/helpers';

export default function OrderConfirmationPage() {
  const { orderId } = useParams();
  const { orders } = useStore();
  const order = orders.find((o) => o.id === orderId) || orders[0];

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <p className="font-bold">Order not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <Helmet>
        <title>Order Confirmed #{order.id} | Tanu General Store Plus</title>
      </Helmet>

      <div className="glass-panel rounded-3xl p-6 sm:p-10 text-center space-y-6 border border-[#5B8CFF]/30">
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div>
          <span className="px-3 py-1 rounded-full bg-[#173FAD]/30 text-[#5B8CFF] text-xs font-bold">
            Order ID: {order.id}
          </span>
          <h1 className="text-2xl sm:text-3xl font-black mt-3">Order Successfully Placed!</h1>
          <p className="text-xs sm:text-sm opacity-75 mt-1">
            Thank you, <strong>{order.customerName}</strong>. Our store team is verifying your grocery basket.
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-4 text-left space-y-2.5 text-xs">
          <div className="flex justify-between">
            <span className="opacity-70">Payment Mode:</span>
            <span className="font-bold">{order.paymentMethod} ({order.paymentStatus})</span>
          </div>
          <div className="flex justify-between">
            <span className="opacity-70">Total Payable:</span>
            <span className="font-extrabold text-[#5B8CFF] text-sm">{formatINR(order.total)}</span>
          </div>
          <div className="flex items-start gap-2 pt-2 border-t border-white/10">
            <MapPin className="w-4 h-4 text-[#5B8CFF] shrink-0 mt-0.5" />
            <span>{order.address}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            to={`/track/${order.id}`}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#173FAD] to-[#2563EB] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg blue-glow"
          >
            <span>Track Live Delivery</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/orders"
            className="px-6 py-3 rounded-2xl glass-panel font-bold text-sm flex items-center justify-center gap-2"
          >
            <Package className="w-4 h-4" /> View All Orders
          </Link>
        </div>
      </div>
    </div>
  );
}
