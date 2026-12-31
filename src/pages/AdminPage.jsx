import React, { useState } from 'react';
import { Lock, Plus, Trash2, Save, RotateCcw, Eye, EyeOff, Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const IMAGE_OPTIONS = [
  { label: 'Khalta 0.5 kg', value: '/images/khalta-500-1.jpg' },
  { label: 'Khalta 1 kg', value: '/images/khalta-1kg-1.jpg' },
  { label: 'Khalta 250g Course', value: '/images/khalta-250c-1.jpg' },
  { label: 'Khalta 250g Direct', value: '/images/khalta-250d-1.jpg' },
  { label: 'Tasting Flight', value: '/images/wadi-tasting-flight.jpg' },
  { label: 'Gift Boxes', value: '/images/wadi-gifts.jpg' },
];

export default function AdminPage() {
  const { siteConfig, saveSiteConfig, resetSiteConfig } = useStore();
  const [isAuthed, setIsAuthed] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [draft, setDraft] = useState(() => JSON.parse(JSON.stringify(siteConfig)));
  const [savedNotice, setSavedNotice] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    const expectedUser = siteConfig.adminUsername || 'admin';
    const expectedPass = siteConfig.adminPassword || 'password';
    if (username === expectedUser && password === expectedPass) {
      setIsAuthed(true);
      setAuthError('');
      setDraft(JSON.parse(JSON.stringify(siteConfig)));
    } else {
      setAuthError('Invalid credentials. Please check username and password.');
    }
  };

  const handleSaveAndSync = () => {
    saveSiteConfig(draft);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleReset = () => {
    resetSiteConfig();
    setTimeout(() => {
      const raw = localStorage.getItem('wadi_gold_store_config_v1');
      if (raw) setDraft(JSON.parse(raw));
    }, 50);
  };

  const addMenuLink = () => {
    setDraft((prev) => ({
      ...prev,
      navLinks: [
        ...prev.navLinks,
        { id: `nav-${Date.now()}`, label: 'New Link', to: '/shop', enabled: true },
      ],
    }));
  };

  const addProduct = () => {
    const id = `custom-honey-${Date.now()}`;
    setDraft((prev) => ({
      ...prev,
      products: [
        ...prev.products,
        {
          id,
          slug: id,
          name: 'Specialty Reserve Honey',
          fullTitle: 'Wadi Gold — Specialty Reserve Honey',
          region: 'Yemen Blend',
          harvest: '2025 Batch',
          tastingNotes: 'Rich · Botanical · Pure',
          description: 'Custom specialty Yemeni honey listing. Edit this description in the Admin Panel.',
          image: '/images/wadi-jar-doan.jpg',
          rating: 5.0,
          reviewCount: 42,
          stock500g: 25,
          gallery: ['/images/wadi-jar-doan.jpg', '/images/wadi-hero.jpg', '/images/wadi-gifts.jpg'],
          enabled: true,
          variants: [
            { id: `${id}-small`, label: '250g', weight: '250g', price: 89.0, available: true },
            { id: `${id}-large`, label: '500g', weight: '500g', price: 149.0, available: true },
          ],
        },
      ],
    }));
  };

  if (!isAuthed) {
    return (
      <main className="section-pad bg-bg min-h-[70vh] flex items-center justify-center">
        <div className="w-full max-w-md bg-bg-accent border border-rule rounded-card p-8 space-y-6 shadow-[var(--shadow-card)]">
          <div className="text-center space-y-2">
            <span className="w-12 h-12 rounded-full bg-honey-wash text-honey flex items-center justify-center mx-auto">
              <Lock className="w-5 h-5" />
            </span>
            <h1 className="font-heading text-3xl text-ink-dark">Wadi Gold Secret Admin</h1>
            <p className="text-xs text-ink-light">Sign in to manage menu, honey listings, and PayPal.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs label text-ink-light mb-1.5">Username</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full bg-bg border border-rule rounded-control px-3.5 py-2.5 text-sm text-ink-dark focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-xs label text-ink-light mb-1.5">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-bg border border-rule rounded-control px-3.5 py-2.5 text-sm text-ink-dark focus:outline-none focus:border-primary"
              />
            </div>
            {authError && <p className="text-xs text-red-400">{authError}</p>}
            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary-hover text-inverse-bg-accent font-semibold label py-3.5 rounded-control cursor-pointer"
            >
              Unlock Secret Menu
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="section-pad bg-bg">
      <div className="container-site max-w-5xl space-y-10">
        {/* Top Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-rule">
          <div>
            <p className="label text-honey">Secret Control Panel</p>
            <h1 className="font-heading text-3xl sm:text-4xl text-ink-dark">
              Live Menu, Honey Listings &amp; PayPal Sync
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 border border-rule hover:border-honey text-ink-dark label px-4 py-2.5 rounded-control cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={handleSaveAndSync}
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-inverse-bg-accent font-semibold label px-6 py-2.5 rounded-control cursor-pointer"
            >
              {savedNotice ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
              <span>{savedNotice ? 'Saved & Synced!' : 'Save & Sync Live'}</span>
            </button>
          </div>
        </div>

        {/* 0. Website Power / Online Status */}
        <section className="bg-bg-accent border border-rule rounded-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-2xl text-ink-dark">Website Online Status (Wadi Gold)</h2>
            <p className="text-xs text-ink-light mt-0.5">
              Turn OFF to block all public access with a &ldquo;This site can&rsquo;t be reached&rdquo; error. <code>/admin</code> remains accessible so you can turn it back ON.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDraft({ ...draft, siteEnabled: draft.siteEnabled === false ? true : false })}
            className={`px-5 py-2.5 rounded-control text-xs font-semibold cursor-pointer shrink-0 ${
              draft.siteEnabled !== false
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'bg-red-600 text-white'
            }`}
          >
            {draft.siteEnabled !== false ? 'Website is ON (Live)' : 'Website is OFF (Blocked)'}
          </button>
        </section>

        {/* 1. Navigation Menu Manager */}
        <section className="bg-bg-accent border border-rule rounded-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-2xl text-ink-dark">Header Navigation Menu</h2>
            <button
              type="button"
              onClick={addMenuLink}
              className="inline-flex items-center gap-1.5 bg-bg border border-rule hover:border-honey text-honey label px-3.5 py-2 rounded-control cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Menu Item</span>
            </button>
          </div>

          <div className="space-y-3">
            {draft.navLinks.map((link, idx) => (
              <div key={link.id || idx} className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto_auto] gap-3 items-center bg-bg p-3 rounded-control border border-rule">
                <input
                  type="text"
                  value={link.label}
                  onChange={(e) => {
                    const next = [...draft.navLinks];
                    next[idx].label = e.target.value;
                    setDraft({ ...draft, navLinks: next });
                  }}
                  placeholder="Menu Label"
                  className="bg-bg-accent border border-rule rounded-control px-3 py-2 text-sm text-ink-dark"
                />
                <input
                  type="text"
                  value={link.to}
                  onChange={(e) => {
                    const next = [...draft.navLinks];
                    next[idx].to = e.target.value;
                    setDraft({ ...draft, navLinks: next });
                  }}
                  placeholder="/path"
                  className="bg-bg-accent border border-rule rounded-control px-3 py-2 text-sm text-ink-light"
                />
                <button
                  type="button"
                  onClick={() => {
                    const next = [...draft.navLinks];
                    next[idx].enabled = next[idx].enabled === false ? true : false;
                    setDraft({ ...draft, navLinks: next });
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-control text-xs font-medium cursor-pointer ${
                    link.enabled !== false
                      ? 'bg-honey-wash text-honey border border-honey/40'
                      : 'bg-bg-accent text-ink-faint border border-rule'
                  }`}
                >
                  {link.enabled !== false ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{link.enabled !== false ? 'Visible' : 'Hidden'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = draft.navLinks.filter((_, i) => i !== idx);
                    setDraft({ ...draft, navLinks: next });
                  }}
                  className="p-2 text-ink-faint hover:text-red-400 cursor-pointer"
                  aria-label="Delete link"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Honey Listings Manager (Turn ON/OFF, Edit Description, Add New) */}
        <section className="bg-bg-accent border border-rule rounded-card p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-heading text-2xl text-ink-dark">Honey Listings &amp; Secret Product Toggle</h2>
              <p className="text-xs text-ink-light">
                Turn any honey ON or OFF instantly, edit descriptions, or add a new specialty honey listing.
              </p>
            </div>
            <button
              type="button"
              onClick={addProduct}
              className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-inverse-bg-accent font-semibold label px-4 py-2.5 rounded-control cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Honey</span>
            </button>
          </div>

          <div className="space-y-4">
            {draft.products.map((prod, idx) => (
              <div key={prod.id} className="bg-bg border border-rule rounded-card p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img src={prod.image} alt={prod.name} className="w-12 h-12 rounded object-cover" />
                    <div>
                      <h3 className="font-heading text-xl text-ink-dark">{prod.name}</h3>
                      <span className="text-xs text-ink-light">{prod.region}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const next = [...draft.products];
                        next[idx].enabled = next[idx].enabled === false ? true : false;
                        setDraft({ ...draft, products: next });
                      }}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-control text-xs font-semibold cursor-pointer ${
                        prod.enabled !== false
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : 'bg-red-500/15 text-red-300 border border-red-500/30'
                      }`}
                    >
                      {prod.enabled !== false ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      <span>{prod.enabled !== false ? 'ON (Live on Site)' : 'OFF (Hidden)'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const next = draft.products.filter((_, i) => i !== idx);
                        setDraft({ ...draft, products: next });
                      }}
                      className="p-2 text-ink-faint hover:text-red-400 cursor-pointer"
                      aria-label="Delete product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] label text-ink-light mb-1">Product Name</label>
                    <input
                      type="text"
                      value={prod.name}
                      onChange={(e) => {
                        const next = [...draft.products];
                        next[idx].name = e.target.value;
                        next[idx].fullTitle = `Wadi Gold — ${e.target.value}`;
                        setDraft({ ...draft, products: next });
                      }}
                      className="w-full bg-bg-accent border border-rule rounded-control px-3 py-2 text-sm text-ink-dark"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] label text-ink-light mb-1">Region / Label</label>
                    <input
                      type="text"
                      value={prod.region}
                      onChange={(e) => {
                        const next = [...draft.products];
                        next[idx].region = e.target.value;
                        setDraft({ ...draft, products: next });
                      }}
                      className="w-full bg-bg-accent border border-rule rounded-control px-3 py-2 text-sm text-ink-dark"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] label text-ink-light mb-1">Image</label>
                    <select
                      value={prod.image}
                      onChange={(e) => {
                        const next = [...draft.products];
                        next[idx].image = e.target.value;
                        setDraft({ ...draft, products: next });
                      }}
                      className="w-full bg-bg-accent border border-rule rounded-control px-3 py-2 text-sm text-ink-dark"
                    >
                      {IMAGE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] label text-ink-light mb-1">Tasting Notes / Subtitle</label>
                    <input
                      type="text"
                      value={prod.tastingNotes}
                      onChange={(e) => {
                        const next = [...draft.products];
                        next[idx].tastingNotes = e.target.value;
                        setDraft({ ...draft, products: next });
                      }}
                      className="w-full bg-bg-accent border border-rule rounded-control px-3 py-2 text-sm text-ink-dark"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {prod.variants?.map((v, vIdx) => (
                      <div key={v.id}>
                        <label className="block text-[11px] label text-ink-light mb-1">{v.label} Price ($)</label>
                        <input
                          type="number"
                          step="0.01"
                          value={v.price}
                          onChange={(e) => {
                            const next = [...draft.products];
                            next[idx].variants[vIdx].price = parseFloat(e.target.value) || 0;
                            next[idx].variants[vIdx].available = true;
                            setDraft({ ...draft, products: next });
                          }}
                          className="w-full bg-bg-accent border border-rule rounded-control px-3 py-2 text-sm text-ink-dark"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] label text-ink-light mb-1">Product Description</label>
                  <textarea
                    rows={2}
                    value={prod.description}
                    onChange={(e) => {
                      const next = [...draft.products];
                      next[idx].description = e.target.value;
                      setDraft({ ...draft, products: next });
                    }}
                    className="w-full bg-bg-accent border border-rule rounded-control px-3 py-2 text-sm text-ink-dark"
                  />
                </div>

                {/* 3-Photograph Gallery Upload & Edit */}
                <div className="space-y-2 pt-2 border-t border-rule/60">
                  <label className="block text-[11px] label text-honey">3-Photo Product Gallery (Upload or Edit URL)</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[0, 1, 2].map((gIdx) => {
                      const currentGallery = prod.gallery && prod.gallery.length === 3
                        ? prod.gallery
                        : [prod.image, '/images/wadi-hero.jpg', '/images/wadi-gifts.jpg'];
                      const imgVal = currentGallery[gIdx] || prod.image;
                      return (
                        <div key={gIdx} className="bg-bg-accent border border-rule rounded-control p-2.5 space-y-2">
                          <div className="flex items-center gap-2">
                            <img src={imgVal} alt={`Gallery ${gIdx + 1}`} className="w-10 h-10 rounded object-cover shrink-0" />
                            <span className="text-xs font-medium text-ink-dark">Photo {gIdx + 1}</span>
                          </div>
                          <input
                            type="text"
                            value={imgVal}
                            onChange={(e) => {
                              const next = [...draft.products];
                              const g = [...currentGallery];
                              g[gIdx] = e.target.value;
                              next[idx].gallery = g;
                              if (gIdx === 0) next[idx].image = e.target.value;
                              setDraft({ ...draft, products: next });
                            }}
                            placeholder="Image URL"
                            className="w-full bg-bg border border-rule rounded px-2 py-1 text-xs text-ink-dark"
                          />
                          <label className="block text-center bg-bg border border-dashed border-honey/50 hover:border-honey rounded px-2 py-1.5 text-[11px] text-honey cursor-pointer">
                            Upload Photo {gIdx + 1}
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (!file) return;
                                const reader = new FileReader();
                                reader.onload = () => {
                                  const next = [...draft.products];
                                  const g = [...currentGallery];
                                  g[gIdx] = reader.result;
                                  next[idx].gallery = g;
                                  if (gIdx === 0) next[idx].image = reader.result;
                                  setDraft({ ...draft, products: next });
                                };
                                reader.readAsDataURL(file);
                              }}
                            />
                          </label>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Admin Login Credentials */}
        <section className="bg-bg-accent border border-rule rounded-card p-6 space-y-4">
          <h2 className="font-heading text-2xl text-ink-dark">Admin Login Credentials</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs label text-ink-light mb-1.5">Admin Username</label>
              <input
                type="text"
                value={draft.adminUsername || 'admin'}
                onChange={(e) => setDraft({ ...draft, adminUsername: e.target.value })}
                className="w-full bg-bg border border-rule rounded-control px-3.5 py-2.5 text-sm text-ink-dark"
              />
            </div>
            <div>
              <label className="block text-xs label text-ink-light mb-1.5">Admin Password</label>
              <input
                type="text"
                value={draft.adminPassword || 'password'}
                onChange={(e) => setDraft({ ...draft, adminPassword: e.target.value })}
                className="w-full bg-bg border border-rule rounded-control px-3.5 py-2.5 text-sm text-ink-dark"
              />
            </div>
          </div>
        </section>

        {/* 4. PayPal Settings */}
        <section className="bg-bg-accent border border-rule rounded-card p-6 space-y-4">
          <h2 className="font-heading text-2xl text-ink-dark">PayPal-Only Checkout Link</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs label text-ink-light mb-1.5">PayPal Business Email</label>
              <input
                type="email"
                value={draft.paypalEmail}
                onChange={(e) => setDraft({ ...draft, paypalEmail: e.target.value })}
                className="w-full bg-bg border border-rule rounded-control px-3.5 py-2.5 text-sm text-ink-dark"
              />
            </div>
            <div>
              <label className="block text-xs label text-ink-light mb-1.5">PayPal.Me Checkout URL</label>
              <input
                type="url"
                value={draft.paypalMeUrl}
                onChange={(e) => setDraft({ ...draft, paypalMeUrl: e.target.value })}
                className="w-full bg-bg border border-rule rounded-control px-3.5 py-2.5 text-sm text-ink-dark"
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
