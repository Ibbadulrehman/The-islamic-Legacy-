import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
  variant?: 'emblem-only' | 'full' | 'horizontal';
  theme?: 'dark' | 'light' | 'emerald';
}

export function IslamicLegacyLogo({
  className = '',
  size = 56,
  variant = 'full',
  theme = 'light',
}: LogoProps) {
  // Theme colors
  const emeraldColor = theme === 'emerald' ? '#ffffff' : '#0a3d31';
  const goldPrimary = '#d4af37';
  const goldSecondary = '#c5a059';
  const goldLight = '#f3e5ab';
  const textColor = theme === 'dark' || theme === 'emerald' ? '#ffffff' : '#0a3d31';
  const subtextColor = theme === 'dark' || theme === 'emerald' ? '#d4af37' : '#73501d';

  return (
    <div className={`inline-flex items-center ${variant === 'full' ? 'flex-col text-center' : 'gap-3'} ${className}`}>
      {/* SVG Emblem */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0 transition-transform duration-300"
        aria-label="The Islamic Legacy Logo"
      >
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={goldLight} />
            <stop offset="50%" stopColor={goldPrimary} />
            <stop offset="100%" stopColor={goldSecondary} />
          </linearGradient>
          <linearGradient id="emeraldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0c4a3b" />
            <stop offset="100%" stopColor={emeraldColor} />
          </linearGradient>
        </defs>

        {/* 1. Golden Crescent Moon on Top of the Dome */}
        <path
          d="M60 8 C60 8 64 12 64 16 C64 20 60.5 23 56 22.5 C61 24.5 67 22 67 15.5 C67 11 63 8 60 8 Z"
          fill="url(#goldGradient)"
        />

        {/* 2. Mosque Dome Arch with Side Pillars (Deep Emerald) */}
        {/* Left Pillar */}
        <rect x="22" y="52" width="5.5" height="18" rx="1" fill="url(#emeraldGradient)" />
        <rect x="20" y="51" width="9.5" height="2.5" rx="0.5" fill="url(#emeraldGradient)" />
        <rect x="20" y="68" width="9.5" height="2.5" rx="0.5" fill="url(#emeraldGradient)" />

        {/* Right Pillar */}
        <rect x="92.5" y="52" width="5.5" height="18" rx="1" fill="url(#emeraldGradient)" />
        <rect x="90.5" y="51" width="9.5" height="2.5" rx="0.5" fill="url(#emeraldGradient)" />
        <rect x="90.5" y="68" width="9.5" height="2.5" rx="0.5" fill="url(#emeraldGradient)" />

        {/* The Pointed Dome Arch Outline */}
        <path
          d="M24.7 51 C24.7 32 38 18 60 18 C82 18 95.3 32 95.3 51"
          stroke="url(#emeraldGradient)"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />

        {/* Inner Arch Curve for architectural depth */}
        <path
          d="M27.7 51 C27.7 34 39.5 21.5 60 21.5 C80.5 21.5 92.3 34 92.3 51"
          stroke="#072d24"
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
        />

        {/* 3. Open Quran / Book with Layered Golden Wings */}
        {/* Lower/Bottom Page Layer (Deeper gold/shadow) */}
        <path
          d="M60 82 C44 76 26 80 14 86 C22 79 38 73 60 76 C82 73 98 79 106 86 C94 80 76 76 60 82 Z"
          fill="#a67c1e"
        />

        {/* Main Upper Pages (Luminous Gold Gradient) */}
        {/* Left Open Page */}
        <path
          d="M60 77 C45 68 28 72 16 80 C27 72 45 69 60 75 Z"
          fill="url(#goldGradient)"
        />
        <path
          d="M60 75 C45 66 26 71 18 78 C25 68 45 64 60 71 Z"
          fill="url(#goldGradient)"
        />

        {/* Right Open Page */}
        <path
          d="M60 77 C75 68 92 72 104 80 C93 72 75 69 60 75 Z"
          fill="url(#goldGradient)"
        />
        <path
          d="M60 75 C75 66 94 71 102 78 C95 68 75 64 60 71 Z"
          fill="url(#goldGradient)"
        />

        {/* Central Spine Marker & Page Crease */}
        <path
          d="M60 67 L60 83"
          stroke="#73501d"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      {/* Brand Name & Tagline */}
      {variant !== 'emblem-only' && (
        <div className={`flex flex-col ${variant === 'full' ? 'items-center mt-1.5' : 'text-left'}`}>
          <span
            className="font-serif tracking-[0.28em] text-[10px] sm:text-[11px] uppercase font-bold"
            style={{ color: subtextColor }}
          >
            The
          </span>
          <span
            className="font-serif font-extrabold tracking-[0.14em] text-base sm:text-lg leading-tight uppercase"
            style={{ color: textColor }}
          >
            Islamic Legacy
          </span>

          {/* Slogan with side lines as requested */}
          <div className="flex items-center gap-2 mt-1 w-full justify-center">
            <span className="h-[1px] w-6 sm:w-10 bg-gold-400/80 inline-block" />
            <span
              className="text-[8px] sm:text-[9px] uppercase tracking-[0.2em] font-medium whitespace-nowrap"
              style={{ color: subtextColor }}
            >
              Faith • Knowledge • Lifestyle
            </span>
            <span className="h-[1px] w-6 sm:w-10 bg-gold-400/80 inline-block" />
          </div>
        </div>
      )}
    </div>
  );
}
