import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { StoreProvider, useStore } from './context/StoreContext';
import Header from './components/Header';
import Footer from './components/Footer';
import ModalsAndWidgets from './components/ModalsAndWidgets';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CheckoutPage from './pages/CheckoutPage';
import AdminPage from './pages/AdminPage';
import { GiftsPage, BulkPage, OriginPage, TastingSetPage } from './pages/SecondaryPages';
import { VettingPage, HarvestsPage, CartPage, TrackOrderPage, GenericInfoPage } from './pages/TrustAndInfoPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function SiteUnavailableError() {
  useEffect(() => {
    document.title = window.location.hostname || 'Site not found';
  }, []);
  return (
    <div className="min-h-screen bg-[#ffffff] text-[#5f6368] flex items-center justify-center px-6 font-sans">
      <div className="max-w-lg w-full space-y-5">
        <div className="w-12 h-14 border-2 border-[#5f6368]/60 rounded-sm flex items-center justify-center text-2xl text-[#5f6368]">
          !
        </div>
        <h1 className="text-2xl font-normal text-[#202124]">This site can&rsquo;t be reached</h1>
        <p className="text-sm text-[#5f6368]">
          <strong>{window.location.hostname}</strong>&rsquo;s server IP address could not be found.
        </p>
        <div className="text-xs text-[#5f6368] space-y-1">
          <p>Try:</p>
          <ul className="list-disc pl-5 space-y-0.5">
            <li>Checking the connection</li>
            <li>Checking the proxy, firewall, and DNS configuration</li>
          </ul>
        </div>
        <p className="text-xs font-mono text-[#5f6368] pt-2">ERR_NAME_NOT_RESOLVED</p>
      </div>
    </div>
  );
}

function AppShell() {
  const { siteConfig } = useStore();
  const location = useLocation();

  if (siteConfig.siteEnabled === false && location.pathname !== '/admin') {
    return <SiteUnavailableError />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-bg text-ink">
      <Header />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/gifts" element={<GiftsPage />} />
          <Route path="/wholesale" element={<BulkPage />} />
          <Route path="/origin" element={<OriginPage />} />
          <Route path="/flight" element={<TastingSetPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/testing" element={<VettingPage />} />
          <Route path="/records" element={<HarvestsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/payment" element={<CheckoutPage />} />
          <Route path="/track-order" element={<TrackOrderPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/account" element={<GenericInfoPage title="Account" subtitle="Sign in to view your orders and subscriptions." />} />
          <Route path="/faq" element={<GenericInfoPage title="FAQ" />} />
          <Route path="/contact" element={<GenericInfoPage title="Contact Us" subtitle="care@goldenhiveaustin.com · (512) 489-7310 · Austin, TX" />} />
          <Route path="/research" element={<GenericInfoPage title="The Research" subtitle="Studies on raw Yemeni mountain honey." />} />
          <Route path="/blog" element={<GenericInfoPage title="Journal" subtitle="Stories from Wadi Doan, Marib, and Haraz." />} />
          <Route path="/blog/:slug" element={<GenericInfoPage />} />
          <Route path="/policies/:type" element={<GenericInfoPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
      <Footer />
      <ModalsAndWidgets />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppShell />
      </BrowserRouter>
    </StoreProvider>
  );
}
