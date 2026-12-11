import React from 'react';
import { ShoppingBag, Sparkles } from 'lucide-react';

export default function BrandLogo({ size = 'md' }) {
  const iconBox = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';
  const titleSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg';

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`${iconBox} rounded-xl bg-gradient-to-br from-[#173FAD] via-[#2563EB] to-[#5B8CFF] flex items-center justify-center text-white shadow-lg blue-glow relative`}
      >
        <ShoppingBag className="w-5 h-5" />
        <Sparkles className="w-3 h-3 absolute -top-1 -right-1 text-white" />
      </div>
      <div className="leading-tight">
        <div className={`font-extrabold tracking-tight flex items-center gap-1 ${titleSize}`}>
          <span>Tanu General Store</span>
          <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md bg-[#2563EB] text-white">
            Plus
          </span>
        </div>
        <p className="text-[11px] opacity-70 hidden sm:block">Express Indian Grocery & Home Delivery</p>
      </div>
    </div>
  );
}
