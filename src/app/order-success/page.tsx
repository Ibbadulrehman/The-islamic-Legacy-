import React from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import { getOrderByNumber } from '@/lib/db';
import { formatPKR } from '@/lib/formatters';
import { ReviewSection } from '@/components/reviews/ReviewSection';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface OrderSuccessPageProps {
  searchParams: {
    orderNumber?: string;
  };
}

export default async function OrderSuccessPage({ searchParams }: OrderSuccessPageProps) {
  const orderNumber = searchParams.orderNumber || 'TIL-2026-DEMO';
  const order = await getOrderByNumber(orderNumber);

  const waConfirmText = encodeURIComponent(
    `Assalamu Alaikum! I just placed order #${orderNumber} on The Islamic Legacy. Could you please confirm receipt?`
  );
  const waConfirmUrl = `https://wa.me/923030403968?text=${waConfirmText}`;

  return (
    <div className="py-12 sm:py-20 bg-ivory-100 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Success Header Card */}
        <div className="bg-white rounded-3xl border border-gold-300 p-8 sm:p-12 text-center shadow-sm space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 border-2 border-gold-400 flex items-center justify-center mx-auto shadow-md">
            <CheckCircle2 className="w-8 h-8 text-emerald-700" />
          </div>

          <span className="text-xs font-cinzel font-semibold tracking-widest text-gold-700 uppercase">
            Order Confirmed
          </span>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-emerald-950">
            JazakAllah Khair for Your Order
          </h1>

          <p className="text-xs sm:text-sm text-gray-600 max-w-lg mx-auto leading-relaxed">
            Your meaningful pieces are now being prepared by our dedicated team with care and reverence.
          </p>

          <div className="inline-block p-4 rounded-2xl bg-emerald-950 text-white border border-gold-400/40 text-center space-y-1">
            <p className="text-[11px] uppercase tracking-widest text-gold-300">
              Your Unique Order Number
            </p>
            <p className="font-mono text-xl sm:text-2xl font-bold tracking-wider text-gold-200">
              {orderNumber}
            </p>
          </div>
        </div>

        {/* Order Details Breakdown if found */}
        {order && (
          <div className="bg-white rounded-3xl border border-gold-200/80 p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="font-serif font-bold text-lg text-emerald-950 border-b border-gray-100 pb-3">
              Order Summary & Delivery Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-gray-700">
              <div>
                <p className="font-semibold text-emerald-950">Recipient Name:</p>
                <p>{order.customerName}</p>
              </div>
              <div>
                <p className="font-semibold text-emerald-950">Contact Phone:</p>
                <p className="font-mono">{order.phone}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="font-semibold text-emerald-950">Delivery Destination:</p>
                <p>{order.address}, {order.city}</p>
              </div>
              <div>
                <p className="font-semibold text-emerald-950">Payment Mode:</p>
                <p className="capitalize">
                  {order.paymentMethod === 'cod' ? 'Cash on Delivery (COD)' : 'Bank Transfer'}
                </p>
              </div>
              <div>
                <p className="font-semibold text-emerald-950">Total Payable:</p>
                <p className="font-bold text-emerald-900 font-serif text-sm">
                  {formatPKR(order.total)}
                </p>
              </div>
            </div>

            {/* Items */}
            <div className="pt-3 border-t border-gray-100 space-y-2">
              <p className="font-semibold text-xs text-emerald-950">Items Ordered:</p>
              {order.items.map((it, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs py-1">
                  <span>
                    {it.name} <span className="text-gray-400">× {it.quantity}</span>
                  </span>
                  <span className="font-mono font-semibold">{formatPKR(it.total)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* What Happens Next - Step by Step Timeline */}
        <div className="bg-white rounded-3xl border border-gold-200/80 p-6 sm:p-8 shadow-sm space-y-5">
          <h2 className="font-serif font-bold text-lg text-emerald-950 border-b border-gray-100 pb-3">
            What Happens Next?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-gray-600">
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-300 flex items-center justify-center font-bold font-mono">
                1
              </div>
              <h4 className="font-semibold text-emerald-950">Order Verification</h4>
              <p>Our fulfillment team validates stock and prepares your pieces with embossed packaging.</p>
            </div>

            <div className="space-y-2">
              <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-300 flex items-center justify-center font-bold font-mono">
                2
              </div>
              <h4 className="font-semibold text-emerald-950">Courier Dispatch</h4>
              <p>Your parcel is handed over to our verified nationwide courier service with tracking.</p>
            </div>

            <div className="space-y-2">
              <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-300 flex items-center justify-center font-bold font-mono">
                3
              </div>
              <h4 className="font-semibold text-emerald-950">Doorstep Delivery</h4>
              <p>Receive your parcel in 2–4 business days and pay safely upon delivery.</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <a
            href={waConfirmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-xs tracking-wide shadow-md transition"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Confirm Order on WhatsApp</span>
          </a>

          <Link
            href="/shop"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-gold-200 font-cinzel font-semibold text-xs tracking-wider border border-gold-400 shadow-gold transition"
          >
            <span>Return to Collections</span>
            <ArrowRight className="w-4 h-4 text-gold-400" />
          </Link>
        </div>

        {/* Post-Order Customer Review Form */}
        <div className="bg-white rounded-3xl border border-gold-200/80 p-6 sm:p-8 shadow-sm">
          <ReviewSection
            mode="post-order"
            orderNumber={orderNumber}
            productId={order?.items?.[0]?.productId}
            productName={order?.items?.[0]?.name}
            defaultName={order?.customerName || ''}
            defaultCity={order?.city || ''}
            heading="Leave a Review About Your Order"
            subheading="Tell us how your experience was. Your feedback is reviewed and published by our team."
          />
        </div>
      </div>
    </div>
  );
}
