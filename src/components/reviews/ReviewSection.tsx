'use client';

import React, { useState } from 'react';
import { Star, MessageSquarePlus, CheckCircle2, Quote } from 'lucide-react';
import { Review } from '@/types';

interface ReviewSectionProps {
  initialReviews?: Review[];
  productId?: string;
  productName?: string;
  orderNumber?: string;
  defaultName?: string;
  defaultCity?: string;
  mode?: 'product' | 'home' | 'post-order';
  heading?: string;
  subheading?: string;
}

interface ReviewCardProps {
  review: Review;
  className?: string;
}

function ReviewCard({ review, className = '' }: ReviewCardProps) {
  return (
    <div
      className={`p-6 rounded-2xl bg-ivory-100/80 border border-gold-200/90 shadow-sm flex flex-col justify-between space-y-4 ${className}`}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={`w-3.5 h-3.5 ${
                  s <= review.rating ? 'text-gold-500 fill-gold-500' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <Quote className="w-4 h-4 text-gold-400" />
        </div>

        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic line-clamp-4">
          &ldquo;{review.comment}&rdquo;
        </p>
      </div>

      <div className="pt-3 border-t border-gold-200/60 flex items-center justify-between text-xs">
        <div>
          <p className="font-serif font-bold text-emerald-950">{review.customerName}</p>
          {(review.city || review.productName) && (
            <p className="text-[11px] text-gray-500">
              {[review.city, review.productName].filter(Boolean).join(' • ')}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function ReviewSection({
  initialReviews = [],
  productId,
  productName,
  orderNumber,
  defaultName = '',
  defaultCity = '',
  mode = 'product',
  heading = 'Customer Reviews',
  subheading = 'Honest reflections shared by valued members of The Islamic Legacy community.',
}: ReviewSectionProps) {
  const [reviews] = useState<Review[]>(initialReviews);
  const [showForm, setShowForm] = useState(mode === 'post-order');
  const [customerName, setCustomerName] = useState(defaultName);
  const [city, setCity] = useState(defaultCity);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId,
          productName,
          orderNumber,
          customerName,
          city,
          rating,
          comment,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.message || 'Could not submit review.');
        setSubmitting(false);
        return;
      }

      setSubmittedMessage(
        data.message || 'JazakAllah Khair! Your review has been sent for approval.'
      );
      setComment('');
      setShowForm(false);
    } catch {
      setError('Connection error while sending review.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className={mode === 'home' ? 'py-16 sm:py-20 bg-white border-b border-gold-200' : 'pt-12 border-t border-gold-200'}>
      <div className={mode === 'home' ? 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8' : 'space-y-6'}>
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs uppercase font-cinzel font-semibold tracking-widest text-gold-700">
              {mode === 'post-order' ? 'Share Your Experience' : 'Community Voices'}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950 mt-1">
              {heading}
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-2xl">{subheading}</p>
          </div>

          {mode !== 'post-order' && !submittedMessage && (
            <button
              type="button"
              onClick={() => setShowForm((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-gold-200 text-xs font-cinzel font-semibold tracking-wider border border-gold-400/60 shadow-sm transition self-start sm:self-auto"
            >
              <MessageSquarePlus className="w-4 h-4 text-gold-300" />
              <span>{showForm ? 'Close Review Form' : 'Write a Review'}</span>
            </button>
          )}
        </div>

        {/* Submission Success Notice */}
        {submittedMessage && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 flex-shrink-0" />
            <span className="font-medium">{submittedMessage}</span>
          </div>
        )}

        {/* Review Submission Form */}
        {showForm && !submittedMessage && (
          <form
            onSubmit={handleSubmit}
            className="p-6 rounded-3xl bg-ivory-100 border border-gold-300 shadow-sm space-y-4 max-w-2xl"
          >
            <h3 className="font-serif font-bold text-base text-emerald-950">
              {productName
                ? `Review: ${productName}`
                : orderNumber
                ? `Rate Your Order #${orderNumber}`
                : 'Leave a Store Review'}
            </h3>

            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
                {error}
              </div>
            )}

            {/* Star Rating Selector */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Your Rating
              </label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`Rate ${star} stars`}
                    className="p-1 focus:outline-none transition transform hover:scale-110"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= rating
                          ? 'text-gold-500 fill-gold-500'
                          : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-xs font-semibold text-emerald-900">
                  {rating} / 5
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Hamza Tariq"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white focus:outline-none focus:border-emerald-600"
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
                  placeholder="e.g. Lahore"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Your Review *
              </label>
              <textarea
                rows={3}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience about quality, packaging, and delivery..."
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white focus:outline-none focus:border-emerald-600"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 disabled:opacity-50 text-gold-200 font-cinzel font-semibold text-xs tracking-wider border border-gold-400 shadow-sm transition"
            >
              {submitting ? 'Submitting Review...' : 'Submit Review'}
            </button>
          </form>
        )}

        {/* Approved Reviews List */}
        {mode !== 'post-order' && (
          reviews.length > 0 ? (
            mode === 'home' ? (
              <div className="relative overflow-hidden py-2">
                <div className="animate-review-slide gap-6">
                  {[...reviews, ...reviews].map((rev, idx) => (
                    <ReviewCard
                      key={`${rev.id}-${idx}`}
                      review={rev}
                      className="w-[300px] sm:w-[340px] flex-shrink-0"
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {reviews.map((rev) => (
                  <ReviewCard key={rev.id} review={rev} />
                ))}
              </div>
            )
          ) : (
            <div className="p-8 rounded-2xl bg-ivory-100/60 border border-dashed border-gold-300 text-center space-y-2">
              <p className="font-serif font-semibold text-emerald-950 text-sm">
                No published reviews yet.
              </p>
              <p className="text-xs text-gray-500">
                Be the first to share your honest experience with The Islamic Legacy.
              </p>
            </div>
          )
        )}
      </div>
    </section>
  );
}
