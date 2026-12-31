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
              Single-valley raw mountain honey from Wadi Doan, Marib, and Haraz. Independently lab-verified
              and shipped directly from Yemen.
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
              <a href="mailto:care@goldenhiveaustin.com" className="hover:text-honey underline underline-offset-2">
                care@goldenhiveaustin.com
              </a>
              <span>·</span>
              <a href="tel:+15124897310" className="hover:text-honey">
                (512) 489-7310
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-2.5 py-0.5 rounded-full bg-[#003087]/30 border border-[#0070ba]/50 text-[#7cc4ff] font-medium">
                PayPal Only Accepted
              </span>
              <Link
                to="/testing#only"
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-rule text-[11px] text-white/90 hover:border-honey/60"
              >
                <span>Shipped Directly from Yemen</span>
              </Link>
              <div className="flex items-center gap-2">
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="p-1.5 rounded-full border border-rule text-inverse-ink-light hover:text-honey hover:border-honey/60 transition-colors"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="p-1.5 rounded-full border border-rule text-inverse-ink-light hover:text-honey hover:border-honey/60 transition-colors"
                >
                  <svg className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </a>
                <a
                  href="https://wa.me/15124897310"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp Chat"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 text-[11px] font-medium transition-colors"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12.03 2a9.94 9.94 0 0 0-8.48 15.14L2 22l5.02-1.52A9.95 9.95 0 1 0 12.03 2zm5.77 14.12c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.26.62.88 2.15.96 2.31.08.16.13.34.03.54-.1.2-.15.34-.3.52-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.21.76-.89.96-1.19.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.36.08.13.08.75-.16 1.43z"/></svg>
                  <span>WhatsApp</span>
                </a>
              </div>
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
