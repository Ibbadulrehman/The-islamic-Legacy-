import React from 'react';
import { MessageCircle, Clock, ShieldCheck } from 'lucide-react';

interface CustomerSupportSectionProps {
  whatsappNumber?: string;
  supportEmail?: string;
}

export function CustomerSupportSection({
  whatsappNumber = '923030403968',
  supportEmail = 'care@theislamiclegacy.com',
}: CustomerSupportSectionProps) {
  const prefilledMessage = encodeURIComponent(
    'Assalamu Alaikum! I’m interested in The Islamic Legacy products. Could you please help me with product details, pricing and ordering?'
  );
  const waUrl = `https://wa.me/${whatsappNumber}?text=${prefilledMessage}`;

  return (
    <section id="support" className="py-16 sm:py-20 bg-ivory-100 border-b border-gold-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-gold-300 p-8 sm:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left text */}
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-cinzel font-semibold tracking-widest text-gold-700 uppercase">
                Customer Care & Concierge
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-emerald-950">
                We’re Here to Assist Your Journey
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-xl">
                Have questions about ihram compliance, custom misbaha bead selections, or corporate Eid gifting? Our dedicated WhatsApp team in Pakistan is available to assist you personally with warmth and care. You can also write to <span className="font-semibold text-emerald-950">{supportEmail}</span>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 text-xs text-gray-700">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-emerald-950">Support Hours</p>
                    <p className="text-gray-500">Mon – Sat: 10:00 AM – 8:00 PM PKT</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-emerald-950">Secure Transactions</p>
                    <p className="text-gray-500">Pay safely via Cash on Delivery</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Action Box */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center">
              <div className="w-full max-w-sm p-6 rounded-2xl bg-emerald-950 text-white border border-gold-400/50 shadow-xl space-y-5 text-center">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto shadow-lg p-2 border-2 border-gold-400">
                  <img src="/images/chat-icon.png" alt="Chat" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-white">
                    Direct WhatsApp Assistance
                  </h3>
                  <p className="text-xs text-emerald-200/90 mt-1">
                    Connect with our team for instant replies, order tracking, and product queries.
                  </p>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-sm tracking-wide shadow-md transition transform hover:-translate-y-0.5"
                >
                  <img src="/images/chat-icon.png" alt="" className="w-5 h-5 object-contain rounded-full bg-white p-0.5" />
                  <span>Start WhatsApp Conversation</span>
                </a>

                <p className="text-[11px] text-emerald-300/70">
                  Number: <span className="font-mono text-gold-300">+92 303 0403968</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
