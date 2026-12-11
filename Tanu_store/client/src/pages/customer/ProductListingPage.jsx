import React, { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { SlidersHorizontal } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { CATEGORIES } from '../../data/categories';
import ProductCard from '../../components/products/ProductCard';
import { ProductGridSkeleton } from '../../components/loading/SkeletonLoaders';

export default function ProductListingPage() {
  const { products, isLoadingData } = useStore();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = useMemo(() => {
    let list = [...products];
    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (sortBy === 'price-low') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [products, selectedCategory, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <Helmet>
        <title>All Groceries | Tanu General Store Plus</title>
      </Helmet>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">All Grocery Products</h1>
          <p className="text-xs sm:text-sm opacity-70 mt-1">
            Showing {filteredProducts.length} items ready for home delivery
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <SlidersHorizontal className="w-4 h-4 text-[#5B8CFF]" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3.5 py-2 rounded-xl glass-input text-xs sm:text-sm font-semibold"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
          </select>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${
            selectedCategory === 'all'
              ? 'bg-[#2563EB] text-white shadow'
              : 'glass-panel opacity-80 hover:opacity-100'
          }`}
        >
          All Items ({products.length})
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${
              selectedCategory === cat.id
                ? 'bg-[#2563EB] text-white shadow'
                : 'glass-panel opacity-80 hover:opacity-100'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {isLoadingData ? (
        <ProductGridSkeleton count={8} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
