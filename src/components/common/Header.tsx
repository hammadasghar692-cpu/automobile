import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import {
  Search,
  ShoppingCart,
  Heart,
  Scale,
  Car,
  User,
  ShieldCheck,
  PhoneCall,
  Globe,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  LogOut,
  LayoutDashboard,
  Lock,
  Package,
  Wrench
} from 'lucide-react';
import { CurrencyCode } from '../../types';

export const Header: React.FC = () => {
  const {
    cart,
    wishlist,
    compareList,
    activeVehicle,
    currency,
    setCurrency,
    user,
    logoutUser,
    setSearchDrawerOpen,
    setCartDrawerOpen,
    setCompareDrawerOpen,
    setWishlistDrawerOpen,
    navigateTo,
    activePage,
    formatPrice
  } = useShop();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B0B0B]/95 backdrop-blur-xl border-b border-white/10 transition-all">
      
      {/* Top Luxury Announcement Bar */}
      <div className="bg-[#151515] border-b border-white/10 px-4 py-2 text-xs text-white/70">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          
          <div className="flex items-center gap-4 text-white/70">
            <div className="flex items-center gap-1.5 text-[#D6001C] font-semibold tracking-wide uppercase text-[11px]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>FREE VIP EXPRESS SHIPPING OVER $1,500</span>
            </div>
            <span className="hidden md:inline text-white/20">|</span>
            <div className="hidden md:flex items-center gap-1.5 text-white/50">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>100% Guaranteed CAD Fitment Engineering</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-white/60 hover:text-white transition-colors">
              <PhoneCall className="w-3.5 h-3.5 text-[#D6001C]" />
              <span className="font-medium text-[11px]">+1 (800) 555-AUTO (24/7 Concierge)</span>
            </div>

            {/* Currency Selector */}
            <div className="relative flex items-center gap-1 text-white/70">
              <Globe className="w-3.5 h-3.5 text-white/40" />
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="bg-transparent text-xs font-semibold uppercase text-white/80 cursor-pointer focus:outline-none hover:text-white"
              >
                <option value="USD" className="bg-[#151515] text-white">USD ($)</option>
                <option value="EUR" className="bg-[#151515] text-white">EUR (€)</option>
                <option value="GBP" className="bg-[#151515] text-white">GBP (£)</option>
              </select>
            </div>

            {/* Admin Direct Mode Trigger */}
            <button
              onClick={() => navigateTo('admin')}
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-sm bg-[#D6001C]/10 hover:bg-[#D6001C]/20 text-[#D6001C] text-xs font-semibold border border-[#D6001C]/30 transition-colors uppercase tracking-wider text-[10px]"
              title="Admin Control Center"
            >
              <Lock className="w-3 h-3 text-[#D6001C]" />
              <span>Admin</span>
            </button>
          </div>

        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="relative w-8 h-8 bg-gradient-to-br from-[#D6001C] to-[#8A0012] rounded-sm transform rotate-45 flex items-center justify-center shrink-0 shadow-lg shadow-[#D6001C]/20 group-hover:scale-105 transition-transform">
              <div className="w-3 h-3 bg-[#0B0B0B] rounded-none transform -rotate-45" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-bold tracking-tighter uppercase text-white font-sans">
                AUTODECOR <span className="text-[#D6001C]">HUB</span>
              </span>
              <p className="hidden sm:block text-[9px] tracking-[0.25em] text-white/40 uppercase font-medium">
                Bespoke Automobile Aesthetics
              </p>
            </div>
          </button>
        </div>

        {/* Live Search Bar Trigger */}
        <div className="hidden lg:flex flex-1 max-w-md mx-6">
          <button
            onClick={() => setSearchDrawerOpen(true)}
            className="w-full flex items-center justify-between bg-white/5 border border-white/10 hover:border-[#D6001C]/50 rounded-lg px-4 py-2.5 text-xs text-white/50 transition-all shadow-inner group"
          >
            <div className="flex items-center gap-2.5">
              <Search className="w-4 h-4 text-white/40 group-hover:text-[#D6001C] transition-colors" />
              <span>Search carbon diffusers, exhausts, wheels...</span>
            </div>
            <kbd className="hidden xl:inline-block px-2 py-0.5 text-[10px] font-mono text-white/40 bg-[#0B0B0B] border border-white/10 rounded">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Action Controls & Garage Selector */}
        <div className="flex items-center gap-3 sm:gap-4">
          
          {/* Active Garage Vehicle Badge */}
          <button
            onClick={() => navigateTo('shop')}
            className="hidden sm:flex items-center gap-2 bg-white/5 border border-white/10 hover:border-[#D6001C]/60 rounded-xl px-3 py-2 transition-all shadow-sm group"
          >
            <div className="p-1.5 rounded-lg bg-[#D6001C]/20 text-[#D6001C] border border-[#D6001C]/30">
              <Car className="w-4 h-4" />
            </div>
            <div className="text-left">
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#D6001C]">My Garage</p>
              <p className="text-xs font-semibold text-white max-w-[130px] truncate">
                {activeVehicle ? `${activeVehicle.year} ${activeVehicle.make} ${activeVehicle.model}` : 'Select Vehicle'}
              </p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-white/40 group-hover:text-white transition-colors" />
          </button>

          {/* Search Mobile Trigger */}
          <button
            onClick={() => setSearchDrawerOpen(true)}
            className="lg:hidden p-2 text-white/70 hover:text-white bg-white/5 border border-white/10 rounded-lg"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Compare Button */}
          <button
            onClick={() => setCompareDrawerOpen(true)}
            className="relative p-2.5 text-white/70 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all"
            title="Compare Products"
          >
            <Scale className="w-5 h-5" />
            {compareList.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#D6001C] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0B0B0B]">
                {compareList.length}
              </span>
            )}
          </button>

          {/* Wishlist Button */}
          <button
            onClick={() => setWishlistDrawerOpen(true)}
            className="relative p-2.5 text-white/70 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all"
            title="Saved Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#D6001C] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0B0B0B]">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Shopping Cart Drawer Trigger */}
          <button
            onClick={() => setCartDrawerOpen(true)}
            className="relative flex items-center gap-2.5 px-4 py-2.5 bg-[#D6001C] hover:bg-[#B30018] text-white font-bold text-xs rounded-sm tracking-wider uppercase transition-all shadow-lg shadow-[#D6001C]/20"
          >
            <div className="relative">
              <ShoppingCart className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-[#D6001C] font-extrabold text-[10px] w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="hidden sm:inline font-mono text-xs">{formatPrice(cartSubtotal)}</span>
          </button>

          {/* Account Dropdown */}
          <div className="relative">
            <button
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              className="p-2.5 text-white/70 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all"
            >
              <User className="w-5 h-5" />
            </button>

            {userDropdownOpen && (
              <div
                className="absolute right-0 mt-2 w-56 bg-[#151515] border border-white/10 rounded-xl shadow-2xl p-2 z-50 text-xs text-white/80 space-y-1 backdrop-blur-2xl"
                onMouseLeave={() => setUserDropdownOpen(false)}
              >
                <div className="px-3 py-2 border-b border-white/10 mb-1">
                  <p className="font-bold text-white truncate">{user ? user.name : 'Guest User'}</p>
                  <p className="text-[10px] text-white/40 truncate">{user ? user.email : 'Sign in to track orders'}</p>
                </div>

                <button
                  onClick={() => {
                    setUserDropdownOpen(false);
                    navigateTo('dashboard');
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 hover:text-white transition-colors text-left"
                >
                  <LayoutDashboard className="w-4 h-4 text-[#D6001C]" />
                  <span>My Dashboard & Orders</span>
                </button>

                <button
                  onClick={() => {
                    setUserDropdownOpen(false);
                    navigateTo('admin');
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 hover:text-white transition-colors text-left"
                >
                  <Lock className="w-4 h-4 text-[#D6001C]" />
                  <span>Admin Panel</span>
                </button>

                {user ? (
                  <button
                    onClick={() => {
                      setUserDropdownOpen(false);
                      logoutUser();
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[#D6001C]/20 text-[#D6001C] transition-colors text-left border-t border-white/10 mt-1"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setUserDropdownOpen(false);
                      navigateTo('dashboard');
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-sm bg-[#D6001C] hover:bg-[#B30018] text-white font-bold tracking-widest uppercase text-[11px] transition-colors text-left mt-1 justify-center"
                  >
                    <span>Sign In / Register</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Mobile Hamburger Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-white/70 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Categories Navigation Strip */}
      <div className="hidden lg:block border-t border-white/10 bg-[#0B0B0B]/80 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs font-medium tracking-widest text-white/70 uppercase py-3 overflow-x-auto gap-6">
          
          <button
            onClick={() => navigateTo('shop')}
            className={`px-3 py-1 transition-colors flex items-center gap-1.5 ${
              activePage === 'shop' ? 'text-[#D6001C] font-bold border-b-2 border-[#D6001C]' : 'hover:text-[#D6001C]'
            }`}
          >
            <span>CATALOG</span>
          </button>

          <button
            onClick={() => navigateTo('shop')}
            className="hover:text-[#D6001C] transition-colors"
          >
            CARBON FIBER
          </button>

          <button
            onClick={() => navigateTo('shop')}
            className="hover:text-[#D6001C] transition-colors"
          >
            EXECUTIVE INTERIOR
          </button>

          <button
            onClick={() => navigateTo('shop')}
            className="hover:text-[#D6001C] transition-colors"
          >
            PERFORMANCE EXHAUSTS
          </button>

          <button
            onClick={() => navigateTo('shop')}
            className="hover:text-[#D6001C] transition-colors"
          >
            FORGED WHEELS
          </button>

          <button
            onClick={() => navigateTo('shop')}
            className="hover:text-[#D6001C] transition-colors"
          >
            CERAMIC & LIGHTING
          </button>

          <button
            onClick={() => navigateTo('about')}
            className={`transition-colors ${
              activePage === 'about' ? 'text-[#D6001C] font-bold' : 'hover:text-[#D6001C]'
            }`}
          >
            CRAFTSMANSHIP
          </button>

          <button
            onClick={() => navigateTo('contact')}
            className={`transition-colors ${
              activePage === 'contact' ? 'text-[#D6001C] font-bold' : 'hover:text-[#D6001C]'
            }`}
          >
            CONCIERGE
          </button>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0B0B0B] px-4 py-6 space-y-4 text-xs font-medium tracking-widest uppercase text-white/70">
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              navigateTo('home');
            }}
            className="w-full text-left py-2 hover:text-[#D6001C] border-b border-white/5"
          >
            Home
          </button>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              navigateTo('shop');
            }}
            className="w-full text-left py-2 hover:text-[#D6001C] border-b border-white/5"
          >
            Shop Catalog
          </button>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              navigateTo('dashboard');
            }}
            className="w-full text-left py-2 hover:text-[#D6001C] border-b border-white/5 text-[#D6001C]"
          >
            My Orders & Garage
          </button>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              navigateTo('admin');
            }}
            className="w-full text-left py-2 hover:text-[#D6001C] border-b border-white/5 text-[#D6001C]"
          >
            Admin Control Center
          </button>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              navigateTo('about');
            }}
            className="w-full text-left py-2 hover:text-[#D6001C] border-b border-white/5"
          >
            Craftsmanship
          </button>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              navigateTo('contact');
            }}
            className="w-full text-left py-2 hover:text-[#D6001C]"
          >
            Concierge Contact
          </button>
        </div>
      )}

    </header>
  );
};
