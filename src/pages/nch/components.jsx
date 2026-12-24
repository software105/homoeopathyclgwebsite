import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle2, ExternalLink, Hourglass, ArrowLeft, ArrowRight, LayoutGrid } from 'lucide-react'
import { disclosures } from './disclosures'

export const DetailGrid = ({ items }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    {items.map((item) => (
      <div
        key={item.label}
        className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl transition-shadow flex items-start gap-5"
      >
        {item.image ? (
          <div className="w-12 h-12 rounded-2xl overflow-hidden ring-2 ring-primary-100 shrink-0">
            <img src={item.image} alt={item.value} className="w-full h-full object-cover object-top" />
          </div>
        ) : (
          <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center shrink-0">
            <item.icon size={22} />
          </div>
        )}
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{item.label}</span>
          <p className="mt-1 text-lg font-bold text-slate-900 leading-snug">{item.value}</p>
        </div>
      </div>
    ))}
  </div>
)

export const BulletList = ({ items }) => (
  <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
    {items.map((item) => (
      <li
        key={item}
        className="flex items-start gap-4 p-6 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl transition-shadow"
      >
        <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-1" />
        <span className="text-slate-600 font-medium font-outfit leading-relaxed">{item}</span>
      </li>
    ))}
  </ul>
)

// Sections whose records are not yet published on the site. Better an honest
// placeholder than invented figures on a page the Commission may read.
export const AwaitingData = ({ children }) => (
  <div className="p-10 bg-slate-50 border border-dashed border-slate-200 rounded-[2rem] flex items-start gap-6">
    <div className="w-14 h-14 bg-white text-slate-400 rounded-2xl flex items-center justify-center shrink-0 border border-slate-100">
      <Hourglass size={24} />
    </div>
    <div className="space-y-2">
      <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">To Be Published</h3>
      <p className="text-slate-500 font-medium font-outfit leading-relaxed max-w-2xl">{children}</p>
    </div>
  </div>
)

export const ActionLink = ({ to, href, children }) =>
  to ? (
    <Link
      to={to}
      className="inline-flex items-center gap-2 text-primary-600 font-black text-xs uppercase tracking-widest hover:underline"
    >
      {children}
      <CheckCircle2 size={14} />
    </Link>
  ) : (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-primary-600 font-black text-xs uppercase tracking-widest hover:underline"
    >
      {children}
      <ExternalLink size={14} />
    </a>
  )

export const Lead = ({ children }) => (
  <p className="text-lg text-slate-500 font-medium font-outfit leading-relaxed max-w-3xl mb-8">{children}</p>
)

export const SubHeading = ({ children, className = '' }) => (
  <h2 className={`text-xl font-black text-slate-900 uppercase tracking-tight mb-6 ${className}`}>{children}</h2>
)

const number = (index) => String(index + 1).padStart(2, '0')

/*
 * Shared frame for each of the sixteen disclosure pages: numbered header plus
 * the prev/next footer that walks the visitor through the module in order.
 */
export const DisclosurePage = ({ slug, children }) => {
  const index = disclosures.findIndex((item) => item.slug === slug)
  const disclosure = disclosures[index]
  const prev = disclosures[index - 1]
  const next = disclosures[index + 1]
  const Icon = disclosure.icon

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="section-container">
        <Link
          to="/nch"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-primary-600 font-black text-xs uppercase tracking-widest transition-colors"
        >
          <ArrowLeft size={14} />
          NCH Module
        </Link>

        <div className="max-w-4xl mt-8 mb-16 space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-100/50 text-primary-700 rounded-full font-black text-xs uppercase tracking-widest border border-primary-200"
          >
            <Icon size={14} />
            Disclosure {number(index)} of {disclosures.length}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-slate-900 leading-tight uppercase tracking-tighter"
          >
            {disclosure.title}
          </motion.h1>
          <p className="text-xl text-slate-500 font-medium leading-relaxed font-outfit max-w-3xl">
            {disclosure.summary}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
        >
          {children}
        </motion.div>

        <div className="mt-24 pt-10 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-5">
          {prev ? (
            <Link
              to={`/nch/${prev.slug}`}
              className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group"
            >
              <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
                <ArrowLeft size={12} />
                Disclosure {number(index - 1)}
              </span>
              <p className="mt-2 font-black text-slate-900 uppercase tracking-tight group-hover:text-primary-600 transition-colors">
                {prev.title}
              </p>
            </Link>
          ) : (
            <div className="hidden md:block" />
          )}

          <Link
            to="/nch"
            className="p-6 bg-slate-50 border border-slate-100 rounded-3xl flex flex-col items-center justify-center text-center hover:bg-primary-50 transition-colors group"
          >
            <LayoutGrid size={18} className="text-slate-400 group-hover:text-primary-600 transition-colors" />
            <p className="mt-2 font-black text-slate-900 uppercase tracking-tight text-sm group-hover:text-primary-600 transition-colors">
              All Disclosures
            </p>
          </Link>

          {next && (
            <Link
              to={`/nch/${next.slug}`}
              className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group md:text-right"
            >
              <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 md:flex-row-reverse">
                <ArrowRight size={12} />
                Disclosure {number(index + 1)}
              </span>
              <p className="mt-2 font-black text-slate-900 uppercase tracking-tight group-hover:text-primary-600 transition-colors">
                {next.title}
              </p>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
