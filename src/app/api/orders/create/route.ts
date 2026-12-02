import { NextRequest, NextResponse } from 'next/server';
import {
  getProductById,
  getCouponByCode,
  getSettings,
  createOrder,
} from '@/lib/db';
import { Order, OrderItem } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      customerName,
      phone,
      email,
      address,
      city,
      notes,
      items,
      couponCode,
      paymentMethod = 'cod',
    } = body;

    // Validate required fields
    if (!customerName || typeof customerName !== 'string' || customerName.trim().length < 2) {
      return NextResponse.json(
        { success: false, message: 'Please provide your full name.' },
        { status: 400 }
      );
    }

    if (!phone || typeof phone !== 'string' || phone.trim().length < 8) {
      return NextResponse.json(
        { success: false, message: 'Please provide a valid phone number for courier delivery.' },
        { status: 400 }
      );
    }

    if (!address || typeof address !== 'string' || address.trim().length < 5) {
      return NextResponse.json(
        { success: false, message: 'Please provide a complete delivery address.' },
        { status: 400 }
      );
    }

    if (!city || typeof city !== 'string' || city.trim().length < 2) {
      return NextResponse.json(
        { success: false, message: 'Please provide your city.' },
        { status: 400 }
      );
    }

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Your cart is empty. Please add products before checking out.' },
        { status: 400 }
      );
    }

    // Verify each item against server DB prices and stock
    const verifiedOrderItems: OrderItem[] = [];
    let serverSubtotal = 0;

    for (const item of items) {
      const product = await getProductById(item.productId);
      if (!product) {
        return NextResponse.json(
          { success: false, message: `Product "${item.productId}" was not found or is discontinued.` },
          { status: 400 }
        );
      }

      if (product.status !== 'published') {
        return NextResponse.json(
          { success: false, message: `Product "${product.name}" is currently unavailable.` },
          { status: 400 }
        );
      }

      const qty = Math.max(1, parseInt(item.quantity) || 1);
      if (product.stock > 0 && product.stock < qty) {
        return NextResponse.json(
          {
            success: false,
            message: `Only ${product.stock} units of "${product.name}" are in stock. Please adjust your cart quantity.`,
          },
          { status: 400 }
        );
      }

      const unitPrice = product.salePrice ?? product.price;
      const itemTotal = unitPrice * qty;
      serverSubtotal += itemTotal;

      verifiedOrderItems.push({
        productId: product.id,
        name: product.name,
        price: unitPrice,
        quantity: qty,
        image: product.images[0] || '',
        total: itemTotal,
      });
    }

    // Server-side coupon verification
    let discountAmount = 0;
    let validatedCouponCode: string | null = null;

    if (couponCode && typeof couponCode === 'string' && couponCode.trim()) {
      const codeClean = couponCode.trim().toUpperCase();
      const coupon = await getCouponByCode(codeClean);
      if (
        coupon &&
        coupon.isActive &&
        (!coupon.expiryDate || new Date(coupon.expiryDate).getTime() > Date.now()) &&
        (!coupon.usageLimit || coupon.usedCount < coupon.usageLimit) &&
        (!coupon.minOrderAmount || serverSubtotal >= coupon.minOrderAmount)
      ) {
        discountAmount = Math.round((serverSubtotal * coupon.discountPercent) / 100);
        validatedCouponCode = coupon.code;
      }
    }

    // Settings for shipping
    const settings = await getSettings();
    const shippingFee =
      serverSubtotal >= settings.freeShippingThreshold ? 0 : settings.shippingFlatRate;

    const finalTotal = Math.max(0, serverSubtotal - discountAmount + shippingFee);

    // Generate unique order number (e.g. TIL-2026-XXXXX)
    const randomSuffix = Math.floor(10000 + Math.random() * 90000);
    const orderNumber = `TIL-${new Date().getFullYear()}-${randomSuffix}`;
    const orderId = `ord-${Date.now()}-${randomSuffix}`;

    const newOrder: Order = {
      id: orderId,
      orderNumber,
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email ? email.trim() : undefined,
      address: address.trim(),
      city: city.trim(),
      notes: notes ? notes.trim() : undefined,
      items: verifiedOrderItems,
      subtotal: serverSubtotal,
      discountAmount,
      couponCode: validatedCouponCode,
      shippingFee,
      total: finalTotal,
      paymentMethod: paymentMethod === 'bank_transfer' ? 'bank_transfer' : 'cod',
      paymentStatus: 'pending',
      orderStatus: 'pending',
      createdAt: new Date().toISOString(),
    };

    await createOrder(newOrder);

    return NextResponse.json({
      success: true,
      order: newOrder,
      message: 'Your order has been placed successfully!',
    });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { success: false, message: 'Server error while processing your order. Please try again.' },
      { status: 500 }
    );
  }
}
