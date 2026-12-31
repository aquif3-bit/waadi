import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS, TASTING_SET, BULK_GALLON } from '../data/siteData';
import { useStore } from '../context/StoreContext';

export function GiftsPage() {
  const { formatPrice, addToCart } = useStore();
  return (
    <main className="section-pad bg-bg">
      <div className="container-site space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <p className="label text-primary">Luxury Gifting</p>
            <h1 className="font-heading text-ink-dark" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Gifting, the Yemeni way
            </h1>
            <p className="text-base text-ink leading-relaxed">
              Every Wadi Gold presentation box includes complimentary copper-gold ribbon wrapping and a handwritten card, shipped direct from Austin, TX.
            </p>
          </div>
          <img
            src="/images/wadi-gifts.jpg"
            alt="Wadi Gold Gift Boxes"
            className="rounded-card aspect-[4/3] object-cover w-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              tier: 'Introduction',
              title: 'Marib Comb (250g)',
              price: 84.0,
              desc: 'Golden highland honey with a hand-cut slab of raw comb inside.',
              to: '/products/marib-comb-sidr-honey',
            },
            {
              tier: 'Signature',
              title: 'Doan Reserve (500g)',
              price: 144.0,
              desc: 'Our flagship Wadi Doan harvest in an embossed cream gift box.',
              to: '/products/doan-reserve-sidr-honey',
            },
            {
              tier: 'Collector Flight',
              title: 'Three-Wadi Tasting Flight (3 × 500g)',
              price: 409.0,
              desc: 'All three valleys arranged in a walnut & cream presentation box.',
              to: '/tasting-set',
            },
          ].map((g) => (
            <div key={g.tier} className="border border-rule rounded-card p-6 flex flex-col justify-between gap-4 bg-bg-accent/50">
              <div className="space-y-2">
                <p className="label text-primary">{g.tier}</p>
                <h2 className="font-heading text-2xl text-ink-dark">{g.title}</h2>
                <p className="text-sm text-ink">{g.desc}</p>
              </div>
              <div className="flex items-center justify-between pt-2">
                <span className="font-medium text-ink-dark">{formatPrice(g.price)}</span>
                <Link to={g.to} className="bg-primary hover:bg-primary-hover text-white label px-5 py-2.5 rounded-control">
                  Select
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-bg-warm rounded-card p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border border-rule">
          <div>
            <h3 className="font-heading text-2xl text-ink-dark">7 kg Family &amp; Chef Harvest Tin</h3>
            <p className="text-sm text-ink">Ideal for weddings, holidays, and culinary programs — {formatPrice(BULK_GALLON.price)}</p>
          </div>
          <button
            type="button"
            onClick={() =>
              addToCart({
                id: 'bulk-doan',
                slug: 'bulk-sidr-honey',
                name: '7 kg Doan Reserve Tin',
                fullTitle: BULK_GALLON.name,
                variantId: '7kg',
                variantLabel: '7 kg Tin',
                price: BULK_GALLON.price,
                image: '/images/wadi-jar-doan.jpg',
                purchaseType: 'One-time',
              })
            }
            className="bg-primary hover:bg-primary-hover text-white label px-6 py-3 rounded-control cursor-pointer"
          >
            Add Tin to Cart
          </button>
        </div>
      </div>
    </main>
  );
}

