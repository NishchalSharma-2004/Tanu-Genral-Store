import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, ShieldCheck, Bike } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { useStore } from '../../context/StoreContext';
import { CATEGORIES } from '../../data/categories';

export default function Footer() {
  const { shopSettings } = useStore();

  return (
    <footer className="mt-16 border-t border-white/10 glass-panel-strong">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-4">
          <BrandLogo />
          <p className="text-xs opacity-75 leading-relaxed">
            Your trusted neighborhood general store upgraded with modern digital convenience, transparent INR pricing, and express doorstep delivery.
          </p>
          <div className="flex gap-2 pt-1">
            <Link
              to="/admin"
              className="px-3 py-1.5 rounded-lg glass-panel text-xs font-semibold flex items-center gap-1.5 hover:border-[#5B8CFF]"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#5B8CFF]" /> Owner Panel
            </Link>
            <Link
              to="/delivery"
              className="px-3 py-1.5 rounded-lg glass-panel text-xs font-semibold flex items-center gap-1.5 hover:border-[#5B8CFF]"
            >
              <Bike className="w-3.5 h-3.5 text-[#5B8CFF]" /> Delivery App
            </Link>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-sm mb-3 text-[#5B8CFF]">Grocery Categories</h4>
          <ul className="space-y-2 text-xs opacity-80">
            {CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <Link to={`/category/${cat.id}`} className="hover:text-[#5B8CFF] transition-colors">
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-sm mb-3 text-[#5B8CFF]">Quick Links</h4>
          <ul className="space-y-2 text-xs opacity-80">
            <li><Link to="/products" className="hover:text-[#5B8CFF]">All Groceries</Link></li>
            <li><Link to="/cart" className="hover:text-[#5B8CFF]">Shopping Basket</Link></li>
            <li><Link to="/orders" className="hover:text-[#5B8CFF]">Track & Order History</Link></li>
            <li><Link to="/reviews" className="hover:text-[#5B8CFF]">Customer Reviews & Ratings</Link></li>
            <li><Link to="/login" className="hover:text-[#5B8CFF]">Customer Sign In</Link></li>
          </ul>
        </div>

        <div className="space-y-2.5 text-xs opacity-85">
          <h4 className="font-bold text-sm mb-3 text-[#5B8CFF]">Visit Physical Store</h4>
          <p className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-[#5B8CFF] shrink-0 mt-0.5" />
            <span>{shopSettings.address}</span>
          </p>
          <p className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-[#5B8CFF] shrink-0" />
            <span>{shopSettings.phone}</span>
          </p>
          <p className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#5B8CFF] shrink-0" />
            <span>Daily: {shopSettings.openingTime} AM – {shopSettings.closingTime} PM</span>
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 px-4 text-center text-xs opacity-65">
        © {new Date().getFullYear()} {shopSettings.name}. Built for Indian Neighborhood Commerce.
      </div>
    </footer>
  );
}
