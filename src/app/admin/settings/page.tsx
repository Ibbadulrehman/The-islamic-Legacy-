'use client';

import React, { useEffect, useState } from 'react';
import { Save, Check, AlertCircle, Sparkles, MessageCircle, Truck } from 'lucide-react';
import { StoreSettings } from '@/types';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) setSettings(data.settings);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setError(null);
    setSuccess(false);

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3500);
      } else {
        setError(data.message || 'Failed to update settings');
      }
    } catch {
      setError('Connection error while saving settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !settings) {
    return (
      <div className="p-8 text-center text-xs text-gray-500">
        Loading store configuration...
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emerald-950">
          Store Configuration & Campaigns
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Configure announcements, the first-visit welcome offer (LEGACY5 / LEGACY6), WhatsApp details, and delivery rules.
        </p>
      </div>

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs flex items-center gap-2 animate-fadeIn">
          <Check className="w-4 h-4 text-emerald-700" />
          <span className="font-semibold">
            Store settings and campaigns saved successfully! Storefront has been updated.
          </span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-2xl bg-red-50 text-red-700 border border-red-200 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* First-Visit Welcome Experience Settings */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gold-300 shadow-sm space-y-4">
          <h2 className="font-serif font-bold text-base text-emerald-950 flex items-center gap-2 border-b border-gray-100 pb-3">
            <Sparkles className="w-4 h-4 text-gold-600" />
            <span>First-Visit Special Offer Configuration</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Welcome Promotional Code *
              </label>
              <input
                type="text"
                required
                value={settings.welcomeOfferCouponCode}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    welcomeOfferCouponCode: e.target.value.toUpperCase(),
                  })
                }
                placeholder="LEGACY5 or LEGACY6"
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 uppercase font-mono font-bold focus:outline-none focus:border-emerald-600"
              />
              <p className="text-[10px] text-gray-400 mt-1">
                Default: LEGACY5 (Optional: LEGACY6)
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Discount Percentage (%) *
              </label>
              <input
                type="number"
                min="1"
                max="50"
                required
                value={settings.welcomeOfferDiscountPercent}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    welcomeOfferDiscountPercent: Number(e.target.value),
                  })
                }
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 font-mono font-bold focus:outline-none focus:border-emerald-600"
              />
              <p className="text-[10px] text-gray-400 mt-1">Default: 5% (Optional: 6%)</p>
            </div>
          </div>

          <div>
            <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer pt-2">
              <input
                type="checkbox"
                checked={settings.welcomeOfferEnabled}
                onChange={(e) =>
                  setSettings({ ...settings, welcomeOfferEnabled: e.target.checked })
                }
                className="rounded text-emerald-800"
              />
              <span>Enable First-Visit Special Welcome Modal for New Visitors</span>
            </label>
          </div>
        </div>

        {/* Announcement Bar Settings */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-4">
          <h2 className="font-serif font-bold text-base text-emerald-950 border-b border-gray-100 pb-3">
            Top Announcement Bar
          </h2>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Announcement Message
            </label>
            <input
              type="text"
              value={settings.announcementText}
              onChange={(e) =>
                setSettings({ ...settings, announcementText: e.target.value })
              }
              className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.announcementActive}
                onChange={(e) =>
                  setSettings({ ...settings, announcementActive: e.target.checked })
                }
                className="rounded text-emerald-800"
              />
              <span>Show Announcement Bar across top of website</span>
            </label>
          </div>
        </div>

        {/* WhatsApp Business Settings */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-4">
          <h2 className="font-serif font-bold text-base text-emerald-950 flex items-center gap-2 border-b border-gray-100 pb-3">
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            <span>WhatsApp Business Integration</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                WhatsApp Business Number (with Country Code) *
              </label>
              <input
                type="text"
                required
                value={settings.whatsappNumber}
                onChange={(e) =>
                  setSettings({ ...settings, whatsappNumber: e.target.value })
                }
                placeholder="+92 303 0403968"
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 font-mono focus:outline-none focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Support Email
              </label>
              <input
                type="email"
                value={settings.supportEmail}
                onChange={(e) =>
                  setSettings({ ...settings, supportEmail: e.target.value })
                }
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Default Floating WhatsApp Message
            </label>
            <textarea
              rows={2}
              value={settings.whatsappPrefilledMessage}
              onChange={(e) =>
                setSettings({ ...settings, whatsappPrefilledMessage: e.target.value })
              }
              className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-600"
            />
          </div>
        </div>

        {/* Delivery & Shipping Settings */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-4">
          <h2 className="font-serif font-bold text-base text-emerald-950 flex items-center gap-2 border-b border-gray-100 pb-3">
            <Truck className="w-4 h-4 text-emerald-800" />
            <span>Nationwide Delivery Rules (Pakistan)</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Standard Courier Delivery Rate (PKR) *
              </label>
              <input
                type="number"
                required
                value={settings.shippingFlatRate}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    shippingFlatRate: Number(e.target.value),
                  })
                }
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 font-mono focus:outline-none focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Free Nationwide Delivery Threshold (PKR) *
              </label>
              <input
                type="number"
                required
                value={settings.freeShippingThreshold}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    freeShippingThreshold: Number(e.target.value),
                  })
                }
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 font-mono focus:outline-none focus:border-emerald-600"
              />
            </div>
          </div>
        </div>

        {/* Save button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-gold-200 font-cinzel font-semibold text-xs tracking-wider shadow-gold transition"
          >
            <Save className="w-4 h-4 text-gold-300" />
            <span>{saving ? 'Saving Changes...' : 'Save All Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
