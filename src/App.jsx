import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Header from './components/Header';
import Footer from './components/Footer';
import ModalsAndWidgets from './components/ModalsAndWidgets';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CheckoutPage from './pages/CheckoutPage';
import AdminPage from './pages/AdminPage';
import { GiftsPage, BulkPage, OriginPage, TastingSetPage } from './pages/SecondaryPages';
import { VettingPage, HarvestsPage, CartPage, GenericInfoPage } from './pages/TrustAndInfoPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-bg text-ink">
          <Header />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/gifts" element={<GiftsPage />} />
              <Route path="/bulk-sidr-honey" element={<BulkPage />} />
              <Route path="/origin" element={<OriginPage />} />
              <Route path="/tasting-set" element={<TastingSetPage />} />
              <Route path="/products/:slug" element={<ProductDetailPage />} />
              <Route path="/how-we-vet-our-honey" element={<VettingPage />} />
              <Route path="/harvests" element={<HarvestsPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/payment" element={<CheckoutPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/account" element={<GenericInfoPage title="Account" subtitle="Sign in to view your orders and subscriptions." />} />
              <Route path="/faq" element={<GenericInfoPage title="FAQ" />} />
              <Route path="/contact" element={<GenericInfoPage title="Contact Us" subtitle="hello@wadigoldhoney.com · (800) 555-0194 · Austin, TX" />} />
              <Route path="/research" element={<GenericInfoPage title="The Research" subtitle="Studies on Ziziphus spina-christi and raw Yemeni Sidr honey." />} />
              <Route path="/blog" element={<GenericInfoPage title="Journal" subtitle="Stories from Wadi Doan, Marib, and Haraz." />} />
              <Route path="/blog/:slug" element={<GenericInfoPage />} />
              <Route path="/policies/:type" element={<GenericInfoPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </div>
          <Footer />
          <ModalsAndWidgets />
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
}
