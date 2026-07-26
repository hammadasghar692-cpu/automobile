import React from 'react';
import { BRANDS } from '../../data/initialData';
import { useShop } from '../../context/ShopContext';
import { Award } from 'lucide-react';

export const BrandShowcase: React.FC = () => {
  const { navigateTo, setFilterState } = useShop();

  const handleBrandClick = (brandName: string) => {
    setFilterState((prev) => ({ ...prev, brand: brandName }));
    navigateTo('shop');
  };

  return (
    <section className="py-16 bg-[#0B0B0B] border-t border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-[#D6001C] text-[10px] font-bold uppercase tracking-[0.2em] mb-2">
            <Award className="w-4 h-4" />
            <span>OFFICIAL AUTHORIZED DISTRIBUTOR</span>
          </div>
          <h2 className="text-3xl font-bold uppercase tracking-tight text-white font-sans">
            WORLD-CLASS <span className="text-[#D6001C]">MANUFACTURERS</span>
          </h2>
          <p className="text-xs text-white/50 mt-2 font-light">
            Direct partnerships with Europe and America’s premier tuning & motorsport houses.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {BRANDS.map((brand) => (
            <button
              key={brand.id}
              onClick={() => handleBrandClick(brand.name)}
              className="p-6 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#D6001C]/50 rounded-2xl text-left transition-all duration-300 group shadow-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-3xl">{brand.logo}</span>
                  <span className="text-[9px] font-bold text-white/40 group-hover:text-[#D6001C] tracking-[0.2em]">
                    CERTIFIED
                  </span>
                </div>
                <h4 className="text-base font-bold text-white group-hover:text-[#D6001C] transition-colors">
                  {brand.name}
                </h4>
                <p className="text-xs text-white/50 mt-1 line-clamp-2">
                  {brand.description}
                </p>
              </div>

              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D6001C] mt-4 block group-hover:underline">
                Explore Products →
              </span>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};
