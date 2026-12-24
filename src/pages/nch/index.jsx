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
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="section-container">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-24 space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-100/50 text-primary-700 rounded-full font-black text-xs uppercase tracking-widest border border-primary-200"
          >
            <ShieldCheck size={14} />
            Regulatory Disclosure
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-slate-900 leading-tight uppercase tracking-tighter"
          >
            <span className="text-primary-600">NCH</span> Module
          </motion.h1>
          <p className="text-xl text-slate-500 font-medium max-w-3xl mx-auto leading-relaxed font-outfit">
            Mandatory disclosures of Sri Venkateswara Homoeopathy Medical College &amp; Hospital as required
            by the National Commission for Homoeopathy — permission and recognition, affiliation, courses,
            faculty, infrastructure, hospital, committees and compliance records. Each disclosure is
            published on its own page below.
          </p>
          <a
            href="https://nch.org.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary-600 font-black text-xs uppercase tracking-widest hover:underline"
          >
            Visit nch.org.in
            <ExternalLink size={14} />
          </a>
        </div>

        {/* Short contents — one bullet per disclosure, each linking to its page */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-10">
            NCH Module <span className="text-slate-300">–</span> Short Contents
          </h2>
          <ul className="space-y-5">
            {disclosures.map((item, index) => (
              <motion.li
                key={item.slug}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: Math.min(index, 6) * 0.03 }}
                className="flex items-start gap-4"
              >
                <span className="mt-3 w-1.5 h-1.5 rounded-full bg-slate-900 shrink-0" />
                <Link
                  to={`/nch/${item.slug}`}
                  className="group inline-flex items-center gap-2 text-xl md:text-2xl font-bold text-slate-900 leading-snug hover:text-primary-600 transition-colors"
                >
                  {item.title}
                  <ArrowRight
                    size={18}
                    className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary-600"
                  />
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default NCHModule
