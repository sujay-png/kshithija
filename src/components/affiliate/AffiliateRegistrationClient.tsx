'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Gift,
  Handshake,
  HelpCircle,
  KeyRound,
  Leaf,
  Link2,
  Phone,
  Share2,
  Sparkles,
  Tag,
  UserRound,
  Wallet,
  X,
} from 'lucide-react';

const WP_BASE = (process.env.NEXT_PUBLIC_WP_BASE_URL || 'https://kshithija.in').replace(/\/+$/, '');
const HEADLESS_SECRET =
  process.env.NEXT_PUBLIC_HEADLESS_VERIFY_SECRET ||
  '19827fe00484d444da19911adf8110ec30dc2d4e51cfe55f47a22c02d8d18d71';

const JOURNEY_STEPS = [
  {
    num: '01',
    title: 'Register Your Account',
    desc: 'Fill in your name, email, and create a simple username & password.',
    icon: UserRound,
  },
  {
    num: '02',
    title: 'Get Your Coupon & Link',
    desc: 'You are taken straight to your dashboard with your unique code & link.',
    icon: Tag,
  },
  {
    num: '03',
    title: 'Share & Earn Rewards',
    desc: 'Earn 5% rewards on every order + ₹100 bonus for every 3 new customers.',
    icon: Wallet,
  },
];

type ActiveGuideField = 'firstName' | 'lastName' | 'email' | 'username' | 'password' | 'confirm' | null;

function FieldCoachmark({
  badge,
  title,
  text,
}: {
  badge: string;
  title: string;
  text: string;
}) {
  return (
    <div
      role="status"
      className="relative mb-2.5 rounded-2xl bg-[#071911] text-white px-3.5 py-2.5 shadow-lg border border-[#c99f5b]/45 animate-in fade-in slide-in-from-bottom-1 duration-200"
    >
      <div className="flex items-center gap-2 mb-0.5">
        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#1b5a36] text-[#86efac]">
          {badge}
        </span>
        <span className="text-xs font-bold text-[#f5df9c]">{title}</span>
      </div>
      <p className="text-[11.5px] text-[#d5e4da] leading-snug">{text}</p>
      <span
        aria-hidden="true"
        className="absolute -bottom-1.5 left-6 w-3 h-3 rotate-45 bg-[#071911] border-r border-b border-[#c99f5b]/45"
      />
    </div>
  );
}

