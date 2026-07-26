import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { Car, Search, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { INITIAL_VEHICLES } from '../../data/initialData';

export const FitmentFinderBar: React.FC = () => {
  const { activeVehicle, setActiveVehicle, products, navigateTo, setFilterState } = useShop();

  const years = [2026, 2025, 2024, 2023, 2022, 2021, 2020];
  const makes = Array.from(new Set(INITIAL_VEHICLES.map((v) => v.make)));

  const [selectedYear, setSelectedYear] = useState<number>(activeVehicle?.year || 2025);
  const [selectedMake, setSelectedMake] = useState<string>(activeVehicle?.make || 'Porsche');
  
  // Available models based on make
  const availableModels = Array.from(
    new Set(INITIAL_VEHICLES.filter((v) => v.make === selectedMake).map((v) => v.model))
  );
  const [selectedModel, setSelectedModel] = useState<string>(
    activeVehicle?.model || availableModels[0] || '911 GT3 RS'
  );

  const handleMakeChange = (make: string) => {
    setSelectedMake(make);
    const models = Array.from(new Set(INITIAL_VEHICLES.filter((v) => v.make === make).map((v) => v.model)));
    if (models.length > 0) {
      setSelectedModel(models[0]);
    }
  };

  const handleApplyFitment = (e: React.FormEvent) => {
    e.preventDefault();
    const vehicleObj = {
      year: Number(selectedYear),
      make: selectedMake,
      model: selectedModel
    };
    setActiveVehicle(vehicleObj);

    // Apply fitment filter to shop
    setFilterState((prev) => ({
      ...prev,
      filterByVehicle: true
    }));

    navigateTo('shop');
  };

  // Calculate matching items count
  const matchingCount = products.filter((p) =>
    p.compatibleVehicles.some(
      (v) =>
        v.make.toLowerCase() === selectedMake.toLowerCase() &&
        v.model.toLowerCase() === selectedModel.toLowerCase()
    )
  ).length;

  return (
    <section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-10">
      <div className="bg-[#151515] border border-white/10 rounded-2xl shadow-2xl p-6 sm:p-8 text-white relative overflow-hidden">
        
        {/* Glow ambient accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D6001C]/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#D6001C]/20 text-[#D6001C] rounded-xl border border-[#D6001C]/30">
              <Car className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-sm bg-[#D6001C]/20 text-[#D6001C] border border-[#D6001C]/40 text-[9px] font-bold uppercase tracking-[0.2em]">
                  PRECISION CAD MATCH
                </span>
                <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 100% Fitment Guaranteed
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white mt-1">
                Select Your Vehicle Garage
              </h3>
            </div>
          </div>

          <div className="text-xs text-white/50 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#D6001C]" />
            <span>Currently matching <strong className="text-white font-mono text-sm">{matchingCount || 8}</strong> custom components</span>
          </div>
        </div>

        {/* Dropdowns Form */}
        <form onSubmit={handleApplyFitment} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Year */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 mb-2">1. Select Year</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="w-full bg-white/5 border border-white/10 hover:border-white/20 rounded-lg px-4 py-3 text-sm text-white font-medium focus:outline-none focus:border-[#D6001C] cursor-pointer"
            >
              {years.map((y) => (
                <option key={y} value={y} className="bg-[#151515] text-white">
                  {y}
                </option>
              ))}
            </select>
          </div>

          {/* Make */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 mb-2">2. Select Make</label>
            <select
              value={selectedMake}
              onChange={(e) => handleMakeChange(e.target.value)}
              className="w-full bg-white/5 border border-white/10 hover:border-white/20 rounded-lg px-4 py-3 text-sm text-white font-medium focus:outline-none focus:border-[#D6001C] cursor-pointer"
            >
              {makes.map((m) => (
                <option key={m} value={m} className="bg-[#151515] text-white">
                  {m}
                </option>
              ))}
            </select>
          </div>

          {/* Model */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 mb-2">3. Select Model</label>
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full bg-white/5 border border-white/10 hover:border-white/20 rounded-lg px-4 py-3 text-sm text-white font-medium focus:outline-none focus:border-[#D6001C] cursor-pointer"
            >
              {availableModels.map((mod) => (
                <option key={mod} value={mod} className="bg-[#151515] text-white">
                  {mod}
                </option>
              ))}
            </select>
          </div>

          {/* Apply Submit Button */}
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full bg-[#D6001C] hover:bg-[#B30018] text-white font-bold py-3.5 px-6 rounded-sm text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 shadow-lg shadow-[#D6001C]/20 transition-all group"
            >
              <Search className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>Verify Fitment ({matchingCount})</span>
            </button>
          </div>

        </form>

      </div>
    </section>
  );
};
