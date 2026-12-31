import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ChevronDown } from 'lucide-react';
import { FOOTER_COLUMNS, LANGUAGES, CURRENCIES } from '../data/siteData';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const { language, setLanguage, currency, setCurrency } = useStore();

  return (
    <footer className="on-dark pt-12 pb-8 text-sm border-t border-rule">
      <div className="container-site">
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-8 md:gap-10 pb-10 border-b border-rule">
          <div className="space-y-3">
            <h3 className="font-heading text-xl text-honey tracking-wide">Wadi Gold</h3>
            <p className="text-inverse-ink-light leading-relaxed max-w-sm">
              Single-valley raw Sidr honey from Wadi Doan, Marib, and Haraz. Independently lab-verified
              and dispatched fresh from our climate-controlled Austin, Texas warehouse.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <div className="hidden md:block">
                <p className="label text-honey/90 mb-4">{col.title}</p>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-inverse-ink-light hover:text-honey transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <details className="md:hidden border-b border-rule pb-3 group">
                <summary className="flex items-center justify-between cursor-pointer list-none label text-white">
                  <span>{col.title}</span>
                  <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
                </summary>
                <ul className="mt-3 space-y-2">
                  {col.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-inverse-ink-light hover:text-honey transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </div>
          ))}
        </div>

        <div className="pt-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6 text-xs text-inverse-ink-light">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>© 2026 Wadi Gold Honey LLC · Austin, TX</span>
              <span>·</span>
              <a href="mailto:hello@wadigoldhoney.com" className="hover:text-honey underline underline-offset-2">
                hello@wadigoldhoney.com
              </a>
              <span>·</span>
              <a href="tel:+18005550194" className="hover:text-honey">
                (800) 555-0194
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-2.5 py-0.5 rounded-full bg-[#003087]/30 border border-[#0070ba]/50 text-[#7cc4ff] font-medium">
                PayPal Only Accepted
              </span>
              <Link
                to="/how-we-vet-our-honey#only"
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-rule text-[11px] text-white/90 hover:border-honey/60"
              >
                <span>Direct from Austin, TX</span>
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-inverse-ink-light">Ship to:</span>
              <select
                aria-label="Footer country currency"
                value={currency.code}
                onChange={(e) => {
                  const found = CURRENCIES.find((c) => c.code === e.target.value);
                  if (found) setCurrency(found);
                }}
                className="bg-inverse-bg border border-rule rounded-control px-2.5 py-1.5 text-xs text-white cursor-pointer"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.country} {c.currency}
                  </option>
                ))}
              </select>
              <select
                aria-label="Footer language"
                value={language.code}
                onChange={(e) => {
                  const found = LANGUAGES.find((l) => l.code === e.target.value);
                  if (found) setLanguage(found);
                }}
                className="bg-inverse-bg border border-rule rounded-control px-2.5 py-1.5 text-xs text-white cursor-pointer"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-control border border-rule bg-inverse-bg/60">
              <div className="flex items-center gap-0.5 text-honey">
                <span className="font-medium text-white mr-1">4.9</span>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-honey text-honey" />
                ))}
              </div>
              <span className="text-[10px] tracking-wider uppercase text-inverse-ink-light">
                787 US Customer Reviews
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
