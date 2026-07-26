import React from 'react';
import { useShop } from '../../context/ShopContext';
import { X, Star, ShoppingCart, Zap, Heart, Scale, ShieldCheck } from 'lucide-react';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    wishlist,
    toggleCompare,
    compareList,
    navigateTo,
    formatPrice
  } = useShop();

  if (!quickViewProduct) return null;

  const isWishlisted = wishlist.includes(quickViewProduct.id);
  const isCompared = compareList.includes(quickViewProduct.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl max-w-3xl w-full p-6 text-white shadow-2xl space-y-6">
        
        <button
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white bg-zinc-800 rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="aspect-[4/3] rounded-xl overflow-hidden bg-zinc-950 border border-zinc-800">
            <img
              src={quickViewProduct.images[0]}
              alt={quickViewProduct.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-4 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold text-red-500 uppercase">{quickViewProduct.brand}</p>
              <h3 className="text-xl font-bold text-white leading-tight mt-1">{quickViewProduct.name}</h3>
              
              <div className="flex items-center gap-2 mt-2 text-xs">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="font-bold text-white">{quickViewProduct.rating}</span>
                <span className="text-zinc-500">({quickViewProduct.reviewCount} reviews)</span>
              </div>

              <p className="text-xs text-zinc-400 line-clamp-3 mt-3">{quickViewProduct.description}</p>
            </div>

            <div className="space-y-4 pt-4 border-t border-zinc-800">
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-black text-white font-mono">{formatPrice(quickViewProduct.price)}</span>
                {quickViewProduct.originalPrice && (
                  <span className="text-xs text-zinc-500 line-through font-mono">
                    {formatPrice(quickViewProduct.originalPrice)}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    addToCart(quickViewProduct, 1);
                    setQuickViewProduct(null);
                  }}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs uppercase flex items-center justify-center gap-2 shadow-lg"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add To Cart</span>
                </button>

                <button
                  onClick={() => {
                    setQuickViewProduct(null);
                    navigateTo('product-detail', quickViewProduct.id);
                  }}
                  className="px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs rounded-xl uppercase"
                >
                  Full Details
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
