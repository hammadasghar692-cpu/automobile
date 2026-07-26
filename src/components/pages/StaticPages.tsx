import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { ShieldCheck, Truck, RotateCcw, PhoneCall, Mail, MapPin, Send, CheckCircle2, Award } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-zinc-950 text-white min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-red-500">HERITAGE & CRAFTSMANSHIP</p>
          <h1 className="text-3xl sm:text-5xl font-black uppercase font-mono">
            ABOUT <span className="text-red-500">AUTODECOR HUB</span>
          </h1>
        </div>

        <div className="p-8 bg-zinc-900/80 border border-zinc-800 rounded-2xl space-y-6 text-sm text-zinc-300 leading-relaxed font-light">
          <p>
            Founded in Santa Monica, California, <strong>AutoDecor Hub</strong> is the world’s leading digital concierge for exotic automotive enhancements, titanium exhaust engineering, dry carbon fiber aerodynamics, and luxury bespoke interior crafts.
          </p>

          <p>
            We maintain direct distribution rights with Europe’s most prestigious tuning and racing houses including Akrapovič, Mansory, Brabus, Vorsteiner, Novitec, and Brembo Racing. Every item listed in our catalogue undergoes 3D laser scanner CAD fitment verification prior to shipment.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-zinc-800 text-center font-mono">
            <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800">
              <span className="text-2xl font-black text-red-500">100%</span>
              <p className="text-[10px] text-zinc-400 font-bold uppercase mt-1">CAD Verified Fitment</p>
            </div>
            <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800">
              <span className="text-2xl font-black text-red-500">2-DAY</span>
              <p className="text-[10px] text-zinc-400 font-bold uppercase mt-1">Express Air Worldwide</p>
            </div>
            <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800">
              <span className="text-2xl font-black text-red-500">3-YEAR</span>
              <p className="text-[10px] text-zinc-400 font-bold uppercase mt-1">Global Manufacturer Warranty</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const { showNotification } = useShop();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      showNotification('Please complete all contact fields.', 'error');
      return;
    }
    showNotification('Concierge team notified. We will call or email within 1 hour.', 'success');
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="bg-zinc-950 text-white min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="text-center space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-red-500">24/7 PRIVATE CLIENT DESK</p>
          <h1 className="text-3xl sm:text-5xl font-black uppercase font-mono">
            VIP <span className="text-red-500">CONCIERGE</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="md:col-span-1 space-y-4">
            <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-2 text-xs">
              <PhoneCall className="w-5 h-5 text-red-500" />
              <p className="font-bold text-white text-sm">Direct Phone Line</p>
              <p className="text-zinc-400 font-mono">+1 (800) 555-AUTO</p>
              <p className="text-zinc-400 font-mono">+1 (310) 900-EXOTIC</p>
            </div>

            <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-2 text-xs">
              <Mail className="w-5 h-5 text-red-500" />
              <p className="font-bold text-white text-sm">VIP Email Support</p>
              <p className="text-zinc-400 font-mono">vip@autodecorhub.com</p>
            </div>

            <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-2 text-xs">
              <MapPin className="w-5 h-5 text-red-500" />
              <p className="font-bold text-white text-sm">Santa Monica HQ</p>
              <p className="text-zinc-400">100 Wilshire Blvd, Suite 1800, Santa Monica, CA 90401</p>
            </div>
          </div>

          <div className="md:col-span-2 p-8 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-4 text-xs">
            <h3 className="text-base font-bold text-white uppercase">Inquire Regarding Custom Fitments or Wholesale Orders</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 font-bold mb-1">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 font-bold mb-1">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 font-bold mb-1">Subject / Vehicle Make & Model</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-400 font-bold mb-1">Message</label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit VIP Inquiry</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
};

export const PolicyPage: React.FC<{ type: 'fitment' | 'shipping' | 'returns' }> = ({ type }) => {
  return (
    <div className="bg-zinc-950 text-white min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {type === 'fitment' && (
          <>
            <h1 className="text-3xl font-black uppercase font-mono text-white">CAD 100% FITMENT <span className="text-red-500">GUARANTEE</span></h1>
            <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-4 text-xs text-zinc-300 leading-relaxed font-light">
              <p>Every accessory listed on AutoDecor Hub is engineered or scanned using 3D optical laser scanners. When you filter products using our Garage Selector, fitment is 100% guaranteed.</p>
              <p>In the rare instance that a certified mechanic identifies a CAD variance on a recommended part, AutoDecor Hub will replace the item with free express round-trip freight or issue a 100% refund.</p>
            </div>
          </>
        )}

        {type === 'shipping' && (
          <>
            <h1 className="text-3xl font-black uppercase font-mono text-white">INSURED EXPRESS AIR <span className="text-red-500">FREIGHT POLICY</span></h1>
            <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-4 text-xs text-zinc-300 leading-relaxed font-light">
              <p>All supercar components are shipped inside wooden reinforced flight cases or high-density foam crates. Shipments over $1,500 qualify for free express air freight via FedEx Custom Critical or DHL Aviation.</p>
              <p>Every package is insured up to $100,000 USD against transit damage. Live satellite tracking codes are provided automatically upon departure from our California hub.</p>
            </div>
          </>
        )}

        {type === 'returns' && (
          <>
            <h1 className="text-3xl font-black uppercase font-mono text-white">30-DAY RISK-FREE <span className="text-red-500">RETURNS & WARRANTY</span></h1>
            <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-4 text-xs text-zinc-300 leading-relaxed font-light">
              <p>You have 30 calendar days from delivery to initiate a return on any uninstalled accessory in its original factory packaging.</p>
              <p>All items carry a minimum 3-year limited warranty against carbon weave yellowing, clear-coat peeling, titanium weld cracks, or electronic circuit defects.</p>
            </div>
          </>
        )}

      </div>
    </div>
  );
};
