import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useStore } from '../../context/StoreContext';
import { ORDER_STAGES } from '../../config/shopConfig';
import { formatDate, formatINR } from '../../utils/helpers';

export default function AdminOrdersPage() {
  const { orders, deliveryBoys, updateOrderStatus } = useStore();

  return (
    <div className="space-y-6">
      <Helmet>
        <title>Order Management | Admin Dashboard</title>
      </Helmet>

      <div>
        <h1 className="text-2xl font-extrabold">Customer Order Management</h1>
        <p className="text-xs opacity-70 mt-1">
          Confirm orders, update preparation stages, and assign delivery partners
        </p>
      </div>

      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="glass-panel rounded-3xl p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-black text-base text-[#5B8CFF]">{order.id}</span>
                  <span className="text-xs opacity-65">{formatDate(order.createdAt)}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#173FAD]/30 text-[#5B8CFF] text-xs font-bold">
                    {order.paymentMethod}
                  </span>
                </div>
                <p className="font-bold text-sm mt-1">
                  {order.customerName} ({order.customerPhone})
                </p>
                <p className="text-xs opacity-75">{order.address}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div>
                  <label className="block text-[10px] uppercase opacity-65 mb-1">Order Stage</label>
                  <select
                    value={order.status}
                    onChange={(e) => updateOrderStatus(order.id, { status: e.target.value })}
                    className="px-3 py-2 rounded-xl glass-input text-xs font-bold"
                  >
                    {ORDER_STAGES.map((st) => (
                      <option key={st.key} value={st.key}>
                        {st.label}
                      </option>
                    ))}
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase opacity-65 mb-1">Assign Rider</label>
                  <select
                    value={order.deliveryBoyId || ''}
                    onChange={(e) => updateOrderStatus(order.id, { deliveryBoyId: e.target.value })}
                    className="px-3 py-2 rounded-xl glass-input text-xs font-bold"
                  >
                    <option value="">Unassigned</option>
                    {deliveryBoys.map((db) => (
                      <option key={db.id} value={db.id}>
                        {db.name} ({db.status})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="text-right pl-2">
                  <div className="text-[10px] uppercase opacity-65">Total</div>
                  <div className="font-black text-base text-[#5B8CFF]">{formatINR(order.total)}</div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex flex-wrap gap-2 text-xs">
              {order.items.map((item) => (
                <span key={item.id} className="px-2.5 py-1 rounded-lg glass-panel">
                  {item.name} × <strong>{item.quantity}</strong>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
