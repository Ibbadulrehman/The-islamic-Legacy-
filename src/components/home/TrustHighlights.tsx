import React from 'react';
import { Truck, ShieldCheck, HeartHandshake, PackageCheck } from 'lucide-react';

export function TrustHighlights() {
  const highlights = [
    {
      icon: Truck,
      title: 'Nationwide Delivery',
      desc: 'Prompt Cash on Delivery across Karachi, Lahore, Islamabad, and every Pakistani city.',
    },
    {
      icon: ShieldCheck,
      title: 'Halal & Ihram Certified',
      desc: 'Fragrance-free pilgrimage goods, pure natural materials, and authentic craftsmanship.',
    },
    {
      icon: PackageCheck,
      title: 'Bespoke Gift Packaging',
      desc: 'Each order is thoughtfully packed in embossed gift boxes with custom Dua cards.',
    },
    {
      icon: HeartHandshake,
      title: 'Dedicated WhatsApp Care',
      desc: 'Speak directly with our concierge team for custom sizing, queries, and bulk orders.',
    },
  ];

  return (
    <section className="bg-white py-12 border-b border-gold-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-start gap-4 p-5 rounded-2xl bg-ivory-100/70 border border-gold-200/70 hover:border-gold-400 hover:shadow-sm transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-900 border border-gold-400/40 flex items-center justify-center text-gold-300 flex-shrink-0 shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-sm text-emerald-950">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
