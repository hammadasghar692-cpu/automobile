import React from 'react';
import { useShop } from '../../context/ShopContext';
import { CATEGORIES } from '../../data/initialData';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export const FeaturedCategories: React.FC = () => {
  const { navigateTo, setFilterState } = useShop();

  const handleSelectCategory = (categoryId: string) => {
    setFilterState((prev) => ({
      ...prev,
      category: categoryId
    }));
    navigateTo('shop');
  };

  return (
    <section className="py-20 bg-[#0B0B0B] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2 text-[#D6001C] text-[10px] font-bold uppercase tracking-[0.2em] mb-1">
              <Sparkles className="w-4 h-4" />
              <span>CURATED PERFORMANCE DIVISIONS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white font-sans">
              SHOP BY <span className="text-[#D6001C]">CATEGORY</span>
            </h2>
          </div>

          <button
            onClick={() => {
              setFilterState((prev) => ({ ...prev, category: 'all' }));
              navigateTo('shop');
            }}
            className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 hover:text-white flex items-center gap-1 group"
          >
            <span>Explore Entire Catalog</span>
            <ArrowUpRight className="w-4 h-4 text-[#D6001C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleSelectCategory(cat.id)}
              className="group relative h-64 rounded-2xl overflow-hidden border border-white/10 hover:border-[#D6001C]/50 transition-all text-left shadow-2xl"
            >
              {/* Background Image */}
              <img
                src={cat.image}
                alt={cat.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 filter brightness-75 group-hover:brightness-90"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/40 to-transparent" />

              {/* Content Box */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                <div className="flex justify-between items-start">
                  <span className="px-2.5 py-1 bg-[#D6001C]/20 border border-[#D6001C]/40 rounded-sm text-[9px] font-bold uppercase tracking-[0.2em] text-[#D6001C]">
                    {cat.count} Accessories
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white group-hover:bg-[#D6001C] group-hover:border-[#D6001C] transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-bold text-white uppercase tracking-wider group-hover:text-[#D6001C] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-white/50 mt-1 font-light">
                    Precision handcrafted parts & custom fitments.
                  </p>
                </div>
              </div>

            </button>
          ))}
        </div>

      </div>
    </section>
  );
};
