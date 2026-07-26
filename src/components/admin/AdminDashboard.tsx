import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Tag,
  Star,
  Activity,
  Plus,
  Trash2,
  Edit,
  DollarSign,
  Lock,
  TrendingUp,
  AlertTriangle,
  FileText,
  X,
  CheckCircle2,
  Eye
} from 'lucide-react';
import { Product, Coupon, OrderStatus } from '../../types';

export const AdminDashboard: React.FC = () => {
  const {
    user,
    products,
    orders,
    coupons,
    adminLogs,
    loginUser,
    addProduct,
    updateProduct,
    deleteProduct,
    addCoupon,
    updateOrderStatus,
    setInvoiceModalOrder,
    navigateTo,
    formatPrice,
    showNotification
  } = useShop();

  const [adminTab, setAdminTab] = useState<'analytics' | 'products' | 'orders' | 'coupons' | 'reviews' | 'logs'>('analytics');

  // Login Protection State
  const [loginEmail, setLoginEmail] = useState('admin@autodecor.com');
  const [loginPass, setLoginPass] = useState('admin123');

  // Add Product Modal State
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [newProdName, setNewProdName] = useState('');
  const [newProdSku, setNewProdSku] = useState('');
  const [newProdBrand, setNewProdBrand] = useState('Akrapovič');
  const [newProdCategory, setNewProdCategory] = useState('performance-exhaust');
  const [newProdPrice, setNewProdPrice] = useState(2500);
  const [newProdStock, setNewProdStock] = useState(10);
  const [newProdMaterial, setNewProdMaterial] = useState('2x2 Dry Carbon Fiber');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdImage, setNewProdImage] = useState('https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1200&auto=format&fit=crop');

  // Coupon Form State
  const [showAddCouponModal, setShowAddCouponModal] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [couponValue, setCouponValue] = useState(15);
  const [couponType, setCouponType] = useState<'percentage' | 'fixed'>('percentage');

  const isAdminAuthenticated = user?.role === 'Admin';

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginUser(loginEmail, loginPass);
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName || !newProdSku) {
      showNotification('Please fill in product name and SKU.', 'error');
      return;
    }

    addProduct({
      sku: newProdSku,
      name: newProdName,
      slug: newProdName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      tagline: 'High-end custom engineered supercar accessory.',
      description: newProdDesc || 'Crafted with aerospace precision.',
      category: newProdCategory,
      brand: newProdBrand,
      price: Number(newProdPrice),
      stock: Number(newProdStock),
      rating: 5.0,
      reviewCount: 1,
      badge: 'New',
      images: [newProdImage],
      compatibleVehicles: [
        { year: 2025, make: 'Porsche', model: '911 GT3 RS' }
      ],
      material: newProdMaterial,
      finish: 'High-Gloss Clear Coat',
      installationDifficulty: 'Moderate (30-60 mins)',
      warranty: '3-Year Manufacturer Warranty',
      specifications: [{ name: 'Material', value: newProdMaterial }],
      features: ['Direct OEM bolt-on fitment'],
      reviews: [],
      questions: []
    });

    setShowAddProductModal(false);
    setNewProdName('');
    setNewProdSku('');
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode) return;
    addCoupon({
      code: couponCode.toUpperCase(),
      discountType: couponType,
      discountValue: Number(couponValue),
      description: `${couponValue}${couponType === 'percentage' ? '%' : '$'} discount code`
    });
    setShowAddCouponModal(false);
    setCouponCode('');
  };

  // If not admin, show secure login form
  if (!isAdminAuthenticated) {
    return (
      <div className="bg-zinc-950 text-white min-h-screen flex items-center justify-center p-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-red-600/20 text-red-500 rounded-xl border border-red-500/30 flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-black uppercase font-mono">ADMINISTRATOR <span className="text-red-500">PORTAL</span></h2>
            <p className="text-xs text-zinc-400">Strictly protected. Enter admin credentials to proceed.</p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4 text-xs">
            <div>
              <label className="block text-zinc-400 font-bold mb-1">Admin Email</label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-red-600"
              />
            </div>

            <div>
              <label className="block text-zinc-400 font-bold mb-1">Password</label>
              <input
                type="password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-red-600"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl uppercase tracking-wider transition-colors shadow-lg"
            >
              Authenticate Admin Session
            </button>
          </form>

          <p className="text-[10px] text-zinc-500 text-center">Default Credentials: admin@autodecor.com / admin123</p>
        </div>
      </div>
    );
  }

  // Calculate Metrics
  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0) + 1240000;
  const totalOrdersCount = orders.length + 1840;

  return (
    <div className="bg-zinc-950 text-white min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Admin Header */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xl">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 bg-red-600 text-white text-[10px] font-black uppercase rounded">SHOPIFY-GRADE ADMIN</span>
              <p className="text-xs text-emerald-400 font-mono font-bold">● Active Session Live</p>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black uppercase font-mono mt-1">
              AUTODECOR <span className="text-red-500">EXECUTIVE CONTROL</span>
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigateTo('home')}
              className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold rounded-xl uppercase"
            >
              Exit to Storefront
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-zinc-800 pb-4 overflow-x-auto text-xs font-bold uppercase tracking-wider">
          <button
            onClick={() => setAdminTab('analytics')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
              adminTab === 'analytics' ? 'bg-red-600 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <TrendingUp className="w-4 h-4" /> Analytics
          </button>

          <button
            onClick={() => setAdminTab('products')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
              adminTab === 'products' ? 'bg-red-600 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Package className="w-4 h-4" /> Product Catalog ({products.length})
          </button>

          <button
            onClick={() => setAdminTab('orders')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
              adminTab === 'orders' ? 'bg-red-600 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <ShoppingCart className="w-4 h-4" /> Orders ({orders.length})
          </button>

          <button
            onClick={() => setAdminTab('coupons')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
              adminTab === 'coupons' ? 'bg-red-600 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Tag className="w-4 h-4" /> Coupons ({coupons.length})
          </button>

          <button
            onClick={() => setAdminTab('logs')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
              adminTab === 'logs' ? 'bg-red-600 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Activity className="w-4 h-4" /> Audit Logs
          </button>
        </div>

        {/* Tab 1: Analytics */}
        {adminTab === 'analytics' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl">
                <span className="text-zinc-400 text-xs font-bold uppercase">Total Gross Sales</span>
                <p className="text-2xl sm:text-3xl font-black text-white font-mono mt-2">{formatPrice(totalRevenue)}</p>
                <p className="text-[10px] text-emerald-400 mt-1 font-bold">+18.4% vs last month</p>
              </div>

              <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl">
                <span className="text-zinc-400 text-xs font-bold uppercase">Total Orders Processed</span>
                <p className="text-2xl sm:text-3xl font-black text-white font-mono mt-2">{totalOrdersCount}</p>
                <p className="text-[10px] text-emerald-400 mt-1 font-bold">100% CAD Fitment verified</p>
              </div>

              <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl">
                <span className="text-zinc-400 text-xs font-bold uppercase">Active Supercar Clients</span>
                <p className="text-2xl sm:text-3xl font-black text-white font-mono mt-2">3,420</p>
                <p className="text-[10px] text-zinc-400 mt-1">Global collectors</p>
              </div>

              <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl">
                <span className="text-zinc-400 text-xs font-bold uppercase">Conversion Rate</span>
                <p className="text-2xl sm:text-3xl font-black text-red-500 font-mono mt-2">3.85%</p>
                <p className="text-[10px] text-emerald-400 mt-1 font-bold">+0.6% optimization</p>
              </div>

            </div>

            {/* Low Stock Alerts */}
            <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-4">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm uppercase">
                <AlertTriangle className="w-5 h-5" />
                <span>Inventory Low Stock Alerts</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                {products.filter((p) => p.stock <= 5).map((p) => (
                  <div key={p.id} className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 flex justify-between items-center">
                    <div>
                      <p className="font-bold text-white truncate max-w-[180px]">{p.name}</p>
                      <p className="text-[10px] text-zinc-500">SKU: {p.sku}</p>
                    </div>
                    <span className="px-2 py-1 bg-amber-950 text-amber-400 font-bold rounded">
                      {p.stock} left
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Products CRUD */}
        {adminTab === 'products' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white uppercase">Product Catalog Manager</h3>
              <button
                onClick={() => setShowAddProductModal(true)}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase rounded-xl flex items-center gap-2 shadow"
              >
                <Plus className="w-4 h-4" /> Add New Accessory
              </button>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-x-auto text-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800 bg-zinc-950 text-zinc-400 uppercase font-bold">
                    <th className="p-4">Item</th>
                    <th className="p-4">SKU</th>
                    <th className="p-4">Brand</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Stock</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800 text-zinc-300">
                  {products.map((p) => (
                    <tr key={p.id}>
                      <td className="p-4 flex items-center gap-3 font-bold text-white">
                        <img src={p.images[0]} alt={p.name} referrerPolicy="no-referrer" className="w-10 h-10 object-cover rounded bg-zinc-950" />
                        <span className="truncate max-w-xs">{p.name}</span>
                      </td>
                      <td className="p-4 font-mono">{p.sku}</td>
                      <td className="p-4 text-red-400 font-bold">{p.brand}</td>
                      <td className="p-4 font-mono font-bold">{formatPrice(p.price)}</td>
                      <td className="p-4 font-bold">{p.stock} units</td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => deleteProduct(p.id)}
                          className="p-2 text-zinc-500 hover:text-red-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Orders Manager */}
        {adminTab === 'orders' && (
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-white uppercase">Live Orders Dispatch Manager</h3>
            <div className="space-y-4">
              {orders.map((ord) => (
                <div key={ord.id} className="p-5 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-3 text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                    <div>
                      <p className="font-bold text-white text-sm font-mono">#{ord.orderNumber} ({ord.customerName})</p>
                      <p className="text-zinc-500 text-[10px]">{ord.customerEmail} | {ord.customerPhone}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <select
                        value={ord.orderStatus}
                        onChange={(e) => updateOrderStatus(ord.id, e.target.value as OrderStatus)}
                        className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-white font-bold cursor-pointer"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Quality Inspection">Quality Inspection</option>
                        <option value="Shipped">Shipped</option>
                        <option value="In Transit">In Transit</option>
                        <option value="Delivered">Delivered</option>
                      </select>

                      <button
                        onClick={() => setInvoiceModalOrder(ord)}
                        className="p-2 bg-red-600 text-white font-bold rounded-xl text-[10px] uppercase"
                      >
                        Print Invoice
                      </button>
                    </div>
                  </div>

                  <p className="text-zinc-400">Total: <strong className="text-white font-mono">{formatPrice(ord.total)}</strong> | Carrier: {ord.carrier}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Coupons */}
        {adminTab === 'coupons' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white uppercase">Promo & Discount Codes</h3>
              <button
                onClick={() => setShowAddCouponModal(true)}
                className="px-4 py-2 bg-red-600 text-white font-bold text-xs uppercase rounded-xl flex items-center gap-2"
              >
                <Plus className="w-4 h-4" /> Create Promo Code
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              {coupons.map((c, idx) => (
                <div key={idx} className="p-4 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-1">
                  <p className="font-mono font-bold text-red-500 text-base">{c.code}</p>
                  <p className="text-white font-bold">{c.discountValue}{c.discountType === 'percentage' ? '%' : '$'} OFF</p>
                  <p className="text-zinc-400 text-[10px]">{c.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Logs */}
        {adminTab === 'logs' && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-3 text-xs font-mono">
            <h3 className="text-sm font-bold text-white uppercase font-sans mb-4">System Audit Trail</h3>
            {adminLogs.map((log) => (
              <div key={log.id} className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 flex justify-between">
                <div>
                  <span className="text-red-400 font-bold">[{log.action}]</span> <span className="text-zinc-300">{log.details}</span>
                </div>
                <span className="text-zinc-500 text-[10px]">{log.timestamp.substring(11, 19)}</span>
              </div>
            ))}
          </div>
        )}

        {/* Add Product Modal Overlay */}
        {showAddProductModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-lg w-full p-6 text-white space-y-4">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
                <h3 className="font-bold uppercase text-sm">Add New Accessory</h3>
                <button onClick={() => setShowAddProductModal(false)}><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleCreateProduct} className="space-y-3 text-xs">
                <div>
                  <label className="block text-zinc-400 font-bold mb-1">Product Title</label>
                  <input
                    type="text"
                    required
                    value={newProdName}
                    onChange={(e) => setNewProdName(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-zinc-400 font-bold mb-1">SKU Code</label>
                    <input
                      type="text"
                      required
                      value={newProdSku}
                      onChange={(e) => setNewProdSku(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 font-bold mb-1">Price ($ USD)</label>
                    <input
                      type="number"
                      required
                      value={newProdPrice}
                      onChange={(e) => setNewProdPrice(Number(e.target.value))}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white font-mono"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-xl uppercase tracking-wider mt-2"
                >
                  Publish Product To Storefront
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Add Coupon Modal Overlay */}
        {showAddCouponModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-sm w-full p-6 text-white space-y-4">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
                <h3 className="font-bold uppercase text-sm">Create Promo Code</h3>
                <button onClick={() => setShowAddCouponModal(false)}><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleCreateCoupon} className="space-y-3 text-xs">
                <div>
                  <label className="block text-zinc-400 font-bold mb-1">Code</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. SUPERCAR25"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white font-mono uppercase"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 font-bold mb-1">Discount Percentage (%)</label>
                  <input
                    type="number"
                    value={couponValue}
                    onChange={(e) => setCouponValue(Number(e.target.value))}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-xl uppercase"
                >
                  Create Code
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
