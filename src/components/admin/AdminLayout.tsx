'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  Tags,
  ShoppingCart,
  Percent,
  Settings,
  LogOut,
  ExternalLink,
  Shield,
  Star,
} from 'lucide-react';
import { IslamicEmblem } from '@/components/ui/IslamicEmblem';

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  // If on login page, don't show full admin chrome
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/auth', { method: 'DELETE' });
      router.push('/admin/login');
      router.refresh();
    } catch (_e) {
      router.push('/admin/login');
    }
  };

  const navItems = [
    { label: 'Overview', href: '/admin', icon: LayoutDashboard },
    { label: 'Products', href: '/admin/products', icon: Package },
    { label: 'Categories', href: '/admin/categories', icon: Tags },
    { label: 'Orders', href: '/admin/orders', icon: ShoppingCart },
    { label: 'Reviews', href: '/admin/reviews', icon: Star },
    { label: 'Discounts & Coupons', href: '/admin/coupons', icon: Percent },
    { label: 'Store Settings', href: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row text-gray-900">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-emerald-950 text-ivory-100 flex-shrink-0 flex flex-col border-r border-gold-400/30">
        {/* Brand header */}
        <div className="p-6 border-b border-emerald-900 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <IslamicEmblem size={36} />
            <div>
              <span className="font-cinzel text-sm font-bold tracking-wider text-white uppercase block">
                The Islamic Legacy
              </span>
              <span className="text-[10px] tracking-widest text-gold-400 uppercase font-medium">
                Admin Console
              </span>
            </div>
          </div>
        </div>

        {/* Navigation links */}
        <nav className="p-4 space-y-1.5 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition ${
                  isActive
                    ? 'bg-emerald-900 text-gold-300 font-semibold border border-gold-400/40 shadow-sm'
                    : 'text-emerald-100/80 hover:bg-emerald-900/50 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-gold-400' : 'text-emerald-300'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer actions */}
        <div className="p-4 border-t border-emerald-900 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs text-emerald-200/80 hover:bg-emerald-900/50 hover:text-white transition"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Visit Live Store</span>
            </span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs text-red-300 hover:bg-red-950/60 transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Secure Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
            <Shield className="w-4 h-4 text-emerald-800" />
            <span>Authenticated Administrator Session</span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="font-semibold text-emerald-950">Store Manager</span>
            <div className="w-8 h-8 rounded-full bg-emerald-900 text-gold-200 flex items-center justify-center font-bold text-xs">
              M
            </div>
          </div>
        </header>

        <main className="p-6 md:p-8 flex-1">{children}</main>
      </div>
    </div>
  );
}
