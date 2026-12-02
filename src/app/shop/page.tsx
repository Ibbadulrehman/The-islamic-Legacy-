import React from 'react';
import Link from 'next/link';
import { getCategories, getProducts } from '@/lib/db';
import { ProductCard } from '@/components/product/ProductCard';
import { SlidersHorizontal, Search } from 'lucide-react';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface ShopPageProps {
  searchParams: {
    category?: string;
    sort?: string;
    q?: string;
  };
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const [categories, allProducts] = await Promise.all([
    getCategories(),
    getProducts({
      categorySlug: searchParams.category,
      search: searchParams.q,
      status: 'published',
    }),
  ]);

  const sortedProducts = [...allProducts];
  const sort = searchParams.sort || 'featured';

  if (sort === 'price-low') {
    sortedProducts.sort(
      (a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price)
    );
  } else if (sort === 'price-high') {
    sortedProducts.sort(
      (a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price)
    );
  } else if (sort === 'new') {
    sortedProducts.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  } else if (sort === 'popular') {
    sortedProducts.sort((a, b) => (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0));
  }

  const currentCategory = categories.find((c) => c.slug === searchParams.category);

  return (
    <div className="py-10 sm:py-16 bg-ivory-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs uppercase font-cinzel font-semibold tracking-widest text-gold-700">
            Timeless Collections
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-emerald-950">
            {currentCategory ? currentCategory.name : searchParams.q ? `Search: "${searchParams.q}"` : 'All Islamic Legacy Products'}
          </h1>
          <p className="text-xs sm:text-sm text-gray-600">
            {currentCategory
              ? currentCategory.description
              : 'Browse our complete catalog of prayer mats, tasbeeh, home decor, and spiritual keepsakes.'}
          </p>
        </div>

        {/* Filter Navigation Bar */}
        <div className="bg-white p-4 rounded-2xl border border-gold-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none text-xs">
            <Link
              href="/shop"
              className={`px-3.5 py-1.5 rounded-full font-medium whitespace-nowrap transition ${
                !searchParams.category
                  ? 'bg-emerald-900 text-gold-200 font-semibold'
                  : 'bg-ivory-200 text-gray-700 hover:bg-emerald-50'
              }`}
            >
              All Items ({allProducts.length})
            </Link>

            {categories.slice(0, 6).map((cat) => (
              <Link
                key={cat.id}
                href={`/shop?category=${cat.slug}`}
                className={`px-3.5 py-1.5 rounded-full font-medium whitespace-nowrap transition ${
                  searchParams.category === cat.slug
                    ? 'bg-emerald-900 text-gold-200 font-semibold'
                    : 'bg-ivory-200 text-gray-700 hover:bg-emerald-50'
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>

          {/* Sort selection */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-end text-xs">
            <SlidersHorizontal className="w-4 h-4 text-gold-700" />
            <span className="text-gray-500 font-medium">Sort By:</span>
            <div className="flex items-center gap-1 bg-ivory-100 p-1 rounded-xl border border-gray-200">
              <Link
                href={`/shop?${searchParams.category ? `category=${searchParams.category}&` : ''}${searchParams.q ? `q=${searchParams.q}&` : ''}sort=featured`}
                className={`px-2.5 py-1 rounded-lg ${
                  sort === 'featured' ? 'bg-emerald-900 text-white font-semibold' : 'text-gray-600'
                }`}
              >
                Featured
              </Link>
              <Link
                href={`/shop?${searchParams.category ? `category=${searchParams.category}&` : ''}${searchParams.q ? `q=${searchParams.q}&` : ''}sort=price-low`}
                className={`px-2.5 py-1 rounded-lg ${
                  sort === 'price-low' ? 'bg-emerald-900 text-white font-semibold' : 'text-gray-600'
                }`}
              >
                Price: Low-High
              </Link>
              <Link
                href={`/shop?${searchParams.category ? `category=${searchParams.category}&` : ''}${searchParams.q ? `q=${searchParams.q}&` : ''}sort=new`}
                className={`px-2.5 py-1 rounded-lg ${
                  sort === 'new' ? 'bg-emerald-900 text-white font-semibold' : 'text-gray-600'
                }`}
              >
                Newest
              </Link>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {sortedProducts.length === 0 ? (
          <div className="p-16 bg-white rounded-3xl border border-gold-200 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-900 flex items-center justify-center mx-auto">
              <Search className="w-8 h-8 text-gold-600" />
            </div>
            <h3 className="font-serif font-bold text-xl text-emerald-950">
              No products found
            </h3>
            <p className="text-sm text-gray-600 max-w-sm mx-auto">
              We couldn’t find any items matching your selected criteria. Try adjusting your search or category filter.
            </p>
            <Link
              href="/shop"
              className="inline-flex px-6 py-2.5 rounded-xl bg-emerald-900 text-gold-200 text-xs font-semibold"
            >
              Clear All Filters
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
