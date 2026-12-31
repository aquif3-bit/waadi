import React, { createContext, useContext, useState, useEffect } from 'react';
import { CURRENCIES, LANGUAGES, NAV_LINKS, PRODUCTS } from '../data/siteData';

const StoreContext = createContext(null);

const STORAGE_KEY = 'wadi_gold_store_config_v2';
const SYNC_CHANNEL = 'wadi_gold_live_sync';

const DEFAULT_CONFIG = {
  siteEnabled: true,
  navLinks: NAV_LINKS.map((l, idx) => ({ id: `nav-${idx}`, ...l, enabled: true })),
  products: PRODUCTS.map((p) => ({ ...p, enabled: true })),
  paypalEmail: 'billing@goldenhiveaustin.com',
  paypalMeUrl: 'https://www.paypal.com/paypalme/goldenhiveaustin',
  adminUsername: 'admin',
  adminPassword: 'password',
};

function loadSavedConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw);
    return {
      siteEnabled: parsed.siteEnabled !== false,
      navLinks: Array.isArray(parsed.navLinks) ? parsed.navLinks : DEFAULT_CONFIG.navLinks,
      products: Array.isArray(parsed.products) ? parsed.products : DEFAULT_CONFIG.products,
      paypalEmail: parsed.paypalEmail || DEFAULT_CONFIG.paypalEmail,
      paypalMeUrl: parsed.paypalMeUrl || DEFAULT_CONFIG.paypalMeUrl,
      adminUsername: parsed.adminUsername || DEFAULT_CONFIG.adminUsername,
      adminPassword: parsed.adminPassword || DEFAULT_CONFIG.adminPassword,
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function StoreProvider({ children }) {
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [currency, setCurrency] = useState(CURRENCIES[0]);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [videoModal, setVideoModal] = useState(null);
  const [showNewsletterPopup, setShowNewsletterPopup] = useState(false);
  const [popupDismissed, setPopupDismissed] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const [siteConfig, setSiteConfig] = useState(loadSavedConfig);

  // Sync across tabs via BroadcastChannel and storage events
  useEffect(() => {
    let bc;
    try {
      bc = new BroadcastChannel(SYNC_CHANNEL);
      bc.onmessage = (event) => {
        if (event.data) setSiteConfig(event.data);
      };
    } catch {
      // BroadcastChannel unsupported fallback
    }

    const onStorage = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setSiteConfig(JSON.parse(e.newValue));
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener('storage', onStorage);
    return () => {
      if (bc) bc.close();
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const saveSiteConfig = (nextConfig) => {
    setSiteConfig(nextConfig);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextConfig));
      const bc = new BroadcastChannel(SYNC_CHANNEL);
      bc.postMessage(nextConfig);
      bc.close();
    } catch {
      // ignore
    }
  };

  const resetSiteConfig = () => {
    saveSiteConfig(DEFAULT_CONFIG);
  };

  useEffect(() => {
    const onScroll = () => {
      if (!popupDismissed && window.scrollY > 900) {
        setShowNewsletterPopup(true);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [popupDismissed]);

  useEffect(() => {
    document.documentElement.dir = language.code === 'AR' ? 'rtl' : 'ltr';
  }, [language]);

  const formatPrice = (usdAmount) => {
    const converted = Number(usdAmount || 0) * currency.rate;
    return `${currency.symbol}${converted.toFixed(2)}`;
  };

  const addToCart = (item) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (c) => c.id === item.id && c.variantId === item.variantId && c.purchaseType === item.purchaseType
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + (item.qty || 1) };
        return next;
      }
      return [...prev, { ...item, qty: item.qty || 1 }];
    });
    setIsCartOpen(true);
  };

  const updateCartQty = (index, delta) => {
    setCart((prev) =>
      prev
        .map((item, i) => (i === index ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const activeNavLinks = siteConfig.navLinks.filter((l) => l.enabled !== false);
  const activeProducts = siteConfig.products.filter((p) => p.enabled !== false);

  return (
    <StoreContext.Provider
      value={{
        language,
        setLanguage,
        currency,
        setCurrency,
        formatPrice,
        cart,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        isCartOpen,
        setIsCartOpen,
        isSearchOpen,
        setIsSearchOpen,
        videoModal,
        setVideoModal,
        showNewsletterPopup,
        setShowNewsletterPopup,
        dismissNewsletterPopup: () => {
          setShowNewsletterPopup(false);
          setPopupDismissed(true);
        },
        isChatOpen,
        setIsChatOpen,
        siteConfig,
        saveSiteConfig,
        resetSiteConfig,
        activeNavLinks,
        activeProducts,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
