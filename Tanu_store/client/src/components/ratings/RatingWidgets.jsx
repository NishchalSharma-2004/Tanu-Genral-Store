import React, { useState } from 'react';
import { Star, Store, Bike } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

function StarSelector({ rating, setRating }) {
  return (
    <div className="flex items-center gap-1.5">
      {[1, 2, 3, 4, 5].map((num) => (
        <button
          key={num}
          type="button"
          onClick={() => setRating(num)}
          className="cursor-pointer transition-transform hover:scale-110"
        >
          <Star
            className={`w-6 h-6 ${
              num <= rating ? 'fill-amber-400 text-amber-400' : 'text-gray-500'
            }`}
          />
        </button>
      ))}
    </div>
  );
}

/**
 * COMPLETELY SEPARATE RATING SYSTEM #1: SHOP RATING
 */
export function ShopRatingForm({ defaultName = '', orderId = null, onSubmitted }) {
  const { addShopReview } = useStore();
  const [customerName, setCustomerName] = useState(defaultName);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !comment.trim()) return;
    addShopReview({ customerName, rating, comment, orderId });
    setComment('');
    if (onSubmitted) onSubmitted();
  };

  return (
    <form onSubmit={handleSubmit} className="glass-panel rounded-2xl p-5 space-y-4">
      <div className="flex items-center gap-2 text-[#5B8CFF]">
        <Store className="w-5 h-5" />
        <h3 className="font-extrabold text-base">Rate Tanu General Store Plus</h3>
      </div>
      <p className="text-xs opacity-70">
        Share feedback about product freshness, packaging quality, and store pricing.
      </p>

      <div>
        <label className="block text-xs font-semibold mb-1.5">Store Rating</label>
        <StarSelector rating={rating} setRating={setRating} />
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1">Your Name</label>
        <input
          type="text"
          required
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Enter your name"
          className="w-full px-3.5 py-2 rounded-xl glass-input text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1">Store Review</label>
        <textarea
          rows={3}
          required
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="How was the quality of groceries and store service?"
          className="w-full px-3.5 py-2 rounded-xl glass-input text-sm"
        />
      </div>

      <button
        type="submit"
        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#173FAD] to-[#2563EB] text-white text-sm font-bold cursor-pointer"
      >
        Submit Store Review
      </button>
    </form>
  );
}

/**
 * COMPLETELY SEPARATE RATING SYSTEM #2: DELIVERY BOY RATING
 */
export function DeliveryBoyRatingForm({
  deliveryBoy,
  defaultCustomerName = '',
  orderId = null,
  onSubmitted
}) {
  const { addDeliveryReview } = useStore();
  const [customerName, setCustomerName] = useState(defaultCustomerName);
  const [rating, setRating] = useState(5);
  const [experience, setExperience] = useState('On-Time & Polite');
  const [comment, setComment] = useState('');

  if (!deliveryBoy) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customerName.trim()) return;
    addDeliveryReview({
      deliveryBoyId: deliveryBoy.id,
      deliveryBoyName: deliveryBoy.name,
      customerName,
      rating,
      experience,
      comment: comment || experience,
      orderId
    });
    setComment('');
    if (onSubmitted) onSubmitted();
  };

  return (
    <form onSubmit={handleSubmit} className="glass-panel rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[#5B8CFF]">
          <Bike className="w-5 h-5" />
          <h3 className="font-extrabold text-base">Rate Delivery Partner</h3>
        </div>
        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#173FAD]/30 text-[#5B8CFF]">
          {deliveryBoy.name}
        </span>
      </div>

      <p className="text-xs opacity-70">
        Rate doorstep delivery speed, behavior, and item handling separately from store products.
      </p>

      <div>
        <label className="block text-xs font-semibold mb-1.5">Delivery Rating</label>
        <StarSelector rating={rating} setRating={setRating} />
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1">Delivery Experience</label>
        <div className="flex flex-wrap gap-2">
          {['On-Time & Polite', 'Handled with Care', 'Easy Navigation', 'Needs Improvement'].map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setExperience(tag)}
              className={`px-3 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                experience === tag
                  ? 'bg-[#2563EB] text-white border-[#5B8CFF]'
                  : 'glass-panel opacity-80'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1">Your Name</label>
        <input
          type="text"
          required
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Your name"
          className="w-full px-3.5 py-2 rounded-xl glass-input text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1">Feedback for {deliveryBoy.name}</label>
        <textarea
          rows={2}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Optional feedback on delivery experience..."
          className="w-full px-3.5 py-2 rounded-xl glass-input text-sm"
        />
      </div>

      <button
        type="submit"
        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#173FAD] to-[#2563EB] text-white text-sm font-bold cursor-pointer"
      >
        Submit Delivery Partner Rating
      </button>
    </form>
  );
}
