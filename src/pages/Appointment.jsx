import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, CalendarCheck, Phone, Clock,
  Send, Check, Stethoscope
} from 'lucide-react'

const departments = [
  'General Homoeopathy',
  'Practice of Medicine',
  'Obstetrics & Gynaecology',
  'Surgery',
  'Paediatrics',
  'Skin & Dermatology',
  'Psychiatry & Counselling',
]

const Appointment = () => {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    department: '',
    date: '',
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
                  Book A Consultation
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]"
              >
                Doctor <span className="text-emerald-300">Appointment</span>
              </motion.h1>
              <p className="text-base sm:text-lg text-emerald-100/80 max-w-2xl leading-relaxed">
                Request a consultation with our physicians. Share your preferred department and date below and our front desk will confirm your slot over the phone.
              </p>
            </div>

            <div className="lg:col-span-4 border border-white/15 bg-white/5 backdrop-blur-sm p-5 space-y-1.5">
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300/80">
                Front Desk Helpline
              </span>
              <a
                href="tel:+917396530710"
                className="block text-xl font-bold tracking-tight text-white hover:text-emerald-300 transition-colors tabular-nums"
              >
                +91 7396530710
              </a>
              <span className="block text-xs text-emerald-100/70">
                Direct booking &amp; urgent enquiries
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Info Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="border border-slate-200 bg-white divide-y divide-slate-200">
              <div className="p-6 space-y-2">
                <div className="flex items-center gap-2 text-emerald-800">
                  <Phone size={15} strokeWidth={1.7} />
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">
                    Call To Book
                  </span>
                </div>
                <a
                  href="tel:+917396530710"
                  className="block text-lg font-bold tracking-tight text-slate-950 hover:text-emerald-800 transition-colors tabular-nums"
                >
                  +91 7396530710
                </a>
                <p className="text-xs text-slate-500">Speak directly with the hospital front desk.</p>
              </div>

              <div className="p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-emerald-800">
                  <Clock size={15} strokeWidth={1.7} />
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">
                    OPD Timings
                  </span>
                </div>
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Mon &ndash; Fri</span>
                    <span className="font-semibold text-slate-950 tabular-nums">9:00 AM &ndash; 4:00 PM</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Saturday</span>
                    <span className="font-semibold text-slate-950 tabular-nums">9:00 AM &ndash; 1:00 PM</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Sunday</span>
                    <span className="font-semibold text-slate-600">Emergency Only</span>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-2">
                <div className="flex items-center gap-2 text-emerald-800">
                  <Stethoscope size={15} strokeWidth={1.7} />
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">
                    Walk-Ins
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Walk-in patients are accepted during OPD hours, subject to physician availability.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 border border-slate-200 bg-white divide-y divide-slate-200">
              <Link
                to="/hospital/opd"
                className="px-6 py-4 flex items-center justify-between text-sm font-semibold text-slate-800 hover:bg-[#F4F7F5] hover:text-emerald-900 transition-colors"
              >
                <span>View OPD Services</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/hospital/ipd"
                className="px-6 py-4 flex items-center justify-between text-sm font-semibold text-slate-800 hover:bg-[#F4F7F5] hover:text-emerald-900 transition-colors"
              >
                <span>View IPD Wards</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </aside>

          {/* Editorial Appointment Request Form */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-8 border border-slate-200 bg-white p-8 sm:p-10 lg:p-12"
          >
            <div className="pb-6 mb-8 border-b border-slate-200 flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                  Out-Patient Consultation
                </p>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                  Request A Slot
                </h2>
              </div>
              <CalendarCheck size={24} strokeWidth={1.5} className="text-emerald-800/50 shrink-0 mt-1" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-10">
              {/* Section 01: Patient Details */}
              <div className="space-y-5">
                <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
                  <span className="font-mono text-[11px] font-bold text-emerald-800 tabular-nums">01</span>
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-700">
                    Patient Information
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="appt-name" className={labelClass}>
                      Patient Name <span className="text-emerald-700">*</span>
                    </label>
                    <input
                      id="appt-name"
                      type="text"
                      required
                      placeholder="Full name"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="appt-phone" className={labelClass}>
                      Phone Number <span className="text-emerald-700">*</span>
                    </label>
                    <input
                      id="appt-phone"
                      type="tel"
                      required
                      placeholder="+91 00000 00000"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* Section 02: Slot Preference */}
              <div className="space-y-5">
                <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
                  <span className="font-mono text-[11px] font-bold text-emerald-800 tabular-nums">02</span>
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-700">
                    Consultation Details
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="appt-dept" className={labelClass}>
                      Department <span className="text-emerald-700">*</span>
                    </label>
                    <select
                      id="appt-dept"
                      required
                      value={formState.department}
                      onChange={(e) => setFormState({ ...formState, department: e.target.value })}
                      className={inputClass}
                    >
                      <option value="">Select a department</option>
                      {departments.map((dept) => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="appt-date" className={labelClass}>
                      Preferred Date <span className="text-emerald-700">*</span>
                    </label>
                    <input
                      id="appt-date"
                      type="date"
                      required
                      value={formState.date}
                      onChange={(e) => setFormState({ ...formState, date: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="appt-reason" className={labelClass}>
                    Reason for Visit
                  </label>
                  <textarea
                    id="appt-reason"
                    rows={4}
                    placeholder="Briefly describe your symptoms or concern"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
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
                      <span>Request Received</span>
                    </>
                  ) : (
                    <>
                      <span>Request Appointment</span>
                      <Send size={16} />
                    </>
                  )}
                </button>

                <p className="text-xs text-slate-500 leading-relaxed max-w-md sm:text-right">
                  For urgent medical concerns, please call the hospital directly instead of submitting this form.
                </p>
              </div>
            </form>
          </motion.section>
        </div>
      </div>
    </div>
  )
}

export default Appointment
