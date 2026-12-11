import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Star, Store, Bike } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ShopRatingForm, DeliveryBoyRatingForm } from '../../components/ratings/RatingWidgets';

export default function ReviewsPage() {
  const { shopReviews, deliveryReviews, deliveryBoys } = useStore();

  const avgShopRating =
    shopReviews.length > 0
      ? (shopReviews.reduce((s, r) => s + r.rating, 0) / shopReviews.length).toFixed(1)
      : '5.0';

  const avgDeliveryRating =
    deliveryReviews.length > 0
      ? (deliveryReviews.reduce((s, r) => s + r.rating, 0) / deliveryReviews.length).toFixed(1)
      : '5.0';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      <Helmet>
        <title>Store & Delivery Ratings | Tanu General Store Plus</title>
      </Helmet>

      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">Customer Ratings & Reviews</h1>
        <p className="text-xs sm:text-sm opacity-70 mt-1">
          Two independent rating systems: one for our physical store quality and one for our delivery partners.
        </p>
      </div>

      {/* SECTION 1: SHOP RATINGS */}
      <section className="space-y-5">
        <div className="glass-panel rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#5B8CFF]/25">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#173FAD] text-white flex items-center justify-center">
              <Store className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold">Tanu General Store Plus — Shop Rating</h2>
              <p className="text-xs opacity-70">Product quality, freshness & pricing feedback</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-3xl font-black text-[#5B8CFF]">{avgShopRating}</div>
            <div className="text-xs">
              <div className="flex text-amber-400">
                <Star className="w-4 h-4 fill-amber-400" />
                <Star className="w-4 h-4 fill-amber-400" />
                <Star className="w-4 h-4 fill-amber-400" />
                <Star className="w-4 h-4 fill-amber-400" />
                <Star className="w-4 h-4 fill-amber-400" />
              </div>
              <span className="opacity-70">{shopReviews.length} Store Reviews</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5">
            <ShopRatingForm />
          </div>
          <div className="lg:col-span-7 space-y-3">
            {shopReviews.map((rev) => (
              <div key={rev.id} className="glass-panel rounded-2xl p-4 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm">{rev.customerName}</span>
                  <span className="flex items-center gap-1 text-xs font-bold text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-amber-400" /> {rev.rating}.0
                  </span>
                </div>
                <p className="text-xs opacity-80 leading-relaxed">{rev.comment}</p>
                <p className="text-[11px] opacity-55">{rev.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: DELIVERY BOY RATINGS */}
      <section className="space-y-5 pt-4 border-t border-white/10">
        <div className="glass-panel rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#5B8CFF]/25">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#2563EB] text-white flex items-center justify-center">
              <Bike className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold">Delivery Partners — Rider Rating</h2>
              <p className="text-xs opacity-70">Doorstep punctuality, politeness & safe handling</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-3xl font-black text-[#5B8CFF]">{avgDeliveryRating}</div>
            <div className="text-xs">
              <div className="flex text-amber-400">
                <Star className="w-4 h-4 fill-amber-400" />
                <Star className="w-4 h-4 fill-amber-400" />
                <Star className="w-4 h-4 fill-amber-400" />
                <Star className="w-4 h-4 fill-amber-400" />
                <Star className="w-4 h-4 fill-amber-400" />
              </div>
              <span className="opacity-70">{deliveryReviews.length} Delivery Reviews</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5">
            <DeliveryBoyRatingForm deliveryBoy={deliveryBoys[0]} />
          </div>
          <div className="lg:col-span-7 space-y-3">
            {deliveryReviews.map((rev) => (
              <div key={rev.id} className="glass-panel rounded-2xl p-4 space-y-1.5">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-bold text-sm">{rev.deliveryBoyName}</span>
                    <span className="ml-2 px-2 py-0.5 rounded-full bg-[#173FAD]/30 text-[#5B8CFF] text-[10px] font-bold">
                      {rev.experience}
                    </span>
                  </div>
                  <span className="flex items-center gap-1 text-xs font-bold text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-amber-400" /> {rev.rating}.0
                  </span>
                </div>
                <p className="text-xs opacity-80">"{rev.comment}"</p>
                <p className="text-[11px] opacity-55">
                  Reviewed by {rev.customerName} • {rev.date}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
