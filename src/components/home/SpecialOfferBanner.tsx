'use client';

import React, { useState } from 'react';
import { Gift, Copy, Check, Sparkles } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface SpecialOfferBannerProps {
  couponCode?: string;
  discountPercent?: number;
}

export function SpecialOfferBanner({
  couponCode = 'LEGACY5',
  discountPercent = 5,
}: SpecialOfferBannerProps) {
  const [copied, setCopied] = useState(false);
  const { applyCouponCode } = useCart();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(couponCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(true);
    }
  };

  const handleClaim = async () => {
    await handleCopy();
    await applyCouponCode(couponCode);
  };

  return (
    <section className="py-12 bg-white border-b border-gold-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-emerald-900 bg-emerald-pattern border-2 border-gold-400 p-8 sm:p-12 text-white shadow-xl">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center lg:text-left max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-400/20 text-gold-300 text-xs font-semibold tracking-wider uppercase border border-gold-400/40">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Exclusive Welcome Courtesy</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-4xl font-bold text-white">
                “You’re Special to Us.”
              </h3>
              <p className="text-sm text-emerald-100/90 leading-relaxed">
                Because you’re special to us, enjoy {discountPercent}% off your order. Use code{' '}
                <span className="font-mono font-bold text-gold-300">{couponCode}</span> at checkout.
              </p>
            </div>

            {/* Code Box & Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
              <div className="flex items-center justify-between gap-3 px-5 py-3 rounded-xl bg-emerald-950/80 border border-dashed border-gold-400 w-full sm:w-auto">
                <div className="text-left">
                  <span className="text-[10px] text-gold-400 uppercase tracking-wider block">
                    Promo Code
                  </span>
                  <span className="font-mono font-bold text-lg text-white tracking-wider">
                    {couponCode}
                  </span>
                </div>
                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-gold-200 text-xs font-semibold tracking-wide border border-gold-400/50 transition"
                  aria-label="Copy promo code"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-gold-300" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <button
                onClick={handleClaim}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gold-gradient text-emerald-950 font-cinzel font-bold text-xs tracking-wider shadow-gold hover:shadow-gold-lg transition"
              >
                <Gift className="w-4 h-4 text-emerald-950" />
                <span>Apply to Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
