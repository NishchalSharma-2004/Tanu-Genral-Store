import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Phone, Star, Clock, Bike, Package, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { deliveryService } from '../../services/deliveryService';
import OrderTrackerTimeline from '../../components/tracking/OrderTrackerTimeline';
import LiveDeliveryMap from '../../components/maps/LiveDeliveryMap';
import { ShopRatingForm, DeliveryBoyRatingForm } from '../../components/ratings/RatingWidgets';
import { formatINR } from '../../utils/helpers';

export default function OrderTrackingPage() {
  const { orderId } = useParams();
  const { orders, deliveryBoys, shopSettings } = useStore();

  const order = orders.find((o) => o.id === orderId) || orders[0];
  const rider = deliveryBoys.find((d) => d.id === order?.deliveryBoyId) || deliveryBoys[0];

  const [riderCoords, setRiderCoords] = useState(
    rider?.coords || shopSettings.defaultRiderCoords
  );

  useEffect(() => {
    if (!order) return;
    const socket = deliveryService.createTrackingSocket(order.id, (loc) => {
      setRiderCoords({ lat: loc.lat, lng: loc.lng });
    });
    return () => socket.disconnect();
  }, [order]);

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <p className="font-bold">No order found to track.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <Helmet>
        <title>Track Order #{order.id} | Tanu General Store Plus</title>
      </Helmet>

      {/* Top Banner */}
      <div className="glass-panel rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#5B8CFF]">Live Order Tracking</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-0.5">Order #{order.id}</h1>
          <p className="text-xs opacity-75 mt-1">{order.address}</p>
        </div>
        <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#173FAD]/25 border border-[#5B8CFF]/30">
          <Clock className="w-6 h-6 text-[#5B8CFF]" />
          <div>
            <div className="text-[11px] opacity-75">Estimated Arrival</div>
            <div className="font-extrabold text-base">
              {order.status === 'Delivered' ? 'Delivered' : `${order.estimatedMinutes || 20} mins`}
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Timeline + Map & Rider Profile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 glass-panel rounded-3xl p-6 space-y-6">
          <h2 className="font-extrabold text-lg">Order Progress</h2>
          <OrderTrackerTimeline currentStatus={order.status} />

          <div className="border-t border-white/10 pt-4 space-y-2 text-xs">
            <h3 className="font-bold text-sm flex items-center gap-1.5">
              <Package className="w-4 h-4 text-[#5B8CFF]" /> Basket Summary
            </h3>
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between opacity-80">
                <span>{item.name} × {item.quantity}</span>
                <span>{formatINR(item.price * item.quantity)}</span>
              </div>
            ))}
            <div className="flex justify-between font-extrabold text-sm pt-2 border-t border-white/10">
              <span>Total Paid / Payable</span>
              <span className="text-[#5B8CFF]">{formatINR(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          {/* Interactive Map */}
          <LiveDeliveryMap
            shopCoords={shopSettings.coordinates}
            customerCoords={order.customerCoords || shopSettings.defaultCustomerCoords}
            riderCoords={riderCoords}
            height="350px"
          />

          {/* Delivery Boy Profile Card */}
          {rider && (
            <div className="glass-panel rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#173FAD] to-[#2563EB] text-white font-extrabold flex items-center justify-center">
                  {rider.avatar}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-base">{rider.name}</h3>
                    <span className="flex items-center gap-1 text-xs font-bold text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-amber-400" /> {rider.rating}
                    </span>
                  </div>
                  <p className="text-xs opacity-70 flex items-center gap-1.5 mt-0.5">
                    <Bike className="w-3.5 h-3.5 text-[#5B8CFF]" /> {rider.vehicle}
                  </p>
                </div>
              </div>

              <a
                href={`tel:${rider.phone}`}
                className="px-4 py-2.5 rounded-xl bg-[#2563EB] text-white text-xs font-bold flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" /> Call Delivery Partner
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Post-Delivery Dual Rating Section */}
      {order.status === 'Delivered' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {order.shopRated ? (
            <div className="glass-panel rounded-2xl p-6 flex items-center gap-3 text-emerald-400 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5" /> You have already rated Tanu General Store Plus for this order.
            </div>
          ) : (
            <ShopRatingForm defaultName={order.customerName} orderId={order.id} />
          )}

          {order.deliveryRated ? (
            <div className="glass-panel rounded-2xl p-6 flex items-center gap-3 text-emerald-400 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5" /> You have already rated {rider?.name} for this delivery.
            </div>
          ) : (
            <DeliveryBoyRatingForm
              deliveryBoy={rider}
              defaultCustomerName={order.customerName}
              orderId={order.id}
            />
          )}
        </div>
      )}
    </div>
  );
}
