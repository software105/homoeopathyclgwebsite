import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import heroImage from '../assets/hospital-building.jpg'
import centerImage from '../assets/WhatsApp Image 2026-09-08 at 11.35.58 PM.jpeg'
import CounsellingUpdates from './CounsellingUpdates'
import { useStackedOffset } from '../hooks/useStackedOffset'

const Hero = () => {
  // Clear the fixed navbar + both strips. Keep the largest height seen (the
  // unshrunk navbar at the top of the page) so the content doesn't jump when
  // the navbar shrinks on scroll.
  const offset = useStackedOffset(['main-navbar', 'college-name-strip', 'admission-strip'])
  const [padTop, setPadTop] = useState(0)
  useEffect(() => setPadTop((p) => Math.max(p, offset)), [offset])

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-slate-900 group">
      {/* Background with Overlays */}
      <div className="absolute inset-0 z-0">
        <img src={heroImage} alt="Hospital Building" className="w-full h-full object-cover opacity-60 scale-105 group-hover:scale-110 transition-transform duration-[20s] ease-linear" />
      </div>

      <div
        style={{ paddingTop: padTop ? padTop + 24 : undefined }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12 grid lg:grid-cols-[1.4fr_1fr] gap-6 lg:gap-8 items-center"
      >
        {/* Counselling update panel */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="order-2 lg:order-1"
        >
          <CounsellingUpdates />
        </motion.div>

        {/* Admissions Open poster */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="order-1 lg:order-2 w-full max-w-sm sm:max-w-md lg:max-w-none mx-auto aspect-square glass-dark rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
        >
          <a href="https://aaccc.gov.in/information-bulletin-ug/" target="_blank" rel="noopener noreferrer" className="block w-full h-full">
            <img src={centerImage} alt="Admissions Open Poster" className="w-full h-full object-cover" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
