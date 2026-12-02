import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import {
  ShoppingCart,
  Package,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Tag,
} from 'lucide-react';
import { isUserAdmin } from '@/lib/adminAuth';
import { getOrders, getProducts, getCoupons, getCategories } from '@/lib/db';
import { formatPKR, formatDateTime } from '@/lib/formatters';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AdminDashboardPage() {
  const authorized = isUserAdmin();
  if (!authorized) {
    redirect('/admin/login');
  }

  const [orders, products, coupons, categories] = await Promise.all([
    getOrders(),
    getProducts({ status: 'all' }),
    getCoupons(),
    getCategories(),
  ]);

  const validOrders = orders.filter((o) => o.orderStatus !== 'cancelled');
  const totalRevenue = validOrders.reduce((sum, o) => sum + (o.total || 0), 0);
  const lowStockProducts = products.filter((p) => p.stock < 5);
  const publishedCount = products.filter((p) => p.status === 'published').length;
  const recentOrders = orders.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
            Store Performance Overview
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Real-time catalog metrics, inventory alerts, and customer orders.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-900 text-gold-200 text-xs font-semibold hover:bg-emerald-800 transition"
          >
            <Package className="w-3.5 h-3.5" />
            <span>Manage Products</span>
          </Link>
          <Link
            href="/admin/orders"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-gray-300 text-gray-700 text-xs font-semibold hover:bg-gray-50 transition"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>All Orders ({orders.length})</span>
          </Link>
        </div>
      </div>

      {/* Metric Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Revenue */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-gray-500">Total Store Revenue</span>
            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-800">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="font-serif text-2xl font-bold text-emerald-950">
            {formatPKR(totalRevenue)}
          </p>
          <p className="text-[11px] text-gray-400">
            Real sales across {validOrders.length} confirmed orders
          </p>
        </div>

        {/* Total Orders */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-gray-500">Orders Received</span>
            <div className="p-2 rounded-lg bg-blue-50 text-blue-800">
              <ShoppingCart className="w-4 h-4" />
            </div>
          </div>
          <p className="font-serif text-2xl font-bold text-emerald-950">{orders.length}</p>
          <p className="text-[11px] text-emerald-700 font-medium">Nationwide Pakistan</p>
        </div>

        {/* Active Products */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-gray-500">Live Inventory</span>
            <div className="p-2 rounded-lg bg-gold-50 text-gold-800">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <p className="font-serif text-2xl font-bold text-emerald-950">{publishedCount}</p>
          <p className="text-[11px] text-gray-400">Across {categories.length} categories</p>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-gray-500">Active Promos & Low Stock</span>
            <div className="p-2 rounded-lg bg-amber-50 text-amber-800">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <p className="font-serif text-2xl font-bold text-amber-700">
            {lowStockProducts.length} <span className="text-xs text-gray-500 font-normal font-sans">low stock</span>
          </p>
          <p className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
            <Tag className="w-3 h-3" />
            <span>{coupons.filter(c => c.isActive).length} active coupons</span>
          </p>
        </div>
      </div>

      {/* Low Stock Warning Banner if items exist */}
      {lowStockProducts.length > 0 && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-xs text-amber-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <span>
              <strong>Inventory Warning:</strong> {lowStockProducts.length} products have fewer than 5 items remaining in stock.
            </span>
          </div>
          <Link
            href="/admin/products"
            className="px-3 py-1.5 rounded-lg bg-amber-800 text-white font-medium hover:bg-amber-700 transition"
          >
            Review Stock
          </Link>
        </div>
      )}

      {/* Recent Orders Section */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden space-y-4 p-6">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <h2 className="font-serif font-bold text-lg text-emerald-950">Recent Orders</h2>
          <Link
            href="/admin/orders"
            className="text-xs font-semibold text-emerald-900 hover:text-gold-700 flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-200 text-gray-400 uppercase font-semibold">
                <th className="pb-3">Order Number</th>
                <th className="pb-3">Customer</th>
                <th className="pb-3">City</th>
                <th className="pb-3">Items</th>
                <th className="pb-3">Total</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {recentOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-gray-50/80 transition">
                  <td className="py-3 font-mono font-bold text-emerald-950">
                    {ord.orderNumber}
                  </td>
                  <td className="py-3 font-medium">{ord.customerName}</td>
                  <td className="py-3">{ord.city}</td>
                  <td className="py-3">
                    {ord.items.reduce((s, i) => s + i.quantity, 0)} items
                  </td>
                  <td className="py-3 font-serif font-bold text-emerald-950">
                    {formatPKR(ord.total)}
                  </td>
                  <td className="py-3">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold capitalize ${
                        ord.orderStatus === 'delivered'
                          ? 'bg-emerald-100 text-emerald-800'
                          : ord.orderStatus === 'shipped'
                          ? 'bg-blue-100 text-blue-800'
                          : ord.orderStatus === 'confirmed'
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {ord.orderStatus}
                    </span>
                  </td>
                  <td className="py-3 text-gray-400">{formatDateTime(ord.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
