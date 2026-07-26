import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { User, Package, Car, MapPin, Key, FileText, CheckCircle2, Truck, Plus, Trash2 } from 'lucide-react';
import { Vehicle } from '../../types';

export const UserDashboard: React.FC = () => {
  const {
    user,
    orders,
    activeVehicle,
    setActiveVehicle,
    setInvoiceModalOrder,
    navigateTo,
    formatPrice,
    showNotification
  } = useShop();

  const [activeTab, setActiveTab] = useState<'orders' | 'garage' | 'profile' | 'addresses'>('orders');

  // Garage Add Vehicle State
  const [newYear, setNewYear] = useState(2025);
  const [newMake, setNewMake] = useState('Porsche');
  const [newModel, setNewModel] = useState('911 Turbo S');

  const handleAddGarageVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const newVeh: Vehicle = { year: newYear, make: newMake, model: newModel };
    user.savedVehicles.push(newVeh);
    setActiveVehicle(newVeh);
    showNotification(`Saved ${newYear} ${newMake} ${newModel} to your garage`, 'success');
  };

  return (
    <div className="bg-zinc-950 text-white min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-600 to-black p-0.5 shadow-lg">
              <div className="w-full h-full bg-zinc-950 rounded-[14px] flex items-center justify-center text-red-500 font-bold text-2xl">
                {user ? user.name[0] : 'U'}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-white font-mono">{user ? user.name : 'Guest User'}</h1>
                <span className="px-2 py-0.5 rounded bg-red-950 text-red-400 border border-red-800 text-[10px] font-bold uppercase">
                  {user?.role || 'VIP Client'}
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-1">{user?.email || 'guest@autodecor.com'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigateTo('shop')}
              className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase rounded-xl transition-colors shadow-lg"
            >
              Shop Accessories
            </button>
          </div>
        </div>

        {/* Tabs Bar */}
        <div className="flex items-center gap-3 border-b border-zinc-800 pb-4 text-xs font-bold uppercase tracking-wider overflow-x-auto">
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
              activeTab === 'orders' ? 'bg-red-600 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Order History ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('garage')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
              activeTab === 'garage' ? 'bg-red-600 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Car className="w-4 h-4" />
            <span>My Saved Garage ({user?.savedVehicles.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
              activeTab === 'addresses' ? 'bg-red-600 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Shipping Addresses</span>
          </button>
        </div>

        {/* Tab Content */}
        <div>
          
          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              {orders.map((ord) => (
                <div key={ord.id} className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 space-y-4 shadow-xl">
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-4 text-xs">
                    <div>
                      <p className="text-sm font-bold text-white font-mono">Order #{ord.orderNumber}</p>
                      <p className="text-zinc-400 text-[10px]">{new Date(ord.createdAt).toLocaleDateString()}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 bg-red-950 text-red-400 border border-red-800 text-[10px] font-bold uppercase rounded-full">
                        {ord.orderStatus}
                      </span>
                      <button
                        onClick={() => setInvoiceModalOrder(ord)}
                        className="p-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg flex items-center gap-1 text-[10px] font-bold uppercase"
                      >
                        <FileText className="w-3.5 h-3.5" /> Invoice
                      </button>
                    </div>
                  </div>

                  <div className="divide-y divide-zinc-800/60">
                    {ord.items.map((it) => (
                      <div key={it.id} className="py-3 flex items-center justify-between gap-4 text-xs">
                        <div className="flex items-center gap-3">
                          <img src={it.productImage} alt={it.productName} referrerPolicy="no-referrer" className="w-12 h-12 object-cover rounded-lg bg-zinc-950" />
                          <div>
                            <p className="font-bold text-white">{it.productName}</p>
                            <p className="text-[10px] text-zinc-400 font-mono">SKU: {it.sku} | Qty: {it.quantity}</p>
                          </div>
                        </div>
                        <span className="font-mono font-bold text-white">{formatPrice(it.totalPrice)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-zinc-800 flex justify-between items-center text-xs">
                    <span className="text-zinc-400">Total Charged: <strong className="text-white font-mono">{formatPrice(ord.total)}</strong></span>
                    <span className="text-zinc-400 font-mono">Carrier: {ord.carrier}</span>
                  </div>

                </div>
              ))}
            </div>
          )}

          {/* Garage Tab */}
          {activeTab === 'garage' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Vehicle List */}
              <div className="lg:col-span-2 space-y-4">
                <h3 className="text-base font-bold text-white uppercase">Your Saved Vehicles</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {user?.savedVehicles.map((veh, idx) => {
                    const isActive =
                      activeVehicle?.make.toLowerCase() === veh.make.toLowerCase() &&
                      activeVehicle?.model.toLowerCase() === veh.model.toLowerCase();

                    return (
                      <div
                        key={idx}
                        className={`p-5 rounded-2xl border transition-all ${
                          isActive ? 'bg-red-950/40 border-red-600 shadow-xl' : 'bg-zinc-900 border-zinc-800'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <Car className="w-6 h-6 text-red-500" />
                          {isActive && (
                            <span className="px-2 py-0.5 bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-bold rounded">
                              ACTIVE IN GARAGE
                            </span>
                          )}
                        </div>
                        <h4 className="text-base font-bold text-white">
                          {veh.year} {veh.make} {veh.model}
                        </h4>
                        <p className="text-xs text-zinc-400 mt-1">{veh.trim || 'Factory Trim'}</p>

                        <button
                          onClick={() => setActiveVehicle(veh)}
                          className="mt-4 w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs uppercase rounded-xl transition-colors"
                        >
                          Select as Active
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Add Vehicle Form */}
              <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-4 self-start text-xs">
                <h3 className="text-base font-bold text-white uppercase flex items-center gap-2">
                  <Plus className="w-4 h-4 text-red-500" /> Add New Vehicle
                </h3>

                <form onSubmit={handleAddGarageVehicle} className="space-y-3">
                  <div>
                    <label className="block text-zinc-400 font-bold mb-1">Year</label>
                    <input
                      type="number"
                      value={newYear}
                      onChange={(e) => setNewYear(Number(e.target.value))}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-400 font-bold mb-1">Make</label>
                    <input
                      type="text"
                      value={newMake}
                      onChange={(e) => setNewMake(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-400 font-bold mb-1">Model</label>
                    <input
                      type="text"
                      value={newModel}
                      onChange={(e) => setNewModel(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-xl uppercase tracking-wider"
                  >
                    Save Vehicle
                  </button>
                </form>
              </div>

            </div>
          )}

          {/* Addresses Tab */}
          {activeTab === 'addresses' && (
            <div className="max-w-2xl space-y-4">
              {user?.savedAddresses.map((addr, idx) => (
                <div key={idx} className="p-5 bg-zinc-900 border border-zinc-800 rounded-2xl text-xs space-y-1">
                  <p className="font-bold text-white text-sm">{addr.fullName}</p>
                  <p className="text-zinc-300">{addr.addressLine1}</p>
                  <p className="text-zinc-300">{addr.city}, {addr.state} {addr.postalCode}</p>
                  <p className="text-zinc-300">{addr.country}</p>
                  <p className="text-zinc-500 mt-2 font-mono">Phone: {addr.phone}</p>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
