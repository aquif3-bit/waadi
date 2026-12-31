import React from 'react';
import { Link } from 'react-router-dom';
import { TASTING_SET, BULK_GALLON } from '../data/siteData';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function ShopPage() {
  const { formatPrice, addToCart, activeProducts } = useStore();

  return (
    <main className="section-pad bg-bg">
      <div className="container-site space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="label text-primary">Late Autumn 2025 Harvest</p>
          <h1
            className="font-heading text-ink-dark leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Single-valley Yemeni honey, bottled raw
          </h1>
          <p className="text-base text-ink leading-relaxed">
            Cold-spun from rain-fed Sidr groves in Wadi Doan, Marib, and Haraz — lab-verified and shipped from Austin, TX.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-bg-warm border border-rule rounded-card p-6 flex flex-col sm:flex-row gap-5 items-center">
            <img
              src={TASTING_SET.image}
              alt={TASTING_SET.name}
              className="w-28 h-28 rounded-control object-cover bg-white shrink-0"
            />
            <div className="space-y-2 flex-1">
              <h2 className="font-heading text-2xl text-ink-dark">{TASTING_SET.name}</h2>
              <p className="text-sm text-ink">
                Doan Reserve, Marib Comb, and Haraz Highland in one walnut presentation flight.
              </p>
              <div className="pt-1 flex items-center gap-4">
                <span className="font-medium text-ink-dark">From {formatPrice(238)}</span>
                <Link
                  to="/tasting-set"
                  className="bg-primary hover:bg-primary-hover text-white label px-5 py-2.5 rounded-control"
                >
                  Choose size
                </Link>
              </div>
            </div>
          </div>

          <div className="bg-bg-accent border border-rule rounded-card p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <p className="label text-primary">Wholesale &amp; Family Supply</p>
              <h2 className="font-heading text-2xl text-ink-dark">{BULK_GALLON.name}</h2>
              <p className="text-sm text-ink">{BULK_GALLON.deliveryNote}</p>
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className="font-heading text-2xl text-ink-dark">
                {formatPrice(BULK_GALLON.price)}
              </span>
              <Link
                to="/bulk-sidr-honey"
                className="bg-primary hover:bg-primary-hover text-white label px-5 py-2.5 rounded-control"
              >
                View wholesale
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-rule">
          <div className="border border-rule rounded-card p-6 flex items-center justify-between gap-4">
            <div>
              <h3 className="font-heading text-xl text-ink-dark">Wild Sidr Botanical Leaves</h3>
              <p className="text-sm text-ink mt-1">
                Sun-dried Yemeni Ziziphus spina-christi leaves for tea &amp; infusions. From {formatPrice(8.5)}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                addToCart({
                  id: 'sidr-leaves',
                  slug: 'sidr-leaves',
                  name: 'Wild Sidr Leaves',
                  fullTitle: 'Wadi Gold — Wild Sidr Botanical Leaves',
                  variantId: 'leaves-100g',
                  variantLabel: '100g Pouch',
                  price: 8.5,
                  image: '/images/wadi-jar-haraz.jpg',
                  purchaseType: 'One-time',
                })
              }
              className="bg-primary hover:bg-primary-hover text-white label px-4 py-2.5 rounded-control shrink-0 cursor-pointer"
            >
              Add
            </button>
          </div>

          <div className="border border-rule rounded-card p-6 flex items-center justify-between gap-4">
            <div>
              <h3 className="font-heading text-xl text-ink-dark">Wadi Gold Digital Gift Card</h3>
              <p className="text-sm text-ink mt-1">
                Instant email delivery — let them pick their favorite Yemeni valley. {formatPrice(100)}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                addToCart({
                  id: 'gift-card',
                  slug: 'gift-card',
                  name: 'Wadi Gold Gift Card',
                  fullTitle: 'Wadi Gold Digital Gift Card',
                  variantId: 'gc-100',
                  variantLabel: '$100 Card',
                  price: 100,
                  image: '/images/wadi-gifts.jpg',
                  purchaseType: 'One-time',
                })
              }
              className="bg-primary hover:bg-primary-hover text-white label px-4 py-2.5 rounded-control shrink-0 cursor-pointer"
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
