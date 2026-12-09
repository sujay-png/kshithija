'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Leaf,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';

const QUICK_TOPICS = [
  'Product Recommendation',
  'Order & Delivery Status',
  'Wholesale / Retail Inquiry',
  'Affiliate Partnership',
];

export default function ContactUsClient() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    setSubmitting(true);
    try {
      const formData = new FormData(e.currentTarget);
      fetch('https://dashboard.kshithija.in/wp-admin/admin-ajax.php', {
        method: 'POST',
        body: formData,
        mode: 'no-cors',
      }).catch(() => {});
    } catch {}

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  const resetForm = () => {
    setName('');
    setPhone('');
    setEmail('');
    setSubject('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <>
      {/* Hero Banner */}
      <section className="relative w-full bg-[#071911] py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden text-white">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[28rem] h-[28rem] bg-[#2ea843]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-10 w-72 h-72 bg-[#c99f5b]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="inline-flex items-center justify-center gap-2 text-xs sm:text-[13px] text-[#c0d6c7] bg-black/25 backdrop-blur-xs px-4 py-1.5 rounded-full border border-white/10">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li className="text-[#729c80]">/</li>
              <li className="font-semibold text-white tracking-wide" aria-current="page">
                Contact Us
              </li>
            </ol>
          </nav>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight mb-3">
            Get in Touch With Us
          </h1>
          <p className="text-sm sm:text-base text-[#cfe0d5] max-w-2xl mx-auto leading-relaxed">
            Whether you need guidance on plant-derived skincare, help with an order, or retail partnership details, our Mangaluru team is ready to assist.
          </p>

          {/* Quick Contact Highlights */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <a
              href="tel:9482126493"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-xs sm:text-[13px] font-medium text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#6ee787]" />
              <span>+91 9482126493</span>
            </a>
            <a
              href="mailto:kshithijamlr@gmail.com"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-xs sm:text-[13px] font-medium text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#e3c07b]" />
              <span>kshithijamlr@gmail.com</span>
            </a>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-xs sm:text-[13px] font-medium text-[#d8e7dd]">
              <MapPin className="w-3.5 h-3.5 text-[#6ee787]" />
              <span>Mangaluru · Karnataka</span>
            </span>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="relative w-full bg-[#fbf9f4] py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#e8dfcf]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Contact Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#e8dfcf] shadow-md">
                <div className="mb-6">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#f4ede0] text-[#082213] text-[11px] font-bold tracking-widest uppercase border border-[#ded5c5] mb-2.5">
                    <MessageSquareText className="w-3.5 h-3.5 text-[#1c643b]" />
                    <span>Send a Message</span>
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#082213]">
                    How Can We Help You?
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5a6e61] mt-1">
                    Fill in the form below and our team will respond within 24 business hours.
                  </p>
                </div>

                {/* Quick Topic Selector */}
                {!submitted && (
                  <div className="mb-5">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#64756a] mb-2">
                      Quick Topic Select
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_TOPICS.map((topic) => {
                        const selected = subject === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => setSubject(topic)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                              selected
                                ? 'bg-[#0d2a1d] text-white border-[#0d2a1d] shadow-xs'
                                : 'bg-[#faf7f2] text-[#2c4435] border-[#e5dccb] hover:border-[#1c643b]/40 hover:bg-[#eaf4ed]/60'
                            }`}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <iframe
                  name="wp_form_target"
                  id="wp_form_target"
                  className="hidden"
                  style={{ display: 'none', width: 0, height: 0, border: 0 }}
                  title="WP Form Target"
                />

                {!submitted ? (
                  <form
                    id="contact-form"
                    action="https://dashboard.kshithija.in/wp-admin/admin-ajax.php"
                    method="POST"
                    target="wp_form_target"
                    onSubmit={handleSubmit}
                    className="space-y-4 sm:space-y-5"
                  >
                    <input type="hidden" name="action" value="elementor_pro_forms_send_form" />
                    <input type="hidden" name="post_id" value="782" />
                    <input type="hidden" name="form_id" value="6789792" />
                    <input type="hidden" name="referer_title" value="Natural Products - Contact kshithija Enterprises" />
                    <input type="hidden" name="queried_id" value="782" />
                    <input
                      type="hidden"
                      name="form_fields[field_5fa3091]"
                      value={`Subject: ${subject}\nPhone: ${phone}\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-xs font-semibold text-[#082213] mb-1.5">
                          Your Name <span className="text-[#c25e30]">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="form_fields[name]"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl bg-[#f7f5ef] border border-[#e8dfcf] text-[#082213] placeholder-[#8c9e92] focus:outline-none focus:ring-2 focus:ring-[#1c643b] focus:bg-white transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-xs font-semibold text-[#082213] mb-1.5">
                          Phone Number <span className="text-[#c25e30]">*</span>
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="form_fields[phone]"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 94821 26493"
                          className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl bg-[#f7f5ef] border border-[#e8dfcf] text-[#082213] placeholder-[#8c9e92] focus:outline-none focus:ring-2 focus:ring-[#1c643b] focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-[#082213] mb-1.5">
                          Your Email Address <span className="text-[#c25e30]">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="form_fields[email]"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl bg-[#f7f5ef] border border-[#e8dfcf] text-[#082213] placeholder-[#8c9e92] focus:outline-none focus:ring-2 focus:ring-[#1c643b] focus:bg-white transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor="subject" className="block text-xs font-semibold text-[#082213] mb-1.5">
                          Subject <span className="text-[#c25e30]">*</span>
                        </label>
                        <input
                          type="text"
                          id="subject"
                          name="form_fields[subject]"
                          required
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder="Order inquiry, Product advice..."
                          className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl bg-[#f7f5ef] border border-[#e8dfcf] text-[#082213] placeholder-[#8c9e92] focus:outline-none focus:ring-2 focus:ring-[#1c643b] focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-xs font-semibold text-[#082213] mb-1.5">
                        Your Message <span className="text-[#c25e30]">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="form_fields[message]"
                        rows={5}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="How can we assist you today? Tell us about your concern or requirement..."
                        className="w-full px-4 py-3 text-xs sm:text-sm rounded-xl bg-[#f7f5ef] border border-[#e8dfcf] text-[#082213] placeholder-[#8c9e92] focus:outline-none focus:ring-2 focus:ring-[#1c643b] focus:bg-white transition-all resize-none"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#164e2d] hover:bg-[#0c3920] active:scale-95 text-white text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all shadow-md hover:shadow-lg cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        <Send className="w-4 h-4" />
                        <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
                      </button>

                      <span className="inline-flex items-center gap-1.5 text-xs text-[#607267]">
                        <ShieldCheck className="w-4 h-4 text-[#1c643b]" />
                        <span>Direct &amp; confidential support</span>
                      </span>
                    </div>
                  </form>
                ) : (
                  <div className="mt-4 p-6 sm:p-8 rounded-2xl bg-[#eaf4ed] border border-[#b8dfc4] text-center shadow-xs">
                    <div className="w-12 h-12 rounded-full bg-[#164e2d] text-white flex items-center justify-center mx-auto mb-3 shadow-xs">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-base sm:text-lg font-serif font-bold text-[#082213]">
                      Message Sent Successfully!
                    </h3>
                    <p className="text-xs sm:text-sm text-[#2e593d] mt-2 max-w-md mx-auto leading-relaxed">
                      Thank you for contacting Kshithija Enterprises. Your message has been dispatched to our team, and we will get back to you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-5 inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-white border border-[#b8dfc4] text-xs font-semibold text-[#164e2d] hover:bg-[#f7fbf8] transition-colors cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Concierge Info, Hours & Map */}
            <div className="lg:col-span-5 space-y-6">
              {/* Direct Concierge Card */}
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#071911] via-[#0d2a1d] to-[#16432b] text-white p-6 sm:p-7 border border-[#c99f5b]/25 shadow-lg">
                <div className="pointer-events-none -right-10 -top-10 absolute w-40 h-40 rounded-full bg-[#2ea843]/15 blur-2xl" />

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold uppercase tracking-widest text-[#ebd39f] mb-3">
                    <Leaf className="w-3.5 h-3.5 text-[#6ee787]" />
                    <span>Mangaluru Studio &amp; Support</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-serif font-semibold text-white mb-2">
                    Direct Contact Details
                  </h3>
                  <p className="text-xs sm:text-sm text-[#c8d8ce] leading-relaxed mb-5">
                    Prefer speaking with us directly? Reach our formulation and customer care desk via phone, email, or WhatsApp.
                  </p>

                  <div className="space-y-3">
                    <a
                      href="tel:9482126493"
                      className="group flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 transition-colors"
                    >
                      <span className="w-10 h-10 rounded-xl bg-[#15422b] border border-[#c99f5b]/35 text-[#ebd39f] flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <span className="text-[11px] uppercase tracking-wider text-[#9db6a7] font-semibold block">
                          Customer Care &amp; Orders
                        </span>
                        <span className="text-sm font-bold text-white group-hover:text-[#6ee787] transition-colors">
                          +91 94821 26493
                        </span>
                        <span className="block text-[11px] text-[#bfd1c6] mt-0.5">
                          Alternate: +91 79753 10662
                        </span>
                      </div>
                    </a>

                    <a
                      href="mailto:kshithijamlr@gmail.com"
                      className="group flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 transition-colors"
                    >
                      <span className="w-10 h-10 rounded-xl bg-[#15422b] border border-[#c99f5b]/35 text-[#ebd39f] flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <span className="text-[11px] uppercase tracking-wider text-[#9db6a7] font-semibold block">
                          Email Support
                        </span>
                        <span className="text-sm font-bold text-white group-hover:text-[#6ee787] transition-colors break-all">
                          kshithijamlr@gmail.com
                        </span>
                      </div>
                    </a>

                    <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/[0.06] border border-white/10">
                      <span className="w-10 h-10 rounded-xl bg-[#15422b] border border-[#c99f5b]/35 text-[#ebd39f] flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <span className="text-[11px] uppercase tracking-wider text-[#9db6a7] font-semibold block">
                          Registered Address
                        </span>
                        <span className="text-xs sm:text-[13px] font-medium text-[#edf3ef] leading-relaxed block">
                          1st Cross Rd, opposite Ananya Apartment, West Road, Mangaluru, Karnataka – 575003
                        </span>
                      </div>
                    </div>
                  </div>

                  <a
                    href="https://wa.me/919482126493?text=Hi%20Kshithija%2C%20I%20have%20an%20inquiry%20regarding%20your%20products."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 w-full py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#1fb958] text-[#052311] text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.86 11.86 0 005.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.79h-.01a9.86 9.86 0 01-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.86 9.86 0 01-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 012.9 7c0 5.45-4.44 9.88-9.88 9.88zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.11 4.51.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
                    </svg>
                    <span>Chat on WhatsApp Now</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Store Hours Card */}
              <div className="bg-white rounded-3xl p-6 border border-[#e8dfcf] shadow-xs">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-[#eaf4ed] border border-[#cce4d4] text-[#1c643b] flex items-center justify-center">
                      <Clock className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="text-base font-serif font-bold text-[#082213] leading-tight">
                        Studio &amp; Support Hours
                      </h3>
                      <p className="text-[11px] text-[#607267]">Indian Standard Time (IST)</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#eaf4ed] text-[#1c643b] text-[10px] font-bold uppercase tracking-wider">
                    Fast Reply
                  </span>
                </div>

                <dl className="space-y-2.5 text-xs sm:text-sm">
                  <div className="flex items-center justify-between py-2 border-b border-[#f2ece0]">
                    <dt className="font-medium text-[#4a5e52]">Monday – Friday</dt>
                    <dd className="font-bold text-[#082213]">10:00 AM – 5:00 PM</dd>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-[#f2ece0]">
                    <dt className="font-medium text-[#4a5e52]">Saturday</dt>
                    <dd className="font-bold text-[#082213]">10:00 AM – 6:00 PM</dd>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <dt className="font-medium text-[#4a5e52]">Sunday</dt>
                    <dd className="font-semibold text-[#9a6345]">Closed</dd>
                  </div>
                </dl>
              </div>

              {/* Interactive Map Card */}
              <div className="bg-white rounded-3xl p-3 border border-[#e8dfcf] shadow-xs">
                <div className="relative w-full h-56 rounded-2xl overflow-hidden bg-[#f2ece0]">
                  <iframe
                    title="Kshithija Enterprises Location Map"
                    src="https://maps.google.com/maps?q=Kshithija+Enterprises+Mangaluru&t=&z=14&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <a
                    href="https://maps.google.com/?q=Kshithija+Enterprises+Mangaluru"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#071911]/90 hover:bg-[#071911] text-white text-xs font-semibold shadow-md backdrop-blur-xs transition-colors"
                  >
                    <span>Open in Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#ebd39f]" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="w-full bg-[#f5efe4]/60 py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          <Link
            href="/products"
            className="group p-6 rounded-3xl bg-white border border-[#e8dfcf] hover:border-[#1c643b]/40 shadow-xs hover:shadow-md transition-all flex items-center justify-between gap-4"
          >
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#1c643b] block mb-1">
                Explore Formulations
              </span>
              <h3 className="text-lg font-serif font-bold text-[#082213] group-hover:text-[#1c643b] transition-colors">
                Browse All Natural Products
              </h3>
              <p className="text-xs text-[#5a6e61] mt-1">
                Skin, hair, and holistic vitality care crafted in Mangaluru.
              </p>
            </div>
            <span className="w-10 h-10 rounded-full bg-[#eaf4ed] text-[#1c643b] flex items-center justify-center shrink-0 group-hover:bg-[#0d2a1d] group-hover:text-white transition-colors">
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>

          <Link
            href="/affiliate-registration"
            className="group p-6 rounded-3xl bg-white border border-[#e8dfcf] hover:border-[#c99f5b] shadow-xs hover:shadow-md transition-all flex items-center justify-between gap-4"
          >
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#8c6222] block mb-1">
                Partner With Us
              </span>
              <h3 className="text-lg font-serif font-bold text-[#082213] group-hover:text-[#8c6222] transition-colors">
                Join the Affiliate Program
              </h3>
              <p className="text-xs text-[#5a6e61] mt-1">
                Share natural care with your community and earn rewards.
              </p>
            </div>
            <span className="w-10 h-10 rounded-full bg-[#f7f0e2] text-[#8c6222] flex items-center justify-center shrink-0 group-hover:bg-[#8c6222] group-hover:text-white transition-colors">
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
