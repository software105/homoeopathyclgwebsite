import React from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShieldCheck, ExternalLink, ArrowRight } from 'lucide-react'
import { disclosures } from './disclosures'

const NCHModule = () => {
  // Old links pointed at /nch#<section>. Those ids are now pages of their own,
  // so send anyone arriving with a legacy hash to the matching page.
  const { hash } = useLocation()
  const legacy = hash && disclosures.find((item) => item.slug === hash.replace('#', ''))
  if (legacy) return <Navigate to={`/nch/${legacy.slug}`} replace />

  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      {/* Deep Forest Institutional Header */}
      <header className="bg-[#0F2F24] text-white pt-36 lg:pt-44 pb-16 lg:pb-20 border-b border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1.5px] bg-emerald-400" />
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-300">
                  <ShieldCheck size={13} />
                  Regulatory Disclosure
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]"
              >
                <span className="text-emerald-300">NCH</span> Module
              </motion.h1>
              <p className="text-base sm:text-lg text-emerald-100/80 max-w-2xl leading-relaxed">
                Mandatory disclosures of Sri Venkateswara Homoeopathy Medical College &amp; Hospital as required by the National Commission for Homoeopathy &mdash; permission, affiliation, courses, faculty, infrastructure, hospital, committees, and compliance records.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-end justify-end gap-3">
              <div className="border border-white/15 bg-white/5 px-5 py-3.5 text-left lg:text-right">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300/80">
                  Total Sections
                </span>
                <span className="block text-2xl font-bold tracking-tight tabular-nums">
                  {disclosures.length} Disclosures
                </span>
              </div>
              <a
                href="https://nch.org.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-[#0F2F24] text-sm font-semibold hover:bg-emerald-50 transition-colors"
              >
                <span>Visit nch.org.in</span>
                <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Symmetrical Hairline Directory Grid of All Disclosures */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
              Mandatory Index &mdash; {disclosures.length} Sections
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              Statutory Disclosure Directory
            </h2>
          </div>
          <p className="text-sm text-slate-500 max-w-md sm:text-right">
            Select any section below to view its records, certificates, and official PDF documents.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200 bg-white">
          {disclosures.map((item, index) => {
            const Icon = item.icon
            const num = String(index + 1).padStart(2, '0')
            return (
              <Link
                key={item.slug}
                to={`/nch/${item.slug}`}
                className="group relative p-7 border-r border-b border-slate-200 hover:bg-[#F4F7F5] transition-colors duration-200 flex flex-col justify-between gap-6"
              >
                <span className="absolute inset-x-0 top-0 h-[2px] bg-emerald-700 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-emerald-800 tabular-nums">
                      {num}
                    </span>
                    <Icon size={18} strokeWidth={1.6} className="text-slate-400 group-hover:text-emerald-700 transition-colors" />
                  </div>
                  <h3 className="text-base font-bold tracking-tight text-slate-950 leading-snug group-hover:text-emerald-900 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400 group-hover:text-emerald-800 transition-colors">
                  <span>View Section</span>
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default NCHModule
