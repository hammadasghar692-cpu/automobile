import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { CreditCard, ShieldCheck, Lock, Truck, CheckCircle2, ArrowRight, ArrowLeft, Tag } from 'lucide-react';
import { ShippingAddress } from '../../types';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    appliedCoupon,
    placeOrder,
    navigateTo,
    formatPrice,
    showNotification
  } = useShop();

  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Address State
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>({
    fullName: 'Alexander Vance',
    email: 'alexander@autodecor.com',
    phone: '+1 (555) 012-3456',
    addressLine1: '100 Wilshire Boulevard Suite 1800',
    addressLine2: '',
    city: 'Santa Monica',
    state: 'CA',
    postalCode: '90401',
    country: 'United States'
  });

  // Shipping Speed
  const [shippingSpeed, setShippingSpeed] = useState<'express' | 'vip'>('express');

  // Payment Method
  const [paymentMethod, setPaymentMethod] = useState<'Credit Card (Stripe)' | 'PayPal' | 'Cash On Delivery'>('Credit Card (Stripe)');
  
  // Card Details State
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');
  const [cardName, setCardName] = useState('ALEXANDER VANCE');

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'percentage') {
      discount = (subtotal * appliedCoupon.discountValue) / 100;
    } else {
      discount = appliedCoupon.discountValue;
    }
  }

  const shippingFee = subtotal > 1500 || shippingSpeed === 'express' ? 0 : 250;
  const tax = (subtotal - discount) * 0.08;
  const grandTotal = subtotal - discount + shippingFee + tax;

  const handleCompleteCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      showNotification('Your cart is empty', 'error');
      return;
    }

    const createdOrder = placeOrder(shippingAddress, paymentMethod);
    showNotification(`Order #${createdOrder.orderNumber} successfully placed!`, 'success');
    navigateTo('order-success', createdOrder.id);
  };

  if (cart.length === 0) {
    return (
      <div className="py-20 bg-zinc-950 text-white text-center space-y-4">
        <h2 className="text-2xl font-bold">Your cart is empty</h2>
        <button
          onClick={() => navigateTo('shop')}
          className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs uppercase"
        >
          Return to Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="bg-zinc-950 text-white min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="border-b border-zinc-800 pb-6 mb-8 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-red-500">ENCRYPTED 256-BIT VIP CHECKOUT</p>
            <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight font-mono">
              SECURE <span className="text-red-500">CHECKOUT</span>
            </h1>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-emerald-400 font-semibold">
            <Lock className="w-4 h-4 text-emerald-500" />
            <span>SSL Encrypted Session</span>
          </div>
        </div>

        {/* Multi-Step Steps Bar */}
        <div className="flex items-center justify-between max-w-xl mx-auto mb-10 text-xs font-bold uppercase tracking-wider">
          <div className={`flex items-center gap-2 ${step >= 1 ? 'text-red-500' : 'text-zinc-600'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center border ${step >= 1 ? 'border-red-500 bg-red-950' : 'border-zinc-800'}`}>1</span>
            <span>Shipping</span>
          </div>
          <div className="h-0.5 flex-1 mx-4 bg-zinc-800" />
          <div className={`flex items-center gap-2 ${step >= 2 ? 'text-red-500' : 'text-zinc-600'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center border ${step >= 2 ? 'border-red-500 bg-red-950' : 'border-zinc-800'}`}>2</span>
            <span>Delivery</span>
          </div>
          <div className="h-0.5 flex-1 mx-4 bg-zinc-800" />
          <div className={`flex items-center gap-2 ${step >= 3 ? 'text-red-500' : 'text-zinc-600'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center border ${step >= 3 ? 'border-red-500 bg-red-950' : 'border-zinc-800'}`}>3</span>
            <span>Payment</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Main Checkout Form Column */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Step 1: Address */}
            {step === 1 && (
              <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 space-y-4">
                <h3 className="text-base font-bold text-white uppercase border-b border-zinc-800 pb-3">
                  1. Shipping & Contact Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-zinc-400 font-bold mb-1">Full Name</label>
                    <input
                      type="text"
                      value={shippingAddress.fullName}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, fullName: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-red-600"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-400 font-bold mb-1">Email Address</label>
                    <input
                      type="email"
                      value={shippingAddress.email}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, email: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-red-600"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-400 font-bold mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={shippingAddress.phone}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, phone: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-red-600"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-400 font-bold mb-1">Country</label>
                    <input
                      type="text"
                      value={shippingAddress.country}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, country: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-red-600"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-zinc-400 font-bold mb-1">Street Address</label>
                    <input
                      type="text"
                      value={shippingAddress.addressLine1}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, addressLine1: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-red-600"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-400 font-bold mb-1">City</label>
                    <input
                      type="text"
                      value={shippingAddress.city}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-red-600"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-400 font-bold mb-1">State / Postal Code</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={shippingAddress.state}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                        className="w-1/2 bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-red-600"
                      />
                      <input
                        type="text"
                        value={shippingAddress.postalCode}
                        onChange={(e) => setShippingAddress({ ...shippingAddress, postalCode: e.target.value })}
                        className="w-1/2 bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-red-600"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    onClick={() => setStep(2)}
                    className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase rounded-xl flex items-center gap-2"
                  >
                    <span>Continue to Delivery Speed</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Shipping Speed */}
            {step === 2 && (
              <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 space-y-4">
                <h3 className="text-base font-bold text-white uppercase border-b border-zinc-800 pb-3">
                  2. Select Delivery Option
                </h3>

                <div className="space-y-3 text-xs">
                  <label
                    onClick={() => setShippingSpeed('express')}
                    className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                      shippingSpeed === 'express' ? 'bg-red-950/40 border-red-600' : 'bg-zinc-950 border-zinc-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Truck className="w-5 h-5 text-red-500" />
                      <div>
                        <p className="font-bold text-white">FedEx Custom Critical Express Air (2-4 Days)</p>
                        <p className="text-zinc-400">Insured air freight with live GPS tracking.</p>
                      </div>
                    </div>
                    <span className="font-bold text-emerald-400">FREE</span>
                  </label>

                  <label
                    onClick={() => setShippingSpeed('vip')}
                    className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                      shippingSpeed === 'vip' ? 'bg-red-950/40 border-red-600' : 'bg-zinc-950 border-zinc-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <ShieldCheck className="w-5 h-5 text-amber-400" />
                      <div>
                        <p className="font-bold text-white">White-Glove VIP Overnight Concierge Delivery</p>
                        <p className="text-zinc-400">Hand-delivered to your estate or mechanic with installation check.</p>
                      </div>
                    </div>
                    <span className="font-bold text-white">$250</span>
                  </label>
                </div>

                <div className="pt-4 flex justify-between">
                  <button
                    onClick={() => setStep(1)}
                    className="px-6 py-3 bg-zinc-800 text-zinc-300 font-bold text-xs uppercase rounded-xl flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase rounded-xl flex items-center gap-2"
                  >
                    <span>Continue to Payment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 space-y-6">
                <h3 className="text-base font-bold text-white uppercase border-b border-zinc-800 pb-3">
                  3. Select Encrypted Payment Method
                </h3>

                {/* Method selector */}
                <div className="grid grid-cols-3 gap-3 text-xs font-bold">
                  <button
                    onClick={() => setPaymentMethod('Credit Card (Stripe)')}
                    className={`p-3 rounded-xl border transition-all ${
                      paymentMethod === 'Credit Card (Stripe)' ? 'bg-red-600 text-white border-red-500' : 'bg-zinc-950 text-zinc-400 border-zinc-800'
                    }`}
                  >
                    Credit Card (Stripe)
                  </button>
                  <button
                    onClick={() => setPaymentMethod('PayPal')}
                    className={`p-3 rounded-xl border transition-all ${
                      paymentMethod === 'PayPal' ? 'bg-red-600 text-white border-red-500' : 'bg-zinc-950 text-zinc-400 border-zinc-800'
                    }`}
                  >
                    PayPal Express
                  </button>
                  <button
                    onClick={() => setPaymentMethod('Cash On Delivery')}
                    className={`p-3 rounded-xl border transition-all ${
                      paymentMethod === 'Cash On Delivery' ? 'bg-red-600 text-white border-red-500' : 'bg-zinc-950 text-zinc-400 border-zinc-800'
                    }`}
                  >
                    Cash On Delivery
                  </button>
                </div>

                {/* Stripe Credit Card Inputs */}
                {paymentMethod === 'Credit Card (Stripe)' && (
                  <div className="space-y-4 p-4 bg-zinc-950 border border-zinc-800 rounded-xl text-xs">
                    <div>
                      <label className="block text-zinc-400 font-bold mb-1">Cardholder Name</label>
                      <input
                        type="text"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value.toUpperCase())}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2 text-white font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-400 font-bold mb-1">Card Number (Stripe Test Supported)</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2 text-white font-mono"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-zinc-400 font-bold mb-1">Expiry Date</label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2 text-white font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-zinc-400 font-bold mb-1">CVC Code</label>
                        <input
                          type="text"
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2 text-white font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-4 flex justify-between">
                  <button
                    onClick={() => setStep(2)}
                    className="px-6 py-3 bg-zinc-800 text-zinc-300 font-bold text-xs uppercase rounded-xl flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>

                  <button
                    onClick={handleCompleteCheckout}
                    className="px-8 py-3.5 bg-gradient-to-r from-red-600 via-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-black text-sm uppercase tracking-wider rounded-xl shadow-2xl border border-red-500/40 flex items-center gap-2"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Authorize Payment ({formatPrice(grandTotal)})</span>
                  </button>
                </div>

              </div>
            )}

          </div>

          {/* Sidebar Order Summary */}
          <div className="space-y-6">
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 space-y-4 text-xs">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-zinc-800 pb-3">
                Order Summary ({cart.length} Items)
              </h3>

              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex justify-between items-center text-zinc-300">
                    <div>
                      <p className="font-bold text-white truncate max-w-[180px]">{item.product.name}</p>
                      <p className="text-[10px] text-zinc-500">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-mono font-bold text-white">{formatPrice(item.product.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-zinc-800 pt-3 space-y-2 text-zinc-300">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-mono font-bold text-white">{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-red-400 font-bold">
                    <span>Discount ({appliedCoupon?.code}):</span>
                    <span className="font-mono">-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>VIP Express Shipping:</span>
                  <span className="font-mono text-emerald-400 font-bold">{shippingFee === 0 ? 'FREE' : formatPrice(shippingFee)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (8%):</span>
                  <span className="font-mono font-bold">{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-sm font-black text-white pt-2 border-t border-zinc-800">
                  <span>Grand Total:</span>
                  <span className="font-mono text-red-500 text-lg">{formatPrice(grandTotal)}</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
