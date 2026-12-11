import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import gsap from 'gsap';
import { motion } from 'motion/react';
import {
  Search,
  ArrowRight,
  Truck,
  ShieldCheck,
  Clock,
  Sparkles,
  MapPin,
  Star,
  Tag
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { CATEGORIES } from '../../data/categories';
import ProductCard from '../../components/products/ProductCard';
import { ProductGridSkeleton } from '../../components/loading/SkeletonLoaders';
import LiveDeliveryMap from '../../components/maps/LiveDeliveryMap';
import { formatINR, isShopOpen } from '../../utils/helpers';

export default function HomePage() {
  const { products, shopSettings, shopReviews, isLoadingData, setIsAIOpen } = useStore();
  const [heroSearch, setHeroSearch] = useState('');
  const heroRef = useRef(null);
  const navigate = useNavigate();

  const openNow = isShopOpen(shopSettings.openingTime, shopSettings.closingTime);
  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-animate', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out'
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!heroSearch.trim()) return;
    navigate(`/search?q=${encodeURIComponent(heroSearch.trim())}`);
  };

  return (
    <>
      <Helmet>
        <title>{shopSettings.name} | Express Grocery & Home Delivery</title>
      </Helmet>

      {/* HERO SECTION */}
      <section ref={heroRef} className="relative overflow-hidden py-12 sm:py-20 px-4 sm:px-6">
        {/* Subtle Blue Radial Glows */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#173FAD]/30 blur-3xl" />
        <div className="pointer-events-none absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-[#2563EB]/20 blur-3xl" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6">
            <div className="hero-animate inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel text-xs font-bold">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  openNow ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                }`}
              />
              <span>
                {openNow
                  ? `Store Open Now • Delivers in ~${shopSettings.estimatedDeliveryMinutes} mins`
                  : `Store Opens at ${shopSettings.openingTime} AM • Pre-order Anytime`}
              </span>
            </div>

            <h1 className="hero-animate text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
              Neighborhood Trust,{' '}
              <span className="bg-gradient-to-r from-[#5B8CFF] via-[#2563EB] to-[#173FAD] bg-clip-text text-transparent">
                Next-Gen Grocery
              </span>{' '}
              Delivery.
            </h1>

            <p className="hero-animate text-sm sm:text-base opacity-80 max-w-xl leading-relaxed">
              Order chakki fresh atta, aged basmati rice, farm dairy, pure spices, and household essentials directly from{' '}
              <strong>{shopSettings.name}</strong> with real-time order tracking.
            </p>

            {/* Hero Search Bar */}
            <form onSubmit={handleSearchSubmit} className="hero-animate flex flex-col sm:flex-row gap-2.5 max-w-xl">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 opacity-60" />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="Search Aashirvaad Atta, Amul Paneer, Mustard Oil..."
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl glass-input text-sm"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#173FAD] to-[#2563EB] hover:from-[#2563EB] hover:to-[#5B8CFF] text-white font-bold text-sm shadow-lg blue-glow cursor-pointer"
              >
                Search Store
              </button>
            </form>

            {/* Quick CTAs */}
            <div className="hero-animate flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/products"
                className="px-5 py-2.5 rounded-xl glass-panel font-bold text-xs sm:text-sm flex items-center gap-2 hover:border-[#5B8CFF]"
              >
                <span>Explore Full Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                onClick={() => setIsAIOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-[#173FAD]/25 border border-[#5B8CFF]/35 text-[#5B8CFF] font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>AI Budget Basket Builder</span>
              </button>
            </div>
          </div>

          {/* Right Showcase Card */}
          <div className="lg:col-span-5 hero-animate">
            <div className="glass-panel rounded-3xl p-6 space-y-5 border border-[#5B8CFF]/25 relative">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#5B8CFF]">
                    Today's Super Savers
                  </span>
                  <h3 className="font-extrabold text-xl mt-0.5">Active Store Coupons</h3>
                </div>
                <Tag className="w-6 h-6 text-[#5B8CFF]" />
              </div>

              <div className="space-y-3">
                {shopSettings.coupons.map((c) => (
                  <div
                    key={c.code}
                    className="p-3.5 rounded-2xl bg-[#173FAD]/15 border border-[#5B8CFF]/25 flex items-center justify-between gap-3"
                  >
                    <div>
                      <span className="px-2.5 py-0.5 rounded-md bg-[#2563EB] text-white text-xs font-extrabold">
                        {c.code}
                      </span>
                      <p className="text-xs opacity-80 mt-1.5">{c.description}</p>
                    </div>
                    <span className="text-xs font-bold text-[#5B8CFF] shrink-0">
                      Min {formatINR(c.minOrder)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs opacity-80">
                <span>Free Delivery above {formatINR(shopSettings.freeDeliveryThreshold)}</span>
                <span>Min Order {formatINR(shopSettings.minOrderAmount)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">Popular Categories</h2>
            <p className="text-xs sm:text-sm opacity-70 mt-1">
              Handpicked Indian kitchen staples & daily needs
            </p>
          </div>
          <Link to="/products" className="text-xs sm:text-sm font-bold text-[#5B8CFF] hover:underline">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <motion.div key={cat.id} whileHover={{ y: -4 }}>
              <Link
                to={`/category/${cat.id}`}
                className="block glass-panel rounded-2xl overflow-hidden group h-full"
              >
                <div className="h-28 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-3">
                  <h3 className="font-bold text-xs sm:text-sm line-clamp-1">{cat.name}</h3>
                  <p className="text-[11px] text-[#5B8CFF] mt-0.5">{cat.hindi}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">Featured Essentials</h2>
            <p className="text-xs sm:text-sm opacity-70 mt-1">Top-rated staples freshly stocked today</p>
          </div>
          <Link to="/products" className="text-xs sm:text-sm font-bold text-[#5B8CFF] hover:underline">
            Shop All →
          </Link>
        </div>

        {isLoadingData ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* BEST SELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">Neighborhood Best Sellers</h2>
            <p className="text-xs sm:text-sm opacity-70 mt-1">Most ordered items by local families</p>
          </div>
        </div>

        {isLoadingData ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="glass-panel rounded-2xl p-6 space-y-2.5">
            <div className="w-11 h-11 rounded-xl bg-[#173FAD]/25 text-[#5B8CFF] flex items-center justify-center">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-lg">25-Min Express Delivery</h3>
            <p className="text-xs opacity-75 leading-relaxed">
              Dispatched directly from our physical store with dedicated local riders and live order stage updates.
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-6 space-y-2.5">
            <div className="w-11 h-11 rounded-xl bg-[#173FAD]/25 text-[#5B8CFF] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-lg">100% Authentic MRP & Deals</h3>
            <p className="text-xs opacity-75 leading-relaxed">
              Genuine sealed brands, morning-fresh dairy & produce, and honest wholesale-inspired discounts.
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-6 space-y-2.5">
            <div className="w-11 h-11 rounded-xl bg-[#173FAD]/25 text-[#5B8CFF] flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-lg">Flexible COD & UPI</h3>
            <p className="text-xs opacity-75 leading-relaxed">
              Pay comfortably at your doorstep via Cash on Delivery or instant UPI scan upon delivery verification.
            </p>
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS & STORE LOCATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-extrabold">What Neighbors Say</h2>
            <Link to="/reviews" className="text-xs font-bold text-[#5B8CFF] hover:underline">
              Rate Store & Riders →
            </Link>
          </div>

          <div className="space-y-3">
            {shopReviews.slice(0, 3).map((rev) => (
              <div key={rev.id} className="glass-panel rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm">{rev.customerName}</span>
                  <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400" /> {rev.rating}.0
                  </div>
                </div>
                <p className="text-xs opacity-80 leading-relaxed">"{rev.comment}"</p>
                <p className="text-[11px] opacity-55">{rev.date}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-extrabold flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#5B8CFF]" /> Store Location
            </h2>
            <span className="text-xs opacity-75">{shopSettings.openingTime} - {shopSettings.closingTime}</span>
          </div>
          <p className="text-xs opacity-75">{shopSettings.address}</p>
          <LiveDeliveryMap
            shopCoords={shopSettings.coordinates}
            customerCoords={null}
            riderCoords={null}
            showRoute={false}
            height="270px"
          />
        </div>
      </section>
    </>
  );
}
