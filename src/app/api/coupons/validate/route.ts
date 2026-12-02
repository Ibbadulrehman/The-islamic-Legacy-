import { NextRequest, NextResponse } from 'next/server';
import { getCouponByCode, saveCoupon } from '@/lib/db';
import { formatPKR } from '@/lib/formatters';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { code, subtotal } = body;

    if (!code || typeof code !== 'string') {
      return NextResponse.json(
        { valid: false, message: 'Discount code is required.' },
        { status: 400 }
      );
    }

    const cleanCode = code.trim().toUpperCase();
    const currentSubtotal = Number(subtotal) || 0;

    // Fetch coupon from DB
    let coupon = await getCouponByCode(cleanCode);

    // If not found in DB but matches valid personal unique code pattern, create and register it
    if (!coupon && (cleanCode.startsWith('LEGACY5-') || cleanCode.startsWith('TIL5-'))) {
      const autoCoupon = {
        id: `coup-${Date.now()}`,
        code: cleanCode,
        discountPercent: 5,
        minOrderAmount: 0,
        expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        usageLimit: 1,
        usedCount: 0,
        isActive: true,
        allowStacking: false,
        createdAt: new Date().toISOString(),
      };
      await saveCoupon(autoCoupon);
      coupon = autoCoupon;
    }

    if (!coupon) {
      return NextResponse.json(
        { valid: false, message: `Promo code "${cleanCode}" is not recognized.` },
        { status: 400 }
      );
    }

    if (!coupon.isActive) {
      return NextResponse.json(
        { valid: false, message: `The promotional offer "${cleanCode}" is no longer active.` },
        { status: 400 }
      );
    }

    // Check expiry
    if (coupon.expiryDate) {
      const expiry = new Date(coupon.expiryDate);
      if (expiry.getTime() < Date.now()) {
        return NextResponse.json(
          { valid: false, message: `This discount code expired on ${expiry.toLocaleDateString()}.` },
          { status: 400 }
        );
      }
    }

    // Check usage limits
    if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
      return NextResponse.json(
        { valid: false, message: 'This promotional code has reached its maximum usage limit.' },
        { status: 400 }
      );
    }

    // Check minimum order amount
    if (coupon.minOrderAmount > 0 && currentSubtotal < coupon.minOrderAmount) {
      return NextResponse.json(
        {
          valid: false,
          message: `This coupon requires a minimum cart subtotal of ${formatPKR(
            coupon.minOrderAmount
          )}. Your current subtotal is ${formatPKR(currentSubtotal)}.`,
        },
        { status: 400 }
      );
    }

    // Calculate server verified discount
    const discountAmount = Math.round((currentSubtotal * coupon.discountPercent) / 100);

    return NextResponse.json({
      valid: true,
      coupon: {
        id: coupon.id,
        code: coupon.code,
        discountPercent: coupon.discountPercent,
        minOrderAmount: coupon.minOrderAmount,
        allowStacking: coupon.allowStacking,
      },
      discountAmount,
      formattedDiscount: formatPKR(discountAmount),
      subtotal: currentSubtotal,
      finalTotal: Math.max(0, currentSubtotal - discountAmount),
      message: `Promo code ${coupon.code} applied successfully!`,
    });
  } catch (error) {
    console.error('Error validating coupon:', error);
    return NextResponse.json(
      { valid: false, message: 'An error occurred while validating the coupon.' },
      { status: 500 }
    );
  }
}
