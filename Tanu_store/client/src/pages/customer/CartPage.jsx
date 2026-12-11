import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Trash2, Plus, Minus, ShoppingBag, Tag, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatINR } from '../../utils/helpers';
import { SHOP_CONFIG } from '../../config/shopConfig';

export default function CartPage() {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    subtotal,
    deliveryCharge,
    discount,
    total,
    appliedCoupon,
    applyCouponCode,
    removeCoupon
  } = useCart();

  const [code, setCode] = useState('');

  if (cartItems.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <ShoppingBag className="w-16 h-16 mx-auto text-[#5B8CFF]" />
        <h1 className="text-2xl font-extrabold">Your Shopping Basket is Empty</h1>
        <p className="text-sm opacity-75">Add daily groceries, snacks, or dairy items to begin.</p>
        <Link
          to="/products"
          className="inline-block px-6 py-3 rounded-2xl bg-[#2563EB] text-white font-bold text-sm"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <Helmet>
        <title>Shopping Cart | Tanu General Store Plus</title>
      </Helmet>

      <h1 className="text-2xl sm:text-3xl font-extrabold mb-6">Shopping Basket</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-3">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="glass-panel rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
                <div>
                  <h3 className="font-bold text-base">{item.name}</h3>
                  <p className="text-xs opacity-70">{item.brand} • {item.unit}</p>
                  <p className="text-sm font-extrabold text-[#5B8CFF] mt-1">
                    {formatINR(item.price)} each
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4">
                <div className="flex items-center gap-2 bg-[#173FAD] text-white rounded-xl px-2.5 py-1.5">
                  <button onClick={() => updateQuantity(item.id, -1)} className="cursor-pointer">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-bold text-sm px-2">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="cursor-pointer">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="font-extrabold text-base min-w-[75px] text-right">
                  {formatINR(item.price * item.quantity)}
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 rounded-xl text-red-400 hover:bg-red-500/10 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-4">
          <div className="glass-panel rounded-3xl p-6 space-y-5 sticky top-24">
            <h2 className="font-extrabold text-lg">Bill Summary</h2>

            {/* Coupons */}
            <div className="space-y-2">
              {appliedCoupon ? (
                <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-xs">
                  <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                    <Tag className="w-4 h-4" /> {appliedCoupon.code} applied
                  </span>
                  <button onClick={removeCoupon} className="underline cursor-pointer">
                    Remove
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (applyCouponCode(code)) setCode('');
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Enter coupon code"
                    className="flex-1 px-3.5 py-2 rounded-xl glass-input text-xs"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#173FAD] text-white text-xs font-bold cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
              )}

              <div className="flex flex-wrap gap-1.5 pt-1">
                {SHOP_CONFIG.coupons.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => applyCouponCode(c.code)}
                    className="text-[11px] px-2.5 py-1 rounded-lg glass-panel hover:border-[#5B8CFF] cursor-pointer"
                  >
                    {c.code}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 text-sm border-t border-white/10 pt-4">
              <div className="flex justify-between opacity-80">
                <span>Item Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between opacity-80">
                <span>Delivery Charges</span>
                <span>{deliveryCharge === 0 ? 'FREE' : formatINR(deliveryCharge)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-400 font-semibold">
                  <span>Coupon Savings</span>
                  <span>-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-black pt-3 border-t border-white/10">
                <span>Grand Total</span>
                <span className="text-[#5B8CFF]">{formatINR(total)}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#173FAD] to-[#2563EB] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg blue-glow"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
