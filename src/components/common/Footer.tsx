import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { Wrench, ShieldCheck, Truck, Headphones, RotateCcw, Mail, Send, Lock, ChevronRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo, showNotification } = useShop();
  const [emailInput, setEmailInput] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !emailInput.includes('@')) {
      showNotification('Please enter a valid email address.', 'error');
      return;
    }
    showNotification('Thank you for subscribing to AutoDecor Hub VIP Insider!', 'success');
    setEmailInput('');
  };

  return (
    <footer className="bg-[#0B0B0B] text-white/60 border-t border-white/10 pt-16 pb-8">
      
      {/* Top Luxury Banner Tray (From Design Spec) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-wrap gap-10 md:gap-16">
            <div className="flex flex-col">
              <span className="text-[10px] text-[#D6001C] font-bold tracking-[0.2em] uppercase mb-1">Delivery</span>
              <span className="text-xs font-medium text-white/90">Express Global Air Freight</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-[#D6001C] font-bold tracking-[0.2em] uppercase mb-1">Support</span>
              <span className="text-xs font-medium text-white/90">24/7 Master Concierge</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-[#D6001C] font-bold tracking-[0.2em] uppercase mb-1">Warranty</span>
              <span className="text-xs font-medium text-white/90">2-Year Precision Coverage</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex -space-x-3">
              <div className="w-9 h-9 rounded-full border-2 border-[#0B0B0B] bg-neutral-800 flex items-center justify-center text-[10px] font-bold text-white">AD</div>
              <div className="w-9 h-9 rounded-full border-2 border-[#0B0B0B] bg-neutral-700 flex items-center justify-center text-[10px] font-bold text-white">TR</div>
              <div className="w-9 h-9 rounded-full border-2 border-[#0B0B0B] bg-[#D6001C] flex items-center justify-center text-[10px] font-bold text-white">+2k</div>
            </div>
            <span className="text-xs text-white/60 font-medium">Join 2,400+ Elite Enthusiasts</span>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 border-t border-white/10">
        
        {/* Column 1: Brand Info */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-gradient-to-br from-[#D6001C] to-[#8A0012] rounded-sm transform rotate-45 flex items-center justify-center shrink-0 shadow-lg shadow-[#D6001C]/20">
              <div className="w-2.5 h-2.5 bg-[#0B0B0B] rounded-none transform -rotate-45" />
            </div>
            <span className="text-xl font-bold tracking-tighter uppercase text-white font-sans">
              AUTODECOR <span className="text-[#D6001C]">HUB</span>
            </span>
          </div>

          <p className="text-xs leading-relaxed text-white/50 max-w-sm">
            AutoDecor Hub is the global authority in luxury automobile accessories, autoclaved pre-preg dry carbon fiber aerodynamics, titanium exhausts, and custom interior craftsmanship.
          </p>

          <form onSubmit={handleSubscribe} className="space-y-2 max-w-sm pt-2">
            <p className="text-[10px] font-bold text-white uppercase tracking-[0.2em]">Join VIP AutoDecor Club</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email..."
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-sm px-3.5 py-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D6001C] flex-1"
              />
              <button
                type="submit"
                className="bg-[#D6001C] hover:bg-[#B30018] text-white font-bold px-4 py-2 rounded-sm text-xs tracking-wider uppercase flex items-center gap-1.5 transition-colors shadow-lg shadow-[#D6001C]/20"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Join</span>
              </button>
            </div>
            <p className="text-[10px] text-white/30">Unsubscribe anytime. Zero spam policy.</p>
          </form>
        </div>

        {/* Column 2: Collections */}
        <div className="space-y-3 text-xs">
          <h5 className="text-xs font-bold text-white uppercase tracking-[0.2em] border-b border-white/10 pb-2">Collections</h5>
          <ul className="space-y-2.5 text-white/60">
            <li>
              <button onClick={() => navigateTo('shop')} className="hover:text-[#D6001C] transition-colors flex items-center gap-1">
                <ChevronRight className="w-3 h-3 text-[#D6001C]" /> Carbon Fiber Aero
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('shop')} className="hover:text-[#D6001C] transition-colors flex items-center gap-1">
                <ChevronRight className="w-3 h-3 text-[#D6001C]" /> Titanium Exhausts
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('shop')} className="hover:text-[#D6001C] transition-colors flex items-center gap-1">
                <ChevronRight className="w-3 h-3 text-[#D6001C]" /> Forged Wheels & Calipers
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('shop')} className="hover:text-[#D6001C] transition-colors flex items-center gap-1">
                <ChevronRight className="w-3 h-3 text-[#D6001C]" /> Starlight Ambient Lighting
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('shop')} className="hover:text-[#D6001C] transition-colors flex items-center gap-1">
                <ChevronRight className="w-3 h-3 text-[#D6001C]" /> Ceramic Detailing Coatings
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Customer Care */}
        <div className="space-y-3 text-xs">
          <h5 className="text-xs font-bold text-white uppercase tracking-[0.2em] border-b border-white/10 pb-2">Customer Care</h5>
          <ul className="space-y-2.5 text-white/60">
            <li>
              <button onClick={() => navigateTo('dashboard')} className="hover:text-[#D6001C] transition-colors flex items-center gap-1">
                <ChevronRight className="w-3 h-3 text-[#D6001C]" /> Track Shipment
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('dashboard')} className="hover:text-[#D6001C] transition-colors flex items-center gap-1">
                <ChevronRight className="w-3 h-3 text-[#D6001C]" /> My Saved Garage
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('faq')} className="hover:text-[#D6001C] transition-colors flex items-center gap-1">
                <ChevronRight className="w-3 h-3 text-[#D6001C]" /> Fitment & Warranty FAQs
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('contact')} className="hover:text-[#D6001C] transition-colors flex items-center gap-1">
                <ChevronRight className="w-3 h-3 text-[#D6001C]" /> Concierge Hotline
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('about')} className="hover:text-[#D6001C] transition-colors flex items-center gap-1">
                <ChevronRight className="w-3 h-3 text-[#D6001C]" /> Craftsmanship Standard
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Legal & Policies */}
        <div className="space-y-3 text-xs">
          <h5 className="text-xs font-bold text-white uppercase tracking-[0.2em] border-b border-white/10 pb-2">Legal & Trust</h5>
          <ul className="space-y-2.5 text-white/60">
            <li>
              <button onClick={() => navigateTo('privacy')} className="hover:text-[#D6001C] transition-colors flex items-center gap-1">
                <ChevronRight className="w-3 h-3 text-[#D6001C]" /> Privacy Policy
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('terms')} className="hover:text-[#D6001C] transition-colors flex items-center gap-1">
                <ChevronRight className="w-3 h-3 text-[#D6001C]" /> Terms of Service
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('shipping')} className="hover:text-[#D6001C] transition-colors flex items-center gap-1">
                <ChevronRight className="w-3 h-3 text-[#D6001C]" /> Shipping & Air Freight
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('refund')} className="hover:text-[#D6001C] transition-colors flex items-center gap-1">
                <ChevronRight className="w-3 h-3 text-[#D6001C]" /> 30-Day Refund Policy
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('admin')} className="hover:text-[#D6001C] transition-colors flex items-center gap-1 text-[#D6001C] font-semibold">
                <Lock className="w-3 h-3" /> Admin Control Portal
              </button>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar: Copyright & Security Logos */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
        <p>© {new Date().getFullYear()} AutoDecor Hub Inc. All Rights Reserved. Designed for Supercars & Executive Automobiles.</p>
        
        <div className="flex items-center gap-4 text-white/50 text-[10px] font-mono">
          <span className="px-2 py-1 bg-white/5 border border-white/10 rounded font-semibold text-white/70">STRIPE ENCRYPTED</span>
          <span className="px-2 py-1 bg-white/5 border border-white/10 rounded font-semibold text-white/70">PAYPAL VERIFIED</span>
          <span className="px-2 py-1 bg-white/5 border border-white/10 rounded font-semibold text-white/70">256-BIT SSL</span>
        </div>
      </div>

    </footer>
  );
};
