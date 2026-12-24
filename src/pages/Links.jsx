import React from 'react'
import { motion } from 'framer-motion'
import { Landmark, ShieldCheck, FlaskConical, GraduationCap, FileText, ExternalLink } from 'lucide-react'

const links = [
  {
    title: 'Ministry of Ayush',
    subtitle: 'Government of India',
    description:
      'Apex body for the development of Ayurveda, Yoga & Naturopathy, Unani, Siddha and Homoeopathy systems of medicine in India.',
    href: 'https://main.ayush.gov.in',
    icon: Landmark
  },
  {
    title: 'National Commission for Homoeopathy',
    subtitle: 'NCH, New Delhi',
    description:
      'Regulatory body governing homoeopathic education and practice, including college recognition and registration standards.',
    href: 'https://nch.org.in',
    icon: ShieldCheck
  },
  {
    title: 'Central Council for Research in Homoeopathy',
    subtitle: 'CCRH, Ministry of Ayush',
    description:
      'Autonomous research organisation conducting clinical, drug and fundamental research in Homoeopathy across India.',
    href: 'https://ccrhindia.ayush.gov.in',
    icon: FlaskConical
  },
  {
    title: 'Dr. NTR University of Health Sciences',
    subtitle: 'Vijayawada, Andhra Pradesh',
    description:
      'Our affiliating university — admissions, academic calendar, examination schedules, results and university notifications.',
    href: 'https://drntr.uhsap.in',
    icon: GraduationCap
  },
  {
    title: 'AACCC UG Information Bulletin',
    subtitle: 'AYUSH Admissions Central Counselling Committee',
    description:
      'Official information bulletin for UG AYUSH counselling — eligibility, seat matrix, counselling schedule and admission guidelines.',
    href: 'https://aaccc.gov.in/information-bulletin-ug/',
    icon: FileText
  }
]

const Links = () => {
  return (
    <div className="pt-32 pb-24 bg-slate-50 min-h-screen">
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-100/50 text-primary-700 rounded-full font-black text-xs uppercase tracking-widest border border-primary-200"
          >
            Useful Links
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-slate-900 leading-tight uppercase tracking-tighter"
          >
            Government & <span className="text-primary-600">Official Links</span>
          </motion.h1>
          <p className="text-slate-500 font-medium text-lg max-w-2xl mx-auto">
            Quick access to the ministries, councils and universities that regulate and support homoeopathic
            education in India. Each link opens the official website in a new tab.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {links.map((link, i) => {
            const Icon = link.icon
            return (
              <motion.a
                key={link.title}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-white border border-slate-100 rounded-[2rem] shadow-sm hover:shadow-xl hover:border-primary-200 transition-all duration-300 group flex flex-col sm:flex-row items-start gap-6"
              >
                <div className="p-4 bg-primary-50 rounded-2xl text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300 shrink-0 shadow-inner">
                  <Icon size={40} strokeWidth={1.5} />
                </div>
                <div className="flex-1 flex flex-col h-full">
                  <h3 className="text-xl font-black text-slate-900 mb-1 group-hover:text-primary-600 transition-colors uppercase tracking-tight">
                    {link.title}
                  </h3>
                  <span className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-3">
                    {link.subtitle}
                  </span>
                  <p className="text-sm text-slate-500 font-medium mb-6">{link.description}</p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50 gap-4">
                    <span className="text-[10px] lowercase tracking-wider font-black text-slate-400 bg-slate-50 px-3 py-1 rounded-full truncate">
                      {link.href.replace('https://', '')}
                    </span>
                    <div className="flex items-center gap-2 text-primary-600 text-xs font-black uppercase tracking-widest shrink-0">
                      <span className="hidden sm:inline opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-x-2 group-hover:translate-x-0">
                        Visit Site
                      </span>
                      <ExternalLink size={14} className="group-hover:-translate-y-[2px] transition-transform" />
                    </div>
                  </div>
                </div>
              </motion.a>
            )
          })}
        </div>

        <p className="text-center text-xs font-black uppercase tracking-widest text-slate-400 mt-16">
          Note: These are external government websites. SVHMCH is not responsible for their content.
        </p>
      </div>
    </div>
  )
}

export default Links
