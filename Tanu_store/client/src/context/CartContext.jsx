import React, { createContext, useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { SHOP_CONFIG } from '../config/shopConfig';
import { calculateDiscountedPrice } from '../utils/helpers';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('tgs_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  useEffect(() => {
    localStorage.setItem('tgs_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, qty = 1) => {
    const effectivePrice = calculateDiscountedPrice(product.price, product.discount);
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + qty, product.stock || 50) }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          brand: product.brand,
          unit: product.unit,
          price: effectivePrice,
          mrp: product.price,
          image: product.image,
          stock: product.stock || 50,
          quantity: qty
        }
      ];
    });
    toast.success(`${product.name} added to basket`);
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
    toast('Item removed from basket', { icon: '🗑️' });
  };

  const updateQuantity = (productId, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id !== productId) return item;
          const nextQty = item.quantity + delta;
          if (nextQty <= 0) return null;
          return { ...item, quantity: Math.min(nextQty, item.stock || 50) };
        })
        .filter(Boolean)
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
    localStorage.removeItem('tgs_cart');
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const applyCouponCode = (codeInput) => {
    const clean = codeInput.trim().toUpperCase();
    const found = SHOP_CONFIG.coupons.find((c) => c.code === clean);
    if (!found) {
      toast.error('Invalid coupon code. Try TANU100, WELCOME15 or FREEDEL');
      return false;
    }
    if (subtotal < found.minOrder) {
      toast.error(`Minimum order of ₹${found.minOrder} required for ${found.code}`);
      return false;
    }
    setAppliedCoupon(found);
    toast.success(`Coupon ${found.code} applied!`);
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    toast('Coupon removed');
  };

  let deliveryCharge = subtotal === 0 || subtotal >= SHOP_CONFIG.freeDeliveryThreshold ? 0 : SHOP_CONFIG.deliveryCharge;
  let discount = 0;

  if (appliedCoupon && subtotal >= appliedCoupon.minOrder) {
    if (appliedCoupon.discountType === 'flat') {
      discount = appliedCoupon.value;
    } else if (appliedCoupon.discountType === 'percent') {
      discount = Math.min(Math.round((subtotal * appliedCoupon.value) / 100), appliedCoupon.maxDiscount || 200);
    } else if (appliedCoupon.discountType === 'delivery') {
      deliveryCharge = 0;
    }
  }

  const total = Math.max(0, subtotal + deliveryCharge - discount);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isDrawerOpen,
        setIsDrawerOpen,
        subtotal,
        deliveryCharge,
        discount,
        total,
        totalItemsCount,
        appliedCoupon,
        applyCouponCode,
        removeCoupon
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
