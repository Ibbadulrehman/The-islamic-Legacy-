'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IslamicEmblem } from '@/components/ui/IslamicEmblem';
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Truck,
  RotateCcw,
} from 'lucide-react';

export function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="bg-emerald-950 text-ivory-100 border-t border-gold-400/30">
      {/* Upper highlights section */}
      <div className="border-b border-emerald-900/80 bg-emerald-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald-900 border border-gold-400/50 flex items-center justify-center text-gold-300">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-semibold text-white">Nationwide Delivery</h4>
                <p className="text-xs text-emerald-200/80 mt-0.5">
                  Reliable Cash on Delivery across Pakistan. Free over Rs. 3,500.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald-900 border border-gold-400/50 flex items-center justify-center text-gold-300">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-semibold text-white">Artisanal Purity</h4>
                <p className="text-xs text-emerald-200/80 mt-0.5">
                  Halal, fragrance-free ihram essentials and hand-finished sacred goods.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald-900 border border-gold-400/50 flex items-center justify-center text-gold-300">
                <RotateCcw className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-semibold text-white">Dedicated Support</h4>
                <p className="text-xs text-emerald-200/80 mt-0.5">
                  Direct WhatsApp concierge for sizing, gifting, and custom orders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <IslamicEmblem size={50} colorTheme="dark" />
              <div>
                <span className="font-serif text-[10px] tracking-[0.25em] text-gold-400 uppercase font-bold block">
                  THE
                </span>
                <span className="font-serif text-lg font-bold tracking-[0.14em] text-white uppercase block leading-tight">
                  ISLAMIC LEGACY
                </span>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="h-[1px] w-4 bg-gold-400/70 inline-block" />
                  <span className="text-[8px] tracking-[0.16em] text-gold-300 uppercase whitespace-nowrap">
                    Faith • Knowledge • Lifestyle
                  </span>
                  <span className="h-[1px] w-4 bg-gold-400/70 inline-block" />
                </div>
              </div>
            </div>
            <p className="text-xs text-emerald-200/80 leading-relaxed">
              Curating elevated lifestyle essentials rooted in Islamic tradition, mindful remembrance,
              and timeless craftsmanship for modern Muslim living.
            </p>
            <p className="font-serif italic text-gold-300/90 text-xs">
              “More than products... it’s a legacy of faith.”
            </p>
          </div>

          {/* Collections Column */}
          <div>
            <h5 className="font-cinzel text-sm font-semibold tracking-wider text-gold-300 uppercase mb-4">
              Collections
            </h5>
            <ul className="space-y-2.5 text-xs text-emerald-100/80">
              <li>
                <Link href="/category/prayer-worship" className="hover:text-gold-300 transition">
                  Prayer & Worship
                </Link>
              </li>
              <li>
                <Link href="/category/tasbeeh" className="hover:text-gold-300 transition">
                  Handcrafted Tasbeeh
                </Link>
              </li>
              <li>
                <Link href="/category/salah-trackers" className="hover:text-gold-300 transition">
                  Salah Trackers & Planners
                </Link>
              </li>
              <li>
                <Link href="/category/islamic-decor" className="hover:text-gold-300 transition">
                  Islamic Home Decor
                </Link>
              </li>
              <li>
                <Link href="/category/eid-essentials" className="hover:text-gold-300 transition">
                  Eid Essentials
                </Link>
              </li>
              <li>
                <Link href="/category/hajj-umrah-essentials" className="hover:text-gold-300 transition">
                  Hajj & Umrah Essentials
                </Link>
              </li>
              <li>
                <Link href="/category/niqab" className="hover:text-gold-300 transition">
                  Modest Niqabs
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care Column */}
          <div>
            <h5 className="font-cinzel text-sm font-semibold tracking-wider text-gold-300 uppercase mb-4">
              Customer Care
            </h5>
            <ul className="space-y-2.5 text-xs text-emerald-100/80">
              <li>
                <Link href="/#story" className="hover:text-gold-300 transition">
                  About Our Brand
                </Link>
              </li>
              <li>
                <Link href="/#support" className="hover:text-gold-300 transition">
                  Delivery & Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/#support" className="hover:text-gold-300 transition">
                  Return & Exchange Policy
                </Link>
              </li>
              <li>
                <button
                  onClick={() => window.dispatchEvent(new CustomEvent('open-welcome-modal'))}
                  className="hover:text-gold-300 transition text-left"
                >
                  Special Welcome Offer
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="space-y-3.5">
            <h5 className="font-cinzel text-sm font-semibold tracking-wider text-gold-300 uppercase mb-4">
              Direct Contact
            </h5>
            <div className="flex items-start gap-3 text-xs text-emerald-100/90">
              <Phone className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">WhatsApp Business</p>
                <a
                  href="https://wa.me/923030403968"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold-300 hover:underline"
                >
                  +92 303 0403968
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs text-emerald-100/90">
              <Mail className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Customer Assistance</p>
                <p className="text-emerald-200/80">care@theislamiclegacy.com</p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs text-emerald-100/90">
              <MapPin className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Origin</p>
                <p className="text-emerald-200/80">Lahore & Karachi, Pakistan</p>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-[11px] text-emerald-300/70">
                Payment Methods: Cash on Delivery (COD), Meezan Bank, JazzCash, EasyPaisa.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-emerald-900 py-6 px-4 text-center text-xs text-emerald-300/60 bg-emerald-950">
        <p>© {new Date().getFullYear()} The Islamic Legacy. All rights reserved. Timeless. Meaningful. Elegant.</p>
        <p className="text-[10px] mt-1 text-emerald-400/40">
          “Thoughtfully chosen for moments that matter.”
        </p>
      </div>
    </footer>
  );
}