export default function AffiliateRegistrationClient() {
  const [step, setStep] = useState<1 | 2>(1);
  const [showStep2Guide, setShowStep2Guide] = useState(false);
  const [focusedField, setFocusedField] = useState<ActiveGuideField>('firstName');
  const usernameInputRef = useRef<HTMLInputElement>(null);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAffiliate, setIsAffiliate] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const t = localStorage.getItem('kshithija_auth_token');
    setToken(t);
    setIsLoggedIn(Boolean(t));
    try {
      const raw = localStorage.getItem('kshithija_auth_user');
      if (raw) {
        const u = JSON.parse(raw);
        setIsAffiliate(
          Boolean(
            u &&
              (u.isAffiliate === true ||
                u.isAffiliate === '1' ||
                u.isAffiliate === 1 ||
                (Array.isArray(u.roles) && u.roles.includes('affiliate')))
          )
        );
        if (u.firstName) setFirstName(u.firstName);
        if (u.lastName) setLastName(u.lastName);
        if (u.email) setEmail(u.email);
        if (u.username) setUsername(u.username);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (!showStep2Guide) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowStep2Guide(false);
        setFocusedField('username');
        setTimeout(() => usernameInputRef.current?.focus(), 60);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [showStep2Guide]);

  const step1Valid =
    firstName.trim().length > 0 &&
    lastName.trim().length > 0 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const usernameClean = username.trim().replace(/\s+/g, '_').toLowerCase();
  const hasMinPassword = password.length >= 8;
  const passwordsMatch = password.length > 0 && password === passwordConfirm;

  const startStep2FromGuide = () => {
    setShowStep2Guide(false);
    setFocusedField('username');
    setTimeout(() => usernameInputRef.current?.focus(), 60);
  };

  const handleNextStep = () => {
    setErrorMsg(null);
    if (!firstName.trim() || !lastName.trim()) {
      setErrorMsg('Please enter both your first name and last name to continue.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address (for example: name@gmail.com).');
      return;
    }
    if (!username.trim()) {
      const suggested = `${firstName.trim().toLowerCase().replace(/[^a-z0-9]/g, '')}_kshithija`;
      if (suggested.length > 10) setUsername(suggested);
    }
    setStep(2);
    setFocusedField('username');
    setShowStep2Guide(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccess(false);

    if (!step1Valid) {
      setStep(1);
      setErrorMsg('Please complete Step 1 (First Name, Last Name, and Email) first.');
      return;
    }
    if (username.trim().length < 3 || /\s/.test(username.trim())) {
      setErrorMsg('Username must be at least 3 characters and cannot contain spaces.');
      return;
    }
    if (!hasMinPassword) {
      setErrorMsg('Password must be at least 8 characters long.');
      return;
    }
    if (!passwordsMatch) {
      setErrorMsg('Passwords do not match! Please re-type the exact same password.');
      return;
    }

    setLoading(true);
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        'X-Headless-Secret': HEADLESS_SECRET,
      };
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const res = await fetch(`${WP_BASE}/wp-json/headless/v1/auth/register-affiliate`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          username: username.trim(),
          password,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Registration failed. Please check your information.');
      }

      if (data.token) localStorage.setItem('kshithija_auth_token', data.token);
      if (data.user) localStorage.setItem('kshithija_auth_user', JSON.stringify(data.user));

      setSuccess(true);
      setTimeout(() => {
        window.location.href = '/affiliate-dashboard';
      }, 1200);
    } catch (err) {
      setErrorMsg((err as Error).message || 'Registration failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <>
      {/* Guided Hero & 3-Step Overview */}
      <section className="relative w-full bg-[#071911] text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[30rem] h-[30rem] bg-[#2ea843]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-6 w-72 h-72 bg-[#c99f5b]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="inline-flex items-center justify-center gap-2 text-xs sm:text-[13px] text-[#c0d6c7] bg-black/25 backdrop-blur-xs px-4 py-1.5 rounded-full border border-white/10">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li className="text-[#729c80]">/</li>
                <li className="font-semibold text-white tracking-wide" aria-current="page">
                  Affiliate Registration
                </li>
              </ol>
            </nav>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#133b25] border border-[#c99f5b]/35 text-[11px] font-bold uppercase tracking-widest text-[#ebd39f] mb-3">
              <Handshake className="w-3.5 h-3.5 text-[#6ee787]" />
              <span>Free Partner Program · Takes 60 Seconds</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight mb-3">
              Become a Kshithija Partner
            </h1>
            <p className="text-sm sm:text-base text-[#cfe0d5] leading-relaxed">
              Share our natural products with friends and family. They receive a personal discount with your code, and you earn <strong className="text-white">5% rewards</strong> on every order plus <strong className="text-[#ebd39f]">₹100 bonus</strong> for every 3 new customers.
            </p>
          </div>

          {/* 3-Step Visual Journey Cards */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {JOURNEY_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="relative rounded-2xl bg-white/[0.06] border border-white/12 p-4 sm:p-5 backdrop-blur-xs"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="w-9 h-9 rounded-xl bg-[#15422b] border border-[#c99f5b]/40 text-[#ebd39f] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-xs font-mono font-bold text-[#6ee787] bg-[#133b25] px-2.5 py-0.5 rounded-full border border-white/10">
                      STEP {item.num}
                    </span>
                  </div>
                  <h2 className="text-sm sm:text-base font-serif font-bold text-white mb-1">{item.title}</h2>
                  <p className="text-xs text-[#c5d6cc] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Guided Form + Helper Sidebar */}
      <section className="relative w-full bg-[#fbf9f4] py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Step-by-Step Form Wizard */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#e3d9c6] shadow-md">
                <div className="mb-6 pb-5 border-b border-[#f1ebdf] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#1c643b] mb-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Step-by-Step Sign Up</span>
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#082213] tracking-tight">
                      Register in 2 Quick Steps
                    </h2>
                  </div>

                  <Link
                    href={isLoggedIn ? '/affiliate-dashboard' : '/affiliate-login'}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f4ede0] hover:bg-[#eadcc5] text-[#082213] text-xs font-semibold border border-[#ded5c5] transition-all self-start sm:self-auto shrink-0"
                  >
                    <span>{isLoggedIn ? 'Go to Dashboard' : 'Already Registered? Log In'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {isLoggedIn && isAffiliate && (
                  <div className="mb-6 p-4 rounded-2xl bg-[#eaf4ed] border border-[#c2dfcb] text-xs sm:text-sm text-[#18532f] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-xl bg-[#164e2d] text-white flex items-center justify-center shrink-0">
                        <Leaf className="w-4 h-4" />
                      </span>
                      <span>You are already an active Kshithija Affiliate Partner!</span>
                    </div>
                    <Link
                      href="/affiliate-dashboard"
                      className="px-4 py-2 rounded-full bg-[#164e2d] hover:bg-[#0c3920] text-white text-xs font-bold transition shadow-xs self-start sm:self-auto shrink-0 inline-flex items-center gap-1.5"
                    >
                      <span>Go to Dashboard</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}

                {isLoggedIn && !isAffiliate && (
                  <div className="mb-6 p-3.5 rounded-2xl bg-[#f7f4ec] border border-[#e3d9c6] text-xs text-[#3e5044] flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#1c643b] shrink-0 mt-0.5" />
                    <span>
                      We&apos;ve prefilled your customer profile details below. Just review Step 1 and confirm your login details in Step 2 to activate your partner account.
                    </span>
                  </div>
                )}

                {/* Interactive Stepper Bar */}
                <div className="mb-7">
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMsg(null);
                        setStep(1);
                      }}
                      className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        step === 1
                          ? 'bg-[#eaf4ed] border-[#1c643b] shadow-2xs'
                          : step1Valid
                          ? 'bg-[#f7faf8] border-[#b7dcc3]'
                          : 'bg-[#faf8f4] border-[#e8dfcf]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            step === 1
                              ? 'bg-[#0d2a1d] text-white'
                              : step1Valid
                              ? 'bg-[#1c643b] text-white'
                              : 'bg-[#e8dfcf] text-[#5a6e61]'
                          }`}
                        >
                          {step1Valid && step === 2 ? '✓ Step 1 Done' : 'Step 1 of 2'}
                        </span>
                        {step1Valid && <Check className="w-3.5 h-3.5 text-[#1c643b]" strokeWidth={2.5} />}
                      </div>
                      <span className="block text-xs sm:text-sm font-bold text-[#082213]">Your Personal Info</span>
                      <span className="block text-[11px] text-[#5a6e61] truncate">Name &amp; email address</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (step1Valid) {
                          setErrorMsg(null);
                          setStep(2);
                        } else {
                          handleNextStep();
                        }
                      }}
                      className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        step === 2
                          ? 'bg-[#eaf4ed] border-[#1c643b] shadow-2xs'
                          : 'bg-[#faf8f4] border-[#e8dfcf] hover:border-[#c9b99b]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            step === 2 ? 'bg-[#0d2a1d] text-white' : 'bg-[#e8dfcf] text-[#5a6e61]'
                          }`}
                        >
                          Step 2 of 2
                        </span>
                      </div>
                      <span className="block text-xs sm:text-sm font-bold text-[#082213]">Username &amp; Password</span>
                      <span className="block text-[11px] text-[#5a6e61] truncate">Dashboard login &amp; link</span>
                    </button>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {step === 1 && (
                    <div className="space-y-5">
                      <div className="p-3.5 rounded-2xl bg-[#fbf9f4] border border-[#e8dfcf] text-xs text-[#43574b] leading-relaxed">
                        <strong className="text-[#082213]">Guide for Step 1:</strong> Enter your full name and an active email address. Tap any field to see helpful tips, then click <strong>Continue to Step 2</strong>.
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          {focusedField === 'firstName' && (
                            <FieldCoachmark
                              badge="Step 1.1"
                              title="Enter Your First Name"
                              text="Use your real name as you'd like it shown on your partner profile."
                            />
                          )}
                          <label htmlFor="aff-first-name" className="block text-xs font-semibold uppercase tracking-wider text-[#082213] mb-1.5">
                            First Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            id="aff-first-name"
                            type="text"
                            required
                            value={firstName}
                            onFocus={() => setFocusedField('firstName')}
                            onChange={(e) => setFirstName(e.target.value)}
                            placeholder="e.g. Ramesh"
                            className="w-full px-4 py-3 rounded-xl bg-[#faf8f4] border border-[#ded5c5] text-xs sm:text-sm text-[#082213] placeholder-[#9caea2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1c643b] focus:border-transparent transition-all"
                          />
                        </div>
                        <div>
                          {focusedField === 'lastName' && (
                            <FieldCoachmark
                              badge="Step 1.2"
                              title="Enter Your Last Name"
                              text="Add your surname so we can personalize your partner account."
                            />
                          )}
                          <label htmlFor="aff-last-name" className="block text-xs font-semibold uppercase tracking-wider text-[#082213] mb-1.5">
                            Last Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            id="aff-last-name"
                            type="text"
                            required
                            value={lastName}
                            onFocus={() => setFocusedField('lastName')}
                            onChange={(e) => setLastName(e.target.value)}
                            placeholder="e.g. Bhat"
                            className="w-full px-4 py-3 rounded-xl bg-[#faf8f4] border border-[#ded5c5] text-xs sm:text-sm text-[#082213] placeholder-[#9caea2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1c643b] focus:border-transparent transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        {focusedField === 'email' && (
                          <FieldCoachmark
                            badge="Step 1.3"
                            title="Your Reward Alert Email"
                            text="We send your referral updates and reward alerts here. Double-check spelling!"
                          />
                        )}
                        <label htmlFor="aff-email" className="block text-xs font-semibold uppercase tracking-wider text-[#082213] mb-1.5">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="aff-email"
                          type="email"
                          required
                          value={email}
                          onFocus={() => setFocusedField('email')}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="e.g. yourname@gmail.com"
                          className="w-full px-4 py-3 rounded-xl bg-[#faf8f4] border border-[#ded5c5] text-xs sm:text-sm text-[#082213] placeholder-[#9caea2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1c643b] focus:border-transparent transition-all"
                        />
                        <p className="text-[11px] text-[#607267] mt-1.5">
                          Tip: Make sure there are no typos in your email so you don&apos;t miss reward alerts.
                        </p>
                      </div>

                      {step1Valid && (
                        <div className="p-3 rounded-2xl bg-[#eaf4ed] border border-[#b7dcc3] text-xs text-[#164e2d] flex items-center gap-2 font-medium">
                          <CheckCircle2 className="w-4 h-4 shrink-0 text-[#1c643b]" />
                          <span>Step 1 looks great! Click <strong>Continue to Step 2</strong> to set up your referral link &amp; password.</span>
                        </div>
                      )}

                      {errorMsg && (
                        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-700 flex items-start gap-2.5" role="alert">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>{errorMsg}</span>
                        </div>
                      )}

                      <div className="pt-2 flex items-center justify-end">
                        <button
                          type="button"
                          onClick={handleNextStep}
                          className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#164e2d] hover:bg-[#0c3920] active:scale-98 text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                        >
                          <span>Continue to Step 2</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-5">
                      <div className="p-3.5 rounded-2xl bg-[#eaf4ed]/70 border border-[#c2dfcb] text-xs text-[#18452a] leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                        <div>
                          <strong className="text-[#082213]">Step 1 Complete! Now Finish Step 2:</strong> Tap each field below—a live tip will guide you through creating your link and password.
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowStep2Guide(true)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#f4ede0] border border-[#b7dcc3] text-[11px] font-bold text-[#164e2d] shrink-0 self-start sm:self-auto cursor-pointer transition-colors"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          <span>Show Step Guide</span>
                        </button>
                      </div>

                      <div>
                        {focusedField === 'username' && (
                          <FieldCoachmark
                            badge="Step 2.1"
                            title="Pick Your Partner Username"
                            text="Use letters, numbers, or _ with NO spaces (e.g. ramesh_kshithija). This creates your personal referral link below!"
                          />
                        )}
                        <label htmlFor="aff-username" className="block text-xs font-semibold uppercase tracking-wider text-[#082213] mb-1.5">
                          Choose a Username <span className="text-red-500">*</span>
                        </label>
                        <input
                          ref={usernameInputRef}
                          id="aff-username"
                          type="text"
                          required
                          value={username}
                          onFocus={() => setFocusedField('username')}
                          onChange={(e) => setUsername(e.target.value.replace(/\s+/g, ''))}
                          placeholder="e.g. ramesh_wellness"
                          className="w-full px-4 py-3 rounded-xl bg-[#faf8f4] border border-[#ded5c5] text-xs sm:text-sm text-[#082213] placeholder-[#9caea2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1c643b] focus:border-transparent transition-all font-mono"
                        />
                        <div className="mt-2 p-2.5 rounded-xl bg-[#f4f8f5] border border-[#d6e7db] flex items-center gap-2 text-[11px] text-[#285339]">
                          <Link2 className="w-3.5 h-3.5 shrink-0 text-[#1c643b]" />
                          <span className="truncate">
                            Link preview: <strong className="font-mono">kshithija.in/?ref={usernameClean || 'yourname'}</strong>
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                        <div>
                          {focusedField === 'password' && (
                            <FieldCoachmark
                              badge="Step 2.2"
                              title="Create Your Password"
                              text="Type at least 8 characters. You'll use this password to check your rewards anytime."
                            />
                          )}
                          <label htmlFor="aff-password" className="block text-xs font-semibold uppercase tracking-wider text-[#082213] mb-1.5">
                            Password <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <input
                              id="aff-password"
                              type={showPwd ? 'text' : 'password'}
                              minLength={8}
                              required
                              value={password}
                              onFocus={() => setFocusedField('password')}
                              onChange={(e) => setPassword(e.target.value)}
                              placeholder="Min 8 characters"
                              className="w-full px-4 pr-10 py-3 rounded-xl bg-[#faf8f4] border border-[#ded5c5] text-xs sm:text-sm text-[#082213] placeholder-[#9caea2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1c643b] focus:border-transparent transition-all"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPwd((p) => !p)}
                              aria-label={showPwd ? 'Hide password' : 'Show password'}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#607267] hover:text-[#082213] cursor-pointer"
                            >
                              {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>

                        <div>
                          {focusedField === 'confirm' && (
                            <FieldCoachmark
                              badge="Step 2.3"
                              title="Confirm & Complete"
                              text="Re-type the exact same password. Once both green checks light up, click Complete Registration!"
                            />
                          )}
                          <label htmlFor="aff-confirm-password" className="block text-xs font-semibold uppercase tracking-wider text-[#082213] mb-1.5">
                            Confirm Password <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <input
                              id="aff-confirm-password"
                              type={showConfirmPwd ? 'text' : 'password'}
                              minLength={8}
                              required
                              value={passwordConfirm}
                              onFocus={() => setFocusedField('confirm')}
                              onChange={(e) => setPasswordConfirm(e.target.value)}
                              placeholder="Re-type password"
                              className="w-full px-4 pr-10 py-3 rounded-xl bg-[#faf8f4] border border-[#ded5c5] text-xs sm:text-sm text-[#082213] placeholder-[#9caea2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1c643b] focus:border-transparent transition-all"
                            />
                            <button
                              type="button"
                              onClick={() => setShowConfirmPwd((p) => !p)}
                              aria-label={showConfirmPwd ? 'Hide confirm password' : 'Show confirm password'}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#607267] hover:text-[#082213] cursor-pointer"
                            >
                              {showConfirmPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Live Password Checklist */}
                      <div className="flex flex-wrap items-center gap-3 text-[11px]">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${
                            hasMinPassword
                              ? 'bg-[#eaf4ed] border-[#b7dcc3] text-[#164e2d] font-semibold'
                              : 'bg-[#faf8f4] border-[#e8dfcf] text-[#607267]'
                          }`}
                        >
                          <Check className="w-3 h-3" strokeWidth={2.5} />
                          <span>At least 8 characters</span>
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${
                            passwordsMatch
                              ? 'bg-[#eaf4ed] border-[#b7dcc3] text-[#164e2d] font-semibold'
                              : 'bg-[#faf8f4] border-[#e8dfcf] text-[#607267]'
                          }`}
                        >
                          <Check className="w-3 h-3" strokeWidth={2.5} />
                          <span>Passwords match</span>
                        </span>
                      </div>

                      {errorMsg && (
                        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-700 flex items-start gap-2.5" role="alert">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>{errorMsg}</span>
                        </div>
                      )}

                      {success && (
                        <div className="p-4 rounded-xl bg-[#eaf4ed] border border-[#c2dfcb] text-xs sm:text-sm text-[#18532f] flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-[#164e2d] shrink-0" />
                          <div>
                            <strong>Registration Successful!</strong> Taking you to your Partner Dashboard to copy your coupon and referral link...
                          </div>
                        </div>
                      )}

                      <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setErrorMsg(null);
                            setStep(1);
                          }}
                          className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-[#faf8f4] hover:bg-[#f0eae0] text-[#082213] text-xs font-semibold border border-[#ded5c5] transition-all cursor-pointer"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>Back to Step 1</span>
                        </button>

                        <button
                          type="submit"
                          disabled={loading}
                          className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#c99f5b] hover:bg-[#b88c45] active:bg-[#a67c37] text-[#082213] font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer inline-flex items-center justify-center gap-2 group disabled:opacity-60"
                        >
                          <KeyRound className="w-4 h-4" />
                          <span>
                            {success
                              ? 'Joined Successfully! ✓'
                              : loading
                              ? isLoggedIn
                                ? 'Activating Partner...'
                                : 'Creating Account...'
                              : isLoggedIn
                              ? 'Activate Partner Account'
                              : 'Complete Registration'}
                          </span>
                          {!loading && !success && (
                            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </div>

            {/* Right Column: Clear Concept Explainer & Live Support */}
            <div className="lg:col-span-5 space-y-5">
              {/* How Earning Works Example */}
              <div className="rounded-3xl bg-gradient-to-br from-[#071911] via-[#0d2a1d] to-[#17462d] text-white p-6 sm:p-7 border border-[#c99f5b]/30 shadow-lg">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold uppercase tracking-widest text-[#ebd39f] mb-3">
                  <Gift className="w-3.5 h-3.5 text-[#6ee787]" />
                  <span>Simple Example</span>
                </div>

                <h3 className="text-xl font-serif font-bold text-white mb-2">
                  How You Earn With Us
                </h3>
                <p className="text-xs sm:text-[13px] text-[#c8d8ce] leading-relaxed mb-4">
                  You don&apos;t need to buy stock or manage deliveries. Just share your personal coupon or link!
                </p>

                <div className="space-y-3 text-xs">
                  <div className="p-3.5 rounded-2xl bg-white/[0.07] border border-white/10 flex items-start gap-3">
                    <span className="w-8 h-8 rounded-xl bg-[#15422b] text-[#6ee787] flex items-center justify-center shrink-0">
                      <Share2 className="w-4 h-4" />
                    </span>
                    <div>
                      <strong className="block text-white mb-0.5">1. Friend Orders ₹1,000</strong>
                      <span className="text-[#c6d6cc]">
                        They apply your coupon at checkout or shop through your referral link.
                      </span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-white/[0.07] border border-white/10 flex items-start gap-3">
                    <span className="w-8 h-8 rounded-xl bg-[#15422b] text-[#ebd39f] flex items-center justify-center shrink-0">
                      <Wallet className="w-4 h-4" />
                    </span>
                    <div>
                      <strong className="block text-white mb-0.5">2. You Earn 5% Base Rewards</strong>
                      <span className="text-[#c6d6cc]">
                        Your dashboard automatically credits 5% rewards once their order completes.
                      </span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#c99f5b]/15 border border-[#c99f5b]/40 flex items-start gap-3">
                    <span className="w-8 h-8 rounded-xl bg-[#c99f5b] text-[#071911] flex items-center justify-center shrink-0">
                      <Gift className="w-4 h-4" />
                    </span>
                    <div>
                      <strong className="block text-[#f5df9c] mb-0.5">3. +₹100 Milestone Bonus!</strong>
                      <span className="text-[#e7dec6]">
                        Every time <strong className="text-white">3 new customers</strong> purchase using your link or coupon, you earn an extra <strong className="text-white">₹100 bonus</strong>!
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* What Happens Next */}
              <div className="bg-white rounded-3xl p-6 border border-[#e3d9c6] shadow-xs space-y-3">
                <h3 className="text-base font-serif font-bold text-[#082213]">
                  What Happens After You Register?
                </h3>
                <ul className="space-y-2.5 text-xs text-[#4a5e52]">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#eaf4ed] text-[#1c643b] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" strokeWidth={2.5} />
                    </span>
                    <span>You are redirected immediately to your <strong>Affiliate Dashboard</strong>.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#eaf4ed] text-[#1c643b] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" strokeWidth={2.5} />
                    </span>
                    <span>Copy your <strong>personal coupon code</strong> or <strong>referral URL</strong> with 1 click.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#eaf4ed] text-[#1c643b] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" strokeWidth={2.5} />
                    </span>
                    <span>Track every order, earned reward, and payout live from your phone or computer.</span>
                  </li>
                </ul>
              </div>

              {/* Need Help Registering? */}
              <div className="bg-[#f5efe4]/80 rounded-3xl p-5 border border-[#e3d9c6] space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-white border border-[#e3d9c6] text-[#1c643b] flex items-center justify-center shrink-0">
                    <HelpCircle className="w-4 h-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-serif font-bold text-[#082213]">Need Help Completing Registration?</h3>
                    <p className="text-[11px] text-[#5a6e61]">Our Mangaluru team can guide you directly.</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-2">
                  <a
                    href="https://wa.me/919482126493?text=Hi%20Kshithija%2C%20I%20need%20help%20registering%20for%20the%20Affiliate%20Program."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-xl bg-[#1e9e4c] hover:bg-[#17873f] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.86 11.86 0 005.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.79h-.01a9.86 9.86 0 01-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.86 9.86 0 01-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 012.9 7c0 5.45-4.44 9.88-9.88 9.88zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.11 4.51.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
                    </svg>
                    <span>Ask for Help on WhatsApp</span>
                  </a>
                  <a
                    href="tel:9482126493"
                    className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-[#faf7f2] border border-[#ded5c5] text-[#082213] text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#1c643b]" />
                    <span>Call +91 94821 26493</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step 1 Completed -> Step 2 Guided Popup Modal */}
      {showStep2Guide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071911]/65 backdrop-blur-xs animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="step2-guide-title"
          onClick={startStep2FromGuide}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl bg-[#fffdf8] border border-[#c99f5b]/40 shadow-2xl overflow-hidden"
          >
            <div className="relative bg-gradient-to-br from-[#071911] via-[#0d2a1d] to-[#17462d] p-6 text-white">
              <button
                type="button"
                onClick={startStep2FromGuide}
                aria-label="Close guide"
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2ea843]/20 border border-[#6ee787]/35 text-[11px] font-bold uppercase tracking-wider text-[#86efac] mb-2.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Step 1 Complete!</span>
              </div>

              <h3 id="step2-guide-title" className="text-xl sm:text-2xl font-serif font-bold text-white leading-snug">
                Here&apos;s What to Do in Step 2
              </h3>
              <p className="text-xs sm:text-sm text-[#cfe0d5] mt-1 leading-relaxed">
                Great job, <strong className="text-white">{firstName.trim() || 'Partner'}</strong>! Complete these 3 quick actions to unlock your coupon &amp; referral link:
              </p>
            </div>

            <div className="p-6 space-y-3.5">
              <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#f7f4ec] border border-[#e8dfcf]">
                <span className="w-7 h-7 rounded-full bg-[#0d2a1d] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <div>
                  <span className="block text-xs sm:text-sm font-bold text-[#082213]">Pick a Username (No Spaces)</span>
                  <span className="block text-[11.5px] text-[#526559] mt-0.5">
                    We suggested <strong className="font-mono text-[#164e2d]">{usernameClean || 'yourname'}</strong>—feel free to edit it. This builds your personal referral link!
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#f7f4ec] border border-[#e8dfcf]">
                <span className="w-7 h-7 rounded-full bg-[#0d2a1d] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                <div>
                  <span className="block text-xs sm:text-sm font-bold text-[#082213]">Set an 8+ Character Password</span>
                  <span className="block text-[11.5px] text-[#526559] mt-0.5">
                    Enter your password twice until both green check pills light up.
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#eaf4ed] border border-[#c2dfcb]">
                <span className="w-7 h-7 rounded-full bg-[#1c643b] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <div>
                  <span className="block text-xs sm:text-sm font-bold text-[#082213]">Click &ldquo;Complete Registration&rdquo;</span>
                  <span className="block text-[11.5px] text-[#285339] mt-0.5">
                    You&apos;ll go straight to your Partner Dashboard to copy your discount coupon &amp; start earning!
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={startStep2FromGuide}
                className="w-full mt-2 py-3.5 px-5 rounded-xl bg-[#164e2d] hover:bg-[#0c3920] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <span>Got It, Let&apos;s Fill Step 2</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
