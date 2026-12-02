'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  ShieldCheck,
  Gift,
} from 'lucide-react';
import { IslamicEmblem } from '@/components/ui/IslamicEmblem';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

export function Navbar() {
  const pathname = usePathname();
  const { totalItemCount, setIsCartDrawerOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Skip showing customer storefront navbar in admin views
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/shop?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'All Collections', href: '/shop' },
    { label: 'Prayer & Worship', href: '/category/prayer-worship' },
    { label: 'Tasbeeh', href: '/category/tasbeeh' },
    { label: 'Decor', href: '/category/islamic-decor' },
    { label: 'Eid & Hajj', href: '/category/eid-essentials' },
    { label: 'Our Story', href: '/#story' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-ivory-100/95 backdrop-blur-md border-b border-gold-300/40 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Mobile menu trigger */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
              className="p-2 rounded-lg text-emerald-950 hover:bg-ivory-200 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Brand Identity / Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <IslamicEmblem size={46} className="filter drop-shadow-sm group-hover:scale-105 transition-transform duration-300" />
            <div className="flex flex-col">
              <span className="font-serif text-[10px] tracking-[0.25em] text-gold-700 uppercase font-semibold">
                THE
              </span>
              <span className="font-serif text-lg sm:text-xl font-bold tracking-[0.14em] text-emerald-950 uppercase group-hover:text-emerald-800 transition leading-tight">
                ISLAMIC LEGACY
              </span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="h-[1px] w-4 sm:w-6 bg-gold-400 inline-block" />
                <span className="text-[8px] sm:text-[9px] tracking-[0.18em] text-emerald-900 font-medium uppercase whitespace-nowrap">
                  FAITH | KNOWLEDGE | LIFESTYLE
                </span>
                <span className="h-[1px] w-4 sm:w-6 bg-gold-400 inline-block" />
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative py-1 transition-colors duration-200 tracking-wide ${
                    isActive
                      ? 'text-emerald-900 font-semibold border-b-2 border-gold-500'
                      : 'text-gray-700 hover:text-emerald-900'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons (Search, Wishlist, Cart, Admin) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Toggle */}
            <div className="relative">
              {searchOpen ? (
                <form
                  onSubmit={handleSearchSubmit}
                  className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center bg-white border border-gold-300 rounded-full shadow-lg z-50 w-64 md:w-80 overflow-hidden"
                >
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search tasbeeh, janamaz..."
                    autoFocus
                    className="w-full pl-4 pr-9 py-2 text-xs focus:outline-none text-emerald-950"
                  />
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="p-2 text-gray-400 hover:text-gray-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search store products"
                  className="p-2.5 text-emerald-950 hover:text-gold-700 rounded-full hover:bg-ivory-200 transition"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Wishlist Link with counter */}
            <Link
              href="/wishlist"
              aria-label={`View wishlist (${wishlistCount} items)`}
              className="relative p-2.5 text-emerald-950 hover:text-gold-700 rounded-full hover:bg-ivory-200 transition"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-gold-600 text-white text-[10px] font-bold flex items-center justify-center animate-fadeIn">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Shopping Bag Trigger with live counter */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              aria-label={`Open shopping cart (${totalItemCount} items)`}
              className="relative flex items-center gap-2 p-2.5 sm:px-3 sm:py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-gold-200 border border-gold-400/50 shadow-sm transition group"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-105 transition-transform" />
              <span className="hidden sm:inline font-cinzel text-xs font-semibold tracking-wider">
                Bag
              </span>
              {totalItemCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-gold-400 text-emerald-950 text-xs font-bold flex items-center justify-center font-mono">
                  {totalItemCount}
                </span>
              )}
            </button>

            {/* Admin Portal quick link */}
            <Link
              href="/admin"
              title="Admin Console"
              className="hidden md:flex p-2 text-gray-400 hover:text-emerald-950 rounded-lg hover:bg-ivory-200 transition"
              aria-label="Admin portal"
            >
              <ShieldCheck className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gold-200 bg-white shadow-xl animate-fadeIn">
          <div className="px-4 pt-3 pb-6 space-y-3">
            {/* Mobile Search Input */}
            <form onSubmit={handleSearchSubmit} className="relative mb-4">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600"
              />
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            </form>

            <div className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-800 hover:bg-emerald-50 hover:text-emerald-900 transition"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600">
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-1.5 text-emerald-900 font-semibold"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Console</span>
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  window.dispatchEvent(new CustomEvent('open-welcome-modal'));
                }}
                className="flex items-center gap-1 text-gold-700 font-medium"
              >
                <Gift className="w-3.5 h-3.5" />
                <span>Special Offer</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
