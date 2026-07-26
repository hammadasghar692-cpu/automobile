import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from '../shop/ProductCard';
import { ArrowRight, Sparkles, Flame } from 'lucide-react';

export const FeaturedProducts: React.FC = () => {
  const { products, navigateTo } = useShop();
  const [activeTab, setActiveTab] = useState<'featured' | 'bestsellers' | 'carbon'>('featured');

  let filteredList = products;
  if (activeTab === 'featured') {
    filteredList = products.filter((p) => p.isFeatured);
  } else if (activeTab === 'bestsellers') {
    filteredList = products.filter((p) => p.badge === 'Best Seller');
  } else if (activeTab === 'carbon') {
    filteredList = products.filter((p) => p.category === 'carbon-aerodynamics' || p.badge === 'Carbon Fiber');
  }

  return (
    <section className="py-20 bg-[#0B0B0B] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title & Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2 text-[#D6001C] text-[10px] font-bold uppercase tracking-[0.2em] mb-1">
              <Flame className="w-4 h-4 text-[#D6001C]" />
              <span>HANDPICKED BESPOKE ACCESSORIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white font-sans">
              FEATURED <span className="text-[#D6001C]">EXOTICS</span>
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 bg-white/5 p-1 rounded-lg border border-white/10 self-start md:self-auto">
            <button
              onClick={() => setActiveTab('featured')}
              className={`px-4 py-2 rounded-sm text-[10px] font-bold uppercase tracking-[0.2em] transition-all ${
                activeTab === 'featured' ? 'bg-[#D6001C] text-white shadow-lg' : 'text-white/50 hover:text-white'
              }`}
            >
              Featured
            </button>
            <button
              onClick={() => setActiveTab('bestsellers')}
              className={`px-4 py-2 rounded-sm text-[10px] font-bold uppercase tracking-[0.2em] transition-all ${
                activeTab === 'bestsellers' ? 'bg-[#D6001C] text-white shadow-lg' : 'text-white/50 hover:text-white'
              }`}
            >
              Best Sellers
            </button>
            <button
              onClick={() => setActiveTab('carbon')}
              className={`px-4 py-2 rounded-sm text-[10px] font-bold uppercase tracking-[0.2em] transition-all ${
                activeTab === 'carbon' ? 'bg-[#D6001C] text-white shadow-lg' : 'text-white/50 hover:text-white'
              }`}
            >
              Dry Carbon
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredList.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Explore All Footer Button */}
        <div className="mt-12 text-center">
          <button
            onClick={() => navigateTo('shop')}
            className="inline-flex items-center gap-3 px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold text-[10px] uppercase tracking-[0.2em] rounded-sm border border-white/10 hover:border-[#D6001C]/50 transition-all group shadow-2xl"
          >
            <span>View Full Catalog</span>
            <ArrowRight className="w-4 h-4 text-[#D6001C] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};
