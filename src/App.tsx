import React from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { SEOHead } from './components/common/SEOHead';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { NotificationToast } from './components/common/NotificationToast';
import { PdfInvoiceModal } from './components/common/PdfInvoiceModal';

// Home Section Components
import { FitmentFinderBar } from './components/home/FitmentFinderBar';
import { Hero } from './components/home/Hero';
import { FeaturedCategories } from './components/home/FeaturedCategories';
import { FeaturedProducts } from './components/home/FeaturedProducts';
import { BrandShowcase } from './components/home/BrandShowcase';
import { Testimonials } from './components/home/Testimonials';

// Shop & Product Views
import { ShopPage } from './components/shop/ShopPage';
import { ProductDetailView } from './components/shop/ProductDetailView';

// Checkout & Orders
import { CheckoutPage } from './components/checkout/CheckoutPage';
import { OrderSuccessPage } from './components/checkout/OrderSuccessPage';

// Dashboards
import { UserDashboard } from './components/dashboard/UserDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';

// Policy & Static Pages
import { AboutPage, ContactPage, PolicyPage } from './components/pages/StaticPages';

// Drawers & Overlays
import { QuickViewModal } from './components/shop/QuickViewModal';
import { CompareDrawer } from './components/shop/CompareDrawer';
import { WishlistDrawer } from './components/shop/WishlistDrawer';
import { LiveSearchOverlay } from './components/shop/LiveSearchOverlay';
import { CartDrawer } from './components/cart/CartDrawer';

const MainAppContent: React.FC = () => {
  const { currentPage } = useShop();

  return (
    <div className="bg-[#0B0B0B] text-white min-h-screen flex flex-col font-sans selection:bg-[#D6001C] selection:text-white">
      {/* Global Meta & SEO */}
      <SEOHead />

      {/* Main Header */}
      <Header />

      {/* Interactive Garage Finder Bar under Header */}
      <FitmentFinderBar />

      {/* Dynamic View Router */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            <Hero />
            <FeaturedCategories />
            <FeaturedProducts />
            <BrandShowcase />
            <Testimonials />
          </>
        )}

        {currentPage === 'shop' && <ShopPage />}
        {currentPage === 'product-detail' && <ProductDetailView />}
        {currentPage === 'checkout' && <CheckoutPage />}
        {currentPage === 'order-success' && <OrderSuccessPage />}
        {currentPage === 'dashboard' && <UserDashboard />}
        {currentPage === 'admin' && <AdminDashboard />}

        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'fitment-guarantee' && <PolicyPage type="fitment" />}
        {currentPage === 'shipping-policy' && <PolicyPage type="shipping" />}
        {currentPage === 'returns-policy' && <PolicyPage type="returns" />}
      </main>

      {/* Main Footer */}
      <Footer />

      {/* Global Drawers, Modals & Toast Overlays */}
      <NotificationToast />
      <QuickViewModal />
      <CompareDrawer />
      <WishlistDrawer />
      <LiveSearchOverlay />
      <CartDrawer />
      <PdfInvoiceModal />
    </div>
  );
};

export function App() {
  return (
    <ShopProvider>
      <MainAppContent />
    </ShopProvider>
  );
}

export default App;
