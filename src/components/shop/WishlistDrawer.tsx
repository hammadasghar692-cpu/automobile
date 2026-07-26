import React from 'react';
import { useShop } from '../../context/ShopContext';
import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';

export const WishlistDrawer: React.FC = () => {
  const {
    wishlist,
    toggleWishlist,
    wishlistDrawerOpen,
    setWishlistDrawerOpen,
    products,
    addToCart,
    formatPrice
  } = useShop();

  if (!wishlistDrawerOpen) return null;

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-md bg-zinc-950 border-l border-zinc-800 h-full p-6 text-white flex flex-col justify-between shadow-2xl">
        
        <div>
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-500 fill-red-500" />
              <h2 className="text-lg font-bold uppercase tracking-wider">Saved Wishlist ({savedProducts.length})</h2>
            </div>
            <button
              onClick={() => setWishlistDrawerOpen(false)}
              className="p-1.5 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {savedProducts.length === 0 ? (
            <div className="py-20 text-center text-zinc-500 space-y-2">
              <Heart className="w-12 h-12 mx-auto text-zinc-800" />
              <p className="text-sm font-bold text-zinc-400">Your wishlist is empty</p>
              <p className="text-xs">Save accessories to your wishlist while browsing.</p>
            </div>
          ) : (
            <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
              {savedProducts.map((p) => (
                <div key={p.id} className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center gap-3">
                  <img src={p.images[0]} alt={p.name} referrerPolicy="no-referrer" className="w-16 h-16 object-cover rounded-lg bg-zinc-950" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-white truncate">{p.name}</p>
                    <p className="text-xs font-mono font-bold text-red-500 mt-1">{formatPrice(p.price)}</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => addToCart(p, 1)}
                      className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg"
                      title="Move to Cart"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => toggleWishlist(p.id)}
                      className="p-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-red-400 rounded-lg"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
