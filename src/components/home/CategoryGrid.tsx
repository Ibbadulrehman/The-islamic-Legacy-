import React from 'react';
import Link from 'next/link';
import { Category } from '@/types';
import { ArrowRight } from 'lucide-react';

interface CategoryGridProps {
  categories: Category[];
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  const activeCategories = categories.filter((c) => c.active);

  return (
    <section className="py-16 sm:py-20 bg-ivory-100 bg-islamic-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase font-cinzel font-semibold tracking-[0.2em] text-gold-700 mb-2">
            Curated Collections
          </p>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-emerald-950">
            Shop by Category
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-3 leading-relaxed">
            Thoughtfully crafted devotion essentials, festive Eid decor, and memorable gifts designed for moments that matter.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {activeCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="group relative rounded-2xl overflow-hidden bg-white border border-gold-200/80 shadow-sm hover:shadow-gold hover:border-gold-400 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-200">
                <img
                  src={cat.image || 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=600&q=80'}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-emerald-950/20 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h3 className="font-serif font-bold text-sm sm:text-base leading-snug drop-shadow-sm">
                    {cat.name}
                  </h3>
                </div>
              </div>

              <div className="p-3 sm:p-4 bg-white flex items-center justify-between text-xs">
                <span className="text-gray-500 line-clamp-1 group-hover:text-emerald-900 transition">
                  Explore items
                </span>
                <span className="text-gold-600 group-hover:translate-x-1 transition-transform">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
