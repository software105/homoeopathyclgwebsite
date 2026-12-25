import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight, ArrowUpRight,
  Microscope, Activity, FlaskConical, BookOpen,
  Users, Stethoscope, Baby, Scissors,
  HeartPulse, Syringe, Building2,
  BookMarked, ClipboardList, Flower2
} from 'lucide-react'
import campusAerial from '../assets/campus-aerial.jpg'

const academicDepartments = [
  {
    code: '01',
    title: 'Homoeopathic Materia Medica',
    desc: 'Comparative study of homoeopathic drugs, their sources, provings and clinical applications.',
    icon: BookMarked,
  },
  {
    code: '02',
    title: 'Organon of Medicine, Philosophy & Psychology',
    desc: 'Foundational philosophy of classical homoeopathic medicine and its therapeutic principles.',
    icon: BookOpen,
  },
  {
    code: '03',
    title: 'Homoeopathic Pharmacy',
    desc: 'Drug preparation, standardisation and pharmacology across dedicated laboratory wings.',
    icon: FlaskConical,
  },
  {
    code: '04',
    title: 'Homoeopathic Repertory & Case Taking',
    desc: 'Systematic case taking, symptom analysis and repertorisation for precise remedy selection.',
    icon: ClipboardList,
  },
  {
    code: '05',
    title: 'Human Anatomy',
    desc: 'Structural study of the human body supported by dissection halls and specimen museums.',
    icon: Microscope,
  },
  {
    code: '06',
    title: 'Human Physiology & Bio-Chemistry',
    desc: 'Physiological systems and biochemical diagnostics taught through hands-on lab practice.',
    icon: Activity,
  },
  {
    code: '07',
    title: 'Yoga for Health Promotion',
    desc: 'Preventive yogic practices and lifestyle guidance integrated into student wellbeing.',
    icon: Flower2,
  },
]

const clinicalDepartments = [
  {
    code: '01',
    title: 'Homoeopathy',
    desc: 'Classical and clinical consultations led by experienced medical officers.',
    icon: HeartPulse,
  },
  {
    code: '02',
    title: 'Practice of Medicine',
    desc: 'Comprehensive primary and chronic care with a holistic diagnostic approach.',
    icon: Stethoscope,
  },
  {
    code: '03',
    title: 'OBG',
    desc: 'Obstetrics & Gynaecology care with mother-safe clinical protocols.',
    icon: Baby,
  },
  {
    code: '04',
    title: 'Surgery',
    desc: 'General surgical services supported by equipped OT and nursing teams.',
    icon: Scissors,
  },
  {
    code: '05',
    title: 'Diagnostics',
    desc: 'Pathology, biochemistry and clinical laboratory investigations.',
    icon: Syringe,
  },
  {
    code: '06',
    title: 'Nursing',
    desc: 'Round-the-clock inpatient care by a dedicated multi-level nursing team.',
    icon: Users,
  },
  {
    code: '07',
    title: 'Physiotherapy',
    desc: 'Structured rehabilitation and movement therapy for patient recovery.',
    icon: Activity,
  },
  {
    code: '08',
    title: 'Radiology',
    desc: 'X-ray and diagnostic imaging supporting all clinical departments.',
    icon: Building2,
  },
]

const tabs = [
  { id: 'all', label: 'All Departments', count: '15' },
  { id: 'academic', label: 'Academic College', count: '07' },
  { id: 'clinical', label: 'Clinical Hospital', count: '08' },
]

const AcademicRow = ({ dept }) => {
  const Icon = dept.icon
  return (
    <Link
      to="/academics/departments"
      className="group flex items-start gap-5 py-5 border-t border-slate-200/90 hover:border-emerald-700/40 transition-colors duration-300"
    >
      <span className="font-mono text-xs font-semibold text-emerald-800/70 pt-1 shrink-0 tabular-nums">
        {dept.code}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-4">
          <h4 className="text-[17px] font-semibold tracking-tight text-slate-900 group-hover:text-emerald-800 transition-colors">
            {dept.title}
          </h4>
          <ArrowUpRight
            size={16}
            className="text-slate-300 group-hover:text-emerald-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
          />
        </div>
        <p className="mt-1 text-sm text-slate-500 leading-relaxed pr-6">
          {dept.desc}
        </p>
      </div>
      <div className="hidden sm:flex w-9 h-9 rounded-lg border border-slate-200 items-center justify-center text-slate-400 group-hover:text-emerald-700 group-hover:border-emerald-200 group-hover:bg-emerald-50/50 transition-colors shrink-0 mt-0.5">
        <Icon size={17} strokeWidth={1.6} />
      </div>
    </Link>
  )
}

