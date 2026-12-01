import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { StoreProvider, useStore } from './context/StoreContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import SearchModal from './components/SearchModal';
import CheckoutModal from './components/CheckoutModal';
import AuthModal from './components/AuthModal';
import ProductDetailModal from './components/ProductDetailModal';
import LegalModal from './components/LegalModal';

import HomePage from './pages/HomePage';
import CraftShopPage from './pages/CraftShopPage';
import DiyTutorialsPage from './pages/DiyTutorialsPage';
import CraftKitsPage from './pages/CraftKitsPage';
import WorkshopsPage from './pages/WorkshopsPage';
import AboutUsPage from './pages/AboutUsPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);
  return null;
}

function ToastBanner() {
  const { toast } = useStore();
  if (!toast) return null;
  const isError = toast.variant === 'error';
  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm">
      <div
        className={`px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 font-label-lg text-label-lg ${
          isError
            ? 'bg-error text-on-error'
            : 'bg-inverse-surface text-inverse-on-surface'
        }`}
      >
        <span className="material-symbols-outlined text-[18px]">
          {isError ? 'error' : 'check_circle'}
        </span>
        <span>{toast.message}</span>
      </div>
    </div>
  );
}

function AppShell() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body-md">
      <ScrollToTop />
      <Navbar />
      <main className="w-full pt-20 bg-surface flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/craft-shop" element={<CraftShopPage />} />
          <Route path="/diy-tutorials" element={<DiyTutorialsPage />} />
          <Route path="/craft-kits" element={<CraftKitsPage />} />
          <Route path="/workshops" element={<WorkshopsPage />} />
          <Route path="/about-us" element={<AboutUsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />

      <CartDrawer />
      <WishlistDrawer />
      <SearchModal />
      <CheckoutModal />
      <AuthModal />
      <ProductDetailModal />
      <LegalModal />
      <ToastBanner />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <StoreProvider>
          <AppShell />
        </StoreProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
