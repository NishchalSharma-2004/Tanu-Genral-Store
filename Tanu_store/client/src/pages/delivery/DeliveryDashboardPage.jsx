import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  Bike,
  Phone,
  MapPin,
  CheckCircle2,
  XCircle,
  PackageCheck,
  Star,
  Navigation
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';
import LiveDeliveryMap from '../../components/maps/LiveDeliveryMap';
import { formatINR } from '../../utils/helpers';

export default function DeliveryDashboardPage() {
  const { orders, deliveryBoys, deliveryReviews, shopSettings, updateOrderStatus } = useStore();
  const { user } = useAuth();
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const currentRider = deliveryBoys.find((d) => d.id === user?.id) || deliveryBoys[0];
  const riderReviews = deliveryReviews.filter((r) => r.deliveryBoyId === currentRider?.id);

  const assignedOrders = orders.filter(
    (o) => o.deliveryBoyId === currentRider?.id && o.status !== 'Delivered' && o.status !== 'Cancelled'
  );
  const completedOrders = orders.filter(
    (o) => o.deliveryBoyId === currentRider?.id && o.status === 'Delivered'
  );

  const activeOrder =
    assignedOrders.find((o) => o.id === selectedOrderId) || assignedOrders[0] || null;

  return (
    <div className="space-y-6">
      <Helmet>
        <title>Delivery Partner Dashboard | Tanu General Store Plus</title>
      </Helmet>

      {/* Rider Profile Header */}
      <div className="glass-panel rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#173FAD] to-[#2563EB] text-white font-black text-lg flex items-center justify-center shadow-lg">
            {currentRider?.avatar || 'RS'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold">{currentRider?.name}</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">
                {currentRider?.status}
              </span>
            </div>
            <p className="text-xs opacity-75 mt-0.5">{currentRider?.vehicle} • {currentRider?.phone}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="glass-panel rounded-2xl px-4 py-2.5">
            <div className="text-lg font-black text-[#5B8CFF]">{assignedOrders.length}</div>
            <div className="text-[11px] opacity-70">Active</div>
          </div>
          <div className="glass-panel rounded-2xl px-4 py-2.5">
            <div className="text-lg font-black">{currentRider?.totalDeliveries + completedOrders.length}</div>
            <div className="text-[11px] opacity-70">Completed</div>
          </div>
          <div className="glass-panel rounded-2xl px-4 py-2.5">
            <div className="text-lg font-black text-amber-400 flex items-center justify-center gap-1">
              <Star className="w-4 h-4 fill-amber-400" /> {currentRider?.rating}
            </div>
            <div className="text-[11px] opacity-70">Rating</div>
          </div>
        </div>
      </div>

      {/* Assigned Orders & Navigation Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <h2 className="font-extrabold text-lg">Assigned Deliveries ({assignedOrders.length})</h2>

          {assignedOrders.length === 0 ? (
            <div className="glass-panel rounded-2xl p-8 text-center text-sm opacity-75">
              No active deliveries assigned right now.
            </div>
          ) : (
            assignedOrders.map((order) => {
              const isSelected = activeOrder?.id === order.id;
              return (
                <div
                  key={order.id}
                  onClick={() => setSelectedOrderId(order.id)}
                  className={`glass-panel rounded-2xl p-4 space-y-3 cursor-pointer border ${
                    isSelected ? 'border-[#5B8CFF]' : 'border-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-sm text-[#5B8CFF]">{order.id}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#173FAD]/30 text-[#5B8CFF] text-xs font-bold">
                      {order.status}
                    </span>
                  </div>

                  <div className="text-xs space-y-1">
                    <p className="font-bold text-sm">{order.customerName}</p>
                    <p className="opacity-80 flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#5B8CFF] shrink-0 mt-0.5" />
                      <span>{order.address}</span>
                    </p>
                    {order.landmark && <p className="opacity-65">Landmark: {order.landmark}</p>}
                    <p className="font-bold pt-1">
                      Collect: {order.paymentMethod === 'Cash on Delivery' ? formatINR(order.total) : 'Prepaid / UPI'}
                    </p>
                  </div>

                  {/* Rider Action Buttons */}
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        updateOrderStatus(order.id, { status: 'Out for Delivery' });
                      }}
                      className="py-2 px-3 rounded-xl bg-[#173FAD] text-white text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <PackageCheck className="w-3.5 h-3.5" /> Picked Up
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        updateOrderStatus(order.id, { status: 'Delivered', estimatedMinutes: 0 });
                      }}
                      className="py-2 px-3 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Mark Delivered
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <a
                      href={`tel:${order.customerPhone}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-[#5B8CFF] font-bold flex items-center gap-1"
                    >
                      <Phone className="w-3.5 h-3.5" /> Call Customer
                    </a>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        updateOrderStatus(order.id, { status: 'Order Confirmed', deliveryBoyId: null });
                      }}
                      className="text-red-400 flex items-center gap-1 cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Reject Task
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Navigation Map */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-extrabold text-lg flex items-center gap-2">
              <Navigation className="w-5 h-5 text-[#5B8CFF]" /> Route Navigation Map
            </h2>
            {activeOrder && (
              <span className="text-xs font-bold text-[#5B8CFF]">Target: {activeOrder.id}</span>
            )}
          </div>

          <LiveDeliveryMap
            shopCoords={shopSettings.coordinates}
            customerCoords={activeOrder?.customerCoords || shopSettings.defaultCustomerCoords}
            riderCoords={currentRider?.coords || shopSettings.defaultRiderCoords}
            height="360px"
          />
        </div>
      </div>

      {/* History & Personal Ratings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel rounded-3xl p-5 space-y-3">
          <h3 className="font-extrabold text-base flex items-center gap-2">
            <Bike className="w-4 h-4 text-[#5B8CFF]" /> Completed Deliveries ({completedOrders.length})
          </h3>
          {completedOrders.map((ord) => (
            <div key={ord.id} className="p-3 rounded-xl glass-panel flex items-center justify-between text-xs">
              <div>
                <p className="font-bold">{ord.id} • {ord.customerName}</p>
                <p className="opacity-70 truncate max-w-xs">{ord.address}</p>
              </div>
              <span className="font-extrabold text-emerald-400">{formatINR(ord.total)}</span>
            </div>
          ))}
        </div>

        <div className="glass-panel rounded-3xl p-5 space-y-3">
          <h3 className="font-extrabold text-base flex items-center gap-2">
            <Star className="w-4 h-4 text-amber-400" /> Personal Rider Reviews ({riderReviews.length})
          </h3>
          {riderReviews.map((rev) => (
            <div key={rev.id} className="p-3 rounded-xl glass-panel space-y-1 text-xs">
              <div className="flex justify-between font-bold">
                <span>{rev.customerName}</span>
                <span className="text-amber-400">{rev.rating}.0 ★</span>
              </div>
              <p className="opacity-80">"{rev.comment}"</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