const ClinicalCell = ({ dept }) => {
  const Icon = dept.icon
  return (
    <Link
      to="/hospital/opd"
      className="group relative flex flex-col justify-between p-7 bg-white border-r border-b border-slate-200 hover:bg-[#F4F7F5] transition-colors duration-300"
    >
      {/* Subtle top accent reveal */}
      <span className="absolute inset-x-0 top-0 h-[2px] bg-emerald-700 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />

      <div>
        <div className="flex items-center justify-between mb-6">
          <span className="font-mono text-xs font-semibold text-slate-400 group-hover:text-emerald-800 transition-colors tabular-nums">
            {dept.code}
          </span>
          <Icon
            size={19}
            strokeWidth={1.6}
            className="text-slate-400 group-hover:text-emerald-700 transition-colors"
          />
        </div>
        <h4 className="text-lg font-semibold tracking-tight text-slate-900 group-hover:text-emerald-900 transition-colors">
          {dept.title}
        </h4>
        <p className="mt-2 text-sm text-slate-500 leading-relaxed">
          {dept.desc}
        </p>
      </div>

      <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400 group-hover:text-emerald-800 transition-colors">
        <span>Details</span>
        <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  )
}

const Services = () => {
  const [activeTab, setActiveTab] = useState('all')

  return (
    <section id="services" className="bg-[#FAF9F6] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        {/* Asymmetric Editorial Header */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-end pb-12 border-b border-slate-200">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1.5px] bg-emerald-700" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-800">
                Academic &amp; Clinical Units
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] text-slate-950 leading-[1.08]">
              Our Departments
            </h2>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              Structured across pre-clinical, para-clinical, and teaching hospital divisions — uniting BHMS medical education with daily patient care.
            </p>
          </div>

          {/* Institutional Figures */}
          <div className="lg:col-span-5 grid grid-cols-3 divide-x divide-slate-200 border border-slate-200 bg-white">
            {[
              { value: '15', label: 'Departments' },
              { value: '07', label: 'Academic' },
              { value: '08', label: 'Clinical' },
            ].map((stat) => (
              <div key={stat.label} className="px-4 py-5 sm:px-6">
                <div className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 tabular-nums">
                  {stat.value}
                </div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clean Underline Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 pb-10">
          <div className="flex items-center gap-6 sm:gap-8 border-b border-slate-200 w-full sm:w-auto">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative pb-3.5 text-sm font-semibold transition-colors whitespace-nowrap flex items-center gap-2 cursor-pointer ${
                    isActive ? 'text-slate-950' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`font-mono text-[11px] tabular-nums ${isActive ? 'text-emerald-700' : 'text-slate-400'}`}>
                    {tab.count}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="dept-tab-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 -bottom-px h-[2px] bg-emerald-700"
                    />
                  )}
                </button>
              )
            })}
          </div>

          <Link
            to="/academics/departments"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-950 transition-colors"
          >
            Full Department Directory
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Tabbed Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="space-y-16"
          >
            {/* Academic Band: Editorial Photo Anchor + Hairline Ledger */}
            {(activeTab === 'all' || activeTab === 'academic') && (
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
                  <div className="space-y-2">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                      Division I &mdash; 07 Units
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                      Academic &amp; Pre-Clinical
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed max-w-md">
                      Core BHMS teaching departments grounded in classical homoeopathic principles, anatomy, physiology, and laboratory training.
                    </p>
                  </div>

                  <figure className="overflow-hidden border border-slate-200 bg-white">
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={campusAerial}
                        alt="Sri Venkateswara Homoeopathy Medical College Campus"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <figcaption className="px-4 py-3 flex items-center justify-between gap-4 border-t border-slate-100">
                      <span className="text-xs font-medium text-slate-600">
                        SVHMCH Campus &middot; RVS Nagar, Chittoor
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-800">
                        BHMS
                      </span>
                    </figcaption>
                  </figure>
                </div>

                <div className="lg:col-span-7 border-b border-slate-200/90">
                  {academicDepartments.map((dept) => (
                    <AcademicRow key={dept.code} dept={dept} />
                  ))}
                </div>
              </div>
            )}

            {/* Clinical Band: Symmetrical Architectural 4×2 Hairline Grid */}
            {(activeTab === 'all' || activeTab === 'clinical') && (
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-2">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                      Division II &mdash; 08 Units
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                      Clinical &amp; Teaching Hospital
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 max-w-md sm:text-right leading-relaxed">
                    Active outpatient, inpatient, and diagnostic services supporting supervised clinical training and community care.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200">
                  {clinicalDepartments.map((dept) => (
                    <ClinicalCell key={dept.code} dept={dept} />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Grounded Editorial Footer Strip */}
        <div className="mt-16 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-sm text-slate-600 max-w-lg">
            Meet the faculty, professors, and medical officers leading each academic and clinical division.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/hospital/opd"
              className="px-5 py-3 text-sm font-semibold text-slate-800 border border-slate-300 bg-white hover:border-slate-900 hover:text-slate-950 transition-colors"
            >
              Hospital OPD Schedule
            </Link>
            <Link
              to="/faculty"
              className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-[#0F2F24] hover:bg-emerald-800 transition-colors"
            >
              <span>View All Faculty &amp; Staff</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
