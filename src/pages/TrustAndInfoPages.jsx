import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { VETTING_STEPS, HARVEST_RECORDS, FAQS } from '../data/siteData';
import { useStore } from '../context/StoreContext';

export function VettingPage() {
  return (
    <main className="section-pad bg-bg">
      <div className="container-site max-w-4xl space-y-10">
        <div className="space-y-3">
          <p className="label text-primary">The Wadi Gold Promise</p>
          <h1 className="font-heading text-ink-dark" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Purity &amp; Lab Testing
          </h1>
          <p className="text-base text-ink leading-relaxed">
            Ten checks across three gates — the beekeeper, the honey, and the jar — before any batch carries our label.
          </p>
        </div>

        <div className="space-y-6">
          {VETTING_STEPS.map((g) => (
            <div key={g.group} className="border border-rule rounded-card p-6 bg-bg-accent/50 space-y-3">
              <h2 className="font-heading text-2xl text-ink-dark">{g.title}</h2>
              <ul className="space-y-2 text-sm text-ink list-disc pl-5">
                {g.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div id="only" className="border-t border-rule pt-6 space-y-2">
          <h2 className="font-heading text-2xl text-ink-dark">Direct from Austin, Texas</h2>
          <p className="text-sm text-ink leading-relaxed">
            Wadi Gold never sells through third-party marketplace warehouses. Every jar is stored in our climate-controlled Austin facility and shipped straight to your door.
          </p>
        </div>
      </div>
    </main>
  );
}

export function HarvestsPage() {
  return (
    <main className="section-pad bg-bg">
      <div className="container-site space-y-8">
        <div className="space-y-2">
          <p className="label text-primary">Public Lab Records</p>
          <h1 className="font-heading text-ink-dark" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Every batch, vetted
          </h1>
          <p className="text-base text-ink">
            Independent testing conducted by Austin Botanical &amp; Apiary Lab (TX).
          </p>
        </div>

        <div className="overflow-x-auto border border-rule rounded-card">
          <table className="w-full text-left text-sm">
            <thead className="bg-bg-accent border-b border-rule label text-ink-dark">
              <tr>
                <th className="p-4">Batch ID</th>
                <th className="p-4">Valley</th>
                <th className="p-4">Harvest</th>
                <th className="p-4">Lab Grade</th>
                <th className="p-4">Main Pollen</th>
                <th className="p-4">Moisture</th>
                <th className="p-4">HMF</th>
                <th className="p-4">Independent Lab</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {HARVEST_RECORDS.map((r) => (
                <tr key={r.batchId} className="hover:bg-bg-accent/40">
                  <td className="p-4 font-medium text-primary">{r.batchId}</td>
                  <td className="p-4 text-ink-dark">{r.valley}</td>
                  <td className="p-4">{r.harvest}</td>
                  <td className="p-4">{r.grade}</td>
                  <td className="p-4">{r.pollen}</td>
                  <td className="p-4">{r.moisture}</td>
                  <td className="p-4">{r.hmf}</td>
                  <td className="p-4">{r.lab}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}

export function CartPage() {
  const { cart, cartSubtotal, formatPrice, updateCartQty, removeFromCart } = useStore();
  return (
    <main className="section-pad bg-bg">
      <div className="container-site max-w-3xl space-y-8">
        <h1 className="font-heading text-ink-dark" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)' }}>
          Your Cart
        </h1>
        {cart.length === 0 ? (
          <div className="border border-rule rounded-card p-8 text-center space-y-4">
            <p className="text-ink">Your cart is currently empty.</p>
            <Link to="/shop" className="inline-block bg-primary text-white label px-6 py-3 rounded-control">
              Shop the harvest
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="divide-y divide-rule border-y border-rule">
              {cart.map((item, idx) => (
                <div key={`${item.id}-${item.variantId}-${idx}`} className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded object-cover" />
                    <div>
                      <div className="font-heading text-xl text-ink-dark">{item.name}</div>
                      <div className="text-xs text-ink-light">{item.variantLabel} · {item.purchaseType}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-rule rounded-control">
                      <button type="button" onClick={() => updateCartQty(idx, -1)} className="px-2.5 py-1 cursor-pointer">-</button>
                      <span className="px-2 text-sm">{item.qty}</span>
                      <button type="button" onClick={() => updateCartQty(idx, 1)} className="px-2.5 py-1 cursor-pointer">+</button>
                    </div>
                    <span className="font-medium text-ink-dark w-20 text-right">{formatPrice(item.price * item.qty)}</span>
                    <button type="button" onClick={() => removeFromCart(idx)} className="text-xs text-ink-light hover:text-primary cursor-pointer">
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-rule">
              <span className="label text-ink">Subtotal</span>
              <span className="font-heading text-3xl text-honey">{formatPrice(cartSubtotal)}</span>
            </div>
            <div className="flex justify-end">
              <Link
                to="/checkout"
                className="bg-[#0070ba] hover:bg-[#005ea6] text-white font-semibold label px-8 py-4 rounded-control transition-colors"
              >
                Proceed to PayPal Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export function TrackOrderPage() {
  const [queryInput, setQueryInput] = React.useState('');
  const [foundOrders, setFoundOrders] = React.useState([]);
  const [searched, setSearched] = React.useState(false);
  const [savedNoticeId, setSavedNoticeId] = React.useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const clean = queryInput.trim().toLowerCase();
    if (!clean) return;
    setSearched(true);
    setSavedNoticeId('');
    try {
      const list = JSON.parse(localStorage.getItem('wg_saved_orders_v1') || '[]');
      const matches = list.filter(
        (o) =>
          o.orderNumber.toLowerCase() === clean ||
          (o.customer?.email || '').toLowerCase() === clean
      );
      setFoundOrders(matches);
    } catch {
      setFoundOrders([]);
    }
  };

  return (
    <main className="section-pad bg-bg min-h-[65vh]">
      <div className="container-site max-w-2xl space-y-6">
        <div className="space-y-2">
          <p className="label text-honey">Order Tracking</p>
          <h1 className="font-heading text-3xl text-ink-dark">Track Your Order</h1>
          <p className="text-sm text-ink">
            Search past orders using your <strong>Order ID</strong> (e.g. WG-123456) or <strong>Email Address</strong>.
          </p>
        </div>

        <form onSubmit={handleSearch} className="flex gap-2.5 bg-bg-accent p-4 rounded-card border border-rule">
          <input
            type="text"
            required
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            placeholder="Enter Order ID (WG-XXXXXX) or Email Address"
            className="flex-1 bg-bg border border-rule rounded-control px-4 py-2.5 text-sm text-ink-dark"
          />
          <button
            type="submit"
            className="bg-primary hover:bg-primary-hover text-inverse-bg-accent font-semibold label px-6 py-2.5 rounded-control cursor-pointer"
          >
            Search
          </button>
        </form>

        {searched && foundOrders.length === 0 && (
          <div className="bg-bg-accent border border-rule rounded-card p-5 text-sm text-ink-light text-center">
            No past orders found for <strong className="text-ink-dark">{queryInput}</strong>.
          </div>
        )}

        {foundOrders.map((ord) => (
          <div key={ord.orderNumber} className="bg-bg-accent border border-rule rounded-card p-6 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <span className="font-heading text-xl text-honey">Order ID: #{ord.orderNumber}</span>
                {ord.createdAt && <span className="text-xs text-ink-light ml-2">Placed {ord.createdAt}</span>}
              </div>
              <span className="px-3 py-1 rounded-full bg-honey-wash text-honey text-xs font-semibold">
                {ord.status}
              </span>
            </div>
            <div className="text-sm text-ink space-y-1">
              <div><strong className="text-ink-dark">Tracking Email:</strong> {ord.customer?.email}</div>
              <div><strong className="text-ink-dark">Tracking Phone:</strong> {ord.customer?.phone}</div>
            </div>
            <div className="pt-3 border-t border-rule space-y-2">
              <label className="block text-xs label text-ink-light">Modify Delivery Address</label>
              <input
                type="text"
                value={ord.customer?.address || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  setFoundOrders((prev) =>
                    prev.map((item) =>
                      item.orderNumber === ord.orderNumber
                        ? { ...item, customer: { ...item.customer, address: val } }
                        : item
                    )
                  );
                }}
                className="w-full bg-bg border border-rule rounded-control px-3.5 py-2 text-sm text-ink-dark"
              />
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    try {
                      const list = JSON.parse(localStorage.getItem('wg_saved_orders_v1') || '[]');
                      const next = list.map((o) => (o.orderNumber === ord.orderNumber ? ord : o));
                      localStorage.setItem('wg_saved_orders_v1', JSON.stringify(next));
                      setSavedNoticeId(ord.orderNumber);
                    } catch {
                      // ignore
                    }
                  }}
                  className="bg-primary hover:bg-primary-hover text-inverse-bg-accent font-semibold label px-4 py-2 rounded-control cursor-pointer"
                >
                  Save Updated Address
                </button>
                {savedNoticeId === ord.orderNumber && (
                  <span className="text-xs font-medium text-honey">Address updated!</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

export function GenericInfoPage({ title, subtitle, body }) {
  const { type, slug } = useParams();
  const heading = title || (type ? `${type.charAt(0).toUpperCase() + type.slice(1)} Policy` : slug ? slug.replace(/-/g, ' ') : 'Information');

  return (
    <main className="section-pad bg-bg">
      <div className="container-site max-w-3xl space-y-6">
        <h1 className="font-heading text-ink-dark capitalize" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)' }}>
          {heading}
        </h1>
        {subtitle && <p className="text-lg text-ink">{subtitle}</p>}
        <div className="text-sm text-ink leading-relaxed space-y-4">
          {body || (
            <>
              <p>
                Every jar of Wadi Gold honey is backed by our 30-day happiness guarantee, fast US shipping from Austin, TX, and independent lab verification.
              </p>
              <p>
                For assistance with any order, email{' '}
                <a href="mailto:care@goldenhiveaustin.com" className="text-primary underline">
                  care@goldenhiveaustin.com
                </a>{' '}
                or call (512) 489-7310.
              </p>
            </>
          )}
        </div>
        {heading === 'FAQ' && (
          <div className="divide-y divide-rule border-y border-rule pt-2">
            {FAQS.map((f) => (
              <details key={f.q} className="py-4">
                <summary className="cursor-pointer font-medium text-ink-dark">{f.q}</summary>
                <p className="mt-2 text-sm text-ink">{f.a}</p>
              </details>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
