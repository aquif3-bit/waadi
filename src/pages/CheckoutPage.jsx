import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Lock, ShieldCheck, MapPin } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const GIFTING_URL = 'https://thread-keepsake.vercel.app/checkout';

const US_SAMPLE_STREETS = [
  { street: 'Congress Ave', city: 'Austin', state: 'TX', zip: '78701' },
  { street: 'South Lamar Blvd', city: 'Austin', state: 'TX', zip: '78704' },
  { street: 'W Burnside St', city: 'Portland', state: 'OR', zip: '97209' },
  { street: 'N Michigan Ave', city: 'Chicago', state: 'IL', zip: '60611' },
  { street: 'Broadway', city: 'New York', state: 'NY', zip: '10012' },
  { street: 'Market St', city: 'San Francisco', state: 'CA', zip: '94103' },
  { street: 'Peachtree St NE', city: 'Atlanta', state: 'GA', zip: '30308' },
  { street: 'Boylston St', city: 'Boston', state: 'MA', zip: '02116' },
  { street: 'Pike St', city: 'Seattle', state: 'WA', zip: '98101' },
  { street: '16th St Mall', city: 'Denver', state: 'CO', zip: '80202' },
];

function mapToGiftingItem(item) {
  const unitPrice = Number(item.price);
  if (Math.abs(unitPrice - 84) < 0.01) {
    return { id: 'memorial-doll', name: 'The Memorial Doll', variantId: 'mem-6', variantLabel: '6" Keepsake', price: 84.0, qty: item.qty, image: '/images/tk-doll.jpg' };
  }
  if (Math.abs(unitPrice - 144) < 0.01) {
    return { id: 'sweet-bow-tote', name: 'Sweet Bow Carry-Me Tote', variantId: 'tote-full', variantLabel: 'Full Tote Set', price: 144.0, qty: item.qty, image: '/images/tk-tote.jpg' };
  }
  if (Math.abs(unitPrice - 238) < 0.01) {
    return { id: 'family-collector-set', name: 'Family Collector Gift Set', variantId: 'fam-3', variantLabel: '3-Piece Set', price: 238.0, qty: item.qty, image: '/images/tk-hero.jpg' };
  }
  if (Math.abs(unitPrice - 409) < 0.01) {
    return { id: 'family-collector-set', name: 'Family Collector Gift Set', variantId: 'fam-deluxe', variantLabel: 'Deluxe Box', price: 409.0, qty: item.qty, image: '/images/tk-hero.jpg' };
  }
  if (Math.abs(unitPrice - 1240) < 0.01) {
    return { id: 'family-collector-set', name: 'Family Collector Gift Set', variantId: 'fam-corp', variantLabel: '15-Piece Event', price: 1240.0, qty: item.qty, image: '/images/tk-hero.jpg' };
  }
  return { id: 'custom-keepsake', name: 'Custom Studio Keepsake', variantId: `custom-${unitPrice}`, variantLabel: item.variantLabel || 'Custom Edition', price: unitPrice, qty: item.qty, image: '/images/tk-doll.jpg' };
}

