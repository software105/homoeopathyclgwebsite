import React from 'react'
import { motion } from 'framer-motion'
import { FileText, ExternalLink, Download, ScrollText } from 'lucide-react'
import noticeImage from '../assets/WhatsApp Image 2026-09-01 at 1.50.43 PM.jpeg'
import noticePdf from '../assets/20260901617980502.pdf'

const OfficialNotices = () => {
  return (
    <section id="official-notices" className="relative py-16 overflow-hidden bg-gradient-to-br from-indigo-50 via-pink-50 to-amber-50">
      {/* Decorative blobs */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-pink-300/30 rounded-full blur-[100px]" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-indigo-300/30 rounded-full blur-[100px]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 space-y-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-pink-500 to-orange-500 text-white rounded-full font-black text-xs uppercase tracking-widest shadow-md"
          >
            <ScrollText size={14} />
            Official Notices
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black text-slate-900 leading-tight"
          >
            AACCC-UG{' '}
            <span className="bg-gradient-to-r from-pink-600 via-orange-500 to-amber-500 bg-clip-text text-transparent">
              Counselling Notices
            </span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Notice image */}
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            href={noticeImage}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-3xl p-4 bg-gradient-to-br from-indigo-600 to-purple-700 shadow-2xl shadow-indigo-300/50 hover:-translate-y-1 transition-transform"
          >
            <div className="flex items-center gap-2 px-1 pb-3">
              <FileText size={16} className="text-white shrink-0" />
              <p className="flex-1 text-sm font-black uppercase tracking-widest text-white truncate">
                AACCC Counseling Notice
              </p>
              <ExternalLink size={14} className="text-white/70 shrink-0" />
            </div>
            <img
              src={noticeImage}
              alt="AACCC Counseling Notice"
              className="w-full rounded-xl object-cover aspect-[3/4] bg-white"
            />
          </motion.a>

          {/* Schedule PDF */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-3xl p-4 bg-gradient-to-br from-pink-500 to-orange-500 shadow-2xl shadow-pink-300/50"
          >
            <div className="flex items-center gap-2 px-1 pb-3">
              <FileText size={16} className="text-white shrink-0" />
              <p className="flex-1 text-sm font-black uppercase tracking-widest text-white truncate">
                AACCC-UG Counseling Schedule
              </p>
              <a href={noticePdf} download="AACCC-UG-Counseling-Schedule.pdf" className="text-white/80 hover:text-white transition-colors shrink-0" title="Download PDF">
                <Download size={16} />
              </a>
            </div>
            <div className="w-full rounded-xl overflow-hidden bg-white aspect-[3/4]">
              <object data={noticePdf} type="application/pdf" className="w-full h-full">
                <a
                  href={noticePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-full flex flex-col items-center justify-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-widest p-4 text-center"
                >
                  <ExternalLink size={20} />
                  View PDF
                </a>
              </object>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default OfficialNotices
