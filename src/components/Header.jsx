import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Globe, ChevronDown, Search, ShoppingBag, PackageSearch } from 'lucide-react';
import { LANGUAGES, CURRENCIES } from '../data/siteData';
import { useStore } from '../context/StoreContext';

export default function Header() {
  const {
    language,
    setLanguage,
    currency,
    setCurrency,
    cartCount,
    setIsCartOpen,
    setIsSearchOpen,
    activeNavLinks,
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-bg/95 backdrop-blur-md border-b border-rule">
      <div className="container-site grid grid-cols-[1fr_auto_1fr] items-center h-20 md:h-24 gap-3">
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-2 -ml-2 text-ink-dark hover:text-primary cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-6 lg:gap-7">
            {activeNavLinks.map((item) => (
              <NavLink
                key={item.id || item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `label py-1 border-b-[1.5px] transition-colors whitespace-nowrap ${
                    isActive
                      ? 'border-primary text-primary'
                      : 'border-transparent text-ink hover:text-ink-dark'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <Link
          to="/"
          className="flex items-center justify-center shrink-0 py-1"
          aria-label="Wadi Gold Home"
        >
          <img
            src="/images/wadi-logo.png"
            alt="Wadi Gold — Raw Yemeni Honey"
            className="h-14 md:h-[72px] w-auto object-contain"
          />
        </Link>

        <div className="flex items-center justify-end gap-2 sm:gap-3">
          <div className="relative hidden sm:block">
            <select
              aria-label="Select language"
              value={language.code}
              onChange={(e) => {
                const found = LANGUAGES.find((l) => l.code === e.target.value);
                if (found) setLanguage(found);
              }}
              className="appearance-none bg-bg-accent border border-rule rounded-control pl-2.5 pr-6 py-1.5 text-xs font-medium tracking-wider text-ink-dark cursor-pointer hover:border-primary focus:outline-none focus:border-primary"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.code}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-ink-light pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2" />
          </div>

          <div className="relative hidden lg:flex items-center">
            <Globe className="w-3.5 h-3.5 text-ink-light pointer-events-none absolute left-2.5" />
            <select
              aria-label="Select country and currency"
              value={currency.code}
              onChange={(e) => {
                const found = CURRENCIES.find((c) => c.code === e.target.value);
                if (found) setCurrency(found);
              }}
              className="appearance-none bg-bg-accent border border-rule rounded-control pl-7 pr-6 py-1.5 text-xs font-medium tracking-wider text-ink-dark cursor-pointer hover:border-primary focus:outline-none focus:border-primary"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} · {c.currency}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-ink-light pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2" />
          </div>

          <Link
            to="/track-order"
            title="Track Order"
            className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-control border border-honey/40 text-[11px] font-medium text-honey hover:bg-honey-wash transition-colors whitespace-nowrap"
          >
            <PackageSearch className="w-3.5 h-3.5" />
            <span>Track</span>
          </Link>

          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="p-2 text-ink-dark hover:text-primary transition-colors cursor-pointer"
            aria-label="Search this site"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-ink-dark hover:text-primary transition-colors cursor-pointer"
            aria-label="Open cart"
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.75} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-inverse-bg-accent text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-rule bg-bg-accent px-5 py-4 space-y-3">
          <nav className="flex flex-col space-y-2.5">
            {activeNavLinks.map((item) => (
              <NavLink
                key={item.id || item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `label py-1.5 ${isActive ? 'text-primary' : 'text-ink-dark'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/track-order"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `label py-1.5 ${isActive ? 'text-primary' : 'text-honey'}`
              }
            >
              Track Order
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
