import React from 'react';
import { Product } from '../../types';
import { useShop } from '../../context/ShopContext';
import { Star, Heart, Scale, Eye, ShoppingCart, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    activeVehicle,
    wishlist,
    toggleWishlist,
    compareList,
    toggleCompare,
    addToCart,
    setQuickViewProduct,
    navigateTo,
    formatPrice
  } = useShop();

  const isWishlisted = wishlist.includes(product.id);
  const isCompared = compareList.includes(product.id);

  // Check vehicle fitment
  const isVehicleFitted = activeVehicle
    ? product.compatibleVehicles.some(
        (v) =>
          v.make.toLowerCase() === activeVehicle.make.toLowerCase() &&
          v.model.toLowerCase() === activeVehicle.model.toLowerCase()
      )
    : true;

  return (
    <div className="group relative bg-white/5 backdrop-blur-xl border border-white/10 hover:border-[#D6001C]/50 rounded-2xl overflow-hidden transition-all duration-300 shadow-2xl flex flex-col justify-between">
      
      {/* Top Image & Badges Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#0B0B0B]">
        <img
          src={product.images[0]}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 filter brightness-90 group-hover:brightness-100"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <span className="px-2.5 py-1 bg-[#D6001C] text-white font-bold text-[9px] uppercase tracking-[0.2em] rounded-sm shadow-md">
              {product.badge}
            </span>
          )}
          {product.discountPercentage && (
            <span className="px-2.5 py-1 bg-amber-500 text-black font-bold text-[9px] uppercase tracking-[0.2em] rounded-sm shadow-md">
              -{product.discountPercentage}% OFF
            </span>
          )}
        </div>

        {/* Quick Action Overlay Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10 opacity-90 group-hover:opacity-100 transition-opacity">
          
          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`p-2 rounded-lg backdrop-blur-md border transition-all ${
              isWishlisted
                ? 'bg-[#D6001C] text-white border-[#D6001C]'
                : 'bg-[#0B0B0B]/70 text-white/70 hover:text-white border-white/10 hover:bg-[#0B0B0B]'
            }`}
            title="Save to Wishlist"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
          </button>

          {/* Compare Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleCompare(product.id);
            }}
            className={`p-2 rounded-lg backdrop-blur-md border transition-all ${
              isCompared
                ? 'bg-[#D6001C] text-white border-[#D6001C]'
                : 'bg-[#0B0B0B]/70 text-white/70 hover:text-white border-white/10 hover:bg-[#0B0B0B]'
            }`}
            title="Compare Specs"
          >
            <Scale className="w-4 h-4" />
          </button>

          {/* Quick View */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            className="p-2 rounded-lg bg-[#0B0B0B]/70 hover:bg-[#0B0B0B] text-white/70 hover:text-white backdrop-blur-md border border-white/10 transition-all"
            title="Quick View"
          >
            <Eye className="w-4 h-4" />
          </button>

        </div>

        {/* Fitment Status Badge */}
        {activeVehicle && (
          <div className="absolute bottom-2 left-2 right-2 px-2.5 py-1 rounded-lg backdrop-blur-md bg-[#0B0B0B]/80 border border-white/10 text-[10px] font-bold flex items-center justify-between z-10">
            {isVehicleFitted ? (
              <span className="text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Fit for {activeVehicle.model}
              </span>
            ) : (
              <span className="text-amber-400 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Custom Fitment
              </span>
            )}
          </div>
        )}

      </div>

      {/* Body Info */}
      <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
        <div>
          
          {/* Brand & Category */}
          <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.2em] uppercase mb-1">
            <span className="text-[#D6001C]">{product.brand}</span>
            <span className="font-mono text-white/40">SKU: {product.sku}</span>
          </div>

          {/* Title */}
          <button
            onClick={() => navigateTo('product-detail', product.id)}
            className="text-left font-bold text-white text-sm sm:text-base leading-snug hover:text-[#D6001C] transition-colors line-clamp-2"
          >
            {product.name}
          </button>

          {/* Rating */}
          <div className="flex items-center gap-2 mt-2 text-xs">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span className="font-bold ml-1 text-white">{product.rating}</span>
            </div>
            <span className="text-white/40 font-mono">({product.reviewCount} reviews)</span>
          </div>

        </div>

        {/* Pricing & Add to Cart */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2 mt-auto">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-[#D6001C] font-mono">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="text-xs text-white/40 line-through font-mono">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <p className="text-[10px] text-emerald-400 font-semibold">In Stock ({product.stock} left)</p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => addToCart(product, 1)}
              className="p-2.5 rounded-sm bg-[#D6001C] hover:bg-[#B30018] text-white font-bold transition-all shadow-md shadow-[#D6001C]/20"
              title="Add to Cart"
            >
              <ShoppingCart className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                addToCart(product, 1);
                navigateTo('checkout');
              }}
              className="px-3 py-2.5 rounded-sm bg-white/10 hover:bg-white/20 text-white font-bold text-[10px] uppercase tracking-[0.2em] transition-all border border-white/10 flex items-center gap-1"
              title="Buy Now"
            >
              <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="hidden sm:inline">Buy</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
