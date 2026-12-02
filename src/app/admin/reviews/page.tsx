'use client';

import React, { useEffect, useState } from 'react';
import {
  Star,
  Plus,
  Trash2,
  CheckCircle,
  EyeOff,
  Edit,
  X,
  Clock,
} from 'lucide-react';
import { Review, Product } from '@/types';
import { formatDateTime } from '@/lib/formatters';

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [city, setCity] = useState('');
  const [rating, setRating] = useState(5);
  const [productId, setProductId] = useState('');
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState<'approved' | 'pending' | 'hidden'>('approved');
  const [saving, setSaving] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [revRes, prodRes] = await Promise.all([
        fetch('/api/reviews?scope=all'),
        fetch('/api/admin/products'),
      ]);
      const revData = await revRes.json();
      const prodData = await prodRes.json();
      if (revData.reviews) setReviews(revData.reviews);
      if (prodData.products) setProducts(prodData.products);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openAddModal = () => {
    setEditingReview(null);
    setCustomerName('');
    setCity('');
    setRating(5);
    setProductId('');
    setComment('');
    setStatus('approved');
    setIsModalOpen(true);
  };

  const openEditModal = (rev: Review) => {
    setEditingReview(rev);
    setCustomerName(rev.customerName);
    setCity(rev.city || '');
    setRating(rev.rating);
    setProductId(rev.productId || '');
    setComment(rev.comment);
    setStatus(rev.status);
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const selectedProd = products.find((p) => p.id === productId);
    const payload = {
      id: editingReview?.id,
      customerName,
      city,
      rating,
      productId: productId || undefined,
      productName: selectedProd?.name || undefined,
      comment,
      status,
    };

    try {
      const res = await fetch('/api/reviews', {
        method: editingReview ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setIsModalOpen(false);
        await fetchData();
      }
    } catch {
      alert('Failed to save review');
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (id: string, newStatus: Review['status']) => {
    try {
      const res = await fetch('/api/reviews', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      if (res.ok) {
        setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r)));
      }
    } catch {
      alert('Failed to update review status');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this review permanently?')) return;
    try {
      const res = await fetch(`/api/reviews?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setReviews((prev) => prev.filter((r) => r.id !== id));
      }
    } catch {
      alert('Failed to delete review');
    }
  };

  const filtered = reviews.filter(
    (r) => filterStatus === 'all' || r.status === filterStatus
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
            Customer Reviews Control
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Approve customer reviews after orders, add verified WhatsApp feedback, or hide/delete reviews.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-gold-200 text-xs font-cinzel font-semibold tracking-wider shadow-sm transition"
        >
          <Plus className="w-4 h-4" />
          <span>Add Review</span>
        </button>
      </div>

      {/* Status Filter */}
      <div className="flex flex-wrap gap-2">
        {(['all', 'pending', 'approved', 'hidden'] as const).map((st) => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold capitalize transition ${
              filterStatus === st
                ? 'bg-emerald-900 text-gold-200 shadow-sm'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {st} ({st === 'all' ? reviews.length : reviews.filter((r) => r.status === st).length})
          </button>
        ))}
      </div>

      {/* Reviews List */}
      <div className="space-y-3">
        {loading ? (
          <div className="p-8 bg-white rounded-3xl text-center text-xs text-gray-500">
            Loading customer reviews...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-10 bg-white rounded-3xl border border-gray-200 text-center space-y-2">
            <p className="font-serif font-semibold text-emerald-950 text-sm">
              No reviews in this filter.
            </p>
            <p className="text-xs text-gray-500">
              Reviews submitted by customers on product pages or after checkout will appear here for your approval.
            </p>
          </div>
        ) : (
          filtered.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${
                          s <= rev.rating ? 'text-gold-500 fill-gold-500' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-serif font-bold text-sm text-emerald-950">
                    {rev.customerName}
                  </span>
                  {rev.city && (
                    <span className="text-xs text-gray-500">({rev.city})</span>
                  )}
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      rev.status === 'approved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : rev.status === 'pending'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {rev.status}
                  </span>
                </div>

                <p className="text-xs text-gray-700 leading-relaxed">
                  &ldquo;{rev.comment}&rdquo;
                </p>

                <div className="flex flex-wrap items-center gap-3 text-[11px] text-gray-400">
                  {rev.productName && (
                    <span className="text-emerald-800 font-medium">
                      Product: {rev.productName}
                    </span>
                  )}
                  {rev.orderNumber && (
                    <span className="font-mono">Order: {rev.orderNumber}</span>
                  )}
                  <span>{formatDateTime(rev.createdAt)}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-2">
                {rev.status !== 'approved' && (
                  <button
                    onClick={() => handleStatusChange(rev.id, 'approved')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-xs font-semibold transition"
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Approve</span>
                  </button>
                )}
                {rev.status === 'approved' && (
                  <button
                    onClick={() => handleStatusChange(rev.id, 'hidden')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 text-xs font-semibold transition"
                  >
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Hide</span>
                  </button>
                )}
                {rev.status === 'hidden' && (
                  <button
                    onClick={() => handleStatusChange(rev.id, 'pending')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-50 text-amber-800 hover:bg-amber-100 text-xs font-semibold transition"
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>Pending</span>
                  </button>
                )}
                <button
                  onClick={() => openEditModal(rev)}
                  className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-emerald-900 transition"
                  title="Edit review"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(rev.id)}
                  className="p-2 rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-600 transition"
                  title="Delete review"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-gray-100 space-y-5">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-serif font-bold text-xl text-emerald-950">
                {editingReview ? 'Edit Review' : 'Add Customer Review'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Customer Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Ayesha Khan"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    City (Optional)
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Karachi"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Product (Optional)
                  </label>
                  <select
                    value={productId}
                    onChange={(e) => setProductId(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white focus:outline-none focus:border-emerald-600"
                  >
                    <option value="">General Store Review</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Visibility Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as Review['status'])}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white focus:outline-none focus:border-emerald-600"
                  >
                    <option value="approved">Approved (Visible on Website)</option>
                    <option value="pending">Pending Approval</option>
                    <option value="hidden">Hidden</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Star Rating
                </label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setRating(s)}
                      className="p-1"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          s <= rating ? 'text-gold-500 fill-gold-500' : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Review Comment *
                </label>
                <textarea
                  rows={3}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-gold-200 text-xs font-cinzel font-bold tracking-wider"
                >
                  {saving ? 'Saving...' : 'Save Review'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
