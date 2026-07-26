import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Product,
  CartItem,
  Vehicle,
  Coupon,
  Order,
  UserProfile,
  CurrencyCode,
  CurrencyRate,
  FilterState,
  AdminActivityLog,
  OrderStatus,
  ProductReview,
  ShippingAddress
} from '../types';
import {
  PRODUCTS as INITIAL_PRODUCTS,
  INITIAL_COUPONS,
  INITIAL_ORDERS,
  INITIAL_VEHICLES
} from '../data/initialData';

const CURRENCY_RATES: Record<CurrencyCode, CurrencyRate> = {
  USD: { code: 'USD', symbol: '$', rate: 1.0 },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92 },
  GBP: { code: 'GBP', symbol: '£', rate: 0.78 }
};

const DEFAULT_FILTER_STATE: FilterState = {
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
};

interface ShopContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  compareList: string[];
  activeVehicle: Vehicle | null;
  currency: CurrencyCode;
  currencyRate: CurrencyRate;
  appliedCoupon: Coupon | null;
  coupons: Coupon[];
  user: UserProfile | null;
  orders: Order[];
  adminLogs: AdminActivityLog[];
  activePage: string;
  selectedProductId: string | null;
  selectedOrderId: string | null;
  filterState: FilterState;
  
  // UI Drawers & Modals
  searchDrawerOpen: boolean;
  cartDrawerOpen: boolean;
  compareDrawerOpen: boolean;
  wishlistDrawerOpen: boolean;
  quickViewProduct: Product | null;
  notificationToast: { message: string; type: 'success' | 'info' | 'error' } | null;
  invoiceModalOrder: Order | null;

  // Setters & Actions
  setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
  addToCart: (product: Product, quantity?: number, selectedFitment?: Vehicle) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  toggleCompare: (productId: string) => void;
  setActiveVehicle: (vehicle: Vehicle | null) => void;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (usdPrice: number) => string;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  placeOrder: (shipping: ShippingAddress, paymentMethod: Order['paymentMethod']) => Order;
  loginUser: (email: string, password: string) => { success: boolean; message: string };
  logoutUser: () => void;
  updateOrderStatus: (orderId: string, status: OrderStatus, trackingNo?: string, carrier?: string) => void;
  
  // Admin Operations
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  addCoupon: (coupon: Coupon) => void;
  addReview: (productId: string, review: Omit<ProductReview, 'id' | 'date' | 'helpfulCount'>) => void;
  
  // Utility Modals & Navigation
  showNotification: (message: string, type?: 'success' | 'info' | 'error') => void;
  setSearchDrawerOpen: (open: boolean) => void;
  setCartDrawerOpen: (open: boolean) => void;
  setCompareDrawerOpen: (open: boolean) => void;
  setWishlistDrawerOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  setInvoiceModalOrder: (order: Order | null) => void;
  navigateTo: (page: string, paramId?: string) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Persistence via localStorage
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('autodecor_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('autodecor_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('autodecor_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [compareList, setCompareList] = useState<string[]>(() => {
    const saved = localStorage.getItem('autodecor_compare');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeVehicle, setActiveVehicleState] = useState<Vehicle | null>(() => {
    const saved = localStorage.getItem('autodecor_vehicle');
    return saved ? JSON.parse(saved) : INITIAL_VEHICLES[0]; // Default to Porsche 911 GT3 RS
  });

  const [currency, setCurrencyState] = useState<CurrencyCode>('USD');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [coupons, setCoupons] = useState<Coupon[]>(INITIAL_COUPONS);
  
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('autodecor_user');
    return saved ? JSON.parse(saved) : {
      id: 'usr-1',
      name: 'Alexander Vance',
      email: 'alexander@autodecor.com',
      role: 'User',
      savedVehicles: INITIAL_VEHICLES.slice(0, 2),
      savedAddresses: [
        {
          fullName: 'Alexander Vance',
          email: 'alexander@autodecor.com',
          phone: '+1 (555) 012-3456',
          addressLine1: '100 Wilshire Boulevard Suite 1800',
          city: 'Santa Monica',
          state: 'CA',
          postalCode: '90401',
          country: 'United States'
        }
      ]
    };
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('autodecor_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [adminLogs, setAdminLogs] = useState<AdminActivityLog[]>([
    {
      id: 'log-1',
      timestamp: new Date().toISOString(),
      adminName: 'System Admin',
      action: 'System Boot',
      details: 'AutoDecor Hub initialized with 8 luxury catalog products',
      type: 'system'
    }
  ]);

  const [activePage, setActivePage] = useState<string>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [filterState, setFilterState] = useState<FilterState>(DEFAULT_FILTER_STATE);

  // UI state
  const [searchDrawerOpen, setSearchDrawerOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [compareDrawerOpen, setCompareDrawerOpen] = useState(false);
  const [wishlistDrawerOpen, setWishlistDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [notificationToast, setNotificationToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);
  const [invoiceModalOrder, setInvoiceModalOrder] = useState<Order | null>(null);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('autodecor_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('autodecor_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('autodecor_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('autodecor_compare', JSON.stringify(compareList));
  }, [compareList]);

  useEffect(() => {
    localStorage.setItem('autodecor_vehicle', JSON.stringify(activeVehicle));
  }, [activeVehicle]);

  useEffect(() => {
    localStorage.setItem('autodecor_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('autodecor_user', JSON.stringify(user));
  }, [user]);

  const showNotification = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setNotificationToast({ message, type });
    setTimeout(() => {
      setNotificationToast(null);
    }, 4000);
  };

  const navigateTo = (page: string, paramId?: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActivePage(page);
    if (page === 'product-detail' && paramId) {
      setSelectedProductId(paramId);
    }
    if (page === 'order-success' && paramId) {
      setSelectedOrderId(paramId);
    }
  };

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
    showNotification(`Currency switched to ${code} (${CURRENCY_RATES[code].symbol})`, 'info');
  };

  const formatPrice = (usdPrice: number): string => {
    const rateObj = CURRENCY_RATES[currency];
    const converted = usdPrice * rateObj.rate;
    return `${rateObj.symbol}${converted.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
  };

  const setActiveVehicle = (vehicle: Vehicle | null) => {
    setActiveVehicleState(vehicle);
    if (vehicle) {
      showNotification(`Vehicle set to ${vehicle.year} ${vehicle.make} ${vehicle.model}`, 'success');
    } else {
      showNotification('Vehicle cleared from garage', 'info');
    }
  };

  const addToCart = (product: Product, quantity: number = 1, selectedFitment?: Vehicle) => {
    const fitmentToUse = selectedFitment || activeVehicle || product.compatibleVehicles[0];
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity, selectedFitment: fitmentToUse }
            : item
        );
      }
      return [...prev, { product, quantity, selectedFitment: fitmentToUse }];
    });
    showNotification(`Added ${quantity}x "${product.name}" to cart`, 'success');
    setCartDrawerOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showNotification('Item removed from shopping cart', 'info');
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        showNotification('Removed item from Wishlist', 'info');
        return prev.filter((id) => id !== productId);
      } else {
        showNotification('Saved item to Wishlist', 'success');
        return [...prev, productId];
      }
    });
  };

  const toggleCompare = (productId: string) => {
    setCompareList((prev) => {
      if (prev.includes(productId)) {
        showNotification('Removed item from Comparison List', 'info');
        return prev.filter((id) => id !== productId);
      } else {
        if (prev.length >= 4) {
          showNotification('Maximum 4 products allowed for comparison', 'error');
          return prev;
        }
        showNotification('Added item to Comparison List', 'success');
        setCompareDrawerOpen(true);
        return [...prev, productId];
      }
    });
  };

  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    const found = coupons.find((c) => c.code === cleanCode);
    if (!found) {
      return { success: false, message: 'Invalid promo or coupon code.' };
    }

    const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    if (found.minSpend && subtotal < found.minSpend) {
      return {
        success: false,
        message: `Minimum order spend of ${formatPrice(found.minSpend)} required for code ${found.code}.`
      };
    }

    setAppliedCoupon(found);
    showNotification(`Promo code ${found.code} applied successfully!`, 'success');
    return { success: true, message: `Promo code ${found.code} applied!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showNotification('Coupon removed', 'info');
  };

  const placeOrder = (shipping: ShippingAddress, paymentMethod: Order['paymentMethod']): Order => {
    const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    let discount = 0;
    if (appliedCoupon) {
      if (appliedCoupon.discountType === 'percentage') {
        discount = (subtotal * appliedCoupon.discountValue) / 100;
      } else {
        discount = appliedCoupon.discountValue;
      }
    }

    const shippingFee = subtotal > 1500 ? 0 : 150; // Free VIP Express shipping over $1500
    const tax = (subtotal - discount) * 0.08; // 8% estimated tax
    const total = subtotal - discount + shippingFee + tax;

    const orderNumber = `ADH-${Math.floor(10000 + Math.random() * 90000)}`;
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber,
      createdAt: new Date().toISOString(),
      customerName: shipping.fullName,
      customerEmail: shipping.email,
      customerPhone: shipping.phone,
      shippingAddress: shipping,
      items: cart.map((item) => ({
        id: `item-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        productId: item.product.id,
        productName: item.product.name,
        productImage: item.product.images[0],
        sku: item.product.sku,
        quantity: item.quantity,
        unitPrice: item.product.price,
        totalPrice: item.product.price * item.quantity,
        fittedVehicle: item.selectedFitment
          ? `${item.selectedFitment.year} ${item.selectedFitment.make} ${item.selectedFitment.model}`
          : undefined
      })),
      subtotal,
      discount,
      couponCode: appliedCoupon?.code,
      shippingFee,
      tax,
      total,
      paymentMethod,
      paymentStatus: 'Paid',
      orderStatus: 'Processing',
      trackingNumber: `FDX-${Math.floor(100000000 + Math.random() * 900000000)}`,
      carrier: 'FedEx Custom Critical Air',
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      trackingSteps: [
        {
          status: 'Pending',
          date: new Date().toISOString().replace('T', ' ').substring(0, 16),
          location: 'Online Storefront',
          description: 'Payment authorized & order placed',
          completed: true
        },
        {
          status: 'Processing',
          date: new Date().toISOString().replace('T', ' ').substring(0, 16),
          location: 'AutoDecor Fulfillment Warehouse',
          description: 'Items allocated & undergoing quality assurance inspection',
          completed: true
        },
        {
          status: 'Quality Inspection',
          date: 'Scheduled',
          location: 'QC Lab',
          description: 'Fitment and finish verification',
          completed: false
        },
        {
          status: 'Shipped',
          date: 'Scheduled',
          location: 'LAX Air Cargo Logistics',
          description: 'Handed to FedEx Custom Critical',
          completed: false
        }
      ]
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    
    // Log admin action
    setAdminLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        timestamp: new Date().toISOString(),
        adminName: 'Automated Checkout',
        action: 'New Order Received',
        details: `Order #${newOrder.orderNumber} placed for ${formatPrice(newOrder.total)} by ${newOrder.customerName}`,
        type: 'order'
      },
      ...prev
    ]);

    return newOrder;
  };

  const loginUser = (email: string, password: string) => {
    if (email.toLowerCase() === 'admin@autodecor.com' && password === 'admin123') {
      const adminUser: UserProfile = {
        id: 'usr-admin',
        name: 'Executive Admin',
        email: 'admin@autodecor.com',
        role: 'Admin',
        savedVehicles: INITIAL_VEHICLES.slice(0, 3),
        savedAddresses: []
      };
      setUser(adminUser);
      showNotification('Welcome back, Executive Admin!', 'success');
      navigateTo('admin');
      return { success: true, message: 'Logged in as Admin' };
    } else {
      const normalUser: UserProfile = {
        id: `usr-${Date.now()}`,
        name: email.split('@')[0].toUpperCase(),
        email,
        role: 'User',
        savedVehicles: INITIAL_VEHICLES.slice(0, 1),
        savedAddresses: []
      };
      setUser(normalUser);
      showNotification(`Logged in as ${normalUser.name}`, 'success');
      navigateTo('dashboard');
      return { success: true, message: 'Logged in successfully' };
    }
  };

  const logoutUser = () => {
    setUser(null);
    showNotification('Logged out successfully', 'info');
    navigateTo('home');
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus, trackingNo?: string, carrier?: string) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          const updatedSteps = ord.trackingSteps.map((step) => {
            if (step.status === status) {
              return { ...step, completed: true, date: new Date().toISOString().replace('T', ' ').substring(0, 16) };
            }
            return step;
          });
          return {
            ...ord,
            orderStatus: status,
            trackingNumber: trackingNo || ord.trackingNumber,
            carrier: carrier || ord.carrier,
            trackingSteps: updatedSteps
          };
        }
        return ord;
      })
    );

    setAdminLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        timestamp: new Date().toISOString(),
        adminName: user?.name || 'Admin',
        action: 'Order Status Updated',
        details: `Order #${orderId} set to status: ${status}`,
        type: 'order'
      },
      ...prev
    ]);

    showNotification(`Order status updated to ${status}`, 'success');
  };

  const addProduct = (newProd: Omit<Product, 'id'>) => {
    const created: Product = {
      ...newProd,
      id: `prod-${Date.now()}`
    };
    setProducts((prev) => [created, ...prev]);
    
    setAdminLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        timestamp: new Date().toISOString(),
        adminName: user?.name || 'Admin',
        action: 'New Product Added',
        details: `Created accessory "${created.name}" (SKU: ${created.sku})`,
        type: 'product'
      },
      ...prev
    ]);

    showNotification(`Product "${created.name}" created successfully!`, 'success');
  };

  const updateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    showNotification(`Updated product "${updated.name}"`, 'success');
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    showNotification('Product deleted from store', 'info');
  };

  const addCoupon = (newCoupon: Coupon) => {
    setCoupons((prev) => [newCoupon, ...prev]);
    showNotification(`New Coupon Code ${newCoupon.code} created!`, 'success');
  };

  const addReview = (productId: string, reviewData: Omit<ProductReview, 'id' | 'date' | 'helpfulCount'>) => {
    const newReview: ProductReview = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      helpfulCount: 0
    };

    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const updatedReviews = [newReview, ...p.reviews];
          const newAvg = Number(
            (updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length).toFixed(2)
          );
          return {
            ...p,
            reviews: updatedReviews,
            rating: newAvg,
            reviewCount: updatedReviews.length
          };
        }
        return p;
      })
    );

    showNotification('Thank you! Your verified product review has been submitted.', 'success');
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        cart,
        wishlist,
        compareList,
        activeVehicle,
        currency,
        currencyRate: CURRENCY_RATES[currency],
        appliedCoupon,
        coupons,
        user,
        orders,
        adminLogs,
        activePage,
        selectedProductId,
        selectedOrderId,
        filterState,
        searchDrawerOpen,
        cartDrawerOpen,
        compareDrawerOpen,
        wishlistDrawerOpen,
        quickViewProduct,
        notificationToast,
        invoiceModalOrder,
        setFilterState,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        toggleCompare,
        setActiveVehicle,
        setCurrency,
        formatPrice,
        applyCoupon,
        removeCoupon,
        placeOrder,
        loginUser,
        logoutUser,
        updateOrderStatus,
        addProduct,
        updateProduct,
        deleteProduct,
        addCoupon,
        addReview,
        showNotification,
        setSearchDrawerOpen,
        setCartDrawerOpen,
        setCompareDrawerOpen,
        setWishlistDrawerOpen,
        setQuickViewProduct,
        setInvoiceModalOrder,
        navigateTo
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
