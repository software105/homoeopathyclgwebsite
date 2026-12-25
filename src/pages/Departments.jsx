import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  Microscope, Activity, FlaskConical, BookOpen,
  Users, Stethoscope, Baby, Scissors,
  HeartPulse, Syringe, Building2,
  BookMarked, ClipboardList, Flower2
} from 'lucide-react'
import pharmacyImg from '../assets/Gemini_Generated_Image_7po7oy7po7oy7po7.png'
import anatomyImg from '../assets/WhatsApp Image 2026-09-08 at 10.28.49 PM.jpeg'
import physiologyImg from '../assets/Human physiology & Biochemistry.jpeg'
import yogaImg from '../assets/WhatsApp Image 2026-09-08 at 10.41.55 PM.jpeg'
import medicineImg from '../assets/WhatsApp Image 2026-09-08 at 10.40.35 PM.jpeg'
import diagnosticsImg from '../assets/Diagnostics.jpeg'
import radiologyImg from '../assets/WhatsApp Image 2026-09-08 at 10.50.52 PM.jpeg'
import surgeryImg from '../assets/WhatsApp Image 2026-09-08 at 10.37.17 PM.jpeg'
import obgImg from '../assets/WhatsApp Image 2026-09-08 at 10.34.20 PM.jpeg'
import homoeopathyImg from '../assets/homoeopathy-system-of-medicine-healthcare-system.webp'
import nursingImg from '../assets/Nursing.jpeg'
import physiotherapyImg from '../assets/hispanic-physiotherapist-assisting-patient-in-clinic.webp'
import repertoryImg from '../assets/0e73aa92-e4e6-4756-988b-ec24389ca9ab.jpeg'
import organonImg from '../assets/WhatsApp Image 2026-09-08 at 10.25.19 PM.jpeg'
import materiaMedicaImg from '../assets/WhatsApp Image 2026-09-08 at 10.19.59 PM.jpeg'

const academicDepartments = [
  {
    code: '01',
    title: 'Homoeopathic Materia Medica',
    desc: 'Comparative study of homoeopathic drugs, their sources, provings and clinical applications.',
    icon: BookMarked,
    image: materiaMedicaImg,
    focus: 'Drug Study & Provings',
  },
  {
    code: '02',
    title: 'Organon of Medicine, Homoeopathic Philosophy & Psychology',
    desc: 'The foundational philosophy of classical homoeopathic medicine and its therapeutic application.',
    icon: BookOpen,
    image: organonImg,
    focus: 'Classical Philosophy',
  },
  {
    code: '03',
    title: 'Homoeopathic Pharmacy',
    desc: 'Homoeopathic drug preparation and pharmacology across dedicated laboratory and research wings.',
    icon: FlaskConical,
    image: pharmacyImg,
    focus: 'Preparation & Lab',
  },
  {
    code: '04',
    title: 'Homoeopathic Repertory and Case Taking',
    desc: 'Systematic case taking, symptom analysis and repertorisation for accurate remedy selection.',
    icon: ClipboardList,
    image: repertoryImg,
    focus: 'Clinical Analysis',
  },
  {
    code: '05',
    title: 'Human Anatomy',
    desc: 'Detailed study of human structure supported by dedicated labs and cadaveric dissection.',
    icon: Microscope,
    image: anatomyImg,
    focus: 'Dissection & Labs',
  },
  {
    code: '06',
    title: 'Human Physiology & Bio-Chemistry',
    desc: 'Deep understanding of human body functions through structured teaching and laboratory practice.',
    icon: Activity,
    image: physiologyImg,
    focus: 'Systems & Diagnostics',
  },
  {
    code: '07',
    title: 'Yoga for Health Promotion',
    desc: 'Yogic practices and lifestyle guidance to promote preventive health and student wellbeing.',
    icon: Flower2,
    image: yogaImg,
    focus: 'Preventive Wellness',
  },
]

