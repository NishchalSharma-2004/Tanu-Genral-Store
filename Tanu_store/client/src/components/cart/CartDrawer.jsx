import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Plus, Minus, Trash2, Tag, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatINR } from '../../utils/helpers';
import { SHOP_CONFIG } from '../../config/shopConfig';

export default function CartDrawer() {
  const {
    cartItems,
    isDrawerOpen,
    setIsDrawerOpen,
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

  const [couponInput, setCouponInput] = useState('');

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    if (applyCouponCode(couponInput)) {
      setCouponInput('');
    }
  };

  const remainingForFreeDel = Math.max(0, SHOP_CONFIG.freeDeliveryThreshold - subtotal);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed top-0 right-0 z-50 h-full w-full max-w-md glass-panel-strong border-l border-[#5B8CFF]/25 flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-5 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#5B8CFF]" />
                <h2 className="font-extrabold text-lg">Your Grocery Basket</h2>
              </div>
              <button
                onClick={() => setIsDrawerOpen(false)}
                aria-label="Close cart drawer"
                className="p-2 rounded-xl hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Delivery Banner */}
            {subtotal > 0 && (
              <div className="px-5 py-2.5 bg-[#173FAD]/25 border-b border-[#5B8CFF]/20 text-xs font-medium">
                {remainingForFreeDel === 0 ? (
                  <span className="text-[#5B8CFF] font-bold">
                    Yay! You unlocked FREE Home Delivery.
                  </span>
                ) : (
                  <span>
                    Add <strong>{formatINR(remainingForFreeDel)}</strong> more for FREE Home Delivery!
                  </span>
                )}
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-14 h-14 text-[#5B8CFF]/50 mb-3" />
                  <p className="font-bold text-base">Your basket is empty</p>
                  <p className="text-xs opacity-70 mt-1 max-w-xs">
                    Explore fresh atta, dairy, masalas, and daily essentials delivered to your doorstep.
                  </p>
                  <Link
                    to="/products"
                    onClick={() => setIsDrawerOpen(false)}
                    className="mt-5 px-5 py-2.5 rounded-xl bg-[#2563EB] text-white text-sm font-bold"
                  >
                    Browse Groceries
                  </Link>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="glass-panel rounded-xl p-3 flex items-center gap-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-sm truncate">{item.name}</h4>
                      <p className="text-xs opacity-65">{item.unit}</p>
                      <div className="font-extrabold text-sm text-[#5B8CFF] mt-1">
                        {formatINR(item.price * item.quantity)}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        aria-label="Remove item"
                        className="text-red-400 hover:text-red-300 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="flex items-center gap-1.5 bg-[#173FAD] text-white rounded-lg px-1.5 py-0.5">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-0.5 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold px-1">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-0.5 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cartItems.length > 0 && (
              <div className="p-5 border-t border-white/10 space-y-4">
                {appliedCoupon ? (
                  <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-xs">
                    <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5" /> {appliedCoupon.code} Applied
                    </span>
                    <button onClick={removeCoupon} className="underline cursor-pointer">
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Coupon: TANU100 / WELCOME15"
                      className="flex-1 px-3 py-2 rounded-xl glass-input text-xs"
                    />
                    <button
                      type="submit"
                      className="px-3.5 py-2 rounded-xl bg-[#173FAD] text-white text-xs font-bold cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>
                )}

                <div className="space-y-1.5 text-xs">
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
                      <span>Coupon Discount</span>
                      <span>-{formatINR(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-extrabold pt-2 border-t border-white/10">
                    <span>Total Payable</span>
                    <span className="text-[#5B8CFF]">{formatINR(total)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    to="/cart"
                    onClick={() => setIsDrawerOpen(false)}
                    className="py-2.5 rounded-xl glass-panel text-center text-xs font-bold hover:border-[#5B8CFF]"
                  >
                    Full Cart
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={() => setIsDrawerOpen(false)}
                    className="py-2.5 rounded-xl bg-gradient-to-r from-[#173FAD] to-[#2563EB] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg"
                  >
                    <span>Checkout</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
