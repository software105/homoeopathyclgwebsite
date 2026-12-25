import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, ShieldCheck, Landmark, FileText,
  Download, ExternalLink, GraduationCap
} from 'lucide-react'

const affiliationPdf = '/University Affiliation.pdf'

const highlights = [
  {
    code: '01',
    label: 'Affiliating University',
    value: 'Dr. NTR University of Health Sciences, Vijayawada',
    icon: Landmark,
  },
  {
    code: '02',
    label: 'Regulatory Body',
    value: 'National Commission for Homoeopathy (NCH), New Delhi',
    icon: ShieldCheck,
  },
  {
    code: '03',
    label: 'Permitted Programme',
    value: 'UG — BHMS (100 Seats, AY 2026–27)',
    icon: GraduationCap,
  },
]

const Affiliation = () => {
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
                  Compliance &amp; Recognition
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]"
              >
                Official <span className="text-emerald-300">Affiliation</span>
              </motion.h1>
              <p className="text-base sm:text-lg text-emerald-100/80 max-w-2xl leading-relaxed">
                Sri Venkateswara Homoeopathy Medical College &amp; Hospital operates in compliance with the regulatory norms of the Government of India and statutory medical education councils.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-end justify-end gap-3">
              <a
                href={affiliationPdf}
                download="SVHMCH_Affiliation.pdf"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-white text-[#0F2F24] hover:bg-emerald-50 transition-colors"
              >
                <Download size={16} />
                <span>Download PDF</span>
              </a>
              <a
                href={affiliationPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold border border-white/25 text-white hover:bg-white/10 transition-colors"
              >
                <ExternalLink size={16} />
                <span>Open in New Tab</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-16">
        {/* Statutory Summary Ledger */}
        <section className="grid grid-cols-1 md:grid-cols-3 border border-slate-200 bg-white divide-y md:divide-y-0 md:divide-x divide-slate-200">
          {highlights.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.code} className="p-7 lg:p-8 flex flex-col justify-between gap-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-emerald-800 tabular-nums">
                    {item.code}
                  </span>
                  <Icon size={18} strokeWidth={1.6} className="text-slate-400" />
                </div>
                <div>
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    {item.label}
                  </span>
                  <p className="mt-1.5 text-base font-semibold tracking-tight text-slate-950 leading-snug">
                    {item.value}
                  </p>
                </div>
              </div>
            )
          })}
        </section>

        {/* Official Document Viewer */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Statutory Record
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                University Affiliation Order
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              Preview the official document below or download a copy for reference.
            </p>
          </div>

          <div className="border border-slate-200 bg-white overflow-hidden">
            {/* Clean Institutional Document Toolbar (replaces macOS dots) */}
            <div className="px-5 py-3.5 bg-[#F4F7F5] border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText size={16} strokeWidth={1.7} className="text-emerald-800 shrink-0" />
                <span className="font-mono text-xs font-semibold text-slate-700 truncate">
                  University Affiliation.pdf
                </span>
              </div>
              <div className="flex items-center gap-4">
                <a
                  href={affiliationPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600 hover:text-emerald-800 transition-colors"
                >
                  <ExternalLink size={14} />
                  <span className="hidden sm:inline">Open</span>
                </a>
                <a
                  href={affiliationPdf}
                  download="SVHMCH_Affiliation.pdf"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-800 hover:text-emerald-950 transition-colors"
                >
                  <Download size={14} />
                  <span className="hidden sm:inline">Download</span>
                </a>
              </div>
            </div>

            {/* Desktop Embedded PDF Viewer */}
            <div className="hidden md:block w-full h-[820px] bg-slate-50">
              <object
                data={affiliationPdf}
                type="application/pdf"
                className="w-full h-full"
              >
                <div className="flex flex-col items-center justify-center h-full space-y-5 p-8 text-center">
                  <ShieldCheck size={40} strokeWidth={1.5} className="text-emerald-700" />
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-semibold text-slate-950">Preview Unavailable</h3>
                    <p className="text-sm text-slate-500 max-w-md">
                      Your browser does not support inline PDF previews. Open or download the document below.
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <a
                      href={affiliationPdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F2F24] hover:bg-emerald-800 transition-colors"
                    >
                      <ExternalLink size={15} />
                      Open PDF
                    </a>
                    <a
                      href={affiliationPdf}
                      download="SVHMCH_Affiliation.pdf"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 border border-slate-300 bg-white hover:border-slate-900 transition-colors"
                    >
                      <Download size={15} />
                      Download
                    </a>
                  </div>
                </div>
              </object>
            </div>

            {/* Mobile Fallback */}
            <div className="md:hidden p-8 text-center space-y-5 bg-white">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-[#F4F7F5] border border-slate-200 text-emerald-800">
                <ShieldCheck size={24} strokeWidth={1.6} />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold tracking-tight text-slate-950">
                  University Affiliation
                </h3>
                <p className="text-sm text-slate-500 max-w-xs mx-auto leading-relaxed">
                  Mobile browsers do not display inline PDF previews. View or download the official document below.
                </p>
              </div>
              <div className="flex flex-col gap-3 max-w-xs mx-auto">
                <a
                  href={affiliationPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F2F24] hover:bg-emerald-800 transition-colors"
                >
                  <ExternalLink size={15} />
                  View PDF
                </a>
                <a
                  href={affiliationPdf}
                  download="SVHMCH_Affiliation.pdf"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 border border-slate-300 bg-white hover:border-slate-900 transition-colors"
                >
                  <Download size={15} />
                  Download Document
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Footer Navigation Strip */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-sm text-slate-600 max-w-lg">
            Review additional statutory disclosures, NCH permission letters, and institutional records.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/nch/permission"
              className="px-5 py-3 text-sm font-semibold text-slate-800 border border-slate-300 bg-white hover:border-slate-900 hover:text-slate-950 transition-colors"
            >
              NCH Letter of Permission
            </Link>
            <Link
              to="/nch"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F2F24] hover:bg-emerald-800 transition-colors"
            >
              <span>All NCH Disclosures</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Affiliation
