'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, ArrowRight } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';

export default function WishlistPage() {
  const { wishlistIds } = useWishlist();

  return (
    <div className="py-12 sm:py-16 bg-ivory-100 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <div className="w-12 h-12 rounded-full bg-red-50 text-red-500 border border-red-200 flex items-center justify-center mx-auto">
            <Heart className="w-6 h-6 fill-current" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-emerald-950">
            Your Saved Devotion Pieces
          </h1>
          <p className="text-xs sm:text-sm text-gray-600">
            {wishlistIds.length} {wishlistIds.length === 1 ? 'item' : 'items'} saved in your personal wishlist.
          </p>
        </div>

        {wishlistIds.length === 0 ? (
          <div className="p-16 bg-white rounded-3xl border border-gold-200 text-center space-y-4 max-w-md mx-auto">
            <h3 className="font-serif font-bold text-lg text-emerald-950">
              Your wishlist is currently empty
            </h3>
            <p className="text-xs text-gray-500">
              Save your favorite prayer mats, misbaha, and gifts while exploring our collections.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-900 text-gold-200 text-xs font-cinzel font-semibold tracking-wider hover:bg-emerald-800 transition"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div className="bg-white p-6 rounded-3xl border border-gold-200 shadow-sm text-center space-y-4 max-w-md mx-auto">
            <p className="text-sm text-gray-700">
              You have {wishlistIds.length} saved products. Browse through our catalog to add them directly to your bag.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-900 text-gold-200 text-xs font-cinzel font-semibold tracking-wider"
            >
              <span>View All Catalog Items</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
