import React from 'react';

interface CustomChatIconProps {
  className?: string;
  size?: number;
}

export function CustomChatIcon({ className = 'w-7 h-7', size }: CustomChatIconProps) {
  const style = size ? { width: size, height: size } : undefined;

  return (
    <svg
      viewBox="0 0 100 70"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* Decorative floating accents */}
      <circle cx="16" cy="27" r="1.5" fill="#f43f5e" />
      <path d="M12 21h4m-2-2v4" stroke="#6366f1" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="17" cy="35" r="2.2" stroke="#eab308" strokeWidth="1.2" fill="none" />
      <circle cx="82" cy="15" r="1.5" fill="#34d399" />
      <path d="M90 15l-3 3m0-3l3 3" stroke="#f43f5e" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="88" cy="25" r="1.8" stroke="#06b6d4" strokeWidth="1.2" fill="none" />

      {/* Back Speech Bubble (mint green with purple border) */}
      <path
        d="M48 24C48 14 58 6 72 6C86 6 96 14 96 24C96 34 86 42 72 42C68 42 64.5 41 61.5 39.5L52 46.5L53.5 38C50 34.5 48 29.5 48 24Z"
        fill="#98eed2"
        stroke="#4c1d95"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Front Speech Bubble (mint green with purple border and tail on left) */}
      <path
        d="M23 48.5L25 58.5L34.5 53.5C38 55 42 56 46 56C60 56 71 47 71 36C71 25 60 16 46 16C32 16 21 25 21 36C21 40.5 23 45 26.5 48.5L23 48.5Z"
        fill="#bbf7d0"
        stroke="#4c1d95"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* 3 Yellow Dots with Purple Border inside front bubble */}
      <circle cx="36" cy="36" r="3.2" fill="#facc15" stroke="#4c1d95" strokeWidth="1.5" />
      <circle cx="46" cy="36" r="3.2" fill="#facc15" stroke="#4c1d95" strokeWidth="1.5" />
      <circle cx="56" cy="36" r="3.2" fill="#facc15" stroke="#4c1d95" strokeWidth="1.5" />
    </svg>
  );
}
