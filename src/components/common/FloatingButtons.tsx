'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Gift,
  Handshake,
  Share2,
  ShoppingBag,
  Sparkles,
  UserPlus,
  Wallet,
  X,
} from 'lucide-react';
import { useCart } from './CartContext';

const POPUP_STEPS = [
  {
    step: '1',
    title: 'Join Free (1 min)',
    desc: 'Create your partner account to get your personal coupon & link.',
    icon: UserPlus,
  },
  {
    step: '2',
    title: 'Share With Friends',
    desc: 'Send your coupon or link on WhatsApp—friends get a discount.',
    icon: Share2,
  },
  {
    step: '3',
    title: 'Earn 5% + Bonuses',
    desc: 'Earn 5% rewards on every order plus ₹100 per 3 new customers.',
    icon: Wallet,
  },
];

export default function FloatingButtons() {
  const { totalQty, open: openCart } = useCart();
  const [affOpen, setAffOpen] = useState(false);
  const [authState, setAuthState] = useState<{ loggedIn: boolean; isAffiliate: boolean }>({
    loggedIn: false,
    isAffiliate: false,
  });
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncAuth = () => {
      try {
        const token = localStorage.getItem('kshithija_auth_token');
        const raw = localStorage.getItem('kshithija_auth_user');
        const user = raw ? JSON.parse(raw) : null;
        const isAffiliate = Boolean(
          user &&
            (user.isAffiliate === true ||
              user.isAffiliate === '1' ||
              user.isAffiliate === 1 ||
              (Array.isArray(user.roles) && user.roles.includes('affiliate')))
        );
        setAuthState({ loggedIn: Boolean(token), isAffiliate });
      } catch {
        setAuthState({ loggedIn: false, isAffiliate: false });
      }
    };

    syncAuth();
    window.addEventListener('storage', syncAuth);

    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setAffOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAffOpen(false);
    };

    document.addEventListener('click', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('storage', syncAuth);
      document.removeEventListener('click', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const joinHref = authState.loggedIn && authState.isAffiliate ? '/affiliate-dashboard' : '/affiliate-registration';
  const joinLabel = authState.loggedIn
    ? authState.isAffiliate
      ? 'Open Affiliate Dashboard'
      : 'Start Step-by-Step Registration'
    : 'Start Free Registration';

  return (
    <>
      {/* 1. BOTTOM-LEFT: AFFILIATE PROGRAM FLOATING BUTTON */}
      <div className="fixed left-4 sm:left-6 bottom-4 sm:bottom-6 z-50 font-sans isolate" id="wrnxt-aff-float" ref={wrapperRef}>
        <button
          type="button"
          id="aff-trigger-btn"
          aria-expanded={affOpen}
          aria-controls="wrnxt-aff-float-panel"
          onClick={(e) => {
            e.stopPropagation();
            setAffOpen((prev) => !prev);
          }}
          className="group relative flex items-center gap-2.5 min-h-[50px] sm:min-h-[54px] py-2 pr-4 sm:pr-5 pl-2 rounded-full text-white cursor-pointer shadow-lg hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-200 border border-white/20 select-none"
          style={{ background: 'linear-gradient(135deg, #0c2b1a 0%, #1c5736 58%, #287046 100%)' }}
        >
          <span
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shadow-xs border border-white/40 shrink-0 text-[#0d2a1d]"
            style={{ background: 'linear-gradient(145deg, #f7e3a4, #d6b15c)' }}
            aria-hidden="true"
          >
            <Handshake className="w-5 h-5" strokeWidth={2.1} />
          </span>
          <span className="text-xs sm:text-sm font-bold tracking-tight whitespace-nowrap">Affiliate Program</span>
        </button>

        {affOpen && (
          <div
            id="wrnxt-aff-float-panel"
            className="absolute left-0 bottom-[64px] sm:bottom-[70px] w-[330px] sm:w-[376px] max-w-[calc(100vw-32px)] max-h-[82vh] overflow-y-auto rounded-3xl bg-[#fffdf8] border border-[#28633a]/25 shadow-2xl text-[#242a24] transition-all"
            role="dialog"
            aria-labelledby="aff-modal-title"
          >
            {/* Top Forest Header */}
            <div className="relative bg-gradient-to-br from-[#071911] via-[#0d2a1d] to-[#17462d] p-5 text-white rounded-t-3xl">
              <button
                type="button"
                id="aff-close-btn"
                onClick={() => setAffOpen(false)}
                className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3 pr-8">
                <div
                  className="w-11 h-11 rounded-2xl flex items-center justify-center border border-[#f5df9c]/50 shadow-sm text-[#0d2a1d] shrink-0"
                  style={{ background: 'linear-gradient(145deg, #fff3cc, #e3c373)' }}
                  aria-hidden="true"
                >
                  <Handshake className="w-5 h-5" strokeWidth={2.1} />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-[#ebd39f]">
                    <Sparkles className="w-3 h-3" />
                    <span>Partner &amp; Earn</span>
                  </span>
                  <h3 id="aff-modal-title" className="text-lg sm:text-xl font-serif font-bold text-white leading-tight">
                    Become an Affiliate
                  </h3>
                </div>
              </div>

              <p className="text-xs text-[#d1e0d6] leading-relaxed mt-3">
                Recommend Kshithija natural products you love. Friends get a discount with your code, and you earn real rewards on every order.
              </p>
            </div>

            <div className="p-5 space-y-4">
              {/* Simple 3-Step Visual Explainer */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#5a6e61] block">
                  How It Works in 3 Simple Steps
                </span>
                <div className="space-y-2">
                  {POPUP_STEPS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.step}
                        className="flex items-start gap-2.5 p-2.5 rounded-2xl bg-[#f7f4ec] border border-[#e8dfcf]"
                      >
                        <div className="w-8 h-8 rounded-xl bg-[#eaf4ed] border border-[#c7e3d0] text-[#164e2d] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" strokeWidth={2} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#082213] leading-tight">
                            {item.step}. {item.title}
                          </div>
                          <p className="text-[11px] text-[#526559] leading-snug mt-0.5">{item.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Milestone Bonus Highlight */}
              <div className="rounded-2xl p-3.5 border border-[#c99f5b]/80 bg-gradient-to-br from-[#fffdf4] to-[#fbf4e1] shadow-2xs text-left">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#78420c] mb-1">
                  <Gift className="w-4 h-4 text-[#b87a1c]" />
                  <span>Special Referral Bonus</span>
                </div>
                <p className="text-[11.5px] text-[#4b5563] leading-relaxed">
                  Refer <strong className="text-[#082213]">3 new customers</strong> and earn an extra{' '}
                  <strong className="text-[#164e2d] font-bold">₹100</strong>. Earn another{' '}
                  <strong className="text-[#164e2d] font-bold">₹100</strong> for every additional 3 new customers!
                </p>
              </div>

              {!authState.loggedIn && (
                <ul id="aff-benefits-list" className="grid grid-cols-1 gap-1.5 text-xs text-[#3d4b40] font-medium">
                  <li className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-[#eaf4ed] text-[#1c643b] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5" strokeWidth={3} />
                    </span>
                    <span><strong>5% rewards</strong> on every referral order</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-[#eaf4ed] text-[#1c643b] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5" strokeWidth={3} />
                    </span>
                    <span>Your own shareable discount coupon &amp; link</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-[#eaf4ed] text-[#1c643b] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5" strokeWidth={3} />
                    </span>
                    <span>Live partner dashboard to track earnings</span>
                  </li>
                </ul>
              )}

              <div className="space-y-2.5 pt-0.5" id="aff-cta-container">
                <Link
                  id="aff-cta-join-btn"
                  href={joinHref}
                  onClick={() => setAffOpen(false)}
                  className="flex items-center justify-center gap-2 text-center py-3.5 px-4 rounded-xl text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md hover:brightness-110 active:scale-98 transition-all cursor-pointer leading-tight"
                  style={{ background: 'linear-gradient(135deg, #123a24, #286e43)' }}
                >
                  <span>{joinLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {(!authState.loggedIn || authState.isAffiliate) && (
                  <Link
                    id="aff-cta-login-link"
                    href={authState.isAffiliate ? '/affiliate-dashboard' : '/affiliate-login'}
                    onClick={() => setAffOpen(false)}
                    className="block text-center text-xs sm:text-[13px] font-semibold text-[#1c643b] hover:underline transition-all cursor-pointer pt-0.5"
                  >
                    {authState.isAffiliate ? 'View your partner rewards & links' : 'Already registered? Log in here'}
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2. BOTTOM-RIGHT: FLOATING CART BASKET */}
      <div className="fixed right-4 sm:right-6 bottom-4 sm:bottom-6 z-50 flex flex-col items-end gap-3 font-sans select-none">
        <div className="relative group">
          <button
            type="button"
            id="open-cart-btn"
            onClick={openCart}
            aria-label="View Shopping Basket"
            className="flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-white hover:bg-[#faf7f2] text-[#082213] border border-[#ded5c5] shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 relative cursor-pointer"
          >
            <span
              id="floating-cart-counter"
              className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-[#082213] text-white text-[11px] font-bold flex items-center justify-center border-2 border-white shadow-2xs"
            >
              {totalQty}
            </span>

            <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 text-[#183e2a]" strokeWidth={2} />
          </button>
        </div>
      </div>
    </>
  );
}
