import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Compass } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-4 space-y-4">
      <Helmet>
        <title>404 Page Not Found | Tanu General Store Plus</title>
      </Helmet>

      <div className="w-16 h-16 rounded-2xl bg-[#173FAD]/30 text-[#5B8CFF] flex items-center justify-center">
        <Compass className="w-9 h-9" />
      </div>
      <h1 className="text-4xl font-black">404 — Aisle Not Found</h1>
      <p className="text-sm opacity-75 max-w-md">
        The page you are looking for does not exist or has been moved to another shelf.
      </p>
      <Link
        to="/"
        className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#173FAD] to-[#2563EB] text-white font-bold text-sm shadow-lg"
      >
        Back to Storefront
      </Link>
    </div>
  );
}
