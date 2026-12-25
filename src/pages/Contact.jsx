import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, Phone, Mail, MapPin,
  Send, Check, Clock, MessageSquare
} from 'lucide-react'

const socialLinks = [
  {
    name: 'Facebook',
    href: '#',
    path: 'M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.313 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z',
  },
  {
    name: 'LinkedIn',
    href: '#',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    name: 'Twitter',
    href: '#',
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.261 5.636zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
  {
    name: 'Instagram',
    href: '#',
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z',
  },
]

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [isSent, setIsSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSent(true)
    setTimeout(() => setIsSent(false), 4000)
  }

  const inputClass =
    'w-full px-4 py-3.5 bg-[#FAF9F6] border border-slate-300 text-sm font-medium text-slate-950 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700 transition-colors'

  const labelClass =
    'block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500 mb-2'

  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      {/* Deep Forest Institutional Header */}
      <header className="bg-[#0F2F24] text-white pt-36 lg:pt-44 pb-16 lg:pb-20 border-b border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1.5px] bg-emerald-400" />
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-300">
                  Connect With Us
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]"
              >
                Contact <span className="text-emerald-300">Info</span>
              </motion.h1>
              <p className="text-base sm:text-lg text-emerald-100/80 max-w-2xl leading-relaxed">
                Have enquiries regarding BHMS admissions, academic records, or clinical consultations? Reach our administrative office and hospital front desk below.
              </p>
            </div>

            <div className="lg:col-span-4 border border-white/15 bg-white/5 backdrop-blur-sm divide-y divide-white/15">
              <a
                href="tel:+917396530710"
                className="px-5 py-4 flex items-center justify-between gap-4 hover:bg-white/5 transition-colors"
              >
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300/80">
                    Helpline
                  </span>
                  <span className="text-base font-bold text-white tabular-nums">+91 7396530710</span>
                </div>
                <Phone size={17} className="text-emerald-300 shrink-0" />
              </a>
              <a
                href="mailto:svhmch.rvs@gmail.com"
                className="px-5 py-4 flex items-center justify-between gap-4 hover:bg-white/5 transition-colors"
              >
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300/80">
                    Email
                  </span>
                  <span className="text-sm font-semibold text-white truncate block">svhmch.rvs@gmail.com</span>
                </div>
                <Mail size={17} className="text-emerald-300 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        {/* True Side-by-Side 5 / 7 Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Contact Ledger */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="border border-slate-200 bg-white divide-y divide-slate-200">
              <div className="p-7 flex items-start gap-4">
                <MapPin size={19} strokeWidth={1.7} className="text-emerald-800 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    Main Campus
                  </span>
                  <p className="text-base font-semibold text-slate-950 leading-snug">
                    Sri Venkateswara Homoeopathy Medical College &amp; Hospital
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    RVS Nagar, Tirupati Road, Chittoor District, Andhra Pradesh &ndash; 517127
                  </p>
                </div>
              </div>

              <div className="p-7 flex items-start gap-4">
                <Phone size={19} strokeWidth={1.7} className="text-emerald-800 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    Call Center
                  </span>
                  <a
                    href="tel:+917396530710"
                    className="block text-base font-semibold text-slate-950 hover:text-emerald-800 transition-colors tabular-nums"
                  >
                    +91 7396530710
                  </a>
                  <p className="text-xs text-slate-500">Admissions &amp; hospital reception desk</p>
                </div>
              </div>

              <div className="p-7 flex items-start gap-4">
                <Mail size={19} strokeWidth={1.7} className="text-emerald-800 shrink-0 mt-0.5" />
                <div className="space-y-1 min-w-0">
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    Email Support
                  </span>
                  <a
                    href="mailto:svhmch.rvs@gmail.com"
                    className="block text-base font-semibold text-slate-950 hover:text-emerald-800 transition-colors break-all"
                  >
                    svhmch.rvs@gmail.com
                  </a>
                  <p className="text-xs text-slate-500">Official correspondence &amp; enquiries</p>
                </div>
              </div>

              <div className="p-7 flex items-start gap-4">
                <Clock size={19} strokeWidth={1.7} className="text-emerald-800 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    Office Hours
                  </span>
                  <p className="text-base font-semibold text-slate-950 tabular-nums">
                    Mon &ndash; Sat: 9:00 AM &ndash; 5:00 PM
                  </p>
                  <p className="text-xs text-slate-500">Closed on Sundays &amp; public holidays</p>
                </div>
              </div>
            </div>

            {/* Stay Connected */}
            <div className="border border-slate-200 bg-white p-7 space-y-4">
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Stay Connected
              </span>
              <div className="flex items-center gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="w-11 h-11 border border-slate-200 bg-[#FAF9F6] flex items-center justify-center text-slate-500 hover:bg-[#0F2F24] hover:border-[#0F2F24] hover:text-white transition-colors"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d={social.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="border border-slate-200 bg-white divide-y divide-slate-200">
              <Link
                to="/college/application"
                className="px-6 py-4 flex items-center justify-between text-sm font-semibold text-slate-800 hover:bg-[#F4F7F5] hover:text-emerald-900 transition-colors"
              >
                <span>BHMS Application Form</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/hospital/appointment"
                className="px-6 py-4 flex items-center justify-between text-sm font-semibold text-slate-800 hover:bg-[#F4F7F5] hover:text-emerald-900 transition-colors"
              >
                <span>Book Doctor Appointment</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </aside>

          {/* Right Editorial Contact Form */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7 border border-slate-200 bg-white p-8 sm:p-10 lg:p-12"
          >
            <div className="pb-6 mb-8 border-b border-slate-200 flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                  Send A Message
                </p>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                  How can we help you?
                </h2>
              </div>
              <MessageSquare size={24} strokeWidth={1.5} className="text-emerald-800/50 shrink-0 mt-1" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-9">
              {/* Section 01: Contact Details */}
              <div className="space-y-5">
                <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
                  <span className="font-mono text-[11px] font-bold text-emerald-800 tabular-nums">01</span>
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-700">
                    Your Details
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="contact-name" className={labelClass}>
                      Full Name <span className="text-emerald-700">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className={labelClass}>
                      Email Address <span className="text-emerald-700">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className={labelClass}>
                      Phone Number <span className="text-emerald-700">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      placeholder="+91 00000 00000"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className={labelClass}>
                      Subject
                    </label>
                    <select
                      id="contact-subject"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      className={inputClass}
                    >
                      <option value="">General Support</option>
                      <option value="admission">Admissions Enquiry</option>
                      <option value="hospital">Clinical Services</option>
                      <option value="hr">Career Opportunities</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 02: Enquiry */}
              <div className="space-y-5">
                <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
                  <span className="font-mono text-[11px] font-bold text-emerald-800 tabular-nums">02</span>
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-700">
                    Your Enquiry
                  </h3>
                </div>

                <div>
                  <label htmlFor="contact-message" className={labelClass}>
                    Detailed Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Tell us how we can assist you..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className={`${inputClass} resize-none`}
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <button
                  type="submit"
                  disabled={isSent}
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#0F2F24] text-white text-sm font-semibold hover:bg-emerald-800 disabled:bg-emerald-700 transition-colors cursor-pointer shrink-0"
                >
                  {isSent ? (
                    <>
                      <Check size={17} />
                      <span>Message Received</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={16} />
                    </>
                  )}
                </button>
                <p className="text-xs text-slate-500 leading-relaxed max-w-sm sm:text-right">
                  Our administrative desk responds during office hours (Mon&ndash;Sat, 9:00 AM&ndash;5:00 PM).
                </p>
              </div>
            </form>
          </motion.section>
        </div>
      </div>
    </div>
  )
}

export default Contact