export function BulkPage() {
  const { formatPrice, addToCart } = useStore();
  const [valley, setValley] = useState('Doan Reserve');

  return (
    <main className="section-pad bg-bg">
      <div className="container-site max-w-4xl space-y-10">
        <div className="space-y-3">
          <p className="label text-primary">Wholesale &amp; Culinary Supply</p>
          <h1 className="font-heading text-ink-dark" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Bulk Yemeni Sidr honey — 7 kg harvest tins
          </h1>
          <p className="text-base text-ink leading-relaxed">
            Food-grade 7 kg (15.4 lb) harvest tins of Doan Reserve, Marib Comb, or Haraz Highland. {BULK_GALLON.deliveryNote}.
          </p>
        </div>

        <div className="border border-rule rounded-card p-6 sm:p-8 bg-bg-accent space-y-6">
          <div className="space-y-2">
            <span className="label text-ink-dark">Choose valley</span>
            <div className="grid grid-cols-3 gap-3">
              {['Doan Reserve', 'Marib Comb', 'Haraz Highland'].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setValley(v)}
                  className={`py-3 px-4 rounded-control text-sm font-medium cursor-pointer ${
                    valley === v ? 'border-2 border-primary bg-primary-fade text-ink-dark' : 'border border-rule bg-bg'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-rule">
            <div>
              <div className="font-heading text-3xl text-ink-dark">{formatPrice(BULK_GALLON.price)}</div>
              <div className="text-xs text-ink-light">Insured air freight from Austin, TX</div>
            </div>
            <button
              type="button"
              onClick={() =>
                addToCart({
                  id: `bulk-${valley.toLowerCase().replace(/\s+/g, '-')}`,
                  slug: 'bulk-sidr-honey',
                  name: `${valley} 7 kg Tin`,
                  fullTitle: `Wadi Gold — ${valley} 7 kg Tin`,
                  variantId: '7kg',
                  variantLabel: '7 kg (15.4 lb)',
                  price: BULK_GALLON.price,
                  image: '/images/wadi-jar-doan.jpg',
                  purchaseType: 'One-time',
                })
              }
              className="bg-primary hover:bg-primary-hover text-white label px-8 py-4 rounded-control cursor-pointer"
            >
              Add {valley} Tin to Cart
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export function OriginPage() {
  const { setVideoModal } = useStore();
  return (
    <main className="section-pad bg-bg">
      <div className="container-site space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="label text-primary">Our Valleys</p>
          <h1 className="font-heading text-ink-dark" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Three Yemeni valleys, untouched by irrigation
          </h1>
          <p className="text-base text-ink leading-relaxed">
            In Wadi Doan, Marib, and Haraz, ancient Sidr trees draw moisture solely from seasonal mountain rain — producing a thicker, more aromatic honey than irrigated groves anywhere else.
          </p>
          <button
            type="button"
            onClick={() =>
              setVideoModal({
                poster: '/images/wadi-hero.jpg',
              })
            }
            className="bg-primary hover:bg-primary-hover text-white label px-6 py-3 rounded-control cursor-pointer"
          >
            View harvest dispatch
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRODUCTS.map((p) => (
            <div key={p.id} className="border border-rule rounded-card p-6 space-y-3 bg-bg-accent/40">
              <p className="label text-primary">{p.region}</p>
              <h2 className="font-heading text-2xl text-ink-dark">{p.name}</h2>
              <p className="text-sm text-ink leading-relaxed">{p.description}</p>
              <Link to={`/products/${p.slug}`} className="inline-block text-xs font-medium text-primary underline underline-offset-4">
                Explore {p.name} →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export function TastingSetPage() {
  const { formatPrice, addToCart } = useStore();
  const [selected, setSelected] = useState(TASTING_SET.variants[1]);

  return (
    <main className="section-pad bg-bg">
      <div className="container-site grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <img
          src={TASTING_SET.image}
          alt={TASTING_SET.name}
          className="rounded-card aspect-square object-cover w-full bg-bg-accent"
        />
        <div className="space-y-5">
          <p className="label text-primary">Three-Wadi Flight</p>
          <h1 className="font-heading text-ink-dark" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)' }}>
            {TASTING_SET.name}
          </h1>
          <p className="text-base text-ink leading-relaxed">
            Recommended tasting order: <strong>1 Marib Comb → 2 Doan Reserve → 3 Haraz Highland</strong>. Save compared to individual jars.
          </p>

          <div className="grid grid-cols-2 gap-3">
            {TASTING_SET.variants.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelected(v)}
                className={`p-3.5 rounded-control text-left cursor-pointer ${
                  selected.id === v.id ? 'border-2 border-primary bg-primary-fade' : 'border border-rule'
                }`}
              >
                <div className="font-medium text-sm text-ink-dark">{v.label}</div>
                <div className="text-xs text-ink mt-0.5">
                  {formatPrice(v.price)}{' '}
                  <span className="line-through text-ink-faint ml-1">{formatPrice(v.compareAt)}</span>
                </div>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              addToCart({
                id: TASTING_SET.id,
                slug: TASTING_SET.slug,
                name: TASTING_SET.name,
                fullTitle: TASTING_SET.name,
                variantId: selected.id,
                variantLabel: selected.label,
                price: selected.price,
                image: TASTING_SET.image,
                purchaseType: 'One-time',
              })
            }
            className="w-full bg-primary hover:bg-primary-hover text-white label py-4 rounded-control cursor-pointer"
          >
            Add Tasting Flight — {formatPrice(selected.price)}
          </button>
        </div>
      </div>
    </main>
  );
}
