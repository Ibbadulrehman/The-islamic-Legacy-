'use client';

import React from 'react';
import { usePathname } from 'next/navigation';

interface FloatingWhatsAppProps {
  customMessage?: string;
  phoneNumber?: string;
}

export function FloatingWhatsApp({
  customMessage,
  phoneNumber = '923030403968',
}: FloatingWhatsAppProps) {
  const pathname = usePathname();

  // If this is an admin page, do not clutter the admin workspace with the customer WhatsApp button
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const defaultMessage =
    customMessage ||
    'Assalamu Alaikum! I’m interested in The Islamic Legacy products. Could you please help me with product details, pricing and ordering?';

  const encodedMessage = encodeURIComponent(defaultMessage);
  const waUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  return (
    <div className="fixed bottom-6 right-5 md:bottom-7 md:right-7 z-40 flex items-center group">
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with The Islamic Legacy on WhatsApp"
        className="flex items-center gap-2.5 pl-2.5 pr-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-0.5 whatsapp-pulse focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 border border-emerald-400/40"
      >
        {/* User-provided Double Chat Bubbles Icon */}
        <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center p-1 shadow-sm overflow-hidden flex-shrink-0">
          <img
            src="/images/chat-icon.png"
            alt="Chat with us"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="flex flex-col text-left leading-tight">
          <span className="text-xs font-bold tracking-wide uppercase text-white">
            Chat with us
          </span>
          <span className="text-[10px] text-emerald-100 font-mono">
            0303 0403968
          </span>
        </div>
      </a>
    </div>
  );
}
