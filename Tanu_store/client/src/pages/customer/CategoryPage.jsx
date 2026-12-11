import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { CATEGORIES } from '../../data/categories';
import ProductCard from '../../components/products/ProductCard';

export default function CategoryPage() {
  const { categoryId } = useParams();
  const { products } = useStore();

  const category = CATEGORIES.find((c) => c.id === categoryId);
  const categoryProducts = products.filter((p) => p.category === categoryId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <Helmet>
        <title>{category ? category.name : 'Category'} | Tanu General Store Plus</title>
      </Helmet>

      <Link to="/products" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B8CFF]">
        <ArrowLeft className="w-4 h-4" /> Back to All Groceries
      </Link>

      <div className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#5B8CFF]">{category?.hindi || 'Category'}</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">
            {category?.name || 'Grocery Category'}
          </h1>
          <p className="text-xs sm:text-sm opacity-75 mt-1 max-w-2xl">
            {category?.description || 'Explore fresh groceries from Tanu General Store Plus.'}
          </p>
        </div>
        <span className="px-3.5 py-1.5 rounded-xl bg-[#173FAD]/30 text-[#5B8CFF] text-xs font-bold">
          {categoryProducts.length} Products
        </span>
      </div>

      {categoryProducts.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center">
          <p className="font-bold">No products found in this category yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categoryProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