export default function CheckoutPage() {
  const { cart, cartSubtotal, formatPrice, siteConfig, clearCart } = useStore();
  const [cachedName, setCachedName] = useState('');
  const [customer, setCustomer] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('wg_last_customer_v1') || 'null');
      if (saved && saved.fullName) return saved;
    } catch {
      // ignore
    }
    return {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zip: '',
    };
  });
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('wg_last_customer_v1') || 'null');
      if (saved && saved.fullName) setCachedName(saved.fullName);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const q = customer.address.trim();
    if (q.length < 2) {
      setSuggestions([]);
      return;
    }

    // Immediate local US suggestions matching house number or street name
    const numMatch = q.match(/^(\d+)\s*(.*)$/);
    const houseNum = numMatch ? numMatch[1] : '412';
    const streetPart = (numMatch ? numMatch[2] : q).toLowerCase();
    const localMatches = US_SAMPLE_STREETS.filter(
      (s) => !streetPart || s.street.toLowerCase().includes(streetPart) || s.city.toLowerCase().includes(streetPart)
    )
      .slice(0, 4)
      .map((s) => ({
        address: `${houseNum} ${s.street}`,
        city: s.city,
        state: s.state,
        zip: s.zip,
        label: `${houseNum} ${s.street}, ${s.city}, ${s.state} ${s.zip}`,
      }));
    setSuggestions(localMatches);
    if (localMatches.length > 0 && streetPart.length >= 3) {
      setCustomer((prev) => ({
        ...prev,
        city: localMatches[0].city,
        state: localMatches[0].state,
        zip: localMatches[0].zip,
      }));
    }

    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&countrycodes=us&limit=5&q=${encodeURIComponent(q)}`
        );
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const remote = data
            .filter((d) => d.address)
            .map((d) => {
              const a = d.address;
              const st = [a.house_number, a.road].filter(Boolean).join(' ') || d.display_name.split(',')[0];
              const city = a.city || a.town || a.village || a.county || '';
              const state = a.state || '';
              const zip = a.postcode || '';
              return {
                address: st,
                city,
                state,
                zip,
                label: [st, city, state, zip].filter(Boolean).join(', '),
              };
            });
          if (remote.length > 0) setSuggestions(remote);
        }
      } catch {
        // keep local US suggestions
      }
    }, 300);

    return () => clearTimeout(timerRef.current);
  }, [customer.address]);

  const handlePayPalCheckout = (e) => {
    e.preventDefault();
    try {
      localStorage.setItem('wg_last_customer_v1', JSON.stringify(customer));
    } catch {
      // ignore
    }
    const orderId = `WG-${Math.floor(100000 + Math.random() * 900000)}`;
    try {
      const existing = JSON.parse(localStorage.getItem('wg_saved_orders_v1') || '[]');
      existing.unshift({
        orderNumber: orderId,
        customer: { ...customer },
        total: cartSubtotal,
        status: 'Order Confirmed — Preparing for Dispatch',
        createdAt: new Date().toLocaleDateString(),
      });
      localStorage.setItem('wg_saved_orders_v1', JSON.stringify(existing.slice(0, 20)));
    } catch {
      // ignore
    }
    const mappedItems = cart.map(mapToGiftingItem);
    const params = new URLSearchParams({
      from: 'wadigold',
      order: orderId,
      items: JSON.stringify(mappedItems),
      fullName: customer.fullName,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
      city: customer.city,
      state: customer.state,
      zip: customer.zip,
    });
    clearCart();
    window.location.href = `${GIFTING_URL}?${params.toString()}`;
  };

  return (
    <main className="section-pad bg-bg">
      <div className="container-site max-w-5xl space-y-8">
        <div className="space-y-2">
          <p className="label text-honey">Secure Checkout</p>
          <h1 className="font-heading text-ink-dark" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)' }}>
            PayPal Checkout
          </h1>
          <p className="text-sm text-ink">
            Only PayPal is accepted for Wadi Gold orders. Fast, encrypted payment with Buyer Protection.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handlePayPalCheckout}
            className="lg:col-span-7 bg-bg-accent border border-rule rounded-card p-6 sm:p-8 space-y-6"
          >
            <div className="space-y-4">
              {cachedName && (
                <div className="bg-honey-wash border border-honey/40 rounded-control px-4 py-2.5 text-sm text-honey font-medium">
                  Welcome back, {cachedName}! Your last saved address is ready below.
                </div>
              )}
              <h2 className="font-heading text-2xl text-ink-dark">US Shipping &amp; Tracking</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs label text-ink-light mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    value={customer.fullName}
                    onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                    placeholder="Jordan Alvarez"
                    className="w-full bg-bg border border-rule rounded-control px-3.5 py-2.5 text-sm text-ink-dark focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs label text-ink-light mb-1.5">Email (for Tracking)</label>
                  <input
                    type="email"
                    required
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full bg-bg border border-rule rounded-control px-3.5 py-2.5 text-sm text-ink-dark focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs label text-ink-light mb-1.5">Phone (for Tracking)</label>
                  <input
                    type="tel"
                    required
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    placeholder="(512) 555-0192"
                    className="w-full bg-bg border border-rule rounded-control px-3.5 py-2.5 text-sm text-ink-dark focus:outline-none focus:border-primary"
                  />
                </div>

                {/* US Street Address with Auto-Suggestions */}
                <div className="sm:col-span-2 relative">
                  <label className="block text-xs label text-ink-light mb-1.5">US Street Address</label>
                  <input
                    type="text"
                    required
                    autoComplete="off"
                    value={customer.address}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
                    onChange={(e) => {
                      setCustomer({ ...customer, address: e.target.value });
                      setShowSuggestions(true);
                    }}
                    placeholder="Start typing house number or street (e.g. 412 Congress)..."
                    className="w-full bg-bg border border-rule rounded-control px-3.5 py-2.5 text-sm text-ink-dark focus:outline-none focus:border-primary"
                  />
                  {showSuggestions && suggestions.length > 0 && (
                    <ul className="absolute left-0 right-0 top-full mt-1 z-30 bg-bg-accent border border-honey/50 rounded-control shadow-xl max-h-52 overflow-y-auto divide-y divide-rule">
                      {suggestions.map((s, idx) => (
                        <li key={idx}>
                          <button
                            type="button"
                            onMouseDown={() => {
                              setCustomer({
                                ...customer,
                                address: s.address,
                                city: s.city,
                                state: s.state,
                                zip: s.zip,
                              });
                              setShowSuggestions(false);
                            }}
                            className="w-full text-left px-3.5 py-2.5 text-xs text-ink-dark hover:bg-bg-warm flex items-center gap-2 cursor-pointer"
                          >
                            <MapPin className="w-3.5 h-3.5 text-honey shrink-0" />
                            <span>{s.label}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div>
                  <label className="block text-xs label text-ink-light mb-1.5">City</label>
                  <input
                    type="text"
                    required
                    value={customer.city}
                    onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                    placeholder="Austin"
                    className="w-full bg-bg border border-rule rounded-control px-3.5 py-2.5 text-sm text-ink-dark focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs label text-ink-light mb-1.5">State</label>
                    <input
                      type="text"
                      required
                      value={customer.state}
                      onChange={(e) => setCustomer({ ...customer, state: e.target.value })}
                      placeholder="TX"
                      className="w-full bg-bg border border-rule rounded-control px-3.5 py-2.5 text-sm text-ink-dark focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs label text-ink-light mb-1.5">ZIP Code</label>
                    <input
                      type="text"
                      required
                      value={customer.zip}
                      onChange={(e) => setCustomer({ ...customer, zip: e.target.value })}
                      placeholder="78701"
                      className="w-full bg-bg border border-rule rounded-control px-3.5 py-2.5 text-sm text-ink-dark focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-rule space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-2xl text-ink-dark">Payment Method</h2>
                <span className="px-3 py-1 rounded-full bg-[#003087]/40 border border-[#0070ba] text-[#8fd0ff] text-xs font-medium">
                  PayPal Only Accepted
                </span>
              </div>

              <div className="p-4 rounded-control bg-bg border border-[#0070ba]/60 space-y-2">
                <div className="flex items-center gap-2 text-white font-medium text-sm">
                  <Lock className="w-4 h-4 text-[#7cc4ff]" />
                  <span>Pay with PayPal ({siteConfig.paypalEmail})</span>
                </div>
                <p className="text-xs text-ink-light">
                  Clicking below routes your order to our verified PayPal checkout partner for exact-amount processing.
                </p>
              </div>

              <button
                type="submit"
                disabled={cart.length === 0}
                className="w-full bg-[#0070ba] hover:bg-[#005ea6] disabled:opacity-40 text-white font-semibold label py-4 rounded-control transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Pay with PayPal — {formatPrice(cartSubtotal)}</span>
              </button>
            </div>
          </form>

          <aside className="lg:col-span-5 bg-bg-accent border border-rule rounded-card p-6 space-y-5">
            <h2 className="font-heading text-2xl text-ink-dark">Order Summary</h2>
            {cart.length === 0 ? (
              <div className="space-y-3">
                <p className="text-sm text-ink-light">Your cart is empty.</p>
                <Link to="/shop" className="inline-block text-xs text-honey underline">
                  Add honey to cart →
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="divide-y divide-rule">
                  {cart.map((item, idx) => (
                    <div key={`${item.id}-${idx}`} className="py-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <img src={item.image} alt={item.name} className="w-12 h-12 rounded object-cover shrink-0" />
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-ink-dark truncate">{item.name}</div>
                          <div className="text-xs text-ink-light">
                            {item.variantLabel} × {item.qty}
                          </div>
                        </div>
                      </div>
                      <span className="text-sm font-medium text-honey shrink-0">
                        {formatPrice(item.price * item.qty)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-rule space-y-2 text-sm">
                  <div className="flex justify-between text-ink-light">
                    <span>International Shipping (from Yemen)</span>
                    <span className="text-honey">Free</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-2 border-t border-rule">
                    <span className="label text-ink-dark">Total (PayPal)</span>
                    <span className="font-heading text-3xl text-honey">{formatPrice(cartSubtotal)}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="pt-2 flex items-center gap-2 text-xs text-ink-light">
              <ShieldCheck className="w-4 h-4 text-honey shrink-0" />
              <span>Protected by PayPal Buyer Protection &amp; 30-day guarantee.</span>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
