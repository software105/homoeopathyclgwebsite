import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, ClipboardList, Phone, Mail,
  Send, Check, CheckCircle2, FileText
} from 'lucide-react'

const checklist = [
  '10+2 (Intermediate) marks memorandum',
  'NEET-UG scorecard for the admission year',
  'Transfer Certificate and Study Certificates',
  'Caste and Income certificates, where applicable',
  'Aadhaar card and recent passport-size photographs',
]

const ApplicationForm = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    qualification: '',
    neet: '',
    address: '',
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

  const field = (key) => ({
    value: formState[key],
    onChange: (e) => setFormState({ ...formState, [key]: e.target.value }),
    className: inputClass,
  })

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
                  Admissions 2026&ndash;27
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]"
              >
                Application <span className="text-emerald-300">Form</span>
              </motion.h1>
              <p className="text-base sm:text-lg text-emerald-100/80 max-w-2xl leading-relaxed">
                Apply for First BHMS at Sri Venkateswara Homoeopathy Medical College &amp; Hospital. Complete the form below and our admissions office will contact you with the next steps.
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 divide-x divide-white/15 border border-white/15 bg-white/5 backdrop-blur-sm">
              <div className="px-5 py-4">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300/80">
                  Programme
                </span>
                <span className="mt-1 block text-lg font-bold tracking-tight">BHMS</span>
              </div>
              <div className="px-5 py-4">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300/80">
                  Annual Intake
                </span>
                <span className="mt-1 block text-lg font-bold tracking-tight tabular-nums">100 Seats</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            {/* Required Documents Checklist */}
            <div className="border border-slate-200 bg-white">
              <div className="px-7 py-4 border-b border-slate-200 flex items-center gap-2.5 text-emerald-800">
                <FileText size={17} strokeWidth={1.7} />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]">
                  Documents Required
                </span>
              </div>
              <ul className="divide-y divide-slate-100">
                {checklist.map((item) => (
                  <li key={item} className="px-7 py-3.5 flex items-start gap-3 text-sm text-slate-600 leading-relaxed">
                    <CheckCircle2 size={15} className="text-emerald-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Admissions Contact Ledger */}
            <div className="border border-slate-200 bg-white divide-y divide-slate-200">
              <div className="p-6 space-y-2">
                <div className="flex items-center gap-2 text-emerald-800">
                  <Phone size={15} strokeWidth={1.7} />
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">
                    Admissions Helpline
                  </span>
                </div>
                <div className="flex flex-col gap-1 text-base font-semibold text-slate-950 tabular-nums">
                  <a href="tel:7396530710" className="hover:text-emerald-800 transition-colors">
                    7396530710
                  </a>
                  <a href="tel:6303643218" className="hover:text-emerald-800 transition-colors">
                    6303643218
                  </a>
                </div>
              </div>

              <div className="p-6 space-y-2">
                <div className="flex items-center gap-2 text-emerald-800">
                  <Mail size={15} strokeWidth={1.7} />
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">
                    Admissions Email
                  </span>
                </div>
                <a
                  href="mailto:svhmch.rvs@gmail.com"
                  className="block text-sm font-semibold text-slate-950 hover:text-emerald-800 transition-colors break-all"
                >
                  svhmch.rvs@gmail.com
                </a>
              </div>
            </div>

            <Link
              to="/college/courses"
              className="w-full inline-flex items-center justify-between px-6 py-4 border border-slate-200 bg-white text-sm font-semibold text-slate-800 hover:border-slate-900 hover:text-slate-950 transition-colors"
            >
              <span>Review BHMS Eligibility</span>
              <ArrowRight size={15} />
            </Link>
          </aside>

          {/* Right Editorial Application Form */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-8 border border-slate-200 bg-white p-8 sm:p-10 lg:p-12"
          >
            <div className="pb-6 mb-8 border-b border-slate-200 flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                  First Year BHMS
                </p>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                  Applicant Details
                </h2>
              </div>
              <ClipboardList size={24} strokeWidth={1.5} className="text-emerald-800/50 shrink-0 mt-1" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-10">
              {/* Section 01: Personal Details */}
              <div className="space-y-5">
                <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
                  <span className="font-mono text-[11px] font-bold text-emerald-800 tabular-nums">01</span>
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-700">
                    Personal Information
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="app-name" className={labelClass}>
                      Full Name <span className="text-emerald-700">*</span>
                    </label>
                    <input id="app-name" type="text" required placeholder="As per SSC records" {...field('name')} />
                  </div>
                  <div>
                    <label htmlFor="app-dob" className={labelClass}>
                      Date of Birth <span className="text-emerald-700">*</span>
                    </label>
                    <input id="app-dob" type="date" required {...field('dob')} />
                  </div>
                  <div>
                    <label htmlFor="app-email" className={labelClass}>
                      Email Address <span className="text-emerald-700">*</span>
                    </label>
                    <input id="app-email" type="email" required placeholder="you@example.com" {...field('email')} />
                  </div>
                  <div>
                    <label htmlFor="app-phone" className={labelClass}>
                      Phone Number <span className="text-emerald-700">*</span>
                    </label>
                    <input id="app-phone" type="tel" required placeholder="+91 00000 00000" {...field('phone')} />
                  </div>
                </div>
              </div>

              {/* Section 02: Academic Details */}
              <div className="space-y-5">
                <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
                  <span className="font-mono text-[11px] font-bold text-emerald-800 tabular-nums">02</span>
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-700">
                    Academic Background
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="app-qual" className={labelClass}>
                      Qualification <span className="text-emerald-700">*</span>
                    </label>
                    <input id="app-qual" type="text" required placeholder="e.g. Intermediate (BiPC)" {...field('qualification')} />
                  </div>
                  <div>
                    <label htmlFor="app-neet" className={labelClass}>
                      NEET Roll No. / Rank
                    </label>
                    <input id="app-neet" type="text" placeholder="If available" {...field('neet')} />
                  </div>
                </div>
              </div>

              {/* Section 03: Address & Notes */}
              <div className="space-y-5">
                <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
                  <span className="font-mono text-[11px] font-bold text-emerald-800 tabular-nums">03</span>
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-700">
                    Correspondence
                  </h3>
                </div>

                <div>
                  <label htmlFor="app-address" className={labelClass}>
                    Postal Address <span className="text-emerald-700">*</span>
                  </label>
                  <textarea
                    id="app-address"
                    rows={3}
                    required
                    placeholder="Full postal address with pin code"
                    {...field('address')}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div>
                  <label htmlFor="app-message" className={labelClass}>
                    Additional Information
                  </label>
                  <textarea
                    id="app-message"
                    rows={3}
                    placeholder="Anything you would like the admissions office to know"
                    {...field('message')}
                    className={`${inputClass} resize-none`}
                  />
                </div>
              </div>

              {/* Submit Row */}
              <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#0F2F24] text-white text-sm font-semibold hover:bg-emerald-800 transition-colors cursor-pointer shrink-0"
                >
                  {isSent ? (
                    <>
                      <Check size={17} />
                      <span>Application Received</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Application</span>
                      <Send size={16} />
                    </>
                  )}
                </button>

                <p className="text-xs text-slate-500 leading-relaxed max-w-md sm:text-right">
                  Submitting this form registers your interest. Final admission is subject to NEET-UG qualification and counselling by the competent authority.
                </p>
              </div>
            </form>
          </motion.section>
        </div>
      </div>
    </div>
  )
}

export default ApplicationForm
