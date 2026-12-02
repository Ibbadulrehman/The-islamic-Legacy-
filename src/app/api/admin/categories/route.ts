import { NextRequest, NextResponse } from 'next/server';
import { checkAdminRequestAuth } from '@/lib/adminAuth';
import { getCategories, saveCategory, deleteCategory } from '@/lib/db';
import { Category } from '@/types';

export async function GET(req: NextRequest) {
  if (!checkAdminRequestAuth(req)) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const categories = await getCategories();
  return NextResponse.json({ success: true, categories });
}

export async function POST(req: NextRequest) {
  if (!checkAdminRequestAuth(req)) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const data = await req.json();

    if (!data.name) {
      return NextResponse.json(
        { success: false, message: 'Category name is required.' },
        { status: 400 }
      );
    }

    const slug =
      data.slug ||
      data.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');

    const category: Category = {
      id: data.id || `cat-${Date.now()}`,
      name: data.name.trim(),
      slug,
      description: data.description || '',
      image:
        data.image ||
        'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=800&q=80',
      order: Number(data.order) || 0,
      active: data.active !== undefined ? Boolean(data.active) : true,
    };

    const saved = await saveCategory(category);
    return NextResponse.json({ success: true, category: saved });
  } catch (error) {
    console.error('Error saving category:', error);
    return NextResponse.json({ success: false, message: 'Failed to save category' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!checkAdminRequestAuth(req)) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ success: false, message: 'Category ID is required' }, { status: 400 });
  }

  const deleted = await deleteCategory(id);
  if (deleted) {
    return NextResponse.json({ success: true, message: 'Category deleted' });
  }
  return NextResponse.json({ success: false, message: 'Category not found' }, { status: 404 });
}