const clinicalDepartments = [
  {
    code: '01',
    title: 'Homoeopathy',
    desc: 'Classical & clinical homoeopathic consultations by experienced medical officers.',
    icon: HeartPulse,
    image: homoeopathyImg,
  },
  {
    code: '02',
    title: 'Practice of Medicine',
    desc: 'Comprehensive primary care with an integrative and holistic approach.',
    icon: Stethoscope,
    image: medicineImg,
  },
  {
    code: '03',
    title: 'OBG',
    desc: 'Obstetrics & Gynaecology care with dedicated specialists and mother-safe protocols.',
    icon: Baby,
    image: obgImg,
  },
  {
    code: '04',
    title: 'Surgery',
    desc: 'General and OT surgical services with experienced surgeons and nursing support.',
    icon: Scissors,
    image: surgeryImg,
  },
  {
    code: '05',
    title: 'Diagnostics',
    desc: 'Pathology, biochemistry and laboratory services for accurate investigations.',
    icon: Syringe,
    image: diagnosticsImg,
  },
  {
    code: '06',
    title: 'Nursing',
    desc: 'Compassionate inpatient nursing care delivered by a multi-level nursing team.',
    icon: Users,
    image: nursingImg,
  },
  {
    code: '07',
    title: 'Physiotherapy',
    desc: 'Rehabilitation and movement therapy supporting patient recovery and wellness.',
    icon: Activity,
    image: physiotherapyImg,
  },
  {
    code: '08',
    title: 'Radiology',
    desc: 'X-ray and imaging services supporting diagnosis across clinical departments.',
    icon: Building2,
    image: radiologyImg,
  },
]

const tabs = [
  { id: 'Academic', label: 'College Departments', count: '07' },
  { id: 'Clinical', label: 'Hospital Departments', count: '08' },
  { id: 'All', label: 'All Divisions', count: '15' },
]

const DeptCard = ({ dept, aspectClass = 'aspect-[16/10]' }) => {
  const Icon = dept.icon
  return (
    <article className="group flex flex-col bg-white border-r border-b border-slate-200 overflow-hidden transition-colors duration-300 hover:bg-[#F4F7F5]">
      <div className={`relative ${aspectClass} overflow-hidden bg-slate-100`}>
        <img
          src={dept.image}
          alt={dept.title}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500 ease-out"
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#0F2F24]/90 backdrop-blur-sm text-white font-mono text-[10px] font-semibold tracking-wider">
          {dept.code}
        </span>
      </div>

      <div className="relative flex-1 flex flex-col p-6">
        <span className="absolute inset-x-0 top-0 h-[2px] bg-emerald-700 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-800">
            {dept.focus || 'Clinical Unit'}
          </span>
          <Icon size={16} strokeWidth={1.6} className="text-slate-400 group-hover:text-emerald-700 transition-colors shrink-0" />
        </div>
        <h3 className="text-lg font-semibold tracking-tight text-slate-950 leading-snug group-hover:text-emerald-900 transition-colors">
          {dept.title}
        </h3>
        <p className="mt-2.5 text-sm text-slate-500 leading-relaxed">
          {dept.desc}
        </p>
      </div>
    </article>
  )
}

