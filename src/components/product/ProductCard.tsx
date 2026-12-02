'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, Heart, MessageCircle, Film } from 'lucide-react';
import { Product } from '@/types';
import { formatPKR } from '@/lib/formatters';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const isFavorited = isInWishlist(product.id);
  const displayPrice = product.salePrice ?? product.price;
  const hasDiscount = product.salePrice && product.salePrice < product.price;
  const savings = hasDiscount ? product.price - product.salePrice! : 0;
  const isOutOfStock = product.stock <= 0;

  // Product specific WhatsApp message
  const waProductText = encodeURIComponent(
    `Assalamu Alaikum! I’m interested in ${product.name}, listed at ${formatPKR(
      displayPrice
    )}. Could you please share more details? https://theislamiclegacy.com/product/${product.slug}`
  );
  const waProductUrl = `https://wa.me/923030403968?text=${waProductText}`;

  return (
    <div className="group relative bg-white rounded-2xl border border-gold-200/80 shadow-sm hover:shadow-gold hover:border-gold-300 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Image container */}
      <div className="relative aspect-square w-full overflow-hidden bg-ivory-200">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images[0] || 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=800&q=80'}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {hasDiscount && (
            <span className="px-2.5 py-1 rounded-full bg-emerald-900 text-gold-200 font-cinzel text-[11px] font-bold tracking-wider shadow">
              Save {formatPKR(savings)}
            </span>
          )}
          {product.video && (
            <span className="px-2 py-0.5 rounded-full bg-purple-900/90 text-purple-200 text-[10px] font-bold tracking-wider uppercase shadow flex items-center gap-1 backdrop-blur-sm">
              <Film className="w-2.5 h-2.5 text-gold-300" /> Video
            </span>
          )}
          {product.bestseller && (
            <span className="px-2.5 py-0.5 rounded-full bg-gold-500 text-emerald-950 text-[10px] font-bold tracking-wider uppercase shadow">
              Bestseller
            </span>
          )}
          {product.newArrival && (
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-800 text-white text-[10px] font-semibold tracking-wider uppercase shadow">
              New
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label={isFavorited ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all shadow-sm z-10 ${
            isFavorited
              ? 'bg-red-50 text-red-500 border border-red-200'
              : 'bg-white/80 text-gray-600 hover:text-red-500 hover:bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current text-red-500' : ''}`} />
        </button>

        {/* Out of stock overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-white/70 backdrop-blur-[1px] flex items-center justify-center">
            <span className="px-3 py-1 rounded-md bg-gray-900 text-white text-xs font-semibold tracking-wider uppercase">
              Sold Out
            </span>
          </div>
        )}
      </div>

      {/* Details container */}
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          <p className="text-[11px] font-medium text-gold-700 uppercase tracking-widest mb-1">
            {product.categoryName || 'Islamic Legacy'}
          </p>
          <Link href={`/product/${product.slug}`} className="block">
            <h3 className="font-serif font-semibold text-base text-emerald-950 group-hover:text-gold-700 transition line-clamp-2">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-4 pt-3 border-t border-gray-100">
          <div className="flex items-baseline gap-2 mb-3">
            <span className="font-serif text-lg font-bold text-emerald-950">
              {formatPKR(displayPrice)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-gray-400 line-through">
                {formatPKR(product.price)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => addItem(product, 1)}
              disabled={isOutOfStock}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-900 hover:bg-emerald-800 disabled:bg-gray-200 disabled:text-gray-400 text-gold-200 text-xs font-cinzel font-semibold tracking-wider border border-gold-400/50 shadow-sm transition group/btn"
            >
              <ShoppingBag className="w-3.5 h-3.5 group-hover/btn:scale-110 transition-transform" />
              <span>{isOutOfStock ? 'Sold Out' : 'Add to Bag'}</span>
            </button>

            <a
              href={waProductUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Enquire on WhatsApp with product details"
              aria-label={`Enquire about ${product.name} on WhatsApp`}
              className="p-2.5 rounded-xl border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366] hover:text-white transition shadow-sm flex-shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
