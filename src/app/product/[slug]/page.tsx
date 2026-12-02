import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getProductBySlug, getProducts, getReviews } from '@/lib/db';
import { ProductDetailClient } from '@/components/product/ProductDetailClient';
import { ProductCard } from '@/components/product/ProductCard';
import { ReviewSection } from '@/components/reviews/ReviewSection';
import { ChevronRight } from 'lucide-react';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await getProductBySlug(params.slug);
  if (!product) {
    return { title: 'Product Not Found | The Islamic Legacy' };
  }
  return {
    title: `${product.name} | The Islamic Legacy`,
    description: product.description.slice(0, 160),
    openGraph: {
      title: `${product.name} | The Islamic Legacy`,
      description: product.description.slice(0, 160),
      images: [
        {
          url: product.images[0] || 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=800&q=80',
          alt: product.name,
        },
      ],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  // Related products & product-specific approved reviews
  const [allCategoryProducts, productReviews] = await Promise.all([
    getProducts({ categoryId: product.categoryId }),
    getReviews({ productId: product.id, status: 'approved' }),
  ]);
  const related = allCategoryProducts.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="py-10 sm:py-16 bg-ivory-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-500">
          <Link href="/" className="hover:text-emerald-900 transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/shop" className="hover:text-emerald-900 transition">
            Shop
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link
            href={`/category/${product.categoryId}`}
            className="hover:text-emerald-900 transition"
          >
            {product.categoryName || 'Collection'}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-emerald-950 truncate max-w-[200px] sm:max-w-none">
            {product.name}
          </span>
        </nav>

        {/* Main Product Interactive Block */}
        <ProductDetailClient product={product} />

        {/* Product Customer Reviews */}
        <ReviewSection
          initialReviews={productReviews}
          productId={product.id}
          productName={product.name}
          mode="product"
          heading={`Reviews for ${product.name}`}
          subheading="Read honest feedback from customers or share your own experience below."
        />

        {/* Related Products */}
        {related.length > 0 && (
          <div className="pt-12 border-t border-gold-200">
            <div className="mb-8">
              <span className="text-xs uppercase font-cinzel font-semibold tracking-widest text-gold-700">
                You May Also Admire
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950 mt-1">
                Related Creations
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
