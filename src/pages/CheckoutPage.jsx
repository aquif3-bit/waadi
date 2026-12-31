import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Lock, ShieldCheck, MapPin, CheckCircle2 } from 'lucide-react';
import { State, City } from 'country-state-city';
import { useStore } from '../context/StoreContext';
import { ALL_COUNTRIES } from '../data/countries';

const GIFTING_URL = 'https://thread-keepsake.vercel.app/checkout';

const COUNTRY_DATA = {
  us: {
    name: 'United States',
    phoneCode: '+1',
    postalLabel: 'ZIP / PIN Code',
    streets: [
      { street: 'Congress Ave', city: 'Austin', state: 'TX', zip: '78701' },
      { street: 'Broadway', city: 'New York', state: 'NY', zip: '10012' },
      { street: 'W Burnside St', city: 'Portland', state: 'OR', zip: '97209' },
      { street: 'N Michigan Ave', city: 'Chicago', state: 'IL', zip: '60611' },
      { street: 'Market St', city: 'San Francisco', state: 'CA', zip: '94103' },
      { street: 'Pike St', city: 'Seattle', state: 'WA', zip: '98101' },
    ],
  },
  ca: {
    name: 'Canada',
    phoneCode: '+1',
    postalLabel: 'Postal Code',
    streets: [
      { street: 'Yonge St', city: 'Toronto', state: 'ON', zip: 'M5B 2H1' },
      { street: 'Robson St', city: 'Vancouver', state: 'BC', zip: 'V6B 2B8' },
      { street: 'Rue Sainte-Catherine', city: 'Montreal', state: 'QC', zip: 'H3B 1A7' },
    ],
  },
  gb: {
    name: 'United Kingdom',
    phoneCode: '+44',
    postalLabel: 'Postcode',
    streets: [
      { street: 'Oxford St', city: 'London', state: 'Greater London', zip: 'W1D 1BS' },
      { street: 'Deansgate', city: 'Manchester', state: 'Greater Manchester', zip: 'M3 4LQ' },
    ],
  },
  ae: {
    name: 'United Arab Emirates',
    phoneCode: '+971',
    postalLabel: 'Postal / Area Code',
    streets: [
      { street: 'Sheikh Zayed Rd', city: 'Dubai', state: 'Dubai', zip: '00000' },
      { street: 'Corniche Rd', city: 'Abu Dhabi', state: 'Abu Dhabi', zip: '00000' },
    ],
  },
  au: {
    name: 'Australia',
    phoneCode: '+61',
    postalLabel: 'Postcode',
    streets: [
      { street: 'George St', city: 'Sydney', state: 'NSW', zip: '2000' },
      { street: 'Collins St', city: 'Melbourne', state: 'VIC', zip: '3000' },
    ],
  },
  in: {
    name: 'India',
    phoneCode: '+91',
    postalLabel: 'PIN Code',
    streets: [
      { street: 'MG Road', city: 'Bengaluru', state: 'Karnataka', zip: '560001' },
      { street: 'Connaught Place', city: 'New Delhi', state: 'Delhi', zip: '110001' },
      { street: 'Marine Drive', city: 'Mumbai', state: 'Maharashtra', zip: '400020' },
    ],
  },
  worldwide: {
    name: 'Other / Worldwide',
    phoneCode: '+1',
    postalLabel: 'Postal / PIN Code',
    streets: [],
  },
};

const PHONE_CODES = [
  { code: '+1', label: 'US/CA (+1)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+971', label: 'UAE (+971)' },
  { code: '+61', label: 'AU (+61)' },
  { code: '+91', label: 'IN (+91)' },
  { code: '+49', label: 'DE (+49)' },
  { code: '+33', label: 'FR (+33)' },
  { code: '+966', label: 'SA (+966)' },
];

