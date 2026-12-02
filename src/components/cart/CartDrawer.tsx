'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, Tag, Check, Sparkles } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPKR } from '@/lib/formatters';

export function CartDrawer() {
  const {
    items,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateQuantity,
    removeItem,
    subtotal,
    appliedCoupon,
    discountAmount,
    shippingFee,
    finalTotal,
    freeShippingThreshold,
    applyCouponCode,
    removeCouponCode,
    totalItemCount,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponMessage, setCouponMessage] = useState<{ text: string; isError: boolean } | null>(null);

  if (!isCartDrawerOpen) return null;

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;

    setCouponLoading(true);
    setCouponMessage(null);
    const result = await applyCouponCode(couponInput);
    setCouponLoading(false);

    setCouponMessage({
      text: result.message,
      isError: !result.success,
    });

    if (result.success) {
      setCouponInput('');
    }
  };

  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart Drawer"
      className="fixed inset-0 z-50 overflow-hidden"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300"
        onClick={() => setIsCartDrawerOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-ivory-100 border-l border-gold-300 shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-5 border-b border-gold-200 bg-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200">
                <ShoppingBag className="w-5 h-5 text-emerald-800" />
              </div>
              <div>
                <h2 className="font-serif font-bold text-lg text-emerald-950">Your Shopping Bag</h2>
                <p className="text-xs text-gray-500">
                  {totalItemCount} {totalItemCount === 1 ? 'item' : 'items'} selected
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsCartDrawerOpen(false)}
              aria-label="Close cart drawer"
              className="p-2 text-gray-400 hover:text-emerald-950 rounded-lg hover:bg-ivory-200 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          {items.length > 0 && (
            <div className="px-5 py-3 bg-emerald-900 text-ivory-100 text-xs border-b border-gold-400/30">
              <div className="flex items-center justify-between mb-1.5 font-medium">
                <span>
                  {amountNeededForFreeShipping === 0 ? (
                    <span className="text-gold-300 flex items-center gap-1 font-semibold">
                      <Sparkles className="w-3.5 h-3.5" />
                      Congratulations! You unlocked Free Nationwide Delivery!
                    </span>
                  ) : (
                    <>
                      Add <span className="font-bold text-gold-300">{formatPKR(amountNeededForFreeShipping)}</span> more for Free Delivery
                    </>
                  )}
                </span>
                <span className="text-[11px] text-gold-300 font-mono">
                  {Math.round(freeShippingProgress)}%
                </span>
              </div>
              <div className="w-full h-1.5 bg-emerald-950 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gold-400 transition-all duration-500 rounded-full"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-gold-300 flex items-center justify-center text-emerald-800">
                  <ShoppingBag className="w-8 h-8 text-gold-600" />
                </div>
                <h3 className="font-serif font-bold text-xl text-emerald-950">
                  Your bag is currently empty
                </h3>
                <p className="text-sm text-gray-600 max-w-xs">
                  Discover timeless Islamic gifts, hand-carved tasbeeh, and sacred prayer essentials.
                </p>
                <button
                  onClick={() => setIsCartDrawerOpen(false)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-900 text-gold-200 text-xs font-cinzel font-semibold tracking-wider hover:bg-emerald-800 border border-gold-400 transition"
                >
                  <span>Explore Collections</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              items.map((item) => {
                const unitPrice = item.product.salePrice ?? item.product.price;
                const hasSale = item.product.salePrice && item.product.salePrice < item.product.price;

                return (
                  <div
                    key={item.product.id}
                    className="p-3.5 bg-white rounded-xl border border-gold-200/80 shadow-sm flex gap-3.5 items-center"
                  >
                    <div className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-lg overflow-hidden bg-ivory-200 border border-gold-200 flex-shrink-0">
                      <img
                        src={item.product.images[0] || 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=400&q=80'}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/product/${item.product.slug}`}
                        onClick={() => setIsCartDrawerOpen(false)}
                        className="font-serif font-semibold text-sm text-emerald-950 hover:text-gold-700 transition line-clamp-1"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-xs text-gray-500 mb-2">{item.product.categoryName}</p>

                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center border border-gray-200 rounded-lg bg-ivory-50">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-gray-600 hover:text-emerald-900 transition"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold text-emerald-950">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 text-gray-600 hover:text-emerald-900 transition"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="font-semibold text-sm text-emerald-950">
                            {formatPKR(unitPrice * item.quantity)}
                          </p>
                          {hasSale && (
                            <p className="text-[10px] text-gray-400 line-through">
                              {formatPKR(item.product.price * item.quantity)}
                            </p>
                          )}
                        </div>

                        <button
                          onClick={() => removeItem(item.product.id)}
                          aria-label="Remove item"
                          className="p-1.5 text-gray-400 hover:text-red-600 rounded-md hover:bg-red-50 transition ml-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer & Checkout Summary */}
          {items.length > 0 && (
            <div className="p-5 bg-white border-t border-gold-200 shadow-lg space-y-4">
              {/* Coupon input */}
              <div className="space-y-2">
                {!appliedCoupon ? (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Discount code (e.g. LEGACY5)"
                        className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 uppercase font-mono"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={couponLoading || !couponInput.trim()}
                      className="px-4 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 disabled:opacity-50 text-gold-200 text-xs font-semibold tracking-wider transition border border-gold-400/40"
                    >
                      {couponLoading ? '...' : 'Apply'}
                    </button>
                  </form>
                ) : (
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-emerald-50 border border-emerald-300 text-xs">
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-700" />
                      <div>
                        <span className="font-mono font-bold text-emerald-950">
                          {appliedCoupon.code}
                        </span>{' '}
                        <span className="text-emerald-700">
                          ({appliedCoupon.discountPercent}% off applied)
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={removeCouponCode}
                      className="text-xs text-red-600 hover:underline font-medium"
                    >
                      Remove
                    </button>
                  </div>
                )}

                {couponMessage && (
                  <p
                    className={`text-xs ${
                      couponMessage.isError ? 'text-red-600' : 'text-emerald-700'
                    }`}
                  >
                    {couponMessage.text}
                  </p>
                )}
              </div>

              {/* Price Calculation breakdown */}
              <div className="space-y-1.5 text-xs text-gray-600 border-t border-gray-100 pt-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-900">{formatPKR(subtotal)}</span>
                </div>

                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-700">
                    <span className="flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      Discount ({appliedCoupon.discountPercent}%)
                    </span>
                    <span className="font-semibold">-{formatPKR(discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Nationwide Courier Delivery</span>
                  <span className="font-semibold text-gray-900">
                    {shippingFee === 0 ? (
                      <span className="text-emerald-700 font-bold">FREE</span>
                    ) : (
                      formatPKR(shippingFee)
                    )}
                  </span>
                </div>

                <div className="flex justify-between text-base font-serif font-bold text-emerald-950 border-t border-gray-200 pt-2">
                  <span>Total Payable</span>
                  <span className="text-emerald-900">{formatPKR(finalTotal)}</span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="space-y-2">
                <Link
                  href="/checkout"
                  onClick={() => setIsCartDrawerOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-gold-200 font-cinzel font-semibold text-xs tracking-wider border border-gold-400 shadow-gold hover:shadow-gold-lg transition group"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4 text-gold-400 group-hover:translate-x-1 transition-transform" />
                </Link>

                <button
                  onClick={() => setIsCartDrawerOpen(false)}
                  className="w-full py-2 text-xs text-gray-500 hover:text-emerald-900 transition"
                >
                  Or continue browsing
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
