'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  ChevronRight,
  Home,
  Leaf,
  PackageCheck,
  Phone,
  PhoneCall,
  ShoppingBag,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { useCart } from '../common/CartContext';

const DESKTOP_NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/beauty', label: 'Beauty', extendedLabel: 'Products', icon: 'sparkles' as const },
  { href: '/wellness', label: 'Wellness', extendedLabel: 'Products', icon: 'leaf' as const },
  { href: '/blog', label: 'Blogs' },
  { href: '/career', label: 'Career' },
  { href: '/contact-us', label: 'Contact Us' },
];

const MOBILE_PRIMARY_ITEMS = [
  {
    href: '/',
    label: 'Home',
    subtitle: 'Curated showcase',
    icon: Home,
    iconBg: 'bg-[#eaf4ed] border-[#cce4d4]',
    iconColor: 'text-[#1c643b]',
  },
  {
    href: '/products',
    label: 'All Products',
    subtitle: 'Complete apothecary',
    icon: ShoppingBag,
    iconBg: 'bg-[#f7f0e2] border-[#eadbc0]',
    iconColor: 'text-[#8c6222]',
  },
];

const MOBILE_SPOTLIGHT_CATEGORIES = [
  {
    href: '/beauty',
    label: 'Beauty',
    subtitle: 'Skin & glow',
    icon: Sparkles,
    cardStyle: 'bg-gradient-to-br from-[#fdf5ee] via-[#faf0e6] to-[#f4e4d4] border-[#ead4be]',
    badgeStyle: 'bg-white/90 text-[#a0522d] border-[#ead4be]',
    activeStyle: 'ring-2 ring-[#1c643b] border-[#1c643b]',
  },
  {
    href: '/wellness',
    label: 'Wellness',
    subtitle: 'Holistic care',
    icon: Leaf,
    cardStyle: 'bg-gradient-to-br from-[#edf7f0] via-[#e4f3e9] to-[#d6ecdd] border-[#c4e2cd]',
    badgeStyle: 'bg-white/90 text-[#1c643b] border-[#c4e2cd]',
    activeStyle: 'ring-2 ring-[#1c643b] border-[#1c643b]',
  },
];

const MOBILE_SECONDARY_ITEMS = [
  {
    href: '/blog',
    label: 'Blogs & Guides',
    subtitle: 'Natural care guides',
    icon: BookOpen,
    iconBg: 'bg-[#eef3f1] border-[#d5e2dd]',
    iconColor: 'text-[#285948]',
  },
  {
    href: '/career',
    label: 'Career',
    subtitle: 'Join our team',
    icon: Briefcase,
    iconBg: 'bg-[#f5efe6] border-[#e6dbc9]',
    iconColor: 'text-[#6c5434]',
  },
  {
    href: '/contact-us',
    label: 'Contact Us',
    subtitle: 'Mangaluru studio',
    icon: PhoneCall,
    iconBg: 'bg-[#eaf5ef] border-[#cbe6d6]',
    iconColor: 'text-[#18643c]',
  },
];

