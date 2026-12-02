import { NextRequest, NextResponse } from 'next/server';
import { checkAdminRequestAuth } from '@/lib/adminAuth';
import { getProducts, saveProduct, deleteProduct } from '@/lib/db';
import { Product } from '@/types';

export async function GET(req: NextRequest) {
  if (!checkAdminRequestAuth(req)) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const products = await getProducts({ status: 'all' });
  return NextResponse.json({ success: true, products });
}

export async function POST(req: NextRequest) {
  if (!checkAdminRequestAuth(req)) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const data = await req.json();

    if (!data.name || !data.price || !data.categoryId) {
      return NextResponse.json(
        { success: false, message: 'Name, price, and category are required.' },
        { status: 400 }
      );
    }

    const slug =
      data.slug ||
      data.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');

    const product: Product = {
      id: data.id || `prod-${Date.now()}`,
      name: data.name.trim(),
      slug,
      description: data.description || '',
      price: Number(data.price),
      salePrice: data.salePrice ? Number(data.salePrice) : null,
      images: Array.isArray(data.images) && data.images.length > 0 ? data.images : [
        'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=800&q=80',
      ],
      video: data.video ? String(data.video).trim() : undefined,
      categoryId: data.categoryId,
      sku: data.sku || `TIL-SKU-${Math.floor(1000 + Math.random() * 9000)}`,
      stock: Number(data.stock) || 0,
      featured: Boolean(data.featured),
      bestseller: Boolean(data.bestseller),
      newArrival: Boolean(data.newArrival),
      status: data.status === 'draft' ? 'draft' : 'published',
      searchKeywords: Array.isArray(data.searchKeywords)
        ? data.searchKeywords
        : typeof data.searchKeywords === 'string'
        ? data.searchKeywords.split(',').map((s: string) => s.trim())
        : [],
      specifications: data.specifications || {},
      createdAt: data.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const saved = await saveProduct(product);
    return NextResponse.json({ success: true, product: saved });
  } catch (error) {
    console.error('Error saving product:', error);
    return NextResponse.json({ success: false, message: 'Failed to save product' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!checkAdminRequestAuth(req)) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ success: false, message: 'Product ID is required' }, { status: 400 });
  }

  const deleted = await deleteProduct(id);
  if (deleted) {
    return NextResponse.json({ success: true, message: 'Product deleted' });
  }
  return NextResponse.json({ success: false, message: 'Product not found' }, { status: 404 });
}
