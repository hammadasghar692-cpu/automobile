import React from 'react';
import { useShop } from '../../context/ShopContext';
import { ArrowRight, ShieldCheck, Sparkles, Award, Star, Flame, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const Hero: React.FC = () => {
  const { navigateTo } = useShop();

  return (
    <section className="relative w-full bg-[#0B0B0B] overflow-hidden py-12 lg:py-20 border-b border-white/10">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-1/2 -translate-y-1/2 right-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-[#D6001C]/20 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#D6001C]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-8">
            
            <div className="space-y-4">
              <motion.span
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-block text-[#D6001C] text-sm font-bold tracking-[0.3em] uppercase"
              >
                CARBON SERIES 2024 • BESPOKE AESTHETICS
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight uppercase"
              >
                ELEVATE YOUR <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40">
                  DRIVING SOUL
                </span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/60 text-lg max-w-xl leading-relaxed font-light"
            >
              Discover a curated selection of world-class automotive aesthetics. Autoclaved dry carbon aerodynamics, titanium exhausts, and forged wheels engineered for precision, designed for prestige.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <button
                onClick={() => navigateTo('shop')}
                className="px-8 py-4 bg-[#D6001C] hover:bg-[#B30018] text-white font-bold text-xs tracking-[0.2em] uppercase transition-all rounded-sm flex items-center gap-3 shadow-lg shadow-[#D6001C]/20 group"
              >
                <span>EXPLORE CATALOG</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => navigateTo('about')}
                className="px-8 py-4 border border-white/20 hover:border-white/40 text-white font-bold text-xs tracking-[0.2em] uppercase transition-all rounded-sm flex items-center gap-2"
              >
                <span>VIEW CRAFTSMANSHIP</span>
              </button>
            </motion.div>

            {/* Key Stats Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-8 grid grid-cols-3 gap-6 border-t border-white/10 max-w-lg"
            >
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white font-sans">50K+</p>
                <p className="text-[11px] text-white/50 uppercase tracking-wider mt-1">Equipped Vehicles</p>
              </div>

              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#D6001C] font-sans">100%</p>
                <p className="text-[11px] text-white/50 uppercase tracking-wider mt-1">Fitment Guarantee</p>
              </div>

              <div>
                <div className="flex items-center gap-1 text-amber-400">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span className="text-2xl sm:text-3xl font-extrabold text-white font-sans">4.95</span>
                </div>
                <p className="text-[11px] text-white/50 uppercase tracking-wider mt-1">Elite Reviews</p>
              </div>
            </motion.div>

          </div>

          {/* Hero Right Visual Showcase */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[420px]">
            
            {/* Background Graphic Box */}
            <div className="w-full h-[400px] bg-gradient-to-b from-[#151515] to-[#0B0B0B] border border-white/10 rounded-3xl flex items-center justify-center overflow-hidden relative shadow-2xl">
              
              <img
                src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1200&auto=format&fit=crop"
                alt="Supercar Carbon Design"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-40 mix-blend-luminosity filter contrast-125"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent" />

              {/* Decorative Mesh Lines */}
              <svg width="100%" height="100%" viewBox="0 0 600 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 opacity-30 pointer-events-none">
                <path d="M0 150C50 120 150 120 200 150C250 180 350 180 400 150C450 120 550 120 600 150" stroke="#D6001C" strokeWidth="2" />
                <path d="M0 170C50 140 150 140 200 170C250 200 350 200 400 170C450 140 550 140 600 170" stroke="#D6001C" strokeWidth="1" opacity="0.5" />
                <path d="M0 130C50 100 150 100 200 130C250 160 350 160 400 130C450 100 550 100 600 130" stroke="white" strokeWidth="1" opacity="0.2" />
              </svg>
            </div>

            {/* Product Floating Card 1 (Top Right) */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="absolute -top-4 -right-2 sm:right-2 w-64 p-5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl z-20"
            >
              <div className="h-28 bg-gradient-to-br from-neutral-800 to-neutral-900 rounded-lg mb-3 flex items-center justify-center overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1611821064430-0d40291d0f0d?q=80&w=400&auto=format&fit=crop"
                  alt="Forged Carbon"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-80"
                />
                <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-[#D6001C] text-[9px] font-bold uppercase tracking-widest text-white rounded-sm">
                  2x2 Dry Carbon
                </span>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-sm text-white">Forged Carbon Diffuser</h3>
                  <p className="text-[10px] text-white/40 uppercase tracking-wider">Ultimate Series</p>
                </div>
                <span className="text-[#D6001C] font-bold text-sm">$1,299</span>
              </div>
            </motion.div>

            {/* Product Floating Card 2 (Bottom Left) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="absolute -bottom-6 -left-2 sm:left-2 w-64 p-5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl z-20"
            >
              <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <h3 className="font-bold text-sm text-white mb-1">Ambient Interior Lighting</h3>
              <p className="text-xs text-white/60 mb-3">App-Controlled RGB LED Luxury Kit.</p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">In Stock • Express Shipping</span>
              </div>
            </motion.div>

          </div>

        </div>
      </div>

    </section>
  );
};
