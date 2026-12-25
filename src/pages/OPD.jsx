import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, Clock, Stethoscope, ClipboardList,
  Users, FileText, CheckCircle2, Calendar
} from 'lucide-react'
import PatientVolumeChart from '../components/PatientVolumeChart'

const timings = [
  {
    day: 'Monday – Friday',
    slot: '9:00 AM – 4:00 PM',
    status: 'Regular OPD',
    dot: 'bg-emerald-600',
  },
  {
    day: 'Saturday',
    slot: '9:00 AM – 1:00 PM',
    status: 'Half-Day OPD',
    dot: 'bg-amber-500',
  },
  {
    day: 'Sunday & Public Holidays',
    slot: 'Emergency Only',
    status: '24 × 7 Duty',
    dot: 'bg-slate-400',
  },
]

const clinics = [
  { code: '01', title: 'General Homoeopathy', desc: 'First-contact consultation and chronic case management.' },
  { code: '02', title: 'Practice of Medicine', desc: 'Diagnosis and treatment of general medical conditions.' },
  { code: '03', title: 'Obstetrics & Gynaecology', desc: 'Women’s health, antenatal and postnatal care.' },
  { code: '04', title: 'Surgery', desc: 'Pre-operative assessment, minor procedures and follow-up.' },
  { code: '05', title: 'Paediatrics', desc: 'Consultation and constitutional care for children.' },
  { code: '06', title: 'Skin & Dermatology', desc: 'Chronic skin conditions treated homoeopathically.' },
]

const steps = [
  { code: '01', title: 'Registration', desc: 'Collect an OPD card at the front desk with a valid ID.' },
  { code: '02', title: 'Case Taking', desc: 'A detailed history is recorded by the attending physician.' },
  { code: '03', title: 'Consultation', desc: 'Examination and diagnosis by the department consultant.' },
  { code: '04', title: 'Dispensary', desc: 'Medicines are dispensed from the hospital pharmacy.' },
]

const OPD = () => {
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
                  Out-Patient Department
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]"
              >
                OPD Services
              </motion.h1>
              <p className="text-base sm:text-lg text-emerald-100/80 max-w-2xl leading-relaxed">
                Our out-patient department provides daily homoeopathic consultation across all major specialities, supported by the college&rsquo;s teaching faculty and clinical infrastructure.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-end justify-end gap-3">
              <Link
                to="/hospital/appointment"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-white text-[#0F2F24] hover:bg-emerald-50 transition-colors"
              >
                <Calendar size={16} />
                <span>Book an Appointment</span>
              </Link>
              <Link
                to="/hospital"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold border border-white/25 text-white hover:bg-white/10 transition-colors"
              >
                <FileText size={16} />
                <span>Hospital Records</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-20">
        {/* OPD Consultation Schedule Ledger */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Schedule &amp; Timings
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Consultation Hours
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              Walk-in registration opens 15 minutes before clinic hours.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-slate-200 bg-white divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {timings.map((t) => (
              <div key={t.day} className="p-7 lg:p-8 flex flex-col justify-between gap-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                    <span className={`w-2 h-2 rounded-full ${t.dot}`} />
                    {t.status}
                  </span>
                  <Clock size={17} strokeWidth={1.6} className="text-slate-400" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-600">{t.day}</h3>
                  <p className="mt-1.5 text-2xl lg:text-[1.7rem] font-bold tracking-tight text-slate-950 tabular-nums">
                    {t.slot}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Speciality Clinics: Symmetrical 3×2 Hairline Architectural Grid */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Clinical Care &mdash; 06 Units
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Speciality Clinics
              </h2>
            </div>
            <p className="text-sm text-slate-500 max-w-md sm:text-right">
              Daily consultation available across core medical, surgical, women&rsquo;s, paediatric, and dermatology clinics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200">
            {clinics.map((c) => (
              <div
                key={c.code}
                className="group relative p-8 bg-white border-r border-b border-slate-200 hover:bg-[#F4F7F5] transition-colors duration-300"
              >
                <span className="absolute inset-x-0 top-0 h-[2px] bg-emerald-700 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs font-semibold text-slate-400 group-hover:text-emerald-800 transition-colors tabular-nums">
                    {c.code}
                  </span>
                  <Stethoscope size={18} strokeWidth={1.6} className="text-slate-400 group-hover:text-emerald-700 transition-colors" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-slate-950 group-hover:text-emerald-900 transition-colors">
                  {c.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-500 leading-relaxed">
                  {c.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Patient Volume Panel */}
        <section className="space-y-6">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
              Clinical Reach
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              Patient Attendance Trend
            </h2>
          </div>
          <div className="border border-slate-200 bg-white p-6 sm:p-8 lg:p-10">
            <PatientVolumeChart only="opd" align="left" />
          </div>
        </section>

        {/* Visit Process: Clean 4-Step Hairline Sequence */}
        <section className="border-t border-b border-slate-200 py-14 lg:py-16 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Patient Pathway
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                How A Visit Works
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              From front-desk registration to dispensary collection.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200 bg-white">
            {steps.map((s) => (
              <div key={s.code} className="p-7 border-r border-b border-slate-200 flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center justify-center w-9 h-9 bg-[#0F2F24] text-white font-mono text-xs font-semibold tabular-nums">
                    {s.code}
                  </span>
                  <span className="h-px flex-1 ml-4 bg-slate-200" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-slate-950">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Institutional Notes Split Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 border border-slate-200 bg-white divide-y md:divide-y-0 md:divide-x divide-slate-200">
          <div className="p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-emerald-800">
                <Users size={19} strokeWidth={1.7} />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]">
                  Academic Training
                </span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-slate-950">Teaching Hospital</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                OPD cases form the clinical training ground for our students, who observe and assist under the direct supervision of qualified physicians.
              </p>
            </div>
            <div className="pt-5 border-t border-slate-100 flex items-center gap-2 text-emerald-800 text-xs font-semibold uppercase tracking-wider">
              <CheckCircle2 size={15} />
              Supervised Clinical Training
            </div>
          </div>

          <div className="p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-emerald-800">
                <ClipboardList size={19} strokeWidth={1.7} />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]">
                  Public Transparency
                </span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-slate-950">OPD Records</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Official OPD registers and statements are published on the Hospital Information page for public reference and verification.
              </p>
            </div>
            <div className="pt-5 border-t border-slate-100">
              <Link
                to="/hospital"
                className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950 transition-colors"
              >
                <FileText size={15} />
                <span>View Official Documents</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default OPD
