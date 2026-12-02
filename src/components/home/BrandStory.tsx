import React from 'react';
import Link from 'next/link';
import { IslamicEmblem } from '@/components/ui/IslamicEmblem';
import { ArrowRight } from 'lucide-react';

export function BrandStory() {
  return (
    <section id="story" className="relative py-20 sm:py-28 bg-emerald-950 text-ivory-100 overflow-hidden border-y border-gold-400/30">
      {/* Background Islamic Geometric Pattern */}
      <div className="absolute inset-0 bg-emerald-pattern opacity-30 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="inline-flex flex-col items-center gap-2">
          <IslamicEmblem size={68} colorTheme="dark" className="filter drop-shadow-xl" />
          <span className="font-serif text-sm font-bold tracking-[0.25em] uppercase text-white mt-1">
            THE ISLAMIC LEGACY
          </span>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="h-[1px] w-6 sm:w-10 bg-gold-400/80 inline-block" />
            <span className="font-serif text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-gold-300">
              Faith • Knowledge • Lifestyle
            </span>
            <span className="h-[1px] w-6 sm:w-10 bg-gold-400/80 inline-block" />
          </div>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
          “More Than a Product. <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gold-gradient font-serif">
            A Meaningful Reminder.”
          </span>
        </h2>

        <div className="space-y-5 text-sm sm:text-base text-emerald-100/90 max-w-3xl mx-auto leading-relaxed">
          <p>
            In a fast-paced world filled with fleeting trends, <strong className="text-white font-serif">The Islamic Legacy</strong> was founded on a simple, timeless principle: that the objects we invite into our sacred spaces should inspire quiet reflection, devotion, and gratitude.
          </p>
          <p>
            From the deliberate weight of handcrafted gemstone tasbeeh beads to memory-foam cushioned Turkish velvet prayer rugs, every single creation is thoughtfully curated with dignity, refined Islamic aesthetics, and uncompromised quality.
          </p>
          <p className="font-serif italic text-gold-200 text-base sm:text-lg">
            “Thoughtfully chosen for moments that matter. Designed to become cherished heirlooms in every home.”
          </p>
        </div>

        <div className="pt-4 flex justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gold-gradient text-emerald-950 font-cinzel font-bold text-xs tracking-wider shadow-gold hover:shadow-gold-lg transition transform hover:-translate-y-0.5"
          >
            <span>Discover The Entire Collection</span>
            <ArrowRight className="w-4 h-4 text-emerald-950" />
          </Link>
        </div>
      </div>
    </section>
  );
}