function isRouteActive(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  if (href === '/products') return pathname === '/products' || pathname.startsWith('/product/');
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const pathname = usePathname() || '/';
  const { totalQty, open: openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userInfo, setUserInfo] = useState<{ displayName: string; email?: string } | null>(null);

  useEffect(() => {
    const syncUser = () => {
      try {
        const userRaw = localStorage.getItem('kshithija_auth_user');
        if (userRaw) {
          const user = JSON.parse(userRaw);
          const displayName = user.firstName || user.displayName || user.username || 'Account';
          setUserInfo({ displayName, email: user.email });
        } else {
          setUserInfo(null);
        }
      } catch {
        setUserInfo(null);
      }
    };

    syncUser();
    window.addEventListener('storage', syncUser);
    return () => window.removeEventListener('storage', syncUser);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [mobileOpen]);

  const userInitial = userInfo?.displayName?.charAt(0)?.toUpperCase() || '';

  return (
    <header
      className={`sticky top-0 z-50 transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_10px_30px_-12px_rgba(7,25,17,0.22)]' : 'shadow-[0_4px_18px_-8px_rgba(7,25,17,0.12)]'
      }`}
    >
      <div className="relative flex items-stretch w-full min-h-[72px] sm:min-h-[82px] bg-[#fbf9f4]/95 backdrop-blur-md border-b border-[#e5dccb]">
        {/* Left: Dark Slanted Brand Section (Logo preserved) */}
        <div className="relative bg-[#071911] text-white flex items-center pl-4 sm:pl-6 pr-6 sm:pr-12 shrink-0 lg:[clip-path:polygon(0_0,calc(100%-36px)_0,100%_100%,0_100%)]">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#2ea843]/10 via-transparent to-[#c99f5b]/10" />
          <Link href="/" className="relative flex items-center gap-3 sm:gap-3.5 group py-1.5">
            <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center bg-[#0d2a1d] rounded-xl border border-[#2ea843]/25 text-white relative shadow-inner overflow-hidden shrink-0">
              <img
                src="/images/logo.webp"
                alt="Kshithija Enterprises Logo"
                className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
              />
            </div>

            <div className="flex flex-col">
              <span className="text-lg sm:text-[22px] font-bold tracking-tight text-[#2ea843] leading-none group-hover:text-[#38c452] transition-colors">
                Kshithija
              </span>
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase text-white/90 leading-tight mt-1">
                Enterprises
              </span>
            </div>
          </Link>
        </div>

        {/* Right: Creative Botanical Desktop Bar & Mobile Controls */}
        <div className="flex items-center justify-end lg:justify-between flex-1 px-3 sm:px-5 lg:px-6 xl:px-8 gap-3 sm:gap-4">
          {/* Desktop Floating Pill Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center mx-auto">
            <ul className="flex items-center gap-0.5 xl:gap-1 list-none m-0 p-1.5 rounded-full bg-[#f1ebdf]/90 border border-[#e2d8c5] shadow-[inset_0_1px_2px_rgba(7,25,17,0.05)] whitespace-nowrap">
              {DESKTOP_NAV_ITEMS.map((item) => {
                const active = isRouteActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`group relative flex items-center gap-1.5 px-3 xl:px-3.5 py-1.5 rounded-full text-[12.5px] xl:text-[13px] font-medium tracking-[0.01em] transition-all duration-250 ${
                        active
                          ? 'bg-[#0d2a1d] text-[#fbf9f4] shadow-sm'
                          : 'text-[#283c31] hover:bg-white/90 hover:text-[#0d2a1d] hover:shadow-2xs'
                      }`}
                    >
                      {item.icon === 'sparkles' && (
                        <Sparkles
                          className={`w-3.5 h-3.5 transition-colors ${
                            active ? 'text-[#e3c07b]' : 'text-[#b27b35] group-hover:text-[#1c643b]'
                          }`}
                          strokeWidth={2}
                        />
                      )}
                      {item.icon === 'leaf' && (
                        <Leaf
                          className={`w-3.5 h-3.5 transition-colors ${
                            active ? 'text-[#6ee787]' : 'text-[#1c643b] group-hover:text-[#15803d]'
                          }`}
                          strokeWidth={2}
                        />
                      )}
                      <span>
                        {item.label}
                        {item.extendedLabel && (
                          <span className="hidden xl:inline"> {item.extendedLabel}</span>
                        )}
                      </span>
                      {active && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#c99f5b] ml-0.5 shrink-0" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Action Items & Mobile Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Cart Bag Pill */}
            <button
              type="button"
              id="header-cart-btn"
              onClick={openCart}
              aria-label="Open Shopping Basket"
              className="relative h-9 sm:h-10 px-2.5 sm:px-3.5 rounded-full bg-white hover:bg-[#eaf4ed]/70 border border-[#e2d8c5] hover:border-[#1c643b]/40 text-[#0d2a1d] transition-all duration-200 cursor-pointer flex items-center gap-2 shadow-2xs group active:scale-95"
            >
              <ShoppingBag
                className="w-[18px] h-[18px] text-[#0d2a1d] group-hover:text-[#1c643b] transition-colors"
                strokeWidth={1.9}
              />
              <span className="hidden xl:inline text-xs font-semibold tracking-wide text-[#0d2a1d] group-hover:text-[#1c643b]">
                Bag
              </span>
              {totalQty > 0 && (
                <span
                  id="header-cart-counter"
                  className="absolute -top-1.5 -right-1 min-w-[19px] h-[19px] px-1 rounded-full bg-[#1c643b] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-[#fbf9f4] shadow-xs"
                >
                  {totalQty > 99 ? '99+' : totalQty}
                </span>
              )}
            </button>

            {/* Account / Login Pill */}
            <Link
              href={userInfo ? '/my-account' : '/login'}
              id="header-auth-link"
              className="h-9 sm:h-10 pl-1 sm:pl-1.5 pr-1 sm:pr-3.5 rounded-full bg-[#071911] hover:bg-[#123824] text-white text-xs sm:text-[13px] font-semibold transition-all duration-200 flex items-center gap-2 shadow-xs group active:scale-95"
            >
              <div className="w-7 h-7 rounded-full bg-[#143d27] border border-[#c99f5b]/45 text-[#ebd39f] flex items-center justify-center text-[11px] font-bold shrink-0 group-hover:border-[#e6c47f] transition-colors">
                {userInitial ? (
                  <span>{userInitial}</span>
                ) : (
                  <UserRound className="w-3.5 h-3.5" strokeWidth={2} />
                )}
              </div>
              <span className="hidden sm:inline tracking-wide" id="header-auth-label">
                {userInfo ? userInfo.displayName : 'Sign In'}
              </span>
              <ArrowUpRight
                className="hidden lg:inline w-3.5 h-3.5 text-[#c99f5b] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                strokeWidth={2}
              />
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              id="mobile-menu-toggle-btn"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Toggle Navigation Menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-full border transition-all duration-200 cursor-pointer flex items-center justify-center focus:outline-none active:scale-95 ${
                mobileOpen
                  ? 'bg-[#0d2a1d] border-[#0d2a1d] text-white shadow-sm'
                  : 'bg-white border-[#e2d8c5] text-[#0d2a1d] hover:bg-[#eaf4ed] hover:border-[#1c643b]/40'
              }`}
            >
              <span className="relative w-4 h-3.5 flex flex-col justify-between items-end" aria-hidden="true">
                <span
                  className={`h-[1.8px] rounded-full bg-current transition-all duration-300 origin-center ${
                    mobileOpen ? 'w-4 translate-y-[6px] rotate-45' : 'w-4'
                  }`}
                />
                <span
                  className={`h-[1.8px] rounded-full bg-current transition-all duration-200 ${
                    mobileOpen ? 'w-0 opacity-0' : 'w-3'
                  }`}
                />
                <span
                  className={`h-[1.8px] rounded-full bg-current transition-all duration-300 origin-center ${
                    mobileOpen ? 'w-4 -translate-y-[6px] -rotate-45' : 'w-4'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Subtle Botanical Gold Hairline Accent */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-[#071911] via-[#c99f5b]/55 to-[#1c643b]/35" />
      </div>

      {/* Mobile Backdrop Overlay */}
      {mobileOpen && (
        <div
          id="mobile-drawer-backdrop"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-[#071911]/55 backdrop-blur-xs z-40 lg:hidden transition-opacity duration-300"
          aria-hidden="true"
        />
      )}

      {/* Mobile Navigation Slide-out Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`fixed top-[72px] sm:top-[82px] right-0 bottom-0 w-[308px] sm:w-[356px] max-w-[88vw] bg-[#fbf9f4] bg-[radial-gradient(circle_at_top_right,rgba(46,168,67,0.08),transparent_55%)] shadow-2xl z-50 lg:hidden flex flex-col justify-between overflow-y-auto border-l border-[#e3d9c6] transform transition-transform duration-300 ease-out ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'
        }`}
        role="dialog"
        aria-label="Mobile Navigation"
      >
        <div className="p-4 sm:p-5 space-y-5">
          {/* Creative Dark-Forest Welcome Card */}
          <div className="relative overflow-hidden p-4 rounded-2xl bg-gradient-to-br from-[#071911] via-[#0d2a1d] to-[#17462d] text-white border border-[#c99f5b]/30 shadow-md">
            <div className="pointer-events-none -right-6 -top-6 absolute w-24 h-24 rounded-full bg-[#2ea843]/15 blur-xl" />
            <svg
              className="pointer-events-none absolute right-2 bottom-1 w-16 h-16 text-white/[0.06]"
              viewBox="0 0 64 64"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M14 40C14 20 28 8 46 10C46 28 32 42 14 40Z" />
              <path d="M20 48C20 28 36 16 54 20C52 40 36 50 20 48Z" />
            </svg>

            <div className="relative flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-10 h-10 rounded-full bg-[#15422b] border border-[#c99f5b]/60 text-[#f1daaa] flex items-center justify-center text-sm font-bold shadow-inner shrink-0">
                  {userInitial ? (
                    <span>{userInitial}</span>
                  ) : (
                    <UserRound className="w-4 h-4" strokeWidth={2} />
                  )}
                  <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#2ea843] border-2 border-[#0d2a1d] flex items-center justify-center">
                    <Leaf className="w-2 h-2 text-white" strokeWidth={2.5} />
                  </span>
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-white block truncate">
                    {userInfo ? userInfo.displayName : 'Welcome Guest'}
                  </span>
                  <span className="text-[11px] text-[#c7d6cc] block truncate">
                    {userInfo ? userInfo.email || 'Verified Customer' : '100% Natural Products'}
                  </span>
                </div>
              </div>

              <Link
                href={userInfo ? '/my-account' : '/login'}
                onClick={() => setMobileOpen(false)}
                className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-[11px] font-semibold text-white transition-colors"
              >
                <span>{userInfo ? 'Dashboard' : 'Sign In'}</span>
                <ArrowRight className="w-3 h-3" strokeWidth={2.2} />
              </Link>
            </div>
          </div>

          {/* Primary Navigation & Spotlight Category Cards */}
          <nav aria-label="Mobile Navigation Links" className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6d7c72]">
                Explore Apothecary
              </span>
              <span className="text-[10px] font-medium text-[#1c643b]">100% Botanical</span>
            </div>

            <ul className="space-y-1.5">
              {MOBILE_PRIMARY_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = isRouteActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`group flex items-center justify-between px-2.5 py-2 rounded-2xl border transition-all duration-200 ${
                        active
                          ? 'bg-[#eaf4ed] border-[#b7dcc3] shadow-2xs'
                          : 'bg-white/80 border-[#ebe3d4] hover:bg-white hover:border-[#cfe2d5] hover:shadow-xs'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                            active
                              ? 'bg-[#0d2a1d] border-[#0d2a1d] text-white'
                              : `${item.iconBg} ${item.iconColor}`
                          }`}
                        >
                          <Icon className="w-[17px] h-[17px]" strokeWidth={1.9} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[13px] font-semibold text-[#082213] leading-tight">
                            {item.label}
                          </span>
                          <span className="block text-[11px] text-[#64756a] leading-tight mt-0.5">
                            {item.subtitle}
                          </span>
                        </span>
                      </span>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${
                          active ? 'text-[#1c643b]' : 'text-[#9aa89f]'
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* 2-Column Featured Ritual Categories */}
            <div className="grid grid-cols-2 gap-2.5 pt-0.5">
              {MOBILE_SPOTLIGHT_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const active = isRouteActive(pathname, cat.href);
                return (
                  <Link
                    key={cat.href}
                    href={cat.href}
                    onClick={() => setMobileOpen(false)}
                    className={`group relative overflow-hidden p-3 rounded-2xl border transition-all duration-200 hover:shadow-sm ${
                      cat.cardStyle
                    } ${active ? cat.activeStyle : ''}`}
                  >
                    <div className="flex items-start justify-between mb-2.5">
                      <span
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center shadow-2xs transition-transform duration-200 group-hover:scale-105 ${cat.badgeStyle}`}
                      >
                        <Icon className="w-[17px] h-[17px]" strokeWidth={1.9} />
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#5a6b60] group-hover:text-[#0d2a1d] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                    <span className="block text-[13px] font-bold text-[#082213] leading-tight">
                      {cat.label}
                    </span>
                    <span className="block text-[10.5px] font-medium text-[#5a6c61] mt-0.5">
                      {cat.subtitle}
                    </span>
                  </Link>
                );
              })}
            </div>

            <ul className="space-y-1.5">
              {MOBILE_SECONDARY_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = isRouteActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`group flex items-center justify-between px-2.5 py-2 rounded-2xl border transition-all duration-200 ${
                        active
                          ? 'bg-[#eaf4ed] border-[#b7dcc3] shadow-2xs'
                          : 'bg-white/80 border-[#ebe3d4] hover:bg-white hover:border-[#cfe2d5] hover:shadow-xs'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                            active
                              ? 'bg-[#0d2a1d] border-[#0d2a1d] text-white'
                              : `${item.iconBg} ${item.iconColor}`
                          }`}
                        >
                          <Icon className="w-[17px] h-[17px]" strokeWidth={1.9} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[13px] font-semibold text-[#082213] leading-tight">
                            {item.label}
                          </span>
                          <span className="block text-[11px] text-[#64756a] leading-tight mt-0.5">
                            {item.subtitle}
                          </span>
                        </span>
                      </span>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${
                          active ? 'text-[#1c643b]' : 'text-[#9aa89f]'
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Account & Orders Quick Cards */}
          <div className="pt-3 border-t border-[#e8dfcf] space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6d7c72] px-1 block">
              Account &amp; Orders
            </span>
            <div className="space-y-1.5">
              <Link
                href="/orders"
                onClick={() => setMobileOpen(false)}
                className="group flex items-center justify-between px-2.5 py-2 rounded-2xl bg-white/80 border border-[#ebe3d4] hover:bg-white hover:border-[#d5c8b0] transition-all"
              >
                <span className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-[#f4ede0] border border-[#e5d8c0] text-[#7a5b2b] flex items-center justify-center group-hover:scale-105 transition-transform">
                    <PackageCheck className="w-4 h-4" strokeWidth={1.9} />
                  </span>
                  <span className="text-xs font-semibold text-[#082213]">My Orders &amp; Delivery</span>
                </span>
                <ChevronRight className="w-4 h-4 text-[#9aa89f] group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <Link
                href="/affiliate-registration"
                onClick={() => setMobileOpen(false)}
                className="group flex items-center justify-between px-2.5 py-2 rounded-2xl bg-white/80 border border-[#ebe3d4] hover:bg-white hover:border-[#cbe2d3] transition-all"
              >
                <span className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-[#eaf4ed] border border-[#cce4d4] text-[#1c643b] flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Award className="w-4 h-4" strokeWidth={1.9} />
                  </span>
                  <span className="text-xs font-semibold text-[#082213]">Affiliate Program</span>
                </span>
                <ChevronRight className="w-4 h-4 text-[#9aa89f] group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>

        {/* Concierge Footer */}
        <div className="p-4 sm:p-5 border-t border-[#e8dfcf] bg-[#f4eee3]/90 space-y-2.5">
          <div className="flex items-center justify-between text-xs text-[#55695b]">
            <span className="font-medium">Need assistance?</span>
            <a
              href="tel:9482126493"
              className="inline-flex items-center gap-1.5 font-bold text-[#1c643b] hover:underline"
            >
              <Phone className="w-3.5 h-3.5" strokeWidth={2.2} />
              <span>+91 9482126493</span>
            </a>
          </div>
          <a
            href="https://wa.me/919482126493?text=Hi%20Kshithija%2C%20I%20have%20an%20inquiry%20regarding%20your%20products."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 rounded-xl bg-[#1e9e4c] hover:bg-[#17873f] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.86 11.86 0 005.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.79h-.01a9.86 9.86 0 01-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.86 9.86 0 01-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 012.9 7c0 5.45-4.44 9.88-9.88 9.88zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.11 4.51.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
            </svg>
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
