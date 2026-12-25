import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, BedDouble, ShieldCheck, Clock,
  ClipboardList, FileText, Utensils, Activity,
  CheckCircle2, Calendar
} from 'lucide-react'
import PatientVolumeChart from '../components/PatientVolumeChart'

const facilities = [
  {
    code: '01',
    title: 'General Wards',
    icon: BedDouble,
    desc: 'Separate male and female wards with round-the-clock nursing care.',
  },
  {
    code: '02',
    title: '24×7 Monitoring',
    icon: Activity,
    desc: 'Continuous observation of admitted patients by qualified duty staff.',
  },
  {
    code: '03',
    title: 'Diagnostic Support',
    icon: ClipboardList,
    desc: 'In-house pathology and radiology support for admitted cases.',
  },
  {
    code: '04',
    title: 'Dietary Care',
    icon: Utensils,
    desc: 'Balanced patient diet planned in line with the treating physician’s advice.',
  },
  {
    code: '05',
    title: 'Emergency Cover',
    icon: ShieldCheck,
    desc: 'Duty medical officer available for emergencies at all hours.',
  },
  {
    code: '06',
    title: 'Visiting Hours',
    icon: Clock,
    desc: 'Attendants and family members are permitted during designated visiting hours.',
  },
]

const admissionSteps = [
  { code: '01', title: 'Referral', desc: 'Admission is advised by the consulting physician after OPD assessment.' },
  { code: '02', title: 'Admission Desk', desc: 'Complete formalities with a valid ID proof at the reception.' },
  { code: '03', title: 'Ward Allotment', desc: 'A bed is allotted and the case sheet is opened by the ward staff.' },
  { code: '04', title: 'Treatment & Discharge', desc: 'Daily rounds continue until the physician advises discharge.' },
]

const IPD = () => {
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
                  In-Patient Department
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]"
              >
                IPD <span className="text-emerald-300">Services</span>
              </motion.h1>
              <p className="text-base sm:text-lg text-emerald-100/80 max-w-2xl leading-relaxed">
                Patients requiring continuous observation or sustained treatment are admitted to our in-patient wards, where care is delivered under constant medical supervision.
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
                to="/hospital/opd"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold border border-white/25 text-white hover:bg-white/10 transition-colors"
              >
                <span>View OPD Services</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-20">
        {/* Ward Facilities — Symmetrical 3×2 Architectural Hairline Grid */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                In-Patient Care &mdash; 06 Units
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Ward Facilities
              </h2>
            </div>
            <p className="text-sm text-slate-500 max-w-md sm:text-right">
              Dedicated care, monitoring, diagnostics, and duty support available to admitted patients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200">
            {facilities.map((f) => {
              const Icon = f.icon
              return (
                <div
                  key={f.code}
                  className="group relative p-8 bg-white border-r border-b border-slate-200 hover:bg-[#F4F7F5] transition-colors duration-300"
                >
                  <span className="absolute inset-x-0 top-0 h-[2px] bg-emerald-700 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs font-semibold text-slate-400 group-hover:text-emerald-800 transition-colors tabular-nums">
                      {f.code}
                    </span>
                    <Icon size={18} strokeWidth={1.6} className="text-slate-400 group-hover:text-emerald-700 transition-colors" />
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-slate-950 group-hover:text-emerald-900 transition-colors">
                    {f.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-500 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Patient Volume Panel */}
        <section className="space-y-6">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
              In-Patient Occupancy
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              Average Daily IPD Trend
            </h2>
          </div>
          <div className="border border-slate-200 bg-white p-6 sm:p-8 lg:p-10">
            <PatientVolumeChart only="ipd" align="left" />
          </div>
        </section>

        {/* Admission Process — Clean 4-Step Hairline Sequence */}
        <section className="border-t border-b border-slate-200 py-14 lg:py-16 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Patient Pathway
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Admission Process
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              From OPD referral through ward stay and discharge.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200 bg-white">
            {admissionSteps.map((s) => (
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

        {/* IPD Registers CTA Band */}
        <section className="bg-[#0F2F24] text-white p-8 sm:p-10 lg:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border border-emerald-900">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-300">
              <CheckCircle2 size={14} />
              <span>Publicly Available Records</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
              IPD &amp; OPD Registers
            </h3>
            <p className="text-sm sm:text-base text-emerald-100/80 leading-relaxed">
              Official in-patient and out-patient registers are published on the Hospital Information page for public reference and inspection.
            </p>
          </div>
          <Link
            to="/hospital"
            className="inline-flex items-center gap-2.5 px-7 py-4 bg-white text-[#0F2F24] text-sm font-semibold hover:bg-emerald-50 transition-colors shrink-0"
          >
            <FileText size={16} />
            <span>View Documents</span>
          </Link>
        </section>
      </div>
    </div>
  )
}

export default IPD
