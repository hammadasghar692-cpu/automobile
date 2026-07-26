import React from 'react';
import { useShop } from '../../context/ShopContext';
import { CheckCircle2, FileText, Truck, ArrowRight, ShieldCheck, Clock } from 'lucide-react';

export const OrderSuccessPage: React.FC = () => {
  const {
    orders,
    selectedOrderId,
    setInvoiceModalOrder,
    navigateTo,
    formatPrice
  } = useShop();

  const activeOrder = orders.find((o) => o.id === selectedOrderId) || orders[0];

  if (!activeOrder) {
    return (
      <div className="py-20 text-center text-white bg-zinc-950">
        <p>Order not found.</p>
        <button onClick={() => navigateTo('home')} className="mt-4 px-4 py-2 bg-red-600 rounded">
          Home
        </button>
      </div>
    );
  }

  return (
    <div className="bg-zinc-950 text-white min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Success Header */}
        <div className="text-center bg-zinc-900/80 border border-emerald-900/40 rounded-2xl p-8 space-y-4 shadow-2xl">
          <div className="w-16 h-16 bg-emerald-600/20 border border-emerald-500/40 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">ORDER CONFIRMED & IN PRODUCTION</p>
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight font-mono">
            THANK YOU FOR YOUR <span className="text-red-500">ORDER</span>
          </h1>
          <p className="text-xs text-zinc-400 max-w-md mx-auto">
            Your commercial order <strong className="text-white font-mono">#{activeOrder.orderNumber}</strong> has been received and allocated to our Santa Monica quality assurance hub.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => setInvoiceModalOrder(activeOrder)}
              className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase rounded-xl flex items-center gap-2 shadow-lg"
            >
              <FileText className="w-4 h-4" />
              <span>Print Commercial PDF Invoice</span>
            </button>

            <button
              onClick={() => navigateTo('dashboard')}
              className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-bold text-xs uppercase rounded-xl flex items-center gap-2"
            >
              <span>Track In My Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Shipment Tracking Timeline */}
        <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
            <div>
              <h3 className="text-base font-bold uppercase text-white">Live Logistics Timeline</h3>
              <p className="text-xs text-zinc-400 font-mono mt-0.5">
                Carrier: {activeOrder.carrier} | Tracking: {activeOrder.trackingNumber}
              </p>
            </div>
            <span className="px-3 py-1 bg-red-950 text-red-400 border border-red-800/60 rounded-full text-xs font-bold uppercase">
              {activeOrder.orderStatus}
            </span>
          </div>

          <div className="space-y-6 relative pl-6 border-l-2 border-zinc-800">
            {activeOrder.trackingSteps.map((step, idx) => (
              <div key={idx} className="relative">
                <div
                  className={`absolute -left-[31px] top-0 w-4 h-4 rounded-full border-2 ${
                    step.completed
                      ? 'bg-emerald-500 border-emerald-400 shadow-md shadow-emerald-950'
                      : 'bg-zinc-950 border-zinc-700'
                  }`}
                />
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className={step.completed ? 'text-white' : 'text-zinc-500'}>{step.status}</span>
                    <span className="text-zinc-500 font-mono text-[10px]">{step.date}</span>
                  </div>
                  <p className="text-xs text-zinc-400">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
