import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { MapPin, Wallet, Smartphone, CreditCard, Info } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/helpers';

export default function CheckoutPage() {
  const { cartItems, subtotal, deliveryCharge, discount, total, clearCart } = useCart();
  const { user } = useAuth();
  const { createCustomerOrder, shopSettings } = useStore();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    customerName: user?.name || '',
    customerPhone: user?.phone || '',
    address: user?.address || '',
    landmark: '',
    paymentMethod: 'Cash on Delivery'
  });
  const [submitting, setSubmitting] = useState(false);

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (subtotal < shopSettings.minOrderAmount) {
      toast.error(`Minimum order amount is ${formatINR(shopSettings.minOrderAmount)}`);
      return;
    }

    setSubmitting(true);
    try {
      const order = await createCustomerOrder({
        ...form,
        customerCoords: shopSettings.defaultCustomerCoords,
        items: cartItems.map((i) => ({
          id: i.id,
          name: i.name,
          unit: i.unit,
          price: i.price,
          quantity: i.quantity
        })),
        subtotal,
        deliveryCharge,
        discount,
        total
      });
      clearCart();
      toast.success('Order placed successfully!');
      navigate(`/order-confirmation/${order.id}`);
    } finally {
      setSubmitting(false);
    }
  };

  const paymentOptions = [
    {
      id: 'Cash on Delivery',
      label: 'Cash on Delivery (COD)',
      desc: 'Pay cash when groceries arrive at your doorstep',
      icon: Wallet
    },
    {
      id: 'UPI',
      label: 'UPI (GPay / PhonePe / Paytm)',
      desc: 'Simulated UPI checkout — pay via QR on delivery or gateway',
      icon: Smartphone
    },
    {
      id: 'Online Payment',
      label: 'Cards / NetBanking (Razorpay Ready)',
      desc: 'Frontend simulation — connects to Razorpay backend order API',
      icon: CreditCard
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <Helmet>
        <title>Checkout | Tanu General Store Plus</title>
      </Helmet>

      <h1 className="text-2xl sm:text-3xl font-extrabold mb-6">Delivery & Checkout</h1>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          {/* Customer & Address */}
          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <h2 className="font-extrabold text-lg flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#5B8CFF]" /> Delivery Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={form.customerName}
                  onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                  placeholder="e.g. Rohit Sharma"
                  className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Mobile Number *</label>
                <input
                  type="tel"
                  required
                  value={form.customerPhone}
                  onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                  placeholder="+91 98260 XXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Complete Delivery Address *</label>
              <textarea
                rows={3}
                required
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="House / Flat No., Street, Colony, Area..."
                className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Nearby Landmark</label>
              <input
                type="text"
                value={form.landmark}
                onChange={(e) => setForm({ ...form, landmark: e.target.value })}
                placeholder="e.g. Near Shiv Mandir / Main Gate"
                className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
              />
            </div>
          </div>

          {/* Payment Method */}
          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <h2 className="font-extrabold text-lg">Select Payment Option</h2>

            <div className="space-y-3">
              {paymentOptions.map((opt) => {
                const Icon = opt.icon;
                const selected = form.paymentMethod === opt.id;
                return (
                  <label
                    key={opt.id}
                    onClick={() => setForm({ ...form, paymentMethod: opt.id })}
                    className={`flex items-start gap-3.5 p-4 rounded-2xl border cursor-pointer transition-all ${
                      selected
                        ? 'bg-[#173FAD]/25 border-[#5B8CFF]'
                        : 'glass-panel opacity-85 hover:opacity-100'
                    }`}
                  >
                    <Icon className="w-5 h-5 text-[#5B8CFF] mt-0.5 shrink-0" />
                    <div className="flex-1">
                      <div className="font-bold text-sm">{opt.label}</div>
                      <div className="text-xs opacity-70 mt-0.5">{opt.desc}</div>
                    </div>
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={selected}
                      onChange={() => {}}
                      className="mt-1"
                    />
                  </label>
                );
              })}
            </div>

            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs flex items-start gap-2">
              <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                Frontend Demo Mode: Placing an order simulates checkout without charging real money. Payment gateway webhooks connect in backend phase.
              </span>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-5">
          <div className="glass-panel rounded-3xl p-6 space-y-4 sticky top-24">
            <h2 className="font-extrabold text-lg">Order Summary ({cartItems.length} items)</h2>

            <div className="max-h-60 overflow-y-auto space-y-2.5 pr-1">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between text-xs">
                  <span className="opacity-85">
                    {item.name} × <strong>{item.quantity}</strong>
                  </span>
                  <span className="font-bold">{formatINR(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 pt-3 space-y-2 text-sm">
              <div className="flex justify-between opacity-80">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between opacity-80">
                <span>Delivery Fee</span>
                <span>{deliveryCharge === 0 ? 'FREE' : formatINR(deliveryCharge)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-400 font-semibold">
                  <span>Discount</span>
                  <span>-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-black pt-2 border-t border-white/10">
                <span>Total Amount</span>
                <span className="text-[#5B8CFF]">{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#173FAD] to-[#2563EB] text-white font-bold text-sm shadow-lg blue-glow cursor-pointer disabled:opacity-50"
            >
              {submitting ? 'Confirming Order...' : `Place Order • ${formatINR(total)}`}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
