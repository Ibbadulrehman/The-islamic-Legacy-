import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCategoryBySlug, getProducts, getCategories } from '@/lib/db';
import { ProductCard } from '@/components/product/ProductCard';
import { ChevronRight } from 'lucide-react';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const category = await getCategoryBySlug(params.slug);

  if (!category) {
    notFound();
  }

  const products = await getProducts({ categoryId: category.id, status: 'published' });
  const allCategories = await getCategories();

  return (
    <div className="py-10 sm:py-16 bg-ivory-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-500">
          <Link href="/" className="hover:text-emerald-900 transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/shop" className="hover:text-emerald-900 transition">
            Collections
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-emerald-950">{category.name}</span>
        </nav>

        {/* Category Hero Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-emerald-950 text-white p-8 sm:p-12 border border-gold-400/30 shadow-lg">
          <div className="absolute inset-0 bg-emerald-pattern opacity-40 pointer-events-none" />
          <div className="relative z-10 max-w-2xl space-y-3">
            <span className="text-xs uppercase font-cinzel font-semibold tracking-widest text-gold-300">
              Curated Category
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white">
              {category.name}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
              {category.description}
            </p>
          </div>
        </div>

        {/* Categories navigation pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
          <Link
            href="/shop"
            className="px-4 py-2 rounded-full bg-white border border-gray-200 text-gray-700 hover:bg-emerald-50 whitespace-nowrap"
          >
            All Collections
          </Link>
          {allCategories.map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.slug}`}
              className={`px-4 py-2 rounded-full whitespace-nowrap transition ${
                c.slug === params.slug
                  ? 'bg-emerald-900 text-gold-200 font-semibold border border-gold-400/50'
                  : 'bg-white border border-gray-200 text-gray-700 hover:bg-emerald-50'
              }`}
            >
              {c.name}
            </Link>
          ))}
        </div>

        {/* Products Grid */}
        {products.length === 0 ? (
          <div className="p-16 bg-white rounded-3xl border border-gold-200 text-center space-y-3">
            <h3 className="font-serif font-bold text-xl text-emerald-950">
              New pieces arriving soon
            </h3>
            <p className="text-xs text-gray-600 max-w-md mx-auto">
              Our artisans are currently crafting new items for the {category.name} collection. Inquire via WhatsApp for custom orders.
            </p>
            <Link
              href="/shop"
              className="inline-flex px-6 py-2.5 rounded-xl bg-emerald-900 text-gold-200 text-xs font-semibold"
            >
              Explore Other Collections
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
