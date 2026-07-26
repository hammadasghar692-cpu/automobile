import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from './ProductCard';
import {
  Star,
  ShieldCheck,
  CheckCircle2,
  Wrench,
  FileText,
  MessageSquare,
  Heart,
  Scale,
  ShoppingCart,
  Zap,
  ArrowLeft,
  Download,
  ThumbsUp,
  Share2,
  Truck,
  RotateCcw
} from 'lucide-react';

export const ProductDetailView: React.FC = () => {
  const {
    products,
    selectedProductId,
    activeVehicle,
    addToCart,
    toggleWishlist,
    wishlist,
    toggleCompare,
    compareList,
    navigateTo,
    formatPrice,
    addReview,
    showNotification
  } = useShop();

  const product = products.find((p) => p.id === selectedProductId) || products[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'overview' | 'installation' | 'reviews' | 'qa'>('overview');
  const [quantity, setQuantity] = useState(1);

  // New Review Form State
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  if (!product) {
    return (
      <div className="py-20 text-center text-white bg-zinc-950">
        <p>Product not found.</p>
        <button onClick={() => navigateTo('shop')} className="mt-4 px-4 py-2 bg-red-600 rounded">
          Back to Shop
        </button>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(product.id);
  const isCompared = compareList.includes(product.id);

  // Check vehicle compatibility
  const isVehicleFitted = activeVehicle
    ? product.compatibleVehicles.some(
        (v) =>
          v.make.toLowerCase() === activeVehicle.make.toLowerCase() &&
          v.model.toLowerCase() === activeVehicle.model.toLowerCase()
      )
    : true;

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName || !reviewComment) {
      showNotification('Please fill in your name and comment.', 'error');
      return;
    }
    addReview(product.id, {
      userName: reviewName,
      rating: reviewRating,
      comment: reviewComment,
      verifiedPurchase: true,
      vehicleFitted: activeVehicle ? `${activeVehicle.year} ${activeVehicle.make} ${activeVehicle.model}` : undefined
    });
    setReviewName('');
    setReviewComment('');
  };

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  return (
    <div className="bg-zinc-950 text-white min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Back Button */}
        <button
          onClick={() => navigateTo('shop')}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-red-500" />
          <span>Back to Catalog</span>
        </button>

        {/* Main Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Gallery Column */}
          <div className="space-y-4">
            
            {/* Main Active Image View */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 shadow-2xl group">
              <img
                src={product.images[activeImageIndex] || product.images[0]}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />

              {product.badge && (
                <span className="absolute top-4 left-4 px-3 py-1 bg-red-600 text-white text-xs font-black uppercase tracking-widest rounded-lg shadow">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Image Thumbnails Strip */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-24 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    activeImageIndex === idx ? 'border-red-600 scale-105' : 'border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <img src={img} alt="Thumbnail" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Guarantees Box */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-800 text-xs">
              <div className="flex items-center gap-2 text-zinc-300">
                <Truck className="w-4 h-4 text-red-500" />
                <span>Free Air Freight over $1,500</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-300">
                <RotateCcw className="w-4 h-4 text-red-500" />
                <span>30-Day Risk Free Return Policy</span>
              </div>
            </div>

          </div>

          {/* Details & Actions Column */}
          <div className="space-y-6">
            
            <div>
              <div className="flex items-center justify-between text-xs text-zinc-400 font-semibold uppercase tracking-wider mb-2">
                <span className="text-red-500 font-bold">{product.brand}</span>
                <span className="font-mono">SKU: {product.sku}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight font-mono">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mt-3 text-xs">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                  <span className="font-bold text-white ml-2">{product.rating}</span>
                </div>
                <span className="text-zinc-500">|</span>
                <span className="text-zinc-400">{product.reviewCount} Verified Supercar Owner Reviews</span>
              </div>
            </div>

            {/* Fitment Banner */}
            <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Vehicle Fitment Verification:
                </p>
                <p className="text-xs text-zinc-400 mt-1">
                  {activeVehicle
                    ? `Checking for ${activeVehicle.year} ${activeVehicle.make} ${activeVehicle.model}`
                    : 'Select vehicle from header to verify CAD compatibility.'}
                </p>
              </div>

              {activeVehicle && (
                <span
                  className={`px-3 py-1 rounded-lg text-xs font-bold ${
                    isVehicleFitted ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-amber-950 text-amber-400 border border-amber-800'
                  }`}
                >
                  {isVehicleFitted ? '✅ Guaranteed Match' : '⚠️ Universal Fit'}
                </span>
              )}
            </div>

            {/* Price Box */}
            <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4">
              <div className="flex items-baseline gap-4">
                <span className="text-3xl font-black text-white font-mono">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <span className="text-lg text-zinc-500 line-through font-mono">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {product.discountPercentage && (
                  <span className="px-2.5 py-0.5 bg-red-600/30 text-red-400 border border-red-500/40 text-xs font-bold rounded-md">
                    Save {product.discountPercentage}%
                  </span>
                )}
              </div>

              <p className="text-xs text-emerald-400 font-semibold">
                In Stock ({product.stock} units left in Santa Monica warehouse)
              </p>

              {/* Quantity & Cart Actions */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                
                {/* Quantity */}
                <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-xl p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1 text-zinc-400 hover:text-white font-bold"
                  >
                    -
                  </button>
                  <span className="px-4 text-sm font-bold text-white font-mono">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1 text-zinc-400 hover:text-white font-bold"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={() => addToCart(product, quantity)}
                  className="flex-1 w-full bg-gradient-to-r from-red-600 via-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold py-3.5 px-6 rounded-xl text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-red-950/60 border border-red-500/40"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add To Cart</span>
                </button>

                {/* Buy Now */}
                <button
                  onClick={() => {
                    addToCart(product, quantity);
                    navigateTo('checkout');
                  }}
                  className="w-full sm:w-auto bg-zinc-800 hover:bg-zinc-700 text-white font-bold py-3.5 px-6 rounded-xl text-sm uppercase tracking-wider flex items-center justify-center gap-2 border border-zinc-700"
                >
                  <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span>Buy Now</span>
                </button>

              </div>

              {/* Wishlist & Compare Buttons */}
              <div className="flex items-center gap-4 pt-2 text-xs text-zinc-400">
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`flex items-center gap-1.5 hover:text-white transition-colors ${
                    isWishlisted ? 'text-red-500 font-bold' : ''
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500' : ''}`} />
                  <span>{isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
                </button>

                <button
                  onClick={() => toggleCompare(product.id)}
                  className={`flex items-center gap-1.5 hover:text-white transition-colors ${
                    isCompared ? 'text-red-500 font-bold' : ''
                  }`}
                >
                  <Scale className="w-4 h-4" />
                  <span>{isCompared ? 'In Compare List' : 'Compare Specs'}</span>
                </button>
              </div>

            </div>

            {/* Quick Spec Highlights */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                <span className="text-zinc-500 block uppercase font-bold text-[10px]">Material</span>
                <span className="font-semibold text-white">{product.material}</span>
              </div>
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                <span className="text-zinc-500 block uppercase font-bold text-[10px]">Warranty</span>
                <span className="font-semibold text-white">{product.warranty}</span>
              </div>
            </div>

          </div>

        </div>

        {/* Tabs Section: Overview, Installation, Reviews, Q&A */}
        <div className="border-t border-zinc-800 pt-10">
          
          <div className="flex items-center gap-4 border-b border-zinc-800 pb-4 overflow-x-auto text-xs font-bold uppercase tracking-wider">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-xl transition-all ${
                activeTab === 'overview' ? 'bg-red-600 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Overview & Specifications
            </button>
            <button
              onClick={() => setActiveTab('installation')}
              className={`px-4 py-2 rounded-xl transition-all ${
                activeTab === 'installation' ? 'bg-red-600 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Installation Guide
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-4 py-2 rounded-xl transition-all ${
                activeTab === 'reviews' ? 'bg-red-600 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Customer Reviews ({product.reviews.length})
            </button>
            <button
              onClick={() => setActiveTab('qa')}
              className={`px-4 py-2 rounded-xl transition-all ${
                activeTab === 'qa' ? 'bg-red-600 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Q & A
            </button>
          </div>

          <div className="py-8">
            
            {/* Overview */}
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white uppercase">Product Description</h3>
                  <p className="text-sm text-zinc-300 leading-relaxed font-light">{product.description}</p>
                  
                  <h4 className="text-sm font-bold text-white uppercase pt-4">Engineering Features</h4>
                  <ul className="space-y-2 text-xs text-zinc-300">
                    {product.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white uppercase">Technical Specifications</h3>
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden divide-y divide-zinc-800 text-xs">
                    {product.specifications.map((spec, idx) => (
                      <div key={idx} className="p-3.5 flex justify-between">
                        <span className="text-zinc-400 font-bold uppercase">{spec.name}</span>
                        <span className="text-white font-mono font-medium">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Installation */}
            {activeTab === 'installation' && (
              <div className="max-w-3xl space-y-6">
                <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-4">
                  <div className="flex items-center gap-3 text-red-500">
                    <Wrench className="w-6 h-6" />
                    <h3 className="text-lg font-bold text-white">Installation Difficulty: {product.installationDifficulty}</h3>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Designed as a bolt-on precision accessory. All hardware and 3M structural bonding tabs are included. Professional installation by a certified supercar mechanic is recommended for optimal fitment.
                  </p>
                  
                  <button
                    onClick={() => showNotification('Simulated PDF Download: AutoDecor_Fitment_Manual.pdf', 'info')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase rounded-xl transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download CAD Installation PDF Guide</span>
                  </button>
                </div>
              </div>
            )}

            {/* Reviews */}
            {activeTab === 'reviews' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                
                {/* Submit Review Form */}
                <div className="lg:col-span-1 p-6 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-4 self-start">
                  <h3 className="text-base font-bold text-white uppercase">Write a Customer Review</h3>
                  
                  <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs">
                    <div>
                      <label className="block text-zinc-400 font-bold mb-1">Your Full Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Sultan Al-Mansoor"
                        value={reviewName}
                        onChange={(e) => setReviewName(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-red-600"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-400 font-bold mb-1">Rating</label>
                      <select
                        value={reviewRating}
                        onChange={(e) => setReviewRating(Number(e.target.value))}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-red-600 cursor-pointer"
                      >
                        <option value={5}>⭐⭐⭐⭐⭐ 5 - Flawless Quality</option>
                        <option value={4}>⭐⭐⭐⭐ 4 - Great Fitment</option>
                        <option value={3}>⭐⭐⭐ 3 - Average</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-zinc-400 font-bold mb-1">Your Review</label>
                      <textarea
                        rows={4}
                        placeholder="Share your feedback regarding fitment, finish, and sound..."
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-red-600"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-xl uppercase tracking-wider transition-colors shadow-lg"
                    >
                      Submit Verified Review
                    </button>
                  </form>
                </div>

                {/* Review List */}
                <div className="lg:col-span-2 space-y-4">
                  {product.reviews.map((rev) => (
                    <div key={rev.id} className="p-5 bg-zinc-900/60 border border-zinc-800 rounded-2xl space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-sm">{rev.userName}</span>
                          {rev.verifiedPurchase && (
                            <span className="px-2 py-0.5 bg-emerald-950 text-emerald-400 text-[10px] font-bold rounded border border-emerald-800">
                              Verified Purchase
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-zinc-500 font-mono">{rev.date}</span>
                      </div>

                      <div className="flex items-center gap-1 text-amber-400">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                        ))}
                      </div>

                      <p className="text-xs text-zinc-300 font-light leading-relaxed">{rev.comment}</p>
                      
                      {rev.vehicleFitted && (
                        <p className="text-[10px] text-red-400 font-mono">Fitted Vehicle: {rev.vehicleFitted}</p>
                      )}
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* Q&A */}
            {activeTab === 'qa' && (
              <div className="max-w-3xl space-y-4 text-xs">
                {product.questions.map((q) => (
                  <div key={q.id} className="p-5 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-2">
                    <p className="font-bold text-white text-sm flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-red-500" />
                      Q: {q.question}
                    </p>
                    {q.answer && (
                      <p className="text-zinc-300 pl-6 border-l-2 border-red-600">
                        <strong className="text-red-400">{q.answeredBy}:</strong> {q.answer}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>

        {/* Related Products Carousel */}
        {relatedProducts.length > 0 && (
          <div className="border-t border-zinc-800 pt-12 space-y-6">
            <h3 className="text-xl font-bold uppercase text-white font-mono">
              RELATED <span className="text-red-500">EXOTICS</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
