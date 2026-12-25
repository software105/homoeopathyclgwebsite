import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, ShieldCheck, GraduationCap,
  Building2, Eye, Target, CheckCircle2
} from 'lucide-react'
import campusAerialImg from '../assets/campus-aerial.jpg'

const stats = [
  { value: 'BHMS', label: 'Programme Offered' },
  { value: '100', label: 'Annual Seat Intake' },
  { value: '15', label: 'Active Departments' },
  { value: 'NCH', label: 'Approved · AY 2026–27' },
]

const values = [
  {
    code: '01',
    title: 'Academic Integrity',
    icon: GraduationCap,
    desc: 'Highest standards of ethics, discipline, and transparency in teaching and examinations.',
  },
  {
    code: '02',
    title: 'Research Prowess',
    icon: Building2,
    desc: 'Continuously strengthening evidence-based practice and clinical drug validation.',
  },
  {
    code: '03',
    title: 'Patient Centricity',
    icon: ShieldCheck,
    desc: 'Treating the individual as a whole — uniting classical philosophy with attentive care.',
  },
]

const CollegeAbout = () => {
  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      {/* Deep Forest Institutional Header */}
      <header className="bg-[#0F2F24] text-white pt-36 lg:pt-44 pb-16 lg:pb-20 border-b border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1.5px] bg-emerald-400" />
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-300">
                  Institutional Profile
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]"
              >
                About <span className="text-emerald-300">College</span>
              </motion.h1>
              <p className="text-base sm:text-lg text-emerald-100/80 max-w-xl leading-relaxed">
                Founded with the vision of merging the classical wisdom of homoeopathy with modern medical infrastructure, Sri Venkateswara Homoeopathy Medical College &amp; Hospital stands committed to clinical and academic excellence.
              </p>

              <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-6">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300/80">
                    Affiliation
                  </span>
                  <span className="text-sm font-semibold text-white">Dr. NTR UHS, Vijayawada</span>
                </div>
                <span className="h-7 w-px bg-white/15" />
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300/80">
                    Location
                  </span>
                  <span className="text-sm font-semibold text-white">RVS Nagar, Chittoor</span>
                </div>
              </div>
            </div>

            {/* Framed Campus Aerial Photo */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <figure className="border border-white/15 bg-white p-2 shadow-2xl shadow-black/25">
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={campusAerialImg}
                    alt="Aerial view of Sri Venkateswara Homoeopathy Medical College & Hospital campus"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <figcaption className="px-4 py-3 flex items-center justify-between gap-4 border-t border-slate-100">
                  <span className="text-xs font-semibold text-slate-800">
                    SVHMCH Campus &middot; RVS Nagar, Tirupati Road
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-800 shrink-0">
                    Andhra Pradesh
                  </span>
                </figcaption>
              </figure>
            </motion.div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-20">
        {/* Institutional Figures Ledger */}
        <section className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 bg-white divide-y lg:divide-y-0 divide-x divide-slate-200">
          {stats.map((item) => (
            <div key={item.label} className="px-6 py-7 lg:px-8">
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 tabular-nums">
                {item.value}
              </div>
              <div className="mt-1.5 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                {item.label}
              </div>
            </div>
          ))}
        </section>

        {/* Vision & Mission — Clean Architectural Split */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Purpose &amp; Direction
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Vision &amp; Mission
              </h2>
            </div>
            <p className="text-sm text-slate-500 max-w-md sm:text-right">
              Guiding our academic programmes, clinical training, and community healthcare outreach.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border border-slate-200 bg-white divide-y md:divide-y-0 md:divide-x divide-slate-200">
            <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-emerald-800 tabular-nums">
                    01
                  </span>
                  <Eye size={20} strokeWidth={1.6} className="text-emerald-800" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                  Our Vision
                </h3>
                <p className="text-base text-slate-600 leading-[1.8]">
                  To be a global leader in Homoeopathic medical education, setting benchmarks in research-driven natural healthcare and fostering a compassionate community of physicians who heal the world holistically.
                </p>
              </div>
              <div className="pt-5 border-t border-slate-100 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                Global Benchmark &middot; Holistic Care
              </div>
            </div>

            <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-emerald-800 tabular-nums">
                    02
                  </span>
                  <Target size={20} strokeWidth={1.6} className="text-emerald-800" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                  Our Mission
                </h3>
                <p className="text-base text-slate-600 leading-[1.8]">
                  <strong className="text-slate-900 font-semibold">The Divine Mission</strong> &mdash; Our mission is to provide rigorous clinical training, state-of-the-art laboratory infrastructure, and research opportunities that empower our students to master the art and science of Homoeopathy.
                </p>
              </div>
              <div className="pt-5 border-t border-slate-100 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                Clinical Training &middot; Research Excellence
              </div>
            </div>
          </div>
        </section>

        {/* Core Values — Symmetrical 3-Column Hairline Grid */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Guiding Principles
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Core Values
              </h2>
            </div>
            <p className="text-sm text-slate-500 max-w-md sm:text-right">
              The foundations of our academic, clinical, and institutional excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-slate-200">
            {values.map((value) => {
              const Icon = value.icon
              return (
                <div
                  key={value.code}
                  className="group relative p-8 lg:p-9 bg-white border-r border-b border-slate-200 hover:bg-[#F4F7F5] transition-colors duration-300 flex flex-col justify-between gap-8"
                >
                  <span className="absolute inset-x-0 top-0 h-[2px] bg-emerald-700 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-emerald-800 tabular-nums">
                        {value.code}
                      </span>
                      <Icon size={20} strokeWidth={1.6} className="text-slate-400 group-hover:text-emerald-700 transition-colors" />
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight text-slate-950">
                      {value.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {value.desc}
                    </p>
                  </div>
                  <div className="pt-5 border-t border-slate-100 flex items-center gap-2 text-emerald-800 text-xs font-semibold uppercase tracking-wider">
                    <CheckCircle2 size={14} />
                    Established Value
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Grounded Footer Navigation Strip */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-sm text-slate-600 max-w-lg">
            Explore our BHMS curriculum, active teaching departments, and official statutory approvals.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/college/courses"
              className="px-5 py-3 text-sm font-semibold text-slate-800 border border-slate-300 bg-white hover:border-slate-900 hover:text-slate-950 transition-colors"
            >
              Courses &ndash; BHMS
            </Link>
            <Link
              to="/academics/departments"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F2F24] hover:bg-emerald-800 transition-colors"
            >
              <span>Our Departments</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CollegeAbout
