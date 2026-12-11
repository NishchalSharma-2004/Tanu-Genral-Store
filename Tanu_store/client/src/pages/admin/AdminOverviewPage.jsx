import React from 'react';
import { Helmet } from 'react-helmet-async';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from 'recharts';
import {
  ShoppingBag,
  IndianRupee,
  Clock,
  CheckCircle2,
  XCircle,
  Bike,
  AlertTriangle,
  Calendar
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ANALYTICS_DATA } from '../../data/dummyOrders';
import LiveDeliveryMap from '../../components/maps/LiveDeliveryMap';
import { formatINR } from '../../utils/helpers';

export default function AdminOverviewPage() {
  const { orders, products, deliveryBoys, shopSettings } = useStore();

  const totalRevenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter((o) => !['Delivered', 'Cancelled'].includes(o.status)).length;
  const completedOrders = orders.filter((o) => o.status === 'Delivered').length;
  const cancelledOrders = orders.filter((o) => o.status === 'Cancelled').length;
  const activeRiders = deliveryBoys.filter((d) => d.status === 'Active').length;
  const lowStockProducts = products.filter((p) => p.stock <= 10);

  const stats = [
    { label: 'Total Orders', value: orders.length, icon: ShoppingBag, color: 'text-[#5B8CFF]' },
    { label: "Today's Orders", value: Math.max(2, orders.length - 1), icon: Calendar, color: 'text-[#5B8CFF]' },
    { label: 'Gross Revenue', value: formatINR(totalRevenue), icon: IndianRupee, color: 'text-emerald-400' },
    { label: 'Pending Orders', value: pendingOrders, icon: Clock, color: 'text-amber-400' },
    { label: 'Completed', value: completedOrders, icon: CheckCircle2, color: 'text-emerald-400' },
    { label: 'Cancelled', value: cancelledOrders, icon: XCircle, color: 'text-red-400' },
    { label: 'Active Riders', value: activeRiders, icon: Bike, color: 'text-[#5B8CFF]' },
    { label: 'Low Stock Items', value: lowStockProducts.length, icon: AlertTriangle, color: 'text-amber-400' }
  ];

  return (
    <div className="space-y-6">
      <Helmet>
        <title>Owner Dashboard | Tanu General Store Plus</title>
      </Helmet>

      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">Store Owner Overview</h1>
        <p className="text-xs sm:text-sm opacity-70 mt-1">
          Real-time sales metrics, inventory alerts & fleet telemetry for {shopSettings.name}
        </p>
      </div>

      {/* 8 KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="glass-panel rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs opacity-75 font-semibold">{s.label}</span>
                <Icon className={`w-4 h-4 ${s.color}`} />
              </div>
              <div className="text-xl sm:text-2xl font-black">{s.value}</div>
            </div>
          );
        })}
      </div>

      {/* Recharts Revenue Analytics + Fleet Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 glass-panel rounded-3xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-extrabold text-base">Weekly Revenue Analytics (INR)</h2>
            <span className="text-xs text-[#5B8CFF] font-bold">Last 7 Days</span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ANALYTICS_DATA}>
                <defs>
                  <linearGradient id="blueRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="#173FAD" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="day" stroke="#9CA3AF" fontSize={12} />
                <YAxis stroke="#9CA3AF" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0c0e14',
                    borderColor: '#2563EB',
                    borderRadius: '12px',
                    color: '#fff'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#5B8CFF"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#blueRev)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <h2 className="font-extrabold text-base">Store & Active Delivery Map</h2>
          <LiveDeliveryMap
            shopCoords={shopSettings.coordinates}
            customerCoords={shopSettings.defaultCustomerCoords}
            riderCoords={deliveryBoys[0]?.coords}
            height="295px"
          />
        </div>
      </div>

      {/* Low Stock Alerts */}
      {lowStockProducts.length > 0 && (
        <div className="glass-panel rounded-3xl p-5 space-y-3 border border-amber-500/30">
          <h3 className="font-extrabold text-base text-amber-400 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" /> Low Stock Inventory Alerts (≤ 10 units)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {lowStockProducts.map((p) => (
              <div key={p.id} className="p-3 rounded-xl glass-panel flex items-center justify-between text-xs">
                <span className="font-bold truncate pr-2">{p.name}</span>
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-400 font-extrabold shrink-0">
                  {p.stock} left
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
