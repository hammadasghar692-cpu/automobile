import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { X, ShoppingCart, Trash2, ArrowRight, ShieldCheck, Tag, Sparkles } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    removeFromCart,
    updateCartQuantity,
    cartDrawerOpen,
    setCartDrawerOpen,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    navigateTo,
    formatPrice
  } = useShop();

  const [couponInput, setCouponInput] = useState('');

  if (!cartDrawerOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'percentage') {
      discount = (subtotal * appliedCoupon.discountValue) / 100;
    } else {
      discount = appliedCoupon.discountValue;
    }
  }

  const freeShippingThreshold = 1500;
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const grandTotal = subtotal - discount;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput) return;
    applyCoupon(couponInput);
    setCouponInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-md bg-zinc-950 border-l border-zinc-800 h-full p-6 text-white flex flex-col justify-between shadow-2xl">
        
        {/* Header */}
        <div>
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-4">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-red-500" />
              <h2 className="text-lg font-bold uppercase tracking-wider">Shopping Cart ({cart.length})</h2>
            </div>
            <button
              onClick={() => setCartDrawerOpen(false)}
              className="p-1.5 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl mb-4 space-y-1.5 text-xs">
            <div className="flex justify-between items-center font-semibold">
              <span className="flex items-center gap-1 text-red-400">
                <Sparkles className="w-3.5 h-3.5" />
                {remainingForFreeShipping > 0
                  ? `Add ${formatPrice(remainingForFreeShipping)} for FREE VIP Express Air`
                  : '🎉 You Unlocked Free VIP Express Shipping!'}
              </span>
              <span className="font-mono text-zinc-400">{Math.round(freeShippingProgress)}%</span>
            </div>
            <div className="w-full h-2 bg-zinc-950 rounded-full overflow-hidden border border-zinc-800">
              <div
                className="h-full bg-gradient-to-r from-red-600 to-emerald-500 transition-all duration-500"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          {cart.length === 0 ? (
            <div className="py-20 text-center text-zinc-500 space-y-3">
              <ShoppingCart className="w-12 h-12 mx-auto text-zinc-800" />
              <p className="text-sm font-bold text-zinc-400">Your shopping cart is empty</p>
              <button
                onClick={() => {
                  setCartDrawerOpen(false);
                  navigateTo('shop');
                }}
                className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase rounded-xl"
              >
                Explore Accessories
              </button>
            </div>
          ) : (
            <div className="space-y-4 max-h-[48vh] overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.product.id} className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center gap-3">
                  <img src={item.product.images[0]} alt={item.product.name} referrerPolicy="no-referrer" className="w-16 h-16 object-cover rounded-lg bg-zinc-950" />
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-white truncate">{item.product.name}</p>
                    {item.selectedFitment && (
                      <p className="text-[10px] text-red-400 font-mono">
                        Fitment: {item.selectedFitment.model}
                      </p>
                    )}
                    <p className="text-xs font-mono font-bold text-white mt-1">
                      {formatPrice(item.product.price)}
                    </p>

                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                        className="px-2 bg-zinc-950 text-zinc-400 rounded text-xs"
                      >
                        -
                      </button>
                      <span className="text-xs font-mono font-bold text-white">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                        className="px-2 bg-zinc-950 text-zinc-400 rounded text-xs"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="p-2 text-zinc-500 hover:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Checkout Summary */}
        {cart.length > 0 && (
          <div className="pt-4 border-t border-zinc-800 space-y-3 text-xs">
            
            {/* Promo Code Input */}
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <input
                type="text"
                placeholder="Promo Code (e.g. LUXURY20)"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                className="bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-white uppercase placeholder-zinc-500 flex-1 focus:outline-none focus:border-red-600"
              />
              <button type="submit" className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 font-bold rounded-xl text-white">
                Apply
              </button>
            </form>

            {appliedCoupon && (
              <div className="flex justify-between items-center text-xs text-emerald-400 font-bold bg-emerald-950/60 p-2 rounded-lg border border-emerald-800">
                <span className="flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5" /> Coupon {appliedCoupon.code} Applied
                </span>
                <button onClick={removeCoupon} className="text-zinc-400 hover:text-white">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <div className="space-y-1.5 text-zinc-300">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-mono font-bold text-white">{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-red-400 font-bold">
                  <span>Discount:</span>
                  <span className="font-mono">-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-black text-white pt-2 border-t border-zinc-800">
                <span>Total:</span>
                <span className="font-mono text-red-500 text-lg">{formatPrice(grandTotal)}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setCartDrawerOpen(false);
                navigateTo('checkout');
              }}
              className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-black py-3.5 rounded-xl uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl border border-red-500/40"
            >
              <span>Proceed To Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>
        )}

      </div>
    </div>
  );
};
