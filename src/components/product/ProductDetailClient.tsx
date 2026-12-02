'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ShoppingBag,
  Heart,
  MessageCircle,
  Truck,
  RotateCcw,
  ShieldCheck,
  Check,
  Plus,
  Minus,
  Sparkles,
  Play,
  Film,
} from 'lucide-react';
import { Product } from '@/types';
import { formatPKR } from '@/lib/formatters';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

interface ProductDetailClientProps {
  product: Product;
  storeUrl?: string;
}

export function ProductDetailClient({
  product,
  storeUrl = 'https://theislamiclegacy.com',
}: ProductDetailClientProps) {
  const router = useRouter();
  const { addItem } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [selectedImage, setSelectedImage] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'delivery'>('desc');
  const [addedNotice, setAddedNotice] = useState(false);

  const isFavorited = isInWishlist(product.id);
  const displayPrice = product.salePrice ?? product.price;
  const hasDiscount = product.salePrice && product.salePrice < product.price;
  const savings = hasDiscount ? product.price - product.salePrice! : 0;
  const inStock = product.stock > 0;

  // WhatsApp Enquiry with specific product info
  const waMessage = encodeURIComponent(
    `Assalamu Alaikum! I’m interested in ${product.name}, listed at ${formatPKR(
      displayPrice
    )}. Could you please share more details? ${storeUrl}/product/${product.slug}`
  );
  const waUrl = `https://wa.me/923030403968?text=${waMessage}`;

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 3000);
  };

  const handleBuyNow = () => {
    addItem(product, quantity);
    router.push('/checkout');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
      {/* Left: Image Gallery */}
      <div className="lg:col-span-7 space-y-4">
        {/* Main Preview (Image or Video) */}
        <div className="relative aspect-square w-full rounded-3xl overflow-hidden bg-ivory-200 border border-gold-300 shadow-md">
          {showVideo && product.video ? (
            <video
              src={product.video}
              controls
              autoPlay
              className="w-full h-full object-contain bg-black"
            />
          ) : (
            <img
              src={product.images[selectedImage] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
          )}

          {hasDiscount && (
            <div className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-emerald-900 text-gold-200 font-cinzel text-xs font-bold tracking-wider shadow">
              Save {formatPKR(savings)}
            </div>
          )}

          {product.video && !showVideo && (
            <button
              onClick={() => setShowVideo(true)}
              className="absolute bottom-4 right-4 px-3.5 py-2 rounded-full bg-black/80 hover:bg-black text-white text-xs font-semibold flex items-center gap-1.5 shadow-lg backdrop-blur-md transition transform hover:scale-105"
            >
              <Play className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
              <span>Watch Video</span>
            </button>
          )}

          <button
            onClick={() => toggleWishlist(product.id)}
            aria-label={isFavorited ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md transition shadow ${
              isFavorited
                ? 'bg-red-50 text-red-500 border border-red-200'
                : 'bg-white/80 text-gray-600 hover:text-red-500 hover:bg-white'
            }`}
          >
            <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current text-red-500' : ''}`} />
          </button>
        </div>

        {/* Thumbnail Selector (Images + Video button) */}
        <div className="flex items-center gap-3 overflow-x-auto pb-2">
          {product.images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSelectedImage(idx);
                setShowVideo(false);
              }}
              className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition flex-shrink-0 ${
                !showVideo && selectedImage === idx
                  ? 'border-gold-500 shadow-gold'
                  : 'border-transparent opacity-70 hover:opacity-100'
              }`}
            >
              <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}

          {product.video && (
            <button
              onClick={() => setShowVideo(true)}
              className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition flex-shrink-0 flex flex-col items-center justify-center bg-purple-950 text-white ${
                showVideo
                  ? 'border-gold-500 shadow-gold'
                  : 'border-purple-300 opacity-80 hover:opacity-100'
              }`}
            >
              <Film className="w-6 h-6 text-gold-300 mb-1" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-gold-200">
                Video
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Right: Product Details & Purchase Actions */}
      <div className="lg:col-span-5 space-y-6">
        <div>
          <span className="text-xs uppercase font-cinzel font-semibold tracking-widest text-gold-700">
            {product.categoryName || 'The Islamic Legacy'}
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-950 mt-1">
            {product.name}
          </h1>
          <p className="text-xs font-mono text-gray-500 mt-1">SKU: {product.sku}</p>
        </div>

        {/* Pricing & Stock */}
        <div className="p-4 rounded-2xl bg-white border border-gold-200/80 shadow-sm space-y-2">
          <div className="flex items-baseline gap-3">
            <span className="font-serif text-3xl font-bold text-emerald-950">
              {formatPKR(displayPrice)}
            </span>
            {hasDiscount && (
              <span className="text-base text-gray-400 line-through">
                {formatPKR(product.price)}
              </span>
            )}
            {hasDiscount && (
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                Save {Math.round((savings / product.price) * 100)}%
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 pt-1">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                inStock ? 'bg-emerald-500' : 'bg-red-500'
              }`}
            />
            <span className="text-xs font-medium text-gray-700">
              {inStock ? (
                product.stock < 5 ? (
                  <span className="text-amber-700 font-semibold">
                    Low Stock: Only {product.stock} items left
                  </span>
                ) : (
                  <span className="text-emerald-700">In Stock — Ready for Dispatch</span>
                )
              ) : (
                <span className="text-red-600 font-semibold">Currently Out of Stock</span>
              )}
            </span>
          </div>
        </div>

        {/* Quantity and Actions */}
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Quantity:
            </span>
            <div className="flex items-center border border-gray-300 rounded-xl bg-white shadow-sm">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Decrease quantity"
                className="p-2 text-gray-600 hover:text-emerald-950 transition"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-4 text-sm font-bold text-emerald-950 font-mono">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(Math.min(product.stock || 10, quantity + 1))}
                aria-label="Increase quantity"
                className="p-2 text-gray-600 hover:text-emerald-950 transition"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={handleAddToCart}
              disabled={!inStock}
              className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-emerald-900 hover:bg-emerald-800 disabled:bg-gray-200 disabled:text-gray-400 text-gold-200 font-cinzel font-semibold text-xs tracking-wider border border-gold-400 shadow-gold hover:shadow-gold-lg transition"
            >
              <ShoppingBag className="w-4 h-4 text-gold-300" />
              <span>{inStock ? 'Add to Bag' : 'Out of Stock'}</span>
            </button>

            <button
              onClick={handleBuyNow}
              disabled={!inStock}
              className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gold-gradient hover:opacity-95 disabled:opacity-50 text-emerald-950 font-cinzel font-bold text-xs tracking-wider shadow-md transition"
            >
              <Sparkles className="w-4 h-4 text-emerald-950" />
              <span>Buy Now</span>
            </button>
          </div>

          {/* Product-Specific WhatsApp Enquiry Button */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white font-medium text-xs tracking-wide transition shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Enquire About This Product via WhatsApp</span>
          </a>

          {addedNotice && (
            <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 text-xs font-semibold flex items-center gap-2 animate-fadeIn">
              <Check className="w-4 h-4 text-emerald-700" />
              <span>Added to your shopping bag! Open your bag to checkout.</span>
            </div>
          )}
        </div>

        {/* Tabbed Product Details */}
        <div className="border-t border-gold-200/80 pt-6">
          <div className="flex border-b border-gray-200 gap-6 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('desc')}
              className={`pb-3 uppercase tracking-wider transition ${
                activeTab === 'desc'
                  ? 'border-b-2 border-emerald-900 text-emerald-950'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Description
            </button>
            <button
              onClick={() => setActiveTab('specs')}
              className={`pb-3 uppercase tracking-wider transition ${
                activeTab === 'specs'
                  ? 'border-b-2 border-emerald-900 text-emerald-950'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Specifications
            </button>
            <button
              onClick={() => setActiveTab('delivery')}
              className={`pb-3 uppercase tracking-wider transition ${
                activeTab === 'delivery'
                  ? 'border-b-2 border-emerald-900 text-emerald-950'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Delivery & Returns
            </button>
          </div>

          <div className="pt-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
            {activeTab === 'desc' && <p>{product.description}</p>}

            {activeTab === 'specs' && (
              <div className="space-y-2">
                {product.specifications && Object.keys(product.specifications).length > 0 ? (
                  Object.entries(product.specifications).map(([key, val]) => (
                    <div key={key} className="flex justify-between py-1.5 border-b border-gray-100 text-xs">
                      <span className="font-medium text-gray-500">{key}</span>
                      <span className="font-semibold text-emerald-950">{val}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-xs">Standard artisanal specifications apply.</p>
                )}
              </div>
            )}

            {activeTab === 'delivery' && (
              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <Truck className="w-4 h-4 text-gold-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-emerald-950">Nationwide Courier Dispatch</p>
                    <p className="text-gray-600">
                      Standard delivery takes 2 to 4 working days across Pakistan via trusted courier. Free shipping on orders over Rs. 3,500.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-gold-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-emerald-950">Payment on Delivery (COD)</p>
                    <p className="text-gray-600">
                      Inspect your parcel and pay cash upon delivery. Bank transfer also accepted.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <RotateCcw className="w-4 h-4 text-gold-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-emerald-950">7-Day Replacement Guarantee</p>
                    <p className="text-gray-600">
                      Should any item arrive damaged or incorrect, contact our WhatsApp team for an immediate replacement.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
