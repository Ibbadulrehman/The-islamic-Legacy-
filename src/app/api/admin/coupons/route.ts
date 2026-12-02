import { NextRequest, NextResponse } from 'next/server';
import { checkAdminRequestAuth } from '@/lib/adminAuth';
import { getCoupons, saveCoupon, deleteCoupon } from '@/lib/db';
import { Coupon } from '@/types';

export async function GET(req: NextRequest) {
  if (!checkAdminRequestAuth(req)) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const coupons = await getCoupons();
  return NextResponse.json({ success: true, coupons });
}

export async function POST(req: NextRequest) {
  if (!checkAdminRequestAuth(req)) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const data = await req.json();

    if (!data.code || data.discountPercent === undefined) {
      return NextResponse.json(
        { success: false, message: 'Code and discount percentage are required' },
        { status: 400 }
      );
    }

    const coupon: Coupon = {
      id: data.id || `coup-${Date.now()}`,
      code: String(data.code).trim().toUpperCase(),
      discountPercent: Number(data.discountPercent),
      minOrderAmount: Number(data.minOrderAmount) || 0,
      expiryDate: data.expiryDate || null,
      usageLimit: data.usageLimit ? Number(data.usageLimit) : null,
      usedCount: Number(data.usedCount) || 0,
      isActive: data.isActive !== undefined ? Boolean(data.isActive) : true,
      allowStacking: Boolean(data.allowStacking),
      createdAt: data.createdAt || new Date().toISOString(),
    };

    const saved = await saveCoupon(coupon);
    return NextResponse.json({ success: true, coupon: saved });
  } catch (error) {
    console.error('Error saving coupon:', error);
    return NextResponse.json({ success: false, message: 'Failed to save coupon' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!checkAdminRequestAuth(req)) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ success: false, message: 'Coupon ID is required' }, { status: 400 });
  }

  const deleted = await deleteCoupon(id);
  if (deleted) {
    return NextResponse.json({ success: true, message: 'Coupon deleted' });
  }
  return NextResponse.json({ success: false, message: 'Coupon not found' }, { status: 404 });
}
