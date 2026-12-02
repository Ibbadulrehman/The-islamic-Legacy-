'use client';

import React from 'react';
import { Sparkles, Gift } from 'lucide-react';

interface AnnouncementBarProps {
  text?: string;
  enabled?: boolean;
}

export function AnnouncementBar({
  text = 'Thoughtful Islamic Essentials | Meaningful Gifts | Made with Care',
  enabled = true,
}: AnnouncementBarProps) {
  if (!enabled) return null;

  const handleOpenOffer = () => {
    window.dispatchEvent(new CustomEvent('open-welcome-modal'));
  };

  return (
    <aside aria-label="Store Announcement" className="relative bg-emerald-950 text-gold-200 border-b border-gold-400/20 text-xs py-2 px-4 select-none z-30">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 text-center">
        {/* Left spacer for balance on desktop */}
        <div className="hidden md:flex items-center gap-2 text-gold-300/80">
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
          <span className="font-cinzel text-[11px] tracking-widest uppercase">
            The Islamic Legacy
          </span>
        </div>

        {/* Center: Main announcement message */}
        <p className="font-medium tracking-wide text-ivory-100 flex items-center justify-center gap-2">
          <span>{text}</span>
          <span className="hidden sm:inline text-gold-400">•</span>
          <span className="hidden sm:inline text-gold-300 font-normal">
            Nationwide Cash on Delivery Across Pakistan
          </span>
        </p>

        {/* Right: Quick Special Offer Reveal Trigger */}
        <button
          onClick={handleOpenOffer}
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-gold-300 hover:text-white underline underline-offset-2 transition group"
        >
          <Gift className="w-3 h-3 text-gold-400 group-hover:scale-110 transition-transform" />
          <span>Claim Welcome Gift (5% Off)</span>
        </button>
      </div>
    </aside>
  );
}
