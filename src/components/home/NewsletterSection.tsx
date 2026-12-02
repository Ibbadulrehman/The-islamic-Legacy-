'use client';

import React, { useState } from 'react';
import { Mail, Check, ArrowRight } from 'lucide-react';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      try {
        const subs = JSON.parse(localStorage.getItem('til_subscribers') || '[]');
        subs.push({ email, subscribedAt: new Date().toISOString() });
        localStorage.setItem('til_subscribers', JSON.stringify(subs));
      } catch {}
      setSubmitted(true);
    }
  };

  return (
    <section className="py-14 bg-white border-b border-gold-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-cinzel font-semibold tracking-widest text-gold-700 uppercase">
          Meaningful Musings & Private Previews
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
          Subscribe to The Legacy Journal
        </h2>
        <p className="text-xs sm:text-sm text-gray-600 max-w-lg mx-auto">
          Receive occasional thoughtful reflections on Islamic design, seasonal reminders, and early access to limited edition artisan pieces.
        </p>

        {submitted ? (
          <div className="inline-flex items-center gap-2 p-3 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-300 text-xs font-semibold animate-fadeIn">
            <Check className="w-4 h-4 text-emerald-700" />
            <span>JazakAllah Khair! You have been successfully subscribed to our private journal.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto pt-2">
            <div className="relative flex-1">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full pl-10 pr-4 py-3 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 bg-ivory-50"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-gold-200 font-cinzel font-semibold text-xs tracking-wider border border-gold-400/50 transition"
            >
              <span>Subscribe</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
