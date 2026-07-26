import React, { useState, useEffect } from 'react';
import { useShop } from '../../context/ShopContext';
import { Search, X, ArrowRight, Sparkles } from 'lucide-react';

export const LiveSearchOverlay: React.FC = () => {
  const {
    searchDrawerOpen,
    setSearchDrawerOpen,
    products,
    navigateTo,
    formatPrice
  } = useShop();

  const [query, setQuery] = useState('');

  // Listen for keyboard shortcut CMD+K / CTRL+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchDrawerOpen(true);
      }
      if (e.key === 'Escape') {
        setSearchDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setSearchDrawerOpen]);

  if (!searchDrawerOpen) return null;

  const matches = query.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.sku.toLowerCase().includes(query.toLowerCase()) ||
          p.brand.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
      )
    : products.slice(0, 4); // Default trending items

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 backdrop-blur-md pt-20 px-4">
      <div className="relative bg-zinc-950 border border-zinc-800 rounded-2xl max-w-2xl w-full p-6 text-white shadow-2xl space-y-6">
        
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-3 flex-1">
            <Search className="w-5 h-5 text-red-500" />
            <input
              type="text"
              autoFocus
              placeholder="Search carbon fiber, exhausts, wheels, SKU..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-base font-medium text-white placeholder-zinc-500 focus:outline-none"
            />
          </div>
          <button
            onClick={() => setSearchDrawerOpen(false)}
            className="p-2 text-zinc-400 hover:text-white bg-zinc-900 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-red-500" />
            {query.trim() ? `Search Results (${matches.length})` : 'Trending Supercar Accessories'}
          </p>

          <div className="space-y-3 max-h-96 overflow-y-auto">
            {matches.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  setSearchDrawerOpen(false);
                  navigateTo('product-detail', p.id);
                }}
                className="w-full p-3 bg-zinc-900 hover:bg-zinc-800/80 border border-zinc-800 hover:border-red-600/50 rounded-xl flex items-center justify-between gap-4 transition-all text-left group"
              >
                <div className="flex items-center gap-3">
                  <img src={p.images[0]} alt={p.name} referrerPolicy="no-referrer" className="w-14 h-12 object-cover rounded-lg bg-zinc-950" />
                  <div>
                    <p className="text-xs font-bold text-red-400 uppercase">{p.brand}</p>
                    <p className="text-sm font-bold text-white group-hover:text-red-400 transition-colors">{p.name}</p>
                    <p className="text-[10px] text-zinc-500 font-mono">SKU: {p.sku}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-sm font-mono font-bold text-white">{formatPrice(p.price)}</p>
                  <span className="text-[10px] text-red-500 font-bold uppercase group-hover:underline flex items-center gap-1">
                    View <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