const Departments = () => {
  const [activeTab, setActiveTab] = useState('Academic')
  const [featuredAcademic, ...remainingAcademic] = academicDepartments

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
                  Academic &amp; Clinical Infrastructure
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]"
              >
                Our Departments
              </motion.h1>
              <p className="text-base sm:text-lg text-emerald-100/80 max-w-2xl leading-relaxed">
                Explore our state-of-the-art facilities dedicated to advanced homoeopathic education and comprehensive patient care.
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-3 divide-x divide-white/15 border border-white/15 bg-white/5 backdrop-blur-sm">
              {[
                { value: '15', label: 'Total' },
                { value: '07', label: 'College' },
                { value: '08', label: 'Hospital' },
              ].map((stat) => (
                <div key={stat.label} className="px-4 py-4 sm:px-5">
                  <div className="text-2xl sm:text-3xl font-bold tracking-tight tabular-nums">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-200/75">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        {/* Clean Underline Tab Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12 border-b border-slate-200">
          <div className="flex items-center gap-6 sm:gap-9 overflow-x-auto">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative pb-4 text-sm font-semibold whitespace-nowrap flex items-center gap-2 transition-colors cursor-pointer ${
                    isActive ? 'text-slate-950' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`font-mono text-[11px] tabular-nums ${isActive ? 'text-emerald-700' : 'text-slate-400'}`}>
                    {tab.count}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="departments-page-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 -bottom-px h-[2px] bg-emerald-700"
                    />
                  )}
                </button>
              )
            })}
          </div>

          <Link
            to="/faculty"
            className="hidden sm:inline-flex items-center gap-1.5 pb-4 text-sm font-semibold text-emerald-800 hover:text-emerald-950 transition-colors"
          >
            Faculty Directory
            <ArrowRight size={14} />
          </Link>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="space-y-16"
          >
            {/* Academic Division: 1 Featured Row + 3×2 Balanced Grid (Zero Orphans!) */}
            {(activeTab === 'Academic' || activeTab === 'All') && (
              <section className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                      Division I &mdash; 07 Units
                    </p>
                    <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                      College &amp; Pre-Clinical Departments
                    </h2>
                  </div>
                  <p className="text-sm text-slate-500 max-w-md sm:text-right">
                    Core BHMS academic wings equipped for lectures, museums, dissection, and pharmacy practice.
                  </p>
                </div>

                {/* Featured Lead Department (01) */}
                <article className="group grid lg:grid-cols-12 border border-slate-200 bg-white overflow-hidden">
                  <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[320px] overflow-hidden bg-slate-100">
                    <img
                      src={featuredAcademic.image}
                      alt={featuredAcademic.title}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 bg-[#0F2F24]/90 backdrop-blur-sm text-white font-mono text-[11px] font-semibold tracking-wider">
                      {featuredAcademic.code} &middot; Featured Department
                    </span>
                  </div>
                  <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-emerald-800">
                        <featuredAcademic.icon size={18} strokeWidth={1.7} />
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]">
                          {featuredAcademic.focus}
                        </span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 leading-tight">
                        {featuredAcademic.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {featuredAcademic.desc}
                      </p>
                    </div>
                    <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <span>BHMS Curriculum</span>
                      <span className="text-emerald-800">Academic Wing</span>
                    </div>
                  </div>
                </article>

                {/* Symmetrical 3×2 Hairline Grid (02–07) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200">
                  {remainingAcademic.map((dept) => (
                    <DeptCard key={dept.code} dept={dept} aspectClass="aspect-[16/10]" />
                  ))}
                </div>
              </section>
            )}

            {/* Clinical Division: Symmetrical 4×2 Architectural Grid (Zero Orphans!) */}
            {(activeTab === 'Clinical' || activeTab === 'All') && (
              <section className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                      Division II &mdash; 08 Units
                    </p>
                    <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                      Hospital &amp; Clinical Departments
                    </h2>
                  </div>
                  <p className="text-sm text-slate-500 max-w-md sm:text-right">
                    Active clinical wings delivering outpatient consultations, inpatient wards, surgery, and diagnostic services.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200">
                  {clinicalDepartments.map((dept) => (
                    <DeptCard key={dept.code} dept={dept} aspectClass="aspect-[4/3]" />
                  ))}
                </div>
              </section>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Grounded Footer Action Strip */}
        <div className="mt-16 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-sm text-slate-600 max-w-lg">
            Looking for outpatient consultation hours or the teaching faculty leading these divisions?
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/hospital/opd"
              className="px-5 py-3 text-sm font-semibold text-slate-800 border border-slate-300 bg-white hover:border-slate-900 hover:text-slate-950 transition-colors"
            >
              OPD Services
            </Link>
            <Link
              to="/faculty"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F2F24] hover:bg-emerald-800 transition-colors"
            >
              <span>View Faculty &amp; Staff</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Departments
