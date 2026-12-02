'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Shield, Gift } from 'lucide-react';
import { IslamicEmblem } from '@/components/ui/IslamicEmblem';

export function Hero() {
  const handleOpenOffer = () => {
    window.dispatchEvent(new CustomEvent('open-welcome-modal'));
  };

  return (
    <section className="relative overflow-hidden bg-emerald-950 text-ivory-100 py-16 sm:py-24 lg:py-28 border-b border-gold-400/30">
      {/* Background Decorative Islamic Radial Pattern */}
      <div className="absolute inset-0 bg-emerald-pattern opacity-40 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gold-400/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-emerald-700/20 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Top Brand Tag with Side Lines as requested */}
            <div className="inline-flex items-center gap-3 justify-center lg:justify-start">
              <span className="h-[1px] w-8 sm:w-12 bg-gold-400/80 inline-block" />
              <div className="flex items-center gap-2">
                <IslamicEmblem size={24} colorTheme="dark" />
                <span className="font-serif text-xs uppercase font-bold tracking-[0.25em] text-gold-300">
                  The Islamic Legacy
                </span>
              </div>
              <span className="h-[1px] w-8 sm:w-12 bg-gold-400/80 inline-block" />
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.18]">
              Bringing You Closer <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gold-gradient font-serif">
                to Your Deen
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-emerald-100/90 max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Authentic Islamic products for a meaningful life. Discover royal velvet prayer mats,
              natural gemstone misbaha, and sacred keepsakes crafted with reverence and devotion.
            </p>

            {/* Slogan from brand guidelines */}
            <p className="font-serif italic text-gold-200/90 text-sm sm:text-base">
              “More than products... it’s a legacy of faith.”
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                href="/shop"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-gold-gradient text-emerald-950 font-cinzel font-bold text-sm tracking-wider shadow-gold hover:shadow-gold-lg transition transform hover:-translate-y-0.5 group"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4 text-emerald-950 group-hover:translate-x-1 transition-transform" />
              </Link>

              <button
                onClick={handleOpenOffer}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-emerald-900/90 hover:bg-emerald-800 text-gold-200 border border-gold-400/40 text-sm font-semibold tracking-wide transition shadow-sm"
              >
                <Gift className="w-4 h-4 text-gold-400" />
                <span>Claim Welcome Offer (5% Off)</span>
              </button>
            </div>

            {/* Trust Snippet */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-6 text-xs text-emerald-200/80">
              <div className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-gold-400" />
                <span>100% Genuine Craftsmanship</span>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-gold-400/40" />
              <div className="flex items-center gap-1.5">
                <span>Nationwide Cash on Delivery</span>
              </div>
            </div>
          </div>

          {/* Right Hero Visual Feature (Holy Kaaba / Sacred Sanctuary) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative gold frame */}
              <div className="absolute -inset-3 rounded-3xl border border-gold-400/30 transform rotate-1 hidden sm:block" />
              <div className="relative rounded-2xl overflow-hidden border-2 border-gold-400/50 shadow-2xl bg-emerald-900 aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1000&q=85"
                  alt="The Holy Kaaba - The Islamic Legacy"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-transparent to-transparent" />

                {/* Floating Product Highlight Card */}
                <div className="absolute bottom-5 inset-x-5 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-gold-300 shadow-xl text-emerald-950">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-gold-700">
                        Featured Craft
                      </span>
                      <h4 className="font-serif font-bold text-sm text-emerald-950">
                        The Sultan Royal Velvet Janamaz
                      </h4>
                      <p className="text-xs font-semibold text-emerald-800 mt-0.5">
                        Rs. 4,250{' '}
                        <span className="text-[11px] text-gray-400 line-through font-normal">
                          Rs. 4,950
                        </span>
                      </p>
                    </div>
                    <Link
                      href="/product/the-sultan-royal-velvet-janamaz"
                      className="p-2.5 rounded-lg bg-emerald-900 text-gold-200 hover:bg-emerald-800 transition"
                      aria-label="View Sultan Velvet Janamaz"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
