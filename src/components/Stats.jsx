import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Users, Building2, Bed } from 'lucide-react'

const Stats = () => {
  const stats = [
    { label: 'BHMS Intake', value: '100', icon: GraduationCap },
    { label: 'Successful Graduates', value: '4.5K', icon: Users },
    { label: 'Hospital Beds', value: '150', icon: Bed },
    { label: 'Monthly OPD Patients', value: '15K', icon: Building2 },
  ]

  return (
    <section className="bg-slate-900 py-16">
      <div className="section-container relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-12">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex flex-col items-center text-center group"
          >
            <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-primary-500 mb-6 group-hover:scale-110 transition-transform">
              <stat.icon size={32} />
            </div>
            <div className="text-4xl lg:text-5xl font-black font-outfit text-white mb-2 leading-none">
              {stat.value}<span className="text-primary-600 font-bold tracking-tighter self-start">+</span>
            </div>
            <div className="text-slate-400 text-xs font-black uppercase tracking-[2px] opacity-60">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
      {/* Decorative Line */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mt-16 shadow-lg shadow-white/10 opacity-30"></div>
      </div>
    </section>
  )
}

export default Stats
