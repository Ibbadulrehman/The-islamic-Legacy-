import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, TrendingUp, Flame } from 'lucide-react';
import { Hero } from '@/components/home/Hero';
import { TrustHighlights } from '@/components/home/TrustHighlights';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { BrandStory } from '@/components/home/BrandStory';
import { SpecialOfferBanner } from '@/components/home/SpecialOfferBanner';
import { CustomerSupportSection } from '@/components/home/CustomerSupportSection';
import { NewsletterSection } from '@/components/home/NewsletterSection';
import { ProductCard } from '@/components/product/ProductCard';
import { ReviewSection } from '@/components/reviews/ReviewSection';
import { getCategories, getProducts, getSettings, getReviews } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0; // Dynamic server rendering for live inventory

export default async function HomePage() {
  const [categories, featuredProducts, bestsellers, newArrivals, settings, approvedReviews] =
    await Promise.all([
      getCategories(),
      getProducts({ featured: true }),
      getProducts({ bestseller: true }),
      getProducts({ newArrival: true }),
      getSettings(),
      getReviews({ status: 'approved' }),
    ]);

  return (
    <div className="space-y-0">
      {/* 4. Premium Hero Section */}
      <Hero />

      {/* 5. Trust and Service Highlights */}
      <TrustHighlights />

      {/* 6. Shop by Category */}
      <CategoryGrid categories={categories} />

      {/* 7. Featured Products Section */}
      <section className="py-16 sm:py-20 bg-white border-b border-gold-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs uppercase font-cinzel font-semibold tracking-widest text-gold-700 mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Handpicked Treasures</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-emerald-950">
                Featured Products
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">
                Elevated devotional pieces loved for their timeless appeal and craftsmanship.
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-xs font-cinzel font-bold text-emerald-900 hover:text-gold-700 tracking-wider group"
            >
              <span>View All Products</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Bestsellers Section */}
      <section className="py-16 sm:py-20 bg-ivory-100 bg-islamic-pattern border-b border-gold-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs uppercase font-cinzel font-semibold tracking-widest text-gold-700 mb-2">
                <Flame className="w-3.5 h-3.5 text-orange-500" />
                <span>Customer Favorites</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-emerald-950">
                Bestsellers
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">
                Our most cherished Islamic lifestyle essentials and blessed gifts.
              </p>
            </div>
            <Link
              href="/shop?sort=popular"
              className="inline-flex items-center gap-2 text-xs font-cinzel font-bold text-emerald-900 hover:text-gold-700 tracking-wider group"
            >
              <span>Explore Bestsellers</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestsellers.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. New Arrivals Section */}
      <section className="py-16 sm:py-20 bg-white border-b border-gold-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs uppercase font-cinzel font-semibold tracking-widest text-gold-700 mb-2">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-700" />
                <span>Fresh Craftsmanship</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-emerald-950">
                New Arrivals
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">
                Recently released creations to enrich your home, family, and spiritual routine.
              </p>
            </div>
            <Link
              href="/shop?sort=new"
              className="inline-flex items-center gap-2 text-xs font-cinzel font-bold text-emerald-900 hover:text-gold-700 tracking-wider group"
            >
              <span>See Newest Additions</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. Brand Story: “More Than a Product. A Meaningful Reminder.” */}
      <BrandStory />

      {/* 11. Special Offer Banner */}
      <SpecialOfferBanner
        couponCode={settings.welcomeOfferCouponCode}
        discountPercent={settings.welcomeOfferDiscountPercent}
      />

      {/* 12. Customer Support and WhatsApp CTA */}
      <CustomerSupportSection
        whatsappNumber={settings.whatsappNumber.replace(/[^0-9]/g, '')}
        supportEmail={settings.supportEmail}
      />

      {/* 13. Customer Reviews at the end of the website */}
      <ReviewSection
        initialReviews={approvedReviews.slice(0, 12)}
        mode="home"
        heading="Customer Reflections & Reviews"
        subheading="Verified words from customers across Pakistan. Every review is moderated from our Admin Console."
      />

      {/* 14. Newsletter Signup */}
      <NewsletterSection />
    </div>
  );
}
