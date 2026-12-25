import React from 'react'
import { motion } from 'framer-motion'
import {
  Landmark, ShieldCheck, FlaskConical,
  GraduationCap, FileText, ExternalLink, Info
} from 'lucide-react'

const links = [
  {
    code: '01',
    title: 'Ministry of Ayush',
    subtitle: 'Government of India',
    description:
      'Apex body for the development of Ayurveda, Yoga & Naturopathy, Unani, Siddha and Homoeopathy systems of medicine in India.',
    href: 'https://main.ayush.gov.in',
    icon: Landmark,
  },
  {
    code: '02',
    title: 'National Commission for Homoeopathy',
    subtitle: 'NCH, New Delhi',
    description:
      'Regulatory body governing homoeopathic education and practice, including college recognition and registration standards.',
    href: 'https://nch.org.in',
    icon: ShieldCheck,
  },
  {
    code: '03',
    title: 'Central Council for Research in Homoeopathy',
    subtitle: 'CCRH, Ministry of Ayush',
    description:
      'Autonomous research organisation conducting clinical, drug and fundamental research in Homoeopathy across India.',
    href: 'https://ccrhindia.ayush.gov.in',
    icon: FlaskConical,
  },
  {
    code: '04',
    title: 'Dr. NTR University of Health Sciences',
    subtitle: 'Vijayawada, Andhra Pradesh',
    description:
      'Our affiliating university — admissions, academic calendar, examination schedules, results and university notifications.',
    href: 'https://drntr.uhsap.in',
    icon: GraduationCap,
  },
  {
    code: '05',
    title: 'AACCC UG Information Bulletin',
    subtitle: 'AYUSH Admissions Central Counselling Committee',
    description:
      'Official information bulletin for UG AYUSH counselling — eligibility, seat matrix, counselling schedule and admission guidelines.',
    href: 'https://aaccc.gov.in/information-bulletin-ug/',
    icon: FileText,
  },
]

const Links = () => {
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
                  Useful Links
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]"
              >
                Government &amp; <span className="text-emerald-300">Official Links</span>
              </motion.h1>
              <p className="text-base sm:text-lg text-emerald-100/80 max-w-2xl leading-relaxed">
                Direct access to the ministries, statutory councils, research bodies, and affiliating university that regulate and support homoeopathic education in India.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="border border-white/15 bg-white/5 px-5 py-4 text-left lg:text-right">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300/80">
                  Official Directory
                </span>
                <span className="block text-2xl font-bold tracking-tight tabular-nums">
                  {String(links.length).padStart(2, '0')} Portals
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-12">
        {/* Clean Full-Width Architectural Directory Ledger (Zero Orphan Cards!) */}
        <section className="border border-slate-200 bg-white divide-y divide-slate-200">
          {links.map((link) => {
            const Icon = link.icon
            const displayUrl = link.href.replace(/^https?:\/\//, '').replace(/\/$/, '')
            return (
              <a
                key={link.code}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-7 lg:p-8 hover:bg-[#F4F7F5] transition-colors duration-200"
              >
                <span className="hidden lg:block absolute inset-y-0 left-0 w-[3px] bg-emerald-700 scale-y-0 origin-top group-hover:scale-y-100 transition-transform duration-300" />

                <div className="lg:col-span-5 flex items-start gap-5">
                  <span className="font-mono text-xs font-semibold text-emerald-800 pt-1 shrink-0 tabular-nums">
                    {link.code}
                  </span>
                  <div className="w-11 h-11 bg-[#F4F7F5] border border-slate-200 text-emerald-800 flex items-center justify-center shrink-0 group-hover:bg-[#0F2F24] group-hover:text-white transition-colors">
                    <Icon size={19} strokeWidth={1.6} />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-lg font-bold tracking-tight text-slate-950 group-hover:text-emerald-900 transition-colors leading-snug">
                      {link.title}
                    </h2>
                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400 mt-1">
                      {link.subtitle}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {link.description}
                  </p>
                </div>

                <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-end justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-800 group-hover:text-emerald-950 whitespace-nowrap">
                    <span>Visit Site</span>
                    <ExternalLink size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                  <span className="font-mono text-[10px] text-slate-400 truncate max-w-[180px]">
                    {displayUrl}
                  </span>
                </div>
              </a>
            )
          })}
        </section>

        {/* Subtle External Disclaimer Bar */}
        <div className="border border-slate-200 bg-white px-6 py-4 flex items-start gap-3">
          <Info size={16} strokeWidth={1.7} className="text-emerald-800 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-500 leading-relaxed">
            These links open external official government and university websites in a new tab. SVHMCH is not responsible for the content of external sites.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Links
