import React from 'react';
import { Star, ShieldCheck, Quote, CheckCircle2 } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      id: 't-1',
      name: 'Sultan Al-Mansoor',
      title: '911 GT3 RS Owner',
      location: 'Beverly Hills, CA',
      vehicle: '2025 Porsche 911 GT3 RS',
      comment: 'The Akrapovič Titanium Slip-On and Vorsteiner dry carbon diffuser transformed my GT3 RS. The CAD fitment was 100% plug and play. White glove delivery was top tier.',
      rating: 5,
      verified: true,
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 't-2',
      name: 'Dr. Marcus Sterling',
      title: 'M5 Competition Owner',
      location: 'Miami, FL',
      vehicle: '2025 BMW M5 Competition',
      comment: 'Ordered the Brabus starlight headliner and forged carbon steering wheel. The quality is equal to factory Rolls-Royce and AMG. Highly recommend AutoDecor Hub!',
      rating: 5,
      verified: true,
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 't-3',
      name: 'Harrison Vance',
      title: 'AMG G63 Owner',
      location: 'London, UK',
      vehicle: '2025 Mercedes-AMG G 63',
      comment: 'Insured express air freight arrived in London in just 3 days! Every single carbon weave matched perfectly. Best luxury car accessory store on the web.',
      rating: 5,
      verified: true,
      image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=800&auto=format&fit=crop'
    }
  ];

  return (
    <section className="py-20 bg-[#0B0B0B] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-[#D6001C] text-[10px] font-bold uppercase tracking-[0.2em] mb-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>VERIFIED CLIENT REVIEWS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white font-sans">
            SUPERCAR OWNER <span className="text-[#D6001C]">TESTIMONIALS</span>
          </h2>
          <p className="text-xs text-white/50 mt-2">
            Read authentic feedback from collectors and supercar enthusiasts worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-8 bg-white/5 border border-white/10 rounded-2xl relative flex flex-col justify-between shadow-2xl hover:border-[#D6001C]/50 transition-all"
            >
              <Quote className="w-10 h-10 text-[#D6001C]/20 absolute top-6 right-6 pointer-events-none" />

              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <p className="text-sm text-white/80 italic leading-relaxed mb-6 font-light">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                    {rev.name}
                    {rev.verified && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                  </h4>
                  <p className="text-[11px] text-[#D6001C] font-mono mt-0.5">{rev.vehicle}</p>
                  <p className="text-[10px] text-white/40">{rev.location}</p>
                </div>

                <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/20">
                  <img
                    src={rev.image}
                    alt={rev.vehicle}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
