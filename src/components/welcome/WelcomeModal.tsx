'use client';

import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { X, Gift, Sparkles, Check, Copy, ArrowRight } from 'lucide-react';
import { IslamicEmblem } from '@/components/ui/IslamicEmblem';
import { useCart } from '@/context/CartContext';

interface WelcomeModalProps {
  defaultCode?: string;
  defaultDiscount?: number;
}

const STORAGE_KEY = 'the_islamic_legacy_welcome_seen_v1';
const USER_COUPON_KEY = 'the_islamic_legacy_user_unique_code_v1';

export function WelcomeModal({
  defaultCode = 'LEGACY5',
  defaultDiscount = 5,
}: WelcomeModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [couponCode, setCouponCode] = useState(defaultCode);
  const [discountPercent, setDiscountPercent] = useState(defaultDiscount);
  const [isGenerating, setIsGenerating] = useState(false);
  const { applyCouponCode } = useCart();

  useEffect(() => {
    // Check if user has already seen welcome popup
    try {
      const hasSeen = localStorage.getItem(STORAGE_KEY);
      if (!hasSeen) {
        // Small delay so page renders smoothly first
        const timer = setTimeout(() => {
          setIsOpen(true);
        }, 1200);
        return () => clearTimeout(timer);
      }
    } catch {
      // Storage unavailable fallback
    }
  }, []);

  // Listen for manual trigger to view offer again
  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setIsRevealed(false); // Let them click Reveal to get a fresh random code each time
      setCopied(false);
    };
    window.addEventListener('open-welcome-modal', handleOpen);
    return () => window.removeEventListener('open-welcome-modal', handleOpen);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, 'true');
    } catch {}
  };

  const handleReveal = async () => {
    setIsRevealed(true);
    setCopied(false);

    // Trigger celebratory confetti burst
    try {
      confetti({
        particleCount: 75,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#d4af37', '#065f46', '#f3e5ab', '#ffffff'],
      });
    } catch {}

    // ALWAYS generate a brand new fresh random code every single time!
    setIsGenerating(true);
    try {
      const res = await fetch('/api/coupons/generate-unique', { method: 'POST' });
      const data = await res.json();
      if (data?.code) {
        setCouponCode(data.code);
        if (data.discountPercent) setDiscountPercent(data.discountPercent);
      }
    } catch (e) {
      // Dynamic fallback unique random code
      const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
      let suffix = '';
      for (let i = 0; i < 4; i++) {
        suffix += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      setCouponCode(`LEGACY5-${suffix}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(couponCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 3500);
    } catch {
      setCopied(true);
    }
  };

  const handleClaim = async () => {
    await handleCopyCode();
    await applyCouponCode(couponCode);
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-300 animate-fadeIn"
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-ivory-100 border border-gold-300 shadow-2xl transition-all transform scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Decorative Gold & Emerald Banner */}
        <div className="relative h-28 bg-emerald-900 bg-emerald-pattern flex items-center justify-center border-b border-gold-400/40">
          <button
            onClick={handleClose}
            aria-label="Close welcome offer modal"
            className="absolute top-3 right-3 p-1.5 rounded-full text-gold-200 hover:text-white hover:bg-emerald-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex flex-col items-center">
            <IslamicEmblem size={52} colorTheme="dark" className="filter drop-shadow-md" />
            <span className="text-[9px] tracking-[0.25em] uppercase text-gold-300 font-serif font-bold mt-1">
              THE ISLAMIC LEGACY
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="h-[1px] w-3 bg-gold-400/80 inline-block" />
              <span className="text-[7px] tracking-[0.15em] uppercase text-gold-200">
                Faith • Knowledge • Lifestyle
              </span>
              <span className="h-[1px] w-3 bg-gold-400/80 inline-block" />
            </div>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 md:p-8 text-center bg-ivory-100">
          {!isRevealed ? (
            // Stage 1: Initial Welcome Prompt
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-semibold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-gold-600" />
                <span>Special Welcome Greeting</span>
              </div>

              <h2
                id="welcome-modal-title"
                className="text-2xl md:text-3xl font-serif font-bold text-emerald-950"
              >
                You’re Special to Us.
              </h2>

              <p className="text-sm md:text-base text-gray-700 leading-relaxed max-w-md mx-auto">
                Welcome to The Islamic Legacy. Every customer is a valued part of our journey.
                As a special thank-you for visiting us, enjoy an exclusive offer on your order.
              </p>

              <div className="pt-3">
                <button
                  onClick={handleReveal}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-gold-200 font-cinzel font-semibold text-sm tracking-wider border border-gold-400 shadow-gold hover:shadow-gold-lg transition-all duration-200 group"
                >
                  <Gift className="w-4 h-4 text-gold-300 group-hover:scale-110 transition-transform" />
                  <span>Reveal My Special Offer</span>
                  <ArrowRight className="w-4 h-4 text-gold-400 ml-1 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleClose}
                  className="text-xs text-gray-500 hover:text-emerald-900 transition underline underline-offset-4"
                >
                  Continue browsing the store
                </button>
              </div>
            </div>
          ) : (
            // Stage 2: Revealed Special Offer & Code
            <div className="space-y-5 animate-fadeIn">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold-100 border border-gold-400 text-gold-700 mx-auto">
                <Gift className="w-6 h-6 animate-bounce" />
              </div>

              <div>
                <h2
                  id="welcome-modal-title"
                  className="text-2xl md:text-3xl font-serif font-bold text-emerald-950"
                >
                  Your Special Gift Is Here!
                </h2>
                <p className="text-sm text-gray-700 mt-1 max-w-sm mx-auto">
                  Enjoy a special discount on your next purchase as a thank-you from The Islamic Legacy.
                </p>
              </div>

              {/* Offer Card */}
              <div className="p-4 rounded-xl bg-white border border-gold-300 shadow-sm text-center space-y-3">
                <p className="text-sm font-medium text-emerald-900">
                  Because you’re special to us, enjoy{' '}
                  <span className="font-bold text-emerald-800 text-base">{discountPercent}% off</span>{' '}
                  your purchase.
                </p>

                <div className="p-2.5 rounded-lg bg-emerald-50 border border-dashed border-emerald-300 flex items-center justify-between gap-3">
                  <div className="text-left">
                    <p className="text-[11px] text-gray-500 uppercase tracking-wider">Coupon Code</p>
                    <p className="font-mono font-bold text-lg text-emerald-950 tracking-wider">
                      {isGenerating ? 'Generating...' : couponCode}
                    </p>
                  </div>
                  <button
                    onClick={handleCopyCode}
                    aria-label="Copy promotional code"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-900 hover:bg-emerald-800 text-gold-200 text-xs font-semibold tracking-wide border border-gold-400/50 shadow-sm transition"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-gold-300" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-xs text-emerald-800/80">
                  Use your exclusive code at checkout:{' '}
                  <span className="font-bold text-emerald-950">{couponCode}</span>
                </p>

                {copied && (
                  <p className="text-xs font-semibold text-emerald-700 bg-emerald-100/70 p-2 rounded-md animate-fadeIn">
                    ✓ Your special code is ready! Apply it at checkout to enjoy your discount.
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
                <button
                  onClick={handleClaim}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-gold-200 font-cinzel font-semibold text-sm tracking-wider border border-gold-400 shadow-gold hover:shadow-gold-lg transition"
                >
                  <Sparkles className="w-4 h-4 text-gold-300" />
                  <span>Claim My Discount</span>
                </button>
                <button
                  onClick={handleClose}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-transparent hover:bg-gray-200/60 text-gray-700 text-sm font-medium transition"
                >
                  Close & Shop Now
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
