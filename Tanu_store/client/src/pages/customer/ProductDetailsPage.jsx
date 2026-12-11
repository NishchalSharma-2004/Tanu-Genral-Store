import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Star, ShoppingCart, ShieldCheck, Truck, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useCart } from '../../context/CartContext';
import { calculateDiscountedPrice, formatINR } from '../../utils/helpers';
import ProductCard from '../../components/products/ProductCard';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { products } = useStore();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-extrabold">Product Not Found</h2>
        <Link to="/products" className="inline-block px-5 py-2.5 rounded-xl bg-[#2563EB] text-white text-sm font-bold">
          Browse All Groceries
        </Link>
      </div>
    );
  }

  const finalPrice = calculateDiscountedPrice(product.price, product.discount);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      <Helmet>
        <title>{product.name} | Tanu General Store Plus</title>
      </Helmet>

      <Link to="/products" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B8CFF]">
        <ArrowLeft className="w-4 h-4" /> Back to Groceries
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 glass-panel rounded-3xl overflow-hidden">
          <img src={product.image} alt={product.name} className="w-full h-80 sm:h-96 object-cover" />
        </div>

        <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-[#173FAD]/30 text-[#5B8CFF] text-xs font-bold">
              {product.brand}
            </span>
            <span className="flex items-center gap-1 text-sm font-bold text-amber-400">
              <Star className="w-4 h-4 fill-amber-400" /> {product.rating} ({product.reviewsCount} reviews)
            </span>
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">{product.name}</h1>
            <p className="text-sm opacity-70 mt-1">Pack Size: {product.unit}</p>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-black text-[#5B8CFF]">{formatINR(finalPrice)}</span>
            {product.discount > 0 && (
              <>
                <span className="text-base line-through opacity-55">{formatINR(product.price)}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">
                  Save {product.discount}%
                </span>
              </>
            )}
          </div>

          <p className="text-sm opacity-80 leading-relaxed">{product.description}</p>

          {product.highlights && (
            <div className="flex flex-wrap gap-2">
              {product.highlights.map((h) => (
                <span
                  key={h}
                  className="px-3 py-1 rounded-xl glass-panel text-xs font-semibold flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#5B8CFF]" /> {h}
                </span>
              ))}
            </div>
          )}

          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3 glass-panel px-3 py-2 rounded-xl">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-2 font-bold cursor-pointer"
              >
                -
              </button>
              <span className="font-bold text-sm">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(product.stock || 20, q + 1))}
                className="px-2 font-bold cursor-pointer"
              >
                +
              </button>
            </div>

            <button
              disabled={product.stock <= 0}
              onClick={() => addToCart(product, qty)}
              className="flex-1 min-w-[200px] py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#173FAD] to-[#2563EB] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg blue-glow cursor-pointer disabled:opacity-50"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>{product.stock > 0 ? `Add ${qty} to Basket` : 'Out of Stock'}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 text-xs opacity-80">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#5B8CFF]" /> Express 25-Min Local Delivery
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#5B8CFF]" /> Quality Checked at Store
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="space-y-5">
          <h2 className="text-xl font-extrabold">Similar Items in This Aisle</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
