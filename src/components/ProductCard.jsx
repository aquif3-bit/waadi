import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }) {
  const { formatPrice, addToCart } = useStore();
  const variants = product.variants && product.variants.length > 0
    ? product.variants
    : [{ id: `${product.id}-default`, label: 'Standard', price: 89.0, available: true }];

  const firstAvailable = variants.find((v) => v.available) || variants[0];
  const [selectedVariantId, setSelectedVariantId] = useState(firstAvailable.id);
  const selectedVariant = variants.find((v) => v.id === selectedVariantId) || firstAvailable;

  const handleAdd = () => {
    if (!selectedVariant.available) return;
    addToCart({
      id: product.id,
      slug: product.slug,
      name: product.name,
      fullTitle: product.fullTitle || product.name,
      variantId: selectedVariant.id,
      variantLabel: selectedVariant.label,
      price: Number(selectedVariant.price),
      image: product.image || '/images/wadi-jar-doan.jpg',
      purchaseType: 'One-time',
    });
  };

  return (
    <article className="bg-bg-accent border border-rule rounded-card overflow-hidden flex flex-row sm:flex-col transition-all hover:border-primary/60 hover:shadow-[var(--shadow-card)]">
      <Link
        to={`/products/${product.slug}`}
        className="w-32 sm:w-full shrink-0 aspect-square bg-bg-warm overflow-hidden block"
      >
        <img
          src={product.image || '/images/wadi-jar-doan.jpg'}
          alt={product.fullTitle || product.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
        />
      </Link>

      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-4">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <Link to={`/products/${product.slug}`} className="hover:text-primary transition-colors">
              <h3 className="font-heading text-2xl text-ink-dark">{product.name}</h3>
            </Link>
            <span className="text-xs text-honey/90">{product.region}</span>
          </div>
          <p className="text-sm text-ink mt-1">{product.tastingNotes}</p>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {variants.map((v) => {
              const isSelected = v.id === selectedVariant.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  disabled={!v.available}
                  onClick={() => setSelectedVariantId(v.id)}
                  className={`px-2.5 py-2 rounded-control text-left transition-colors ${
                    !v.available
                      ? 'border border-dashed border-a35 text-ink-faint cursor-not-allowed bg-bg/50'
                      : isSelected
                      ? 'border-2 border-primary bg-primary-fade text-ink-dark cursor-pointer'
                      : 'border border-rule hover:border-primary/50 text-ink-dark cursor-pointer bg-bg/40'
                  }`}
                >
                  <div className="text-xs font-medium">{v.label}</div>
                  <div className="text-xs mt-0.5 text-honey">
                    {v.available ? formatPrice(v.price) : v.statusText || 'Unavailable'}
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={!selectedVariant.available}
            onClick={handleAdd}
            className="w-full min-h-[44px] bg-primary hover:bg-primary-hover disabled:opacity-40 text-inverse-bg-accent font-semibold label rounded-control transition-colors cursor-pointer"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