function inferUsStateFromZip(zip) {
  const clean = (zip || '').replace(/\D/g, '');
  if (clean.length < 3) return null;
  const p3 = parseInt(clean.slice(0, 3), 10);
  if (p3 >= 100 && p3 <= 149) return { state: 'NY', city: 'New York' };
  if (p3 >= 750 && p3 <= 799) return { state: 'TX', city: 'Austin' };
  if (p3 >= 900 && p3 <= 961) return { state: 'CA', city: 'Los Angeles' };
  if (p3 >= 970 && p3 <= 979) return { state: 'OR', city: 'Portland' };
  if (p3 >= 980 && p3 <= 994) return { state: 'WA', city: 'Seattle' };
  if (p3 >= 600 && p3 <= 629) return { state: 'IL', city: 'Chicago' };
  if (p3 >= 300 && p3 <= 319) return { state: 'GA', city: 'Atlanta' };
  if (p3 >= 800 && p3 <= 816) return { state: 'CO', city: 'Denver' };
  if (p3 >= 320 && p3 <= 349) return { state: 'FL', city: 'Miami' };
  if (p3 >= 10 && p3 <= 27) return { state: 'MA', city: 'Boston' };
  return null;
}

function inferStateFromPostal(country, postal) {
  const c = (country || 'us').toLowerCase();
  const p = (postal || '').trim().toUpperCase();
  if (!p) return null;
  if (c === 'us') return inferUsStateFromZip(p);
  if (c === 'in' && /^\d{6}$/.test(p)) {
    const d1 = p[0];
    if (d1 === '1') return { state: 'Delhi', city: 'New Delhi' };
    if (d1 === '4') return { state: 'Maharashtra', city: 'Mumbai' };
    if (d1 === '5') return { state: 'Karnataka', city: 'Bengaluru' };
    if (d1 === '6') return { state: 'Tamil Nadu', city: 'Chennai' };
  }
  if (c === 'ca' && p.length >= 1) {
    if (p[0] === 'M') return { state: 'ON', city: 'Toronto' };
    if (p[0] === 'V') return { state: 'BC', city: 'Vancouver' };
    if (p[0] === 'H') return { state: 'QC', city: 'Montreal' };
  }
  if (c === 'au' && /^\d{4}$/.test(p)) {
    if (p[0] === '2') return { state: 'NSW', city: 'Sydney' };
    if (p[0] === '3') return { state: 'VIC', city: 'Melbourne' };
  }
  if (c === 'gb' && p.length >= 2) {
    if (p.startsWith('W') || p.startsWith('SW') || p.startsWith('E')) return { state: 'Greater London', city: 'London' };
    if (p.startsWith('M')) return { state: 'Greater Manchester', city: 'Manchester' };
  }
  return null;
}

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
      if (saved && saved.fullName) return { country: 'us', phoneCode: '+1', ...saved };
    } catch {
      // ignore
    }
    return {
      country: 'us',
      phoneCode: '+1',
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
  const [pinMatchedState, setPinMatchedState] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('wg_last_customer_v1') || 'null');
      if (saved && saved.fullName) setCachedName(saved.fullName);
    } catch {
      // ignore
    }
  }, []);

  // Automatically identify State & City from PIN/ZIP code
  const handlePostalChange = (val) => {
    const inferred = inferStateFromPostal(customer.country, val);
    if (inferred) {
      setCustomer((prev) => ({
        ...prev,
        zip: val,
        state: inferred.state,
        city: prev.city || inferred.city,
      }));
      setPinMatchedState(`Matched state: ${inferred.state}`);
    } else {
      setCustomer((prev) => ({ ...prev, zip: val }));
      setPinMatchedState('');
    }
  };

  // Automatically update PIN/ZIP when State changes
  const handleStateChange = (val) => {
    const cInfo = COUNTRY_DATA[customer.country] || COUNTRY_DATA.us;
    const match = cInfo.streets.find((s) => s.state.toLowerCase() === val.trim().toLowerCase());
    setCustomer((prev) => ({
      ...prev,
      state: val,
      zip: match ? match.zip : prev.zip,
      city: match && !prev.city ? match.city : prev.city,
    }));
    if (match) setPinMatchedState(`PIN auto-matched for ${match.state}`);
  };

  useEffect(() => {
    const q = customer.address.trim();
    if (q.length < 2) {
      setSuggestions([]);
      return;
    }

    const cCode = customer.country || 'us';
    const cInfo = COUNTRY_DATA[cCode] || COUNTRY_DATA.us;
    const numMatch = q.match(/^(\d+)\s*(.*)$/);
    const houseNum = numMatch ? numMatch[1] : '412';
    const streetPart = (numMatch ? numMatch[2] : q).toLowerCase();
    const localMatches = cInfo.streets
      .filter((s) => !streetPart || s.street.toLowerCase().includes(streetPart) || s.city.toLowerCase().includes(streetPart))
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
      setPinMatchedState(`Matched state: ${localMatches[0].state}`);
    }

    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(async () => {
      try {
        const ccParam = cCode && cCode !== 'worldwide' ? `&countrycodes=${cCode}` : '';
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1${ccParam}&limit=5&q=${encodeURIComponent(q)}`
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
        // keep local suggestions
      }
    }, 300);

    return () => clearTimeout(timerRef.current);
  }, [customer.address, customer.country]);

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
      country: customer.country,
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

  const activeCountry = COUNTRY_DATA[customer.country] || COUNTRY_DATA.worldwide;
  const isoUpper = (customer.country || 'us').toUpperCase();
  const countryStates = isoUpper !== 'WORLDWIDE' ? State.getStatesOfCountry(isoUpper) : [];
  const selectedStateObj = countryStates.find(
    (s) =>
      s.isoCode.toLowerCase() === (customer.state || '').toLowerCase() ||
      s.name.toLowerCase() === (customer.state || '').toLowerCase()
  );
  const countryCities =
    isoUpper !== 'WORLDWIDE'
      ? selectedStateObj
        ? City.getCitiesOfState(isoUpper, selectedStateObj.isoCode)
        : City.getCitiesOfCountry(isoUpper)
      : [];

  const handleCitySelect = async (cityName) => {
    const cityObj = countryCities.find((c) => c.name === cityName);
    const stObj = cityObj ? countryStates.find((s) => s.isoCode === cityObj.stateCode) : null;
    const preset = activeCountry.streets?.find((s) => s.city.toLowerCase() === cityName.toLowerCase());
    setCustomer((prev) => ({
      ...prev,
      city: cityName,
      state: stObj ? stObj.name : preset ? preset.state : prev.state,
      zip: preset ? preset.zip : prev.zip,
    }));
    if (stObj) setPinMatchedState(`Matched state: ${stObj.name}`);
    if (!preset && cityName) {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&city=${encodeURIComponent(cityName)}&countrycodes=${customer.country}&limit=1`
        );
        const data = await res.json();
        if (Array.isArray(data) && data[0]?.address?.postcode) {
          setCustomer((prev) => ({ ...prev, zip: data[0].address.postcode }));
        }
      } catch {
        // ignore
      }
    }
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
              <h2 className="font-heading text-2xl text-ink-dark">Shipping &amp; Tracking</h2>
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
                    pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full bg-bg border border-rule rounded-control px-3.5 py-2.5 text-sm text-ink-dark focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs label text-ink-light mb-1.5">Phone (for Tracking)</label>
                  <div className="flex gap-1.5">
                    <select
                      aria-label="Country calling code"
                      value={customer.phoneCode || '+1'}
                      onChange={(e) => setCustomer({ ...customer, phoneCode: e.target.value })}
                      className="bg-bg border border-rule rounded-control px-2 py-2.5 text-xs text-ink-dark focus:outline-none focus:border-primary shrink-0 max-w-[140px]"
                    >
                      {ALL_COUNTRIES.map((c) => (
                        <option key={`${c.code}-${c.dial}`} value={c.dial}>
                          {c.code.toUpperCase()} ({c.dial})
                        </option>
                      ))}
                    </select>
                    <input
                      type="tel"
                      required
                      value={customer.phone}
                      onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                      placeholder="(512) 555-0192"
                      className="w-full min-w-0 bg-bg border border-rule rounded-control px-3 py-2.5 text-sm text-ink-dark focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs label text-ink-light mb-1.5">Country / Region</label>
                  <select
                    value={customer.country}
                    onChange={(e) => {
                      const nextC = e.target.value;
                      const cMeta = ALL_COUNTRIES.find((c) => c.code === nextC);
                      const cObj = COUNTRY_DATA[nextC] || COUNTRY_DATA.worldwide;
                      const first = cObj.streets?.[0];
                      setCustomer((prev) => ({
                        ...prev,
                        country: nextC,
                        phoneCode: cMeta ? cMeta.dial : cObj.phoneCode || '+1',
                        city: first ? first.city : '',
                        state: first ? first.state : '',
                        zip: first ? first.zip : '',
                      }));
                      setPinMatchedState(first ? `Matched state: ${first.state}` : '');
                    }}
                    className="w-full bg-bg border border-rule rounded-control px-3.5 py-2.5 text-sm text-ink-dark focus:outline-none focus:border-primary"
                  >
                    {ALL_COUNTRIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs label text-ink-light mb-1.5">State / Region</label>
                    <div className="space-y-1.5">
                      {countryStates.length > 0 && (
                        <select
                          aria-label="Select state"
                          value={selectedStateObj ? selectedStateObj.name : '__custom__'}
                          onChange={(e) => {
                            if (e.target.value !== '__custom__') {
                              handleStateChange(e.target.value);
                              setCustomer((prev) => ({ ...prev, city: '' }));
                            }
                          }}
                          className="w-full bg-bg border border-rule rounded-control px-3 py-2 text-xs text-ink-dark focus:outline-none focus:border-primary"
                        >
                          <option value="__custom__">Select a state...</option>
                          {countryStates.map((st) => (
                            <option key={st.isoCode} value={st.name}>
                              {st.name}
                            </option>
                          ))}
                        </select>
                      )}
                      <input
                        type="text"
                        required
                        list="wg-state-list"
                        value={customer.state}
                        onChange={(e) => handleStateChange(e.target.value)}
                        placeholder="Type or select state..."
                        className="w-full bg-bg border border-rule rounded-control px-3.5 py-2.5 text-sm text-ink-dark focus:outline-none focus:border-primary"
                      />
                      <datalist id="wg-state-list">
                        {countryStates.map((st) => (
                          <option key={st.isoCode} value={st.name} />
                        ))}
                      </datalist>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs label text-ink-light mb-1.5">City</label>
                    <div className="space-y-1.5">
                      {countryCities.length > 0 && (
                        <select
                          aria-label="Select city"
                          value={
                            countryCities.some((c) => c.name.toLowerCase() === (customer.city || '').toLowerCase())
                              ? countryCities.find((c) => c.name.toLowerCase() === (customer.city || '').toLowerCase()).name
                              : '__custom__'
                          }
                          onChange={(e) => {
                            if (e.target.value !== '__custom__') handleCitySelect(e.target.value);
                          }}
                          className="w-full bg-bg border border-rule rounded-control px-3 py-2 text-xs text-ink-dark focus:outline-none focus:border-primary"
                        >
                          <option value="__custom__">Select a city...</option>
                          {countryCities.slice(0, 1500).map((c, idx) => (
                            <option key={`${c.name}-${c.stateCode}-${idx}`} value={c.name}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      )}
                      <input
                        type="text"
                        required
                        list="wg-city-list"
                        value={customer.city}
                        onChange={(e) => handleCitySelect(e.target.value)}
                        placeholder="Type or select city..."
                        className="w-full bg-bg border border-rule rounded-control px-3.5 py-2.5 text-sm text-ink-dark focus:outline-none focus:border-primary"
                      />
                      <datalist id="wg-city-list">
                        {countryCities.slice(0, 1500).map((c, idx) => (
                          <option key={`${c.name}-${idx}`} value={c.name} />
                        ))}
                      </datalist>
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs label text-ink-light mb-1.5">{activeCountry.postalLabel}</label>
                  <input
                    type="text"
                    required
                    value={customer.zip}
                    onChange={(e) => handlePostalChange(e.target.value)}
                    placeholder="PIN / ZIP"
                    className="w-full bg-bg border border-rule rounded-control px-3.5 py-2.5 text-sm text-ink-dark focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="sm:col-span-2 relative">
                  <label className="block text-xs label text-ink-light mb-1.5">Full Street Address</label>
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
                    placeholder="Start typing house number or street..."
                    className="w-full bg-bg border border-rule rounded-control px-3.5 py-2.5 text-sm text-ink-dark focus:outline-none focus:border-primary"
                  />
                  {showSuggestions && suggestions.length > 0 && (
                    <ul className="absolute left-0 right-0 top-full mt-1 z-30 bg-bg-accent border border-honey/50 rounded-control shadow-xl max-h-52 overflow-y-auto divide-y divide-rule">
                      {suggestions.map((s, idx) => (
                        <li key={idx}>
                          <button
                            type="button"
                            onMouseDown={() => {
                              setCustomer((prev) => ({
                                ...prev,
                                address: s.address,
                                city: s.city,
                                state: s.state,
                                zip: s.zip,
                              }));
                              setPinMatchedState(`Matched state: ${s.state}`);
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
                {pinMatchedState && (
                  <div className="sm:col-span-2 flex items-center gap-1.5 text-xs text-honey">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{pinMatchedState}</span>
                  </div>
                )}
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
