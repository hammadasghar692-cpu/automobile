import React from 'react';
import { useShop } from '../../context/ShopContext';
import { X, Scale, Trash2, ShoppingCart, CheckCircle2 } from 'lucide-react';

export const CompareDrawer: React.FC = () => {
  const {
    compareList,
    toggleCompare,
    compareDrawerOpen,
    setCompareDrawerOpen,
    products,
    addToCart,
    formatPrice
  } = useShop();

  if (!compareDrawerOpen) return null;

  const compareProducts = products.filter((p) => compareList.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="relative bg-zinc-950 border border-zinc-800 rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto p-6 text-white shadow-2xl space-y-6">
        
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-3">
            <Scale className="w-6 h-6 text-red-500" />
            <h2 className="text-xl font-bold uppercase tracking-wider">Accessory Specification Comparison</h2>
          </div>
          <button
            onClick={() => setCompareDrawerOpen(false)}
            className="p-2 text-zinc-400 hover:text-white bg-zinc-900 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {compareProducts.length === 0 ? (
          <div className="py-12 text-center text-zinc-400 space-y-2">
            <p>No products added for comparison.</p>
            <p className="text-xs">Click the scale icon on any product card to compare technical specifications side-by-side.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr>
                  <th className="p-4 bg-zinc-900 w-40 text-zinc-400 uppercase font-bold">Feature</th>
                  {compareProducts.map((p) => (
                    <th key={p.id} className="p-4 bg-zinc-900/60 min-w-[200px] border-l border-zinc-800">
                      <div className="relative space-y-2">
                        <button
                          onClick={() => toggleCompare(p.id)}
                          className="absolute -top-2 -right-2 p-1 text-zinc-500 hover:text-red-400"
                        >
                          <X className="w-4 h-4" />
                        </button>
                        <img src={p.images[0]} alt={p.name} referrerPolicy="no-referrer" className="w-20 h-16 object-cover rounded-lg" />
                        <p className="font-bold text-white leading-snug">{p.name}</p>
                        <p className="text-red-500 font-mono font-bold text-sm">{formatPrice(p.price)}</p>
                        <button
                          onClick={() => addToCart(p, 1)}
                          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-1.5 rounded-lg uppercase flex items-center justify-center gap-1"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" /> Add
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 text-zinc-300">
                <tr>
                  <td className="p-4 font-bold uppercase text-zinc-500 bg-zinc-900">Brand</td>
                  {compareProducts.map((p) => (
                    <td key={p.id} className="p-4 border-l border-zinc-800 font-semibold">{p.brand}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-bold uppercase text-zinc-500 bg-zinc-900">SKU</td>
                  {compareProducts.map((p) => (
                    <td key={p.id} className="p-4 border-l border-zinc-800 font-mono">{p.sku}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-bold uppercase text-zinc-500 bg-zinc-900">Material</td>
                  {compareProducts.map((p) => (
                    <td key={p.id} className="p-4 border-l border-zinc-800">{p.material}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-bold uppercase text-zinc-500 bg-zinc-900">Installation</td>
                  {compareProducts.map((p) => (
                    <td key={p.id} className="p-4 border-l border-zinc-800">{p.installationDifficulty}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-bold uppercase text-zinc-500 bg-zinc-900">Warranty</td>
                  {compareProducts.map((p) => (
                    <td key={p.id} className="p-4 border-l border-zinc-800">{p.warranty}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
};
