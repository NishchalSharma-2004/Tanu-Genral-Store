import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Plus, Minus, Star, ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { calculateDiscountedPrice, formatINR } from '../../utils/helpers';

export default function ProductCard({ product }) {
  const { cartItems, addToCart, updateQuantity } = useCart();
  const inCart = cartItems.find((item) => item.id === product.id);
  const finalPrice = calculateDiscountedPrice(product.price, product.discount);
  const outOfStock = product.stock <= 0;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="glass-panel rounded-2xl overflow-hidden flex flex-col justify-between group relative"
    >
      {/* Discount & Stock Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        {product.discount > 0 && (
          <span className="px-2.5 py-0.5 text-[11px] font-bold rounded-full bg-[#2563EB] text-white shadow">
            {product.discount}% OFF
          </span>
        )}
        {product.stock > 0 && product.stock <= 10 && (
          <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-amber-500/90 text-black">
            Only {product.stock} left
          </span>
        )}
      </div>

      {/* Product Image */}
      <Link to={`/products/${product.id}`} className="block overflow-hidden bg-black/20 h-44 relative">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Link>

      {/* Details */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between text-xs opacity-70 mb-1">
            <span className="font-semibold text-[#5B8CFF]">{product.brand}</span>
            <span className="flex items-center gap-1 font-medium">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              {product.rating}
            </span>
          </div>

          <Link
            to={`/products/${product.id}`}
            className="font-bold text-sm sm:text-base line-clamp-2 hover:text-[#5B8CFF] transition-colors"
          >
            {product.name}
          </Link>
          <p className="text-xs opacity-65 mt-1">{product.unit}</p>
        </div>

        {/* Pricing & Add Button */}
        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <div>
            <div className="font-extrabold text-base sm:text-lg">{formatINR(finalPrice)}</div>
            {product.discount > 0 && (
              <div className="text-xs line-through opacity-55">{formatINR(product.price)}</div>
            )}
          </div>

          {outOfStock ? (
            <span className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-red-500/20 text-red-400">
              Out of Stock
            </span>
          ) : inCart ? (
            <div className="flex items-center gap-2 bg-[#173FAD] text-white rounded-xl px-2 py-1 shadow">
              <button
                onClick={() => updateQuantity(product.id, -1)}
                aria-label="Decrease quantity"
                className="p-1 hover:bg-white/15 rounded-lg cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs font-bold min-w-[18px] text-center">{inCart.quantity}</span>
              <button
                onClick={() => updateQuantity(product.id, 1)}
                aria-label="Increase quantity"
                className="p-1 hover:bg-white/15 rounded-lg cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => addToCart(product, 1)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#173FAD] to-[#2563EB] hover:from-[#2563EB] hover:to-[#5B8CFF] text-white text-xs font-bold shadow-md cursor-pointer"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Add</span>
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
