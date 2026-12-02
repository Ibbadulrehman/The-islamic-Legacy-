'use client';

import React, { useEffect, useState } from 'react';
import {
  ShoppingCart,
  Search,
  Eye,
  CheckCircle,
  Clock,
  Truck,
  XCircle,
  Phone,
  MapPin,
  X,
  MessageCircle,
  Trash2,
} from 'lucide-react';
import { Order } from '@/types';
import { formatPKR, formatDateTime } from '@/lib/formatters';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/orders');
      const data = await res.json();
      if (data.orders) setOrders(data.orders);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleUpdateStatus = async (
    orderId: string,
    newStatus: Order['orderStatus'],
    paymentStatus?: Order['paymentStatus']
  ) => {
    try {
      setUpdatingId(orderId);
      const res = await fetch('/api/admin/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: orderId, orderStatus: newStatus, paymentStatus }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, orderStatus: newStatus } : o))
        );
        if (selectedOrder && selectedOrder.id === orderId) {
          setSelectedOrder((prev) => (prev ? { ...prev, orderStatus: newStatus } : null));
        }
      }
    } catch {
      alert('Failed to update order status');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDeleteOrder = async (orderId: string, orderNumber: string) => {
    if (!confirm(`Are you sure you want to permanently delete order #${orderNumber}?`)) return;
    try {
      const res = await fetch(`/api/admin/orders?id=${orderId}`, { method: 'DELETE' });
      if (res.ok) {
        setOrders((prev) => prev.filter((o) => o.id !== orderId));
        if (selectedOrder?.id === orderId) setSelectedOrder(null);
      }
    } catch {
      alert('Failed to delete order');
    }
  };

  const handleClearTestOrders = async () => {
    const testOrders = orders.filter(
      (o) =>
        o.customerName.toLowerCase().includes('test') ||
        o.customerName.toLowerCase().includes('security audit')
    );
    if (testOrders.length === 0) {
      alert('All current orders are genuine customer orders!');
      return;
    }
    if (!confirm(`Are you sure you want to remove ${testOrders.length} test order(s)?`)) return;

    for (const ord of testOrders) {
      await fetch(`/api/admin/orders?id=${ord.id}`, { method: 'DELETE' });
    }
    await fetchOrders();
  };

  const filtered = orders.filter((o) => {
    const matchStatus = statusFilter === 'all' || o.orderStatus === statusFilter;
    const matchSearch =
      o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.phone.includes(search) ||
      o.city.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
            Customer Orders
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Track customer deliveries, update fulfillment stages, and inspect address details.
          </p>
        </div>

        <button
          onClick={handleClearTestOrders}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 text-amber-900 border border-amber-300 text-xs font-semibold hover:bg-amber-100 transition"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear Test Orders</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order #, customer, or phone..."
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto text-xs pb-1 sm:pb-0">
          {['all', 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-full capitalize whitespace-nowrap transition ${
                statusFilter === st
                  ? 'bg-emerald-900 text-gold-200 font-semibold'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50/50 text-gray-400 uppercase font-semibold">
                <th className="py-3.5 px-4">Order #</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Phone</th>
                <th className="py-3.5 px-4">City</th>
                <th className="py-3.5 px-4">Total (PKR)</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {filtered.map((ord) => (
                <tr key={ord.id} className="hover:bg-gray-50/70 transition">
                  <td className="py-3.5 px-4 font-mono font-bold text-emerald-950">
                    {ord.orderNumber}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-emerald-950">
                    {ord.customerName}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-gray-500">{ord.phone}</td>
                  <td className="py-3.5 px-4">{ord.city}</td>
                  <td className="py-3.5 px-4 font-serif font-bold text-emerald-950">
                    {formatPKR(ord.total)}
                  </td>
                  <td className="py-3.5 px-4">
                    <select
                      value={ord.orderStatus}
                      disabled={updatingId === ord.id}
                      onChange={(e) =>
                        handleUpdateStatus(ord.id, e.target.value as Order['orderStatus'])
                      }
                      className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-gray-50 border border-gray-300 focus:outline-none capitalize"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="py-3.5 px-4 text-gray-400">{formatDateTime(ord.createdAt)}</td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => setSelectedOrder(ord)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-900 hover:bg-emerald-100 font-semibold transition"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </button>
                    <button
                      onClick={() => handleDeleteOrder(ord.id, ord.orderNumber)}
                      className="inline-flex items-center p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition ml-1.5"
                      title="Delete order"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl border border-gold-300 shadow-2xl p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <h2 className="font-serif font-bold text-xl text-emerald-950">
                  Order Details: {selectedOrder.orderNumber}
                </h2>
                <p className="text-xs text-gray-500">
                  Placed on {formatDateTime(selectedOrder.createdAt)}
                </p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1 text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Customer Details Box */}
            <div className="p-4 rounded-2xl bg-ivory-100 border border-gold-200/80 space-y-3 text-xs text-gray-700">
              <h3 className="font-semibold text-emerald-950 font-serif text-sm">
                Customer Delivery Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <p className="text-gray-500">Full Name:</p>
                  <p className="font-semibold text-emerald-950">{selectedOrder.customerName}</p>
                </div>
                <div>
                  <p className="text-gray-500">Phone Number:</p>
                  <p className="font-mono font-semibold">{selectedOrder.phone}</p>
                </div>
                <div>
                  <p className="text-gray-500">Email Address:</p>
                  <p>{selectedOrder.email || 'None provided'}</p>
                </div>
                <div>
                  <p className="text-gray-500">Destination City:</p>
                  <p className="font-semibold">{selectedOrder.city}</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-gray-500">Full Street Address:</p>
                  <p className="font-medium bg-white p-2 rounded-lg border border-gray-200 mt-1">
                    {selectedOrder.address}
                  </p>
                </div>
                {selectedOrder.notes && (
                  <div className="sm:col-span-2">
                    <p className="text-gray-500">Customer Delivery Instructions:</p>
                    <p className="italic bg-white p-2 rounded-lg border border-gray-200 mt-1">
                      &ldquo;{selectedOrder.notes}&rdquo;
                    </p>
                  </div>
                )}
              </div>

              {/* Direct Customer WhatsApp Button */}
              <div className="pt-2">
                <a
                  href={`https://wa.me/${selectedOrder.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                    `Assalamu Alaikum ${selectedOrder.customerName}! This is The Islamic Legacy regarding your order #${selectedOrder.orderNumber}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#25D366] text-white font-semibold text-xs shadow-sm hover:bg-[#20ba59] transition"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Message Customer on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Itemized Products */}
            <div className="space-y-3">
              <h3 className="font-semibold text-emerald-950 font-serif text-sm">
                Ordered Items ({selectedOrder.items.length})
              </h3>
              <div className="divide-y divide-gray-100 border border-gray-200 rounded-2xl overflow-hidden">
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="p-3 bg-white flex items-center justify-between text-xs gap-3">
                    <img
                      src={item.image || 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=200&q=80'}
                      alt={item.name}
                      className="w-10 h-10 rounded-lg object-cover border border-gray-200 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-emerald-950 truncate">{item.name}</p>
                      <p className="text-gray-400">
                        {formatPKR(item.price)} × {item.quantity}
                      </p>
                    </div>
                    <span className="font-serif font-bold text-emerald-950">
                      {formatPKR(item.total)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing Totals */}
            <div className="space-y-1.5 text-xs text-gray-600 border-t border-gray-100 pt-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-gray-900">{formatPKR(selectedOrder.subtotal)}</span>
              </div>
              {selectedOrder.discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Coupon Discount ({selectedOrder.couponCode})</span>
                  <span className="font-semibold">-{formatPKR(selectedOrder.discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Courier Shipping</span>
                <span className="font-semibold text-gray-900">
                  {selectedOrder.shippingFee === 0 ? 'FREE' : formatPKR(selectedOrder.shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-base font-serif font-bold text-emerald-950 border-t border-gray-200 pt-2">
                <span>Total Amount</span>
                <span className="text-emerald-900">{formatPKR(selectedOrder.total)}</span>
              </div>
            </div>

            {/* Order Status Control */}
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-700">Fulfillment Status:</p>
                <p className="text-[11px] text-gray-500">Update the stage of delivery</p>
              </div>

              <select
                value={selectedOrder.orderStatus}
                onChange={(e) =>
                  handleUpdateStatus(selectedOrder.id, e.target.value as Order['orderStatus'])
                }
                className="px-3 py-1.5 rounded-xl border border-gray-300 text-xs font-semibold bg-white capitalize"
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
