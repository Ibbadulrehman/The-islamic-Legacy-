'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Truck,
  Lock,
  ArrowRight,
  AlertCircle,
  Banknote,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPKR } from '@/lib/formatters';

const PAKISTANI_CITIES = [
  'Karachi',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Gujranwala',
  'Hyderabad',
  'Abbottabad',
  'Bahawalpur',
  'Sargodha',
  'Sukkur',
  'Other City / District',
];

export default function CheckoutPage() {
  const router = useRouter();
  const {
    items,
    subtotal,
    appliedCoupon,
    discountAmount,
    shippingFee,
    finalTotal,
    clearCart,
  } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Lahore');
  const [customCity, setCustomCity] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bank_transfer'>('cod');

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (items.length === 0) {
    return (
      <div className="py-20 bg-ivory-100 min-h-[70vh] flex items-center justify-center">
        <div className="max-w-md mx-auto text-center px-4 space-y-4">
          <h1 className="font-serif text-2xl font-bold text-emerald-950">
            Your shopping bag is empty
          </h1>
          <p className="text-xs text-gray-600">
            Please add at least one item to your bag before proceeding to checkout.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-900 text-gold-200 text-xs font-semibold"
          >
            Return to Collections
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const chosenCity = city === 'Other City / District' ? customCity : city;
    if (!chosenCity || !chosenCity.trim()) {
      setErrorMessage('Please specify your city.');
      return;
    }

    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setErrorMessage('Please fill in all required delivery details.');
      return;
    }

    setLoading(true);

    try {
      const orderPayload = {
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        address: address.trim(),
        city: chosenCity.trim(),
        notes: notes.trim() || undefined,
        paymentMethod,
        couponCode: appliedCoupon?.code || undefined,
        items: items.map((i) => ({
          productId: i.product.id,
          quantity: i.quantity,
        })),
      };

      const response = await fetch('/api/orders/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setErrorMessage(data.message || 'Failed to place order. Please check connection.');
        setLoading(false);
        return;
      }

      // Order successfully placed on server
      clearCart();
      router.push(`/order-success?orderNumber=${encodeURIComponent(data.order.orderNumber)}`);
    } catch (err) {
      console.error('Order creation error:', err);
      setErrorMessage('An unexpected error occurred while placing your order. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="py-12 sm:py-16 bg-ivory-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <span className="text-xs uppercase font-cinzel font-semibold tracking-widest text-gold-700">
            Secure Order Completion
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-emerald-950 mt-1">
            Checkout
          </h1>
          <p className="text-xs text-gray-500 mt-1 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-emerald-700" />
            <span>256-Bit SSL Encrypted & Protected Order Placement</span>
          </p>
        </div>

        {errorMessage && (
          <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmitOrder}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left: Customer Information & Delivery Address */}
            <div className="lg:col-span-7 space-y-6">
              {/* Delivery Details Card */}
              <div className="bg-white rounded-3xl border border-gold-200/80 p-6 sm:p-8 shadow-sm space-y-5">
                <h2 className="font-serif font-bold text-lg text-emerald-950 border-b border-gray-100 pb-3 flex items-center gap-2">
                  <Truck className="w-5 h-5 text-gold-700" />
                  <span>1. Delivery Information</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Muhammad Bilal"
                      className="w-full px-4 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Phone Number (for Courier & Updates) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0300-1234567"
                      className="w-full px-4 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Email Address (Optional — for digital tracking confirmation)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="bilal@example.com"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      City <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600 bg-white"
                    >
                      {PAKISTANI_CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  {city === 'Other City / District' && (
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Specify Your City / District <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={customCity}
                        onChange={(e) => setCustomCity(e.target.value)}
                        placeholder="e.g. Muzaffarabad"
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Complete Street Address (House / Apt, Street, Sector / Area) <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House 12-A, Street 4, Sector F-8/2..."
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Special Order Notes / Delivery Instructions (Optional)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Please call before delivery or leave with reception"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              {/* Payment Method Card */}
              <div className="bg-white rounded-3xl border border-gold-200/80 p-6 sm:p-8 shadow-sm space-y-4">
                <h2 className="font-serif font-bold text-lg text-emerald-950 border-b border-gray-100 pb-3 flex items-center gap-2">
                  <Banknote className="w-5 h-5 text-gold-700" />
                  <span>2. Payment Method</span>
                </h2>

                <div className="space-y-3">
                  {/* Option 1: Cash on Delivery */}
                  <label
                    className={`flex items-start gap-3.5 p-4 rounded-2xl border cursor-pointer transition ${
                      paymentMethod === 'cod'
                        ? 'border-emerald-700 bg-emerald-50/60 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="mt-1 text-emerald-800 focus:ring-emerald-600"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-serif font-bold text-sm text-emerald-950">
                          Cash on Delivery (COD)
                        </span>
                        <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                          Recommended
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">
                        Pay safely in cash to the delivery rider upon inspecting your parcel at your doorstep.
                      </p>
                    </div>
                  </label>

                  {/* Option 2: Direct Bank Transfer / EasyPaisa / JazzCash */}
                  <label
                    className={`flex items-start gap-3.5 p-4 rounded-2xl border cursor-pointer transition ${
                      paymentMethod === 'bank_transfer'
                        ? 'border-emerald-700 bg-emerald-50/60 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'bank_transfer'}
                      onChange={() => setPaymentMethod('bank_transfer')}
                      className="mt-1 text-emerald-800 focus:ring-emerald-600"
                    />
                    <div>
                      <span className="font-serif font-bold text-sm text-emerald-950">
                        Direct Bank Transfer / JazzCash / EasyPaisa
                      </span>
                      <p className="text-xs text-gray-600 mt-1">
                        Transfer to our official Meezan Bank account. Our WhatsApp team will confirm payment receipt before dispatch.
                      </p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Right: Order Summary */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl border border-gold-300 p-6 sm:p-7 shadow-sm space-y-5 sticky top-28">
                <h2 className="font-serif font-bold text-lg text-emerald-950 border-b border-gray-100 pb-3">
                  Order Summary
                </h2>

                {/* Items Mini List */}
                <div className="max-h-60 overflow-y-auto space-y-3 pr-1 divide-y divide-gray-100">
                  {items.map((item) => {
                    const price = item.product.salePrice ?? item.product.price;
                    return (
                      <div key={item.product.id} className="pt-2 flex items-center gap-3 text-xs">
                        <img
                          src={item.product.images[0] || 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=200&q=80'}
                          alt={item.product.name}
                          className="w-12 h-12 rounded-lg object-cover border border-gold-200 flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-emerald-950 truncate">{item.product.name}</p>
                          <p className="text-gray-500">Qty: {item.quantity}</p>
                        </div>
                        <span className="font-semibold text-gray-900 font-mono">
                          {formatPKR(price * item.quantity)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Price Calculations */}
                <div className="space-y-2 border-t border-gray-100 pt-4 text-xs sm:text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-gray-900">{formatPKR(subtotal)}</span>
                  </div>

                  {appliedCoupon && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Promo Discount ({appliedCoupon.code} - {appliedCoupon.discountPercent}%)</span>
                      <span className="font-semibold">-{formatPKR(discountAmount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Delivery Charges (Pakistan)</span>
                    <span className="font-semibold text-gray-900">
                      {shippingFee === 0 ? (
                        <span className="text-emerald-700 font-bold">FREE</span>
                      ) : (
                        formatPKR(shippingFee)
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between text-lg font-serif font-bold text-emerald-950 border-t border-gray-200 pt-3">
                    <span>Total Amount Payable</span>
                    <span className="text-emerald-900">{formatPKR(finalTotal)}</span>
                  </div>
                </div>

                {/* Submit Order Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-emerald-900 hover:bg-emerald-800 disabled:opacity-50 text-gold-200 font-cinzel font-semibold text-xs tracking-wider border border-gold-400 shadow-gold hover:shadow-gold-lg transition group"
                >
                  {loading ? (
                    <span>Placing Your Order...</span>
                  ) : (
                    <>
                      <span>Place Order ({formatPKR(finalTotal)})</span>
                      <ArrowRight className="w-4 h-4 text-gold-400 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>

                <p className="text-[11px] text-gray-500 text-center leading-relaxed">
                  By clicking Place Order, you confirm your order under our transparent delivery policies. You will receive an instant unique order tracking number.
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
