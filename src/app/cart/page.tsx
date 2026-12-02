'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Tag,
  Check,
  Truck,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPKR } from '@/lib/formatters';

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeItem,
    clearCart,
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

  const handleApply = async (e: React.FormEvent) => {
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

  const amountNeeded = Math.max(0, freeShippingThreshold - subtotal);

  if (items.length === 0) {
    return (
      <div className="py-20 bg-ivory-100 min-h-[70vh] flex items-center justify-center">
        <div className="max-w-md mx-auto text-center px-4 space-y-4">
          <div className="w-20 h-20 rounded-full bg-emerald-50 border border-gold-300 flex items-center justify-center mx-auto text-emerald-900 shadow-sm">
            <ShoppingBag className="w-9 h-9 text-gold-600" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-emerald-950">
            Your Shopping Bag Is Empty
          </h1>
          <p className="text-sm text-gray-600">
            You haven’t added any items to your bag yet. Explore our curated collections of prayer mats, tasbeeh, and decor.
          </p>
          <div className="pt-2">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-gold-200 font-cinzel font-semibold text-xs tracking-wider border border-gold-400 shadow-gold transition"
            >
              <span>Explore Collections</span>
              <ArrowRight className="w-4 h-4 text-gold-400" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 sm:py-16 bg-ivory-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <span className="text-xs uppercase font-cinzel font-semibold tracking-widest text-gold-700">
            Review Order
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-emerald-950 mt-1">
            Shopping Bag ({totalItemCount})
          </h1>
        </div>

        {/* Free Shipping Alert */}
        <div className="p-4 rounded-2xl bg-emerald-900 text-white border border-gold-400/40 shadow-sm flex items-center justify-between text-xs sm:text-sm">
          <div className="flex items-center gap-2.5">
            <Truck className="w-5 h-5 text-gold-400 flex-shrink-0" />
            <span>
              {amountNeeded === 0 ? (
                <strong className="text-gold-300">
                  Congratulations! You unlocked Free Nationwide Delivery across Pakistan.
                </strong>
              ) : (
                <>
                  Add <strong className="text-gold-300">{formatPKR(amountNeeded)}</strong> more to
                  qualify for <strong>Free Delivery</strong>.
                </>
              )}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Items Table */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white rounded-3xl border border-gold-200/80 shadow-sm overflow-hidden divide-y divide-gray-100">
              {items.map((item) => {
                const unitPrice = item.product.salePrice ?? item.product.price;
                const hasDiscount = item.product.salePrice && item.product.salePrice < item.product.price;

                return (
                  <div key={item.product.id} className="p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-center">
                    <div className="relative w-24 h-24 rounded-2xl overflow-hidden bg-ivory-200 border border-gold-200 flex-shrink-0">
                      <img
                        src={item.product.images[0] || 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=400&q=80'}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 space-y-1 text-center sm:text-left">
                      <p className="text-[11px] uppercase tracking-wider text-gold-700 font-semibold">
                        {item.product.categoryName}
                      </p>
                      <Link
                        href={`/product/${item.product.slug}`}
                        className="font-serif font-bold text-base text-emerald-950 hover:text-gold-700 transition"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-xs text-gray-500">Unit Price: {formatPKR(unitPrice)}</p>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center border border-gray-300 rounded-xl bg-ivory-50">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="p-2 text-gray-600 hover:text-emerald-950 transition"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-bold text-emerald-950 font-mono">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="p-2 text-gray-600 hover:text-emerald-950 transition"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Line Total */}
                    <div className="text-right min-w-[100px]">
                      <p className="font-serif font-bold text-base text-emerald-950">
                        {formatPKR(unitPrice * item.quantity)}
                      </p>
                      {hasDiscount && (
                        <p className="text-xs text-gray-400 line-through">
                          {formatPKR(item.product.price * item.quantity)}
                        </p>
                      )}
                    </div>

                    <button
                      onClick={() => removeItem(item.product.id)}
                      aria-label="Remove item"
                      className="p-2 text-gray-400 hover:text-red-600 rounded-lg transition"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between items-center pt-2">
              <Link
                href="/shop"
                className="text-xs font-semibold text-emerald-900 hover:text-gold-700 transition underline underline-offset-4"
              >
                ← Continue Shopping
              </Link>
              <button
                onClick={clearCart}
                className="text-xs text-red-600 hover:underline font-medium"
              >
                Clear Entire Bag
              </button>
            </div>
          </div>

          {/* Right Summary Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl border border-gold-300 p-6 shadow-sm space-y-5">
              <h2 className="font-serif font-bold text-lg text-emerald-950 border-b border-gray-100 pb-3">
                Order Summary
              </h2>

              {/* Coupon Form */}
              <div className="space-y-2">
                {!appliedCoupon ? (
                  <form onSubmit={handleApply} className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Discount code (e.g. LEGACY5)"
                        className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-gray-300 uppercase font-mono focus:outline-none focus:border-emerald-600"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={couponLoading || !couponInput.trim()}
                      className="px-4 py-2.5 rounded-xl bg-emerald-900 text-gold-200 text-xs font-semibold transition"
                    >
                      {couponLoading ? '...' : 'Apply'}
                    </button>
                  </form>
                ) : (
                  <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-xs">
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-700" />
                      <div>
                        <span className="font-mono font-bold text-emerald-950">
                          {appliedCoupon.code}
                        </span>{' '}
                        <span className="text-emerald-700">
                          ({appliedCoupon.discountPercent}% off)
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
                      couponMessage.isError ? 'text-red-600' : 'text-emerald-700 font-medium'
                    }`}
                  >
                    {couponMessage.text}
                  </p>
                )}
              </div>

              {/* Price Calculation breakdown */}
              <div className="space-y-2.5 text-xs sm:text-sm text-gray-600 border-t border-gray-100 pt-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-900">{formatPKR(subtotal)}</span>
                </div>

                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-700">
                    <span className="flex items-center gap-1">
                      <Tag className="w-3.5 h-3.5" />
                      Special Discount ({appliedCoupon.discountPercent}%)
                    </span>
                    <span className="font-semibold">-{formatPKR(discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Courier Delivery (Pakistan)</span>
                  <span className="font-semibold text-gray-900">
                    {shippingFee === 0 ? (
                      <span className="text-emerald-700 font-bold">FREE</span>
                    ) : (
                      formatPKR(shippingFee)
                    )}
                  </span>
                </div>

                <div className="flex justify-between text-lg font-serif font-bold text-emerald-950 border-t border-gray-200 pt-3">
                  <span>Final Total</span>
                  <span className="text-emerald-900">{formatPKR(finalTotal)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-gold-200 font-cinzel font-semibold text-xs tracking-wider border border-gold-400 shadow-gold hover:shadow-gold-lg transition group"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 text-gold-400 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
