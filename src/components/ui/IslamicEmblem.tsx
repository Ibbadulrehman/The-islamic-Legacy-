import React from 'react';

interface IslamicEmblemProps {
  className?: string;
  size?: number;
  colorTheme?: 'dark' | 'light';
}

export function IslamicEmblem({
  className = '',
  size = 48,
  colorTheme = 'light',
}: IslamicEmblemProps) {
  const emeraldStroke = colorTheme === 'dark' ? '#34d399' : '#0a3d31';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="The Islamic Legacy Official Emblem"
    >
      <defs>
        <linearGradient id="emblemGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f3e5ab" />
          <stop offset="50%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#b38728" />
        </linearGradient>
        <linearGradient id="emblemEmerald" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0c4a3b" />
          <stop offset="100%" stopColor={emeraldStroke} />
        </linearGradient>
      </defs>

      {/* 1. Golden Crescent Moon on Top of the Dome */}
      <path
        d="M60 7 C60 7 64.5 11.5 64.5 16 C64.5 20.5 60.5 23.5 56 23 C61.5 25 68 22.5 68 15.5 C68 10.5 63 7 60 7 Z"
        fill="url(#emblemGold)"
      />

      {/* 2. Mosque Dome Arch with Pillars (Deep Emerald) */}
      {/* Left Pillar Column */}
      <rect x="22" y="52" width="5.5" height="18" rx="1" fill="url(#emblemEmerald)" />
      <rect x="20" y="51" width="9.5" height="2.5" rx="0.5" fill="url(#emblemEmerald)" />
      <rect x="20" y="68" width="9.5" height="2.5" rx="0.5" fill="url(#emblemEmerald)" />

      {/* Right Pillar Column */}
      <rect x="92.5" y="52" width="5.5" height="18" rx="1" fill="url(#emblemEmerald)" />
      <rect x="90.5" y="51" width="9.5" height="2.5" rx="0.5" fill="url(#emblemEmerald)" />
      <rect x="90.5" y="68" width="9.5" height="2.5" rx="0.5" fill="url(#emblemEmerald)" />

      {/* Pointed Dome Arch Outline */}
      <path
        d="M24.7 51 C24.7 32 38 18 60 18 C82 18 95.3 32 95.3 51"
        stroke="url(#emblemEmerald)"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />

      {/* 3. Open Quran / Book with Layered Gold Pages */}
      {/* Lower Shadow Page */}
      <path
        d="M60 82 C44 76 26 80 14 86 C22 79 38 73 60 76 C82 73 98 79 106 86 C94 80 76 76 60 82 Z"
        fill="#946d1b"
      />

      {/* Left Upper Pages */}
      <path
        d="M60 77 C45 68 28 72 16 80 C27 72 45 69 60 75 Z"
        fill="url(#emblemGold)"
      />
      <path
        d="M60 75 C45 66 26 71 18 78 C25 68 45 64 60 71 Z"
        fill="url(#emblemGold)"
      />

      {/* Right Upper Pages */}
      <path
        d="M60 77 C75 68 92 72 104 80 C93 72 75 69 60 75 Z"
        fill="url(#emblemGold)"
      />
      <path
        d="M60 75 C75 66 94 71 102 78 C95 68 75 64 60 71 Z"
        fill="url(#emblemGold)"
      />

      {/* Spine Crease */}
      <path
        d="M60 67 L60 83"
        stroke="#73501d"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
