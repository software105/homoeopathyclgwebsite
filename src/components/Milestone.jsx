import React from 'react'
import { motion } from 'framer-motion'
import { Award } from 'lucide-react'
import milestoneImage from '../assets/milestone-approval.jpg'

const Milestone = () => {
  return (
    <section id="milestone" className="bg-slate-50 py-16 relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary-200/20 rounded-full blur-[100px] translate-x-1/2 -z-1" />

      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center mb-12 space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-100 text-primary-700 rounded-full font-black text-xs uppercase tracking-widest border border-primary-200/50"
          >
            <Award size={14} />
            A Historic Milestone
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-slate-900 leading-tight"
          >
            Officially <span className="text-primary-600">Approved</span> by NCH
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-500 font-medium leading-relaxed"
          >
            We are proud to announce the official approval of our UG &mdash; BHMS programme by the National Commission for Homoeopathy from AY 2026&ndash;27.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <img
            src={milestoneImage}
            alt="Official approval of Sri Venkateswara Homoeopathy Medical College & Hospital for UG - BHMS from AY 2026-27 by the National Commission for Homoeopathy"
            className="w-full h-auto rounded-[2.5rem] shadow-2xl shadow-slate-300/50 border border-slate-100"
          />
        </motion.div>
      </div>
    </section>
  )
}

export default Milestone
