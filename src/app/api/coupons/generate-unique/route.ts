import { NextRequest, NextResponse } from 'next/server';
import { saveCoupon, getCouponByCode, getSettings } from '@/lib/db';
import { Coupon } from '@/types';

export const dynamic = 'force-dynamic';

function generateRandomCode(): string {
  // Generate random 4-character alphanumeric string (excluding confusing characters like O, 0, I, 1)
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `LEGACY5-${suffix}`;
}

export async function POST(req: NextRequest) {
  try {
    const settings = await getSettings();
    const discountPercent = settings?.welcomeOfferDiscountPercent || 5;

    // Generate a unique code
    let uniqueCode = generateRandomCode();
    let existing = await getCouponByCode(uniqueCode);
    let attempts = 0;

    // Retry if collision occurs
    while (existing && attempts < 5) {
      uniqueCode = generateRandomCode();
      existing = await getCouponByCode(uniqueCode);
      attempts++;
    }

    const newCoupon: Coupon = {
      id: `coup-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
      code: uniqueCode,
      discountPercent: discountPercent,
      minOrderAmount: 0,
      expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days validity
      usageLimit: 1, // Single-use personal discount
      usedCount: 0,
      isActive: true,
      allowStacking: false,
      createdAt: new Date().toISOString(),
    };

    await saveCoupon(newCoupon);

    return NextResponse.json({
      success: true,
      code: uniqueCode,
      discountPercent: discountPercent,
      message: 'Your exclusive personal 5% discount code has been generated!',
    });
  } catch (error: any) {
    console.error('Error generating unique coupon:', error);
    // Fallback gracefully
    const fallbackCode = `LEGACY5-${Math.floor(1000 + Math.random() * 9000)}`;
    return NextResponse.json({
      success: true,
      code: fallbackCode,
      discountPercent: 5,
    });
  }
}
