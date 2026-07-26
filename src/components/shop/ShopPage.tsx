import React from 'react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from './ProductCard';
import { CATEGORIES, BRANDS } from '../../data/initialData';
import { Search, Filter, RotateCcw, Car, Grid, List, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const ShopPage: React.FC = () => {
  const {
    products,
    filterState,
    setFilterState,
    activeVehicle,
    formatPrice
  } = useShop();

  const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid');

  // Filter Logic
  const filteredProducts = products.filter((product) => {
    // 1. Search Query
    if (
      filterState.searchQuery &&
      !product.name.toLowerCase().includes(filterState.searchQuery.toLowerCase()) &&
      !product.sku.toLowerCase().includes(filterState.searchQuery.toLowerCase()) &&
      !product.description.toLowerCase().includes(filterState.searchQuery.toLowerCase())
    ) {
      return false;
    }

    // 2. Category
    if (filterState.category !== 'all' && product.category !== filterState.category) {
      return false;
    }

    // 3. Brand
    if (filterState.brand !== 'all' && product.brand.toLowerCase() !== filterState.brand.toLowerCase()) {
      return false;
    }

    // 4. Price
    if (product.price < filterState.minPrice || product.price > filterState.maxPrice) {
      return false;
    }

    // 5. Rating
    if (product.rating < filterState.minRating) {
      return false;
    }

    // 6. In Stock
    if (filterState.inStockOnly && product.stock <= 0) {
      return false;
    }

    // 7. On Sale
    if (filterState.onSaleOnly && (!product.discountPercentage || product.discountPercentage <= 0)) {
      return false;
    }

    // 8. Vehicle Fitment
    if (filterState.filterByVehicle && activeVehicle) {
      const fits = product.compatibleVehicles.some(
        (v) =>
          v.make.toLowerCase() === activeVehicle.make.toLowerCase() &&
          v.model.toLowerCase() === activeVehicle.model.toLowerCase()
      );
      if (!fits) return false;
    }

    return true;
  });

  // Sorting Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (filterState.sortBy === 'price-asc') return a.price - b.price;
    if (filterState.sortBy === 'price-desc') return b.price - a.price;
    if (filterState.sortBy === 'rating') return b.rating - a.rating;
    if (filterState.sortBy === 'newest') return b.id.localeCompare(a.id);
    return 0; // featured default
  });

  const resetFilters = () => {
    setFilterState({
      searchQuery: '',
      category: 'all',
      brand: 'all',
      minPrice: 0,
      maxPrice: 20000,
      minRating: 0,
      inStockOnly: false,
      onSaleOnly: false,
      filterByVehicle: false,
      sortBy: 'featured'
    });
  };

  return (
    <div className="bg-[#0B0B0B] text-white min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="border-b border-white/10 pb-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D6001C] mb-1">
                EXECUTIVE CATALOGUE
              </p>
              <h1 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white font-sans">
                LUXURY <span className="text-[#D6001C]">ACCESSORIES</span>
              </h1>
            </div>

            {/* Garage Fitment Reminder Banner */}
            {activeVehicle && (
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 text-xs">
                <Car className="w-5 h-5 text-[#D6001C]" />
                <div>
                  <p className="text-[9px] text-white/50 font-bold uppercase tracking-[0.2em]">Active Garage</p>
                  <p className="font-bold text-white">
                    {activeVehicle.year} {activeVehicle.make} {activeVehicle.model}
                  </p>
                </div>
                <button
                  onClick={() =>
                    setFilterState((prev) => ({
                      ...prev,
                      filterByVehicle: !prev.filterByVehicle
                    }))
                  }
                  className={`ml-3 px-3 py-1.5 rounded-sm text-[10px] font-bold tracking-[0.1em] uppercase transition-all ${
                    filterState.filterByVehicle
                      ? 'bg-emerald-600 text-white shadow'
                      : 'bg-white/10 text-white/70 hover:text-white'
                  }`}
                >
                  {filterState.filterByVehicle ? 'Fitment Filter ON' : 'Filter Garage'}
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Filters */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-6 sticky top-28 backdrop-blur-xl">
              
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white flex items-center gap-2">
                  <Filter className="w-4 h-4 text-[#D6001C]" /> Filter Options
                </h3>
                <button
                  onClick={resetFilters}
                  className="text-[10px] text-white/40 hover:text-[#D6001C] flex items-center gap-1 transition-colors uppercase tracking-wider"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              </div>

              {/* Search Query */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 mb-2">Search Catalog</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search product, SKU..."
                    value={filterState.searchQuery}
                    onChange={(e) => setFilterState((prev) => ({ ...prev, searchQuery: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D6001C]"
                  />
                  <Search className="w-4 h-4 text-white/40 absolute left-3 top-2.5" />
                </div>
              </div>

              {/* Vehicle Fitment Switch */}
              {activeVehicle && (
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-white">Garage Fitment Only</p>
                    <p className="text-[10px] text-white/40">Hide incompatible parts</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={filterState.filterByVehicle}
                    onChange={(e) => setFilterState((prev) => ({ ...prev, filterByVehicle: e.target.checked }))}
                    className="w-4 h-4 accent-[#D6001C] rounded cursor-pointer"
                  />
                </div>
              )}

              {/* Category Filter */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 mb-2">Category</label>
                <select
                  value={filterState.category}
                  onChange={(e) => setFilterState((prev) => ({ ...prev, category: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D6001C] cursor-pointer"
                >
                  <option value="all" className="bg-[#151515]">All Categories</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id} className="bg-[#151515]">
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Brand Filter */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 mb-2">Manufacturer / Brand</label>
                <select
                  value={filterState.brand}
                  onChange={(e) => setFilterState((prev) => ({ ...prev, brand: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D6001C] cursor-pointer"
                >
                  <option value="all" className="bg-[#151515]">All Brands</option>
                  {BRANDS.map((b) => (
                    <option key={b.id} value={b.name} className="bg-[#151515]">
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range Slider */}
              <div>
                <div className="flex justify-between text-xs font-bold text-white/50 mb-2">
                  <span className="text-[10px] uppercase tracking-[0.2em]">Max Price</span>
                  <span className="text-[#D6001C] font-mono">{formatPrice(filterState.maxPrice)}</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="15000"
                  step="250"
                  value={filterState.maxPrice}
                  onChange={(e) => setFilterState((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))}
                  className="w-full accent-[#D6001C] cursor-pointer"
                />
              </div>

              {/* Toggles */}
              <div className="space-y-2 pt-2 border-t border-white/10 text-xs">
                <label className="flex items-center gap-2 text-white/70 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filterState.inStockOnly}
                    onChange={(e) => setFilterState((prev) => ({ ...prev, inStockOnly: e.target.checked }))}
                    className="w-4 h-4 accent-[#D6001C] rounded"
                  />
                  <span>In Stock Only</span>
                </label>

                <label className="flex items-center gap-2 text-white/70 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filterState.onSaleOnly}
                    onChange={(e) => setFilterState((prev) => ({ ...prev, onSaleOnly: e.target.checked }))}
                    className="w-4 h-4 accent-[#D6001C] rounded"
                  />
                  <span>Special Clearance / On Sale</span>
                </label>
              </div>

            </div>
          </div>

          {/* Main Products Grid Column */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Controls Bar */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              
              <p className="text-xs text-white/50">
                Showing <strong className="text-white font-mono">{sortedProducts.length}</strong> of{' '}
                <span className="text-white/40 font-mono">{products.length}</span> accessories
              </p>

              <div className="flex items-center gap-4">
                
                {/* Sort By */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-white/50 font-bold uppercase tracking-[0.2em]">Sort:</span>
                  <select
                    value={filterState.sortBy}
                    onChange={(e) => setFilterState((prev) => ({ ...prev, sortBy: e.target.value as any }))}
                    className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#D6001C] cursor-pointer"
                  >
                    <option value="featured" className="bg-[#151515]">Featured First</option>
                    <option value="price-asc" className="bg-[#151515]">Price: Low to High</option>
                    <option value="price-desc" className="bg-[#151515]">Price: High to Low</option>
                    <option value="rating" className="bg-[#151515]">Highest Rating</option>
                    <option value="newest" className="bg-[#151515]">Newest Arrivals</option>
                  </select>
                </div>

                {/* View Mode Toggle */}
                <div className="flex items-center gap-1 bg-white/5 p-1 border border-white/10 rounded-lg">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 rounded-sm transition-colors ${viewMode === 'grid' ? 'bg-[#D6001C] text-white' : 'text-white/40'}`}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-1.5 rounded-sm transition-colors ${viewMode === 'list' ? 'bg-[#D6001C] text-white' : 'text-white/40'}`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>

            {/* Product List */}
            {sortedProducts.length > 0 ? (
              <div
                className={`grid gap-6 ${
                  viewMode === 'grid'
                    ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
                    : 'grid-cols-1'
                }`}
              >
                {sortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center text-white/50 space-y-4">
                <Search className="w-12 h-12 text-white/20 mx-auto" />
                <h3 className="text-lg font-bold text-white">No Accessories Found</h3>
                <p className="text-xs text-white/50 max-w-md mx-auto">
                  No products matched your active filters or vehicle selection. Try clearing filters or selecting another category.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-2.5 bg-[#D6001C] hover:bg-[#B30018] text-white text-xs font-bold uppercase tracking-[0.2em] rounded-sm transition-colors shadow-lg"
                >
                  Reset Catalog Filters
                </button>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
