import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Play,
  ShieldCheck,
  Truck,
  Droplets,
  ArrowRight,
  Star,
  Plus,
} from 'lucide-react';
import { TASTING_SET, REVIEWS, FAQS } from '../data/siteData';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const { formatPrice, setVideoModal, activeProducts } = useStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterJoined, setNewsletterJoined] = useState(false);

  return (
    <main>
      {/* 1. Hero Section */}
      <section className="relative min-h-[21rem] sm:min-h-[26rem] md:min-h-[32rem] flex items-center overflow-hidden bg-inverse-bg-accent">
        <img
          src="/images/wadi-hero.jpg"
          alt="Raw golden Yemeni Sidr honeycomb dripping amber honey"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(15,11,7,0.95) 0%, rgba(15,11,7,0.72) 50%, rgba(15,11,7,0.25) 100%)',
          }}
        />

        <div className="container-site relative z-10 py-12 md:py-16 w-full">
          <div className="max-w-2xl space-y-4 sm:space-y-5">
            <p className="label text-honey">Wadi Doan · Marib · Haraz — Yemen</p>

            <h1
              className="font-heading text-white font-light tracking-tight"
              style={{ fontSize: 'clamp(1.95rem, 5vw, 3.4rem)', lineHeight: 1.06 }}
            >
              Pure Yemeni Sidr honey, bottled by valley
            </h1>

            <p className="text-base sm:text-lg text-ink max-w-xl leading-relaxed">
              Unirrigated mountain Sidr trees yield a scarce, mineral-rich nectar — cold-spun raw and shipped fresh from Austin, TX.
            </p>

            <div>
              <a
                href="#what-people-say"
                className="inline-flex items-center gap-2 text-xs text-white/90 hover:text-honey transition-colors"
              >
                <Droplets className="w-4 h-4 text-honey shrink-0" />
                <span className="font-medium text-sm text-white">4.9</span>
                <span className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-honey text-honey" />
                  ))}
                </span>
                <span className="label text-[11px] text-ink ml-1">
                  787 Verified US Reviews
                </span>
              </a>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#harvests"
                className="inline-flex items-center justify-center min-h-[44px] bg-primary hover:bg-primary-hover text-inverse-bg-accent font-semibold label px-6 sm:px-8 py-3 rounded-control transition-colors"
              >
                Explore the 2025 harvest — from {formatPrice(84)}
              </a>

              <button
                type="button"
                onClick={() =>
                  setVideoModal({
                    poster: '/images/wadi-hero.jpg',
                  })
                }
                className="inline-flex items-center gap-2 min-h-[44px] px-3 py-2 text-white hover:text-honey label transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Inside the harvest</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Badges Strip */}
      <section className="border-y border-rule bg-bg-accent">
        <div className="container-site py-5">
          <div className="grid grid-cols-3 md:flex md:items-center md:justify-center gap-4 md:gap-16 text-center">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-honey-wash flex items-center justify-center text-honey shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </span>
              <span className="label text-ink-dark">30-day guarantee</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-honey-wash flex items-center justify-center text-honey shrink-0">
                <Truck className="w-4 h-4" />
              </span>
              <span className="label text-ink-dark">Ships from Austin, TX</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-honey-wash flex items-center justify-center text-honey shrink-0">
                <Droplets className="w-4 h-4" />
              </span>
              <Link
                to="/how-we-vet-our-honey"
                className="label text-ink-dark underline underline-offset-4 hover:text-primary transition-colors"
              >
                US &amp; origin lab tested
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. This Season's Harvests (Synced with Admin Panel) */}
      <section id="harvests" className="section-pad bg-bg">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-8">
            <h2
              className="font-heading text-ink-dark leading-tight"
              style={{ fontSize: 'clamp(1.7rem, 3.4vw, 2.4rem)' }}
            >
              Late Autumn 2025 Harvest
            </h2>
            <p className="text-sm sm:text-base text-ink-light">
              Equal in purity — pick your valley by aroma and texture.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <Link
            to="/tasting-set"
            className="mt-8 flex items-center justify-between gap-4 bg-bg-warm hover:bg-bg-accent border border-rule rounded-card p-4 sm:p-5 transition-colors group"
          >
            <div className="flex items-center gap-4">
              <img
                src={TASTING_SET.image}
                alt={TASTING_SET.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-control object-cover shrink-0"
              />
              <div>
                <h3 className="font-heading text-xl sm:text-2xl text-ink-dark group-hover:text-primary transition-colors">
                  {TASTING_SET.subtitle}
                </h3>
                <p className="text-sm text-ink mt-0.5">
                  From {formatPrice(238)} · Three single-valley jars in a walnut flight box
                </p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-honey group-hover:translate-x-1 transition-transform shrink-0" />
          </Link>
        </div>
      </section>

      {/* 4. Social Proof & US Customer Reviews */}
      <section id="what-people-say" className="section-pad bg-honey-band honeycomb border-y border-rule">
        <div className="container-site">
          <h2
            className="font-heading text-ink-dark leading-tight mb-8"
            style={{ fontSize: 'clamp(1.7rem, 3.4vw, 2.4rem)' }}
          >
            4.9 out of 5 across US kitchens and pantries
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr] gap-5">
            <div className="bg-inverse-bg-accent border border-rule rounded-card p-5 flex gap-4 items-center shadow-[var(--shadow-card)]">
              <button
                type="button"
                onClick={() =>
                  setVideoModal({
                    poster: '/images/wadi-gifts.jpg',
                  })
                }
                className="relative w-24 sm:w-28 aspect-[3/4] rounded-control overflow-hidden shrink-0 group cursor-pointer"
                aria-label="Open tasting note story"
              >
                <img
                  src="/images/wadi-gifts.jpg"
                  alt="Chef Marcus Vance Tasting"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 left-2 w-8 h-8 rounded-full bg-honey text-inverse-bg-accent flex items-center justify-center shadow group-hover:scale-105 transition-transform">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
              </button>

              <div className="space-y-3 text-sm">
                <p className="text-white leading-relaxed">
                  &ldquo;Nothing in my pantry compares to cold-spun Yemeni Sidr — one spoonful of Doan Reserve transforms a cheese board or morning espresso.&rdquo;
                </p>
                <p className="text-xs text-ink-light leading-relaxed">
                  <span className="text-honey font-medium">Chef Marcus Vance</span> · Culinary Director, Austin, TX
                </p>
              </div>
            </div>

            {REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="bg-bg-accent border border-rule rounded-card p-5 flex flex-col justify-between gap-4 shadow-[var(--shadow-card)]"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-0.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-star text-star" />
                    ))}
                  </div>
                  <p className="text-sm text-ink-dark leading-relaxed">&ldquo;{rev.quote}&rdquo;</p>
                </div>

                <p className="text-xs text-ink-light leading-relaxed">
                  <span className="font-medium text-ink-dark">{rev.author}</span> · {rev.badge} ·{' '}
                  <Link
                    to={rev.productSlug}
                    className="underline underline-offset-2 text-honey hover:text-primary-hover"
                  >
                    {rev.product}
                  </Link>
                </p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs text-ink-light">
            Unedited reviews from verified US Wadi Gold customers.
          </p>
        </div>
      </section>

      {/* 5. Gifting Split Section */}
      <section className="section-pad bg-bg">
        <div className="container-site grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="aspect-[4/3] rounded-card overflow-hidden bg-bg-accent border border-rule">
            <img
              src="/images/wadi-gifts.jpg"
              alt="Wadi Gold luxury gift boxes tied with copper-gold satin ribbons"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-4 max-w-lg">
            <h2
              className="font-heading text-ink-dark leading-tight"
              style={{ fontSize: 'clamp(1.7rem, 3.4vw, 2.4rem)' }}
            >
              Gifting, the Yemeni way
            </h2>
            <p className="text-base text-ink leading-relaxed">
              Complimentary amber-gold ribbon wrapping and handwritten gift notes on every presentation box through December 31.
            </p>
            <div className="pt-2">
              <Link
                to="/gifts"
                className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-inverse-bg-accent font-semibold label px-8 py-3.5 rounded-control transition-colors"
              >
                Explore gift boxes
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ Section */}
      <section className="section-pad bg-bg-accent border-t border-rule">
        <div className="container-site grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5 space-y-5">
            <h2
              className="font-heading text-ink-dark leading-tight"
              style={{ fontSize: 'clamp(1.7rem, 3.4vw, 2.4rem)' }}
            >
              Common questions
            </h2>
            <div>
              <Link
                to="/shop"
                className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-inverse-bg-accent font-semibold label px-8 py-3.5 rounded-control transition-colors"
              >
                Shop all harvests
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-rule border-y border-rule">
            {FAQS.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-base font-medium text-ink-dark">
                  <span>{item.q}</span>
                  <Plus className="w-4 h-4 text-honey shrink-0 transition-transform duration-200 group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-sm text-ink leading-relaxed pr-6">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Closing Trust Banner & Inline Newsletter Card */}
      <section
        className="section-pad honeycomb border-t border-close-line"
        style={{
          backgroundImage: 'linear-gradient(to bottom, var(--color-close-top), var(--color-close-bottom))',
        }}
      >
        <div className="container-site space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-4">
              <p className="label text-primary">The Wadi Gold Promise</p>
              <h2
                className="font-heading text-ink-dark leading-tight"
                style={{ fontSize: 'clamp(1.7rem, 3.4vw, 2.4rem)' }}
              >
                Three checkpoints before we seal a jar
              </h2>
              <div className="pt-2 flex flex-wrap items-center gap-5">
                <Link
                  to="/how-we-vet-our-honey"
                  className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-inverse-bg-accent font-semibold label px-7 py-3.5 rounded-control transition-colors"
                >
                  Our testing process
                </Link>
                <Link
                  to="/harvests"
                  className="text-sm font-medium text-honey underline underline-offset-4 hover:text-primary-hover transition-colors"
                >
                  View batch records
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { num: '1', title: 'Rain-fed groves', desc: 'Wild Sidr trees in Wadi Doan, Marib, and Haraz with zero sugar feeding.' },
                { num: '2', title: 'Cold-spun extraction', desc: 'Gravity-strained from traditional clay hives without heat or fine filtration.' },
                { num: '3', title: 'Independent US & origin lab', desc: 'Pollen microscopy, moisture, and HMF verified before sealing in Austin, TX.' },
              ].map((step) => (
                <div key={step.num} className="flex items-start gap-4">
                  <span className="w-8 h-8 rounded-full border border-honey/60 bg-bg-accent text-honey font-heading text-lg flex items-center justify-center shrink-0">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="font-heading text-xl text-ink-dark">{step.title}</h3>
                    <p className="text-sm text-ink">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-bg-accent border border-rule border-t-4 border-t-primary rounded-card p-6 sm:p-8 shadow-[var(--shadow-card)] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <p className="label text-primary">First-time buyer?</p>
              <h3 className="font-heading text-2xl sm:text-3xl text-ink-dark">
                Take 10% off your first jar
              </h3>
              <p className="text-sm text-ink">
                Seasonal harvest alerts and valley dispatches — straight from our Austin team.
              </p>
            </div>

            {newsletterJoined ? (
              <p className="text-sm font-medium text-primary">
                Welcome to Wadi Gold! Use code WADIGOLD10 at checkout.
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newsletterEmail.trim()) setNewsletterJoined(true);
                }}
                className="flex flex-col sm:flex-row gap-2.5 w-full md:w-auto md:min-w-[360px]"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 bg-bg border border-rule rounded-control px-4 py-3 text-sm text-ink-dark focus:outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary-hover text-inverse-bg-accent font-semibold label px-7 py-3 rounded-control transition-colors cursor-pointer"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
