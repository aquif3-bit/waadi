import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Gift, Check } from 'lucide-react';
import { FAQS } from '../data/siteData';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { formatPrice, addToCart, activeProducts } = useStore();
  const product = activeProducts.find((p) => p.slug === slug) || activeProducts[0];

  const gallery =
    Array.isArray(product.gallery) && product.gallery.length > 0
      ? product.gallery.filter(Boolean)
      : [product.image || '/images/wadi-jar-doan.jpg'];

  const [activeImg, setActiveImg] = useState(gallery[0]);
  useEffect(() => {
    setActiveImg(gallery[0]);
  }, [product.id]);

  const firstAvail = product.variants.find((v) => v.available) || product.variants[0];
  const [variantId, setVariantId] = useState(firstAvail.id);
  const [purchaseType, setPurchaseType] = useState('One-time');
  const [giftRibbon, setGiftRibbon] = useState(true);

  const selectedVariant = product.variants.find((v) => v.id === variantId) || firstAvail;
  const finalPrice =
    purchaseType === 'Subscribe'
      ? Number((selectedVariant.price * 0.9).toFixed(2))
      : selectedVariant.price;

  const others = activeProducts.filter((p) => p.id !== product.id);

  return (
    <main className="section-pad bg-bg">
      <div className="container-site space-y-14">
        <nav className="text-xs text-ink-light flex items-center gap-2">
          <Link to="/" className="hover:text-ink-dark">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-ink-dark">Shop</Link>
          <span>/</span>
          <span className="text-ink-dark">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* 3-Photograph Interactive Gallery */}
          <div className="space-y-3">
            <div className="aspect-square rounded-card overflow-hidden bg-bg-accent border border-rule">
              <img
                src={activeImg}
                alt={product.fullTitle || product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {gallery.slice(0, 3).map((src, i) => (
                <button
                  key={`${src}-${i}`}
                  type="button"
                  onClick={() => setActiveImg(src)}
                  className={`aspect-square rounded-control overflow-hidden border-2 transition-colors cursor-pointer bg-bg-accent ${
                    activeImg === src ? 'border-primary' : 'border-rule hover:border-honey/60'
                  }`}
                >
                  <img src={src} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="label text-primary">{product.region}</span>
                <span className="text-ink-faint">·</span>
                <span className="label text-ink-light">{product.harvest}</span>
              </div>
              <h1
                className="font-heading text-ink-dark leading-tight"
                style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)' }}
              >
                {product.fullTitle || product.name}
              </h1>
              <div className="flex items-center gap-2 pt-1">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-star text-star" />
                  ))}
                </div>
                <span className="text-sm font-medium text-ink-dark">{product.rating}</span>
                <span className="text-xs text-ink-light">({product.reviewCount} verified reviews)</span>
              </div>
            </div>

            <p className="text-base text-ink leading-relaxed">{product.description}</p>
            <p className="text-sm font-medium text-ink-dark">
              Tasting notes: <span className="font-normal text-ink">{product.tastingNotes}</span>
            </p>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="label text-ink-dark">Select size</span>
                <span className="text-xs text-primary font-medium">
                  {product.stock500g} jars left in this batch
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {product.variants.map((v) => {
                  const isSel = v.id === selectedVariant.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      disabled={!v.available}
                      onClick={() => setVariantId(v.id)}
                      className={`p-3.5 rounded-control text-left transition-colors ${
                        !v.available
                          ? 'border border-dashed border-a35 text-ink-faint cursor-not-allowed'
                          : isSel
                          ? 'border-2 border-primary bg-primary-fade text-ink-dark cursor-pointer'
                          : 'border border-rule hover:border-ink-light cursor-pointer'
                      }`}
                    >
                      <div className="font-medium text-sm">{v.label}</div>
                      <div className="text-xs mt-0.5 text-honey">
                        {v.available ? formatPrice(v.price) : v.statusText}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <span className="label text-ink-dark">Purchase option</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPurchaseType('One-time')}
                  className={`p-3.5 rounded-control text-left cursor-pointer ${
                    purchaseType === 'One-time'
                      ? 'border-2 border-primary bg-primary-fade'
                      : 'border border-rule'
                  }`}
                >
                  <div className="text-sm font-medium text-ink-dark">One-time purchase</div>
                  <div className="text-xs text-ink mt-0.5">{formatPrice(selectedVariant.price)}</div>
                </button>
                <button
                  type="button"
                  onClick={() => setPurchaseType('Subscribe')}
                  className={`p-3.5 rounded-control text-left cursor-pointer ${
                    purchaseType === 'Subscribe'
                      ? 'border-2 border-primary bg-primary-fade'
                      : 'border border-rule'
                  }`}
                >
                  <div className="text-sm font-medium text-ink-dark">Subscribe &amp; Save 10%</div>
                  <div className="text-xs text-primary font-medium mt-0.5">
                    {formatPrice(selectedVariant.price * 0.9)}
                  </div>
                </button>
              </div>
            </div>

            <label className="flex items-center gap-3 p-3.5 rounded-control bg-bg-accent border border-rule cursor-pointer">
              <input
                type="checkbox"
                checked={giftRibbon}
                onChange={(e) => setGiftRibbon(e.target.checked)}
                className="accent-primary w-4 h-4"
              />
              <Gift className="w-4 h-4 text-primary shrink-0" />
              <span className="text-sm text-ink-dark">
                Include complimentary copper-gold gift ribbon (through Dec 31)
              </span>
            </label>

            <button
              type="button"
              onClick={() =>
                addToCart({
                  id: product.id,
                  slug: product.slug,
                  name: product.name,
                  fullTitle: product.fullTitle,
                  variantId: selectedVariant.id,
                  variantLabel: selectedVariant.label,
                  price: finalPrice,
                  image: gallery[0],
                  purchaseType,
                })
              }
              className="w-full bg-primary hover:bg-primary-hover text-inverse-bg-accent font-semibold label py-4 rounded-control transition-colors cursor-pointer"
            >
              Add to cart — {formatPrice(finalPrice)}
            </button>

            <div className="grid grid-cols-3 gap-2 pt-2 text-xs text-ink-light">
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-primary" /> 30-day returns
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-primary" /> Lab tested
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-primary" /> Ships from Austin
              </div>
            </div>
          </div>
        </div>

        <section className="pt-10 border-t border-rule grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <h2 className="font-heading text-3xl text-ink-dark">Questions about {product.name}</h2>
          </div>
          <div className="lg:col-span-8 divide-y divide-rule border-y border-rule">
            {FAQS.map((f) => (
              <details key={f.q} className="py-4">
                <summary className="cursor-pointer font-medium text-ink-dark">{f.q}</summary>
                <p className="mt-2 text-sm text-ink">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="pt-8 space-y-6">
          <h2 className="font-heading text-3xl text-ink-dark">Compare the other valleys</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {others.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
