import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  CheckCircle2, ExternalLink, Hourglass,
  ArrowLeft, ArrowRight, LayoutGrid
} from 'lucide-react'
import { disclosures } from './disclosures'

export const DetailGrid = ({ items }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-slate-200 bg-white">
    {items.map((item) => (
      <div
        key={item.label}
        className="p-7 border-r border-b border-slate-200 hover:bg-[#F4F7F5] transition-colors flex items-start gap-5"
      >
        {item.image ? (
          <div className="w-14 h-14 overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
            <img src={item.image} alt={item.value} className="w-full h-full object-cover object-top" />
          </div>
        ) : (
          <div className="w-11 h-11 bg-[#F4F7F5] border border-slate-200 text-emerald-800 flex items-center justify-center shrink-0">
            <item.icon size={19} strokeWidth={1.6} />
          </div>
        )}
        <div className="min-w-0">
          <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            {item.label}
          </span>
          <p className="mt-1.5 text-base font-semibold text-slate-950 leading-snug break-words">
            {item.value}
          </p>
        </div>
      </div>
    ))}
  </div>
)

export const BulletList = ({ items }) => (
  <ul className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-slate-200 bg-white">
    {items.map((item, idx) => (
      <li
        key={item}
        className="flex items-start gap-4 p-6 border-r border-b border-slate-200"
      >
        <span className="font-mono text-xs font-semibold text-emerald-800 shrink-0 pt-0.5 tabular-nums">
          {String(idx + 1).padStart(2, '0')}
        </span>
        <span className="text-sm text-slate-700 leading-relaxed flex-1">{item}</span>
        <CheckCircle2 size={15} className="text-emerald-700 shrink-0 mt-1" />
      </li>
    ))}
  </ul>
)

// Sections whose records are not yet published on the site. Better an honest
// placeholder than invented figures on a page the Commission may read.
export const AwaitingData = ({ children }) => (
  <div className="p-8 bg-white border border-dashed border-slate-300 flex items-start gap-5">
    <div className="w-11 h-11 bg-[#FAF9F6] text-slate-500 border border-slate-200 flex items-center justify-center shrink-0">
      <Hourglass size={20} strokeWidth={1.6} />
    </div>
    <div className="space-y-1.5">
      <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-slate-900">
        To Be Published
      </h3>
      <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">{children}</p>
    </div>
  </div>
)

export const ActionLink = ({ to, href, children }) =>
  to ? (
    <Link
      to={to}
      className="inline-flex items-center gap-2 px-5 py-3 bg-[#0F2F24] text-white text-xs font-semibold uppercase tracking-[0.12em] hover:bg-emerald-800 transition-colors"
    >
      <span>{children}</span>
      <ArrowRight size={14} />
    </Link>
  ) : (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-5 py-3 border border-slate-300 bg-white text-slate-900 text-xs font-semibold uppercase tracking-[0.12em] hover:border-[#0F2F24] hover:text-emerald-900 transition-colors"
    >
      <span>{children}</span>
      <ExternalLink size={14} />
    </a>
  )

export const Lead = ({ children }) => (
  <p className="text-base sm:text-lg text-slate-600 leading-[1.8] max-w-3xl mb-10">{children}</p>
)

export const SubHeading = ({ children, className = '' }) => (
  <h2 className={`text-xl sm:text-2xl font-bold tracking-tight text-slate-950 mb-5 flex items-center gap-3 ${className}`}>
    <span className="w-5 h-[2px] bg-emerald-700 shrink-0" />
    <span>{children}</span>
  </h2>
)

const number = (index) => String(index + 1).padStart(2, '0')

/*
 * Shared institutional frame for all 16 disclosure pages: deep-forest header
 * (keeping the white navbar legible), crisp alabaster body, and hairline
 * prev/all/next footer navigation.
 */
export const DisclosurePage = ({ slug, children }) => {
  const index = disclosures.findIndex((item) => item.slug === slug)
  const disclosure = disclosures[index]
  const prev = disclosures[index - 1]
  const next = disclosures[index + 1]
  const Icon = disclosure.icon

  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      {/* Deep Forest Institutional Header */}
      <header className="bg-[#0F2F24] text-white pt-36 lg:pt-44 pb-14 lg:pb-18 border-b border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/nch"
            className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-300 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft size={13} />
            <span>Back to NCH Module</span>
          </Link>

          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-9 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1.5px] bg-emerald-400" />
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-300">
                  <Icon size={13} />
                  Disclosure {number(index)} of {disclosures.length}
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.1]"
              >
                {disclosure.title}
              </motion.h1>
              <p className="text-base sm:text-lg text-emerald-100/80 max-w-3xl leading-relaxed">
                {disclosure.summary}
              </p>
            </div>

            <div className="lg:col-span-3 flex lg:justify-end">
              <div className="border border-white/15 bg-white/5 px-5 py-3.5 text-left lg:text-right">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300/80">
                  Section Index
                </span>
                <span className="block text-2xl font-bold tracking-tight tabular-nums">
                  {number(index)} / {disclosures.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Disclosure Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          {children}
        </motion.div>

        {/* Hairline Prev / Index / Next Navigation */}
        <nav
          aria-label="Disclosure navigation"
          className="mt-20 border border-slate-200 bg-white grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200"
        >
          {prev ? (
            <Link
              to={`/nch/${prev.slug}`}
              className="group p-6 lg:p-7 hover:bg-[#F4F7F5] transition-colors flex flex-col justify-between gap-2"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                <ArrowLeft size={12} />
                Previous &middot; {number(index - 1)}
              </span>
              <p className="text-sm font-bold text-slate-950 group-hover:text-emerald-900 transition-colors">
                {prev.title}
              </p>
            </Link>
          ) : (
            <div className="hidden md:block p-7 bg-[#FAF9F6]" />
          )}

          <Link
            to="/nch"
            className="group p-6 lg:p-7 hover:bg-[#F4F7F5] transition-colors flex flex-col items-center justify-center text-center gap-2"
          >
            <LayoutGrid size={18} strokeWidth={1.6} className="text-emerald-800" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-900 group-hover:text-emerald-900">
              All {disclosures.length} Disclosures
            </span>
          </Link>

          {next ? (
            <Link
              to={`/nch/${next.slug}`}
              className="group p-6 lg:p-7 hover:bg-[#F4F7F5] transition-colors flex flex-col justify-between gap-2 md:text-right"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 md:justify-end">
                <span>Next &middot; {number(index + 1)}</span>
                <ArrowRight size={12} />
              </span>
              <p className="text-sm font-bold text-slate-950 group-hover:text-emerald-900 transition-colors">
                {next.title}
              </p>
            </Link>
          ) : (
            <div className="hidden md:block p-7 bg-[#FAF9F6]" />
          )}
        </nav>
      </div>
    </div>
  )
}
