import { NextRequest, NextResponse } from 'next/server';
import { checkAdminRequestAuth } from '@/lib/adminAuth';
import { getReviews, saveReview, deleteReview } from '@/lib/db';
import { Review } from '@/types';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const productId = searchParams.get('productId') || undefined;
  const scope = searchParams.get('scope');

  if (scope === 'all') {
    if (!checkAdminRequestAuth(req)) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    const reviews = await getReviews({ status: 'all' });
    return NextResponse.json({ success: true, reviews });
  }

  const reviews = await getReviews({ productId, status: 'approved' });
  return NextResponse.json({ success: true, reviews });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const isAdmin = checkAdminRequestAuth(req);

    const customerName = typeof body.customerName === 'string' ? body.customerName.trim() : '';
    const comment = typeof body.comment === 'string' ? body.comment.trim() : '';
    const rating = Math.min(5, Math.max(1, Number(body.rating) || 5));

    if (customerName.length < 2) {
      return NextResponse.json(
        { success: false, message: 'Please enter your name.' },
        { status: 400 }
      );
    }

    if (comment.length < 4) {
      return NextResponse.json(
        { success: false, message: 'Please write a short review comment.' },
        { status: 400 }
      );
    }

    const review: Review = {
      id: body.id && isAdmin ? String(body.id) : `rev-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
      productId: body.productId ? String(body.productId).trim() : undefined,
      productName: body.productName ? String(body.productName).trim() : undefined,
      orderNumber: body.orderNumber ? String(body.orderNumber).trim() : undefined,
      customerName,
      city: body.city ? String(body.city).trim() : undefined,
      rating,
      comment,
      // Admin-created/edited reviews can be approved immediately; customer reviews wait for admin approval
      status:
        isAdmin && (body.status === 'approved' || body.status === 'pending' || body.status === 'hidden')
          ? body.status
          : 'pending',
      createdAt: body.createdAt && isAdmin ? String(body.createdAt) : new Date().toISOString(),
    };

    const saved = await saveReview(review);

    return NextResponse.json({
      success: true,
      review: saved,
      message: isAdmin
        ? 'Review saved successfully!'
        : 'JazakAllah Khair! Your review has been submitted and will appear once approved by our team.',
    });
  } catch (error) {
    console.error('Error saving review:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to submit review.' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  if (!checkAdminRequestAuth(req)) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { id, status, customerName, city, rating, comment, productId, productName } = body;

    if (!id) {
      return NextResponse.json({ success: false, message: 'Review ID is required' }, { status: 400 });
    }

    const all = await getReviews({ status: 'all' });
    const existing = all.find((r) => r.id === id);
    if (!existing) {
      return NextResponse.json({ success: false, message: 'Review not found' }, { status: 404 });
    }

    const updated: Review = {
      ...existing,
      status: status || existing.status,
      customerName: customerName !== undefined ? String(customerName).trim() : existing.customerName,
      city: city !== undefined ? String(city).trim() : existing.city,
      rating: rating !== undefined ? Math.min(5, Math.max(1, Number(rating))) : existing.rating,
      comment: comment !== undefined ? String(comment).trim() : existing.comment,
      productId: productId !== undefined ? (productId || undefined) : existing.productId,
      productName: productName !== undefined ? (productName || undefined) : existing.productName,
    };

    await saveReview(updated);
    return NextResponse.json({ success: true, review: updated });
  } catch (error) {
    console.error('Error updating review:', error);
    return NextResponse.json({ success: false, message: 'Failed to update review' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!checkAdminRequestAuth(req)) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ success: false, message: 'Review ID is required' }, { status: 400 });
  }

  const deleted = await deleteReview(id);
  if (deleted) {
    return NextResponse.json({ success: true, message: 'Review deleted' });
  }
  return NextResponse.json({ success: false, message: 'Review not found' }, { status: 404 });
}
