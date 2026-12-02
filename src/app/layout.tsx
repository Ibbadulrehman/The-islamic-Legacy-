import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { WelcomeModal } from '@/components/welcome/WelcomeModal';
import { getSettings } from '@/lib/db';

export const metadata: Metadata = {
  title: 'The Islamic Legacy | Timeless. Meaningful. Elegant.',
  description:
    'Curated premium Islamic lifestyle essentials, royal velvet prayer mats, artisanal gemstone tasbeeh, and bespoke gifts handcrafted with devotion.',
  keywords: [
    'Islamic Store Pakistan',
    'Janamaz',
    'Tasbeeh',
    'Prayer Mat',
    'Islamic Decor',
    'Eid Gifts',
    'Hajj Umrah Essentials',
    'Niqab',
  ],
  openGraph: {
    title: 'The Islamic Legacy — Timeless. Meaningful. Elegant.',
    description:
      'Discover high-grade velvet prayer mats, natural gemstone misbaha, and exquisite Islamic gifts with nationwide Cash on Delivery.',
    url: 'https://theislamiclegacy.com',
    siteName: 'The Islamic Legacy',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'The Islamic Legacy Brand Banner',
      },
    ],
    locale: 'en_PK',
    type: 'website',
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSettings();

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body className="min-h-screen flex flex-col bg-ivory-100 text-gray-900 font-sans selection:bg-gold-500 selection:text-emerald-950">
        <CartProvider>
          <WishlistProvider>
            {/* 1. Announcement Bar */}
            <AnnouncementBar
              text={settings.announcementText}
              enabled={settings.announcementActive}
            />

            {/* 2. Professional Navigation Header */}
            <Navbar />

            {/* Main Page Body */}
            <main className="flex-1">{children}</main>

            {/* Slide-over Cart Drawer */}
            <CartDrawer />

            {/* 5. Floating WhatsApp Business Chat Button */}
            <FloatingWhatsApp phoneNumber={settings.whatsappNumber.replace(/[^0-9]/g, '')} />

            {/* 2. First-Visit Welcome Experience Modal */}
            <WelcomeModal
              defaultCode={settings.welcomeOfferCouponCode}
              defaultDiscount={settings.welcomeOfferDiscountPercent}
            />

            {/* 14. Professional Footer */}
            <Footer />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
