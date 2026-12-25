import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, GraduationCap, Medal, Globe2, Heart, ShieldCheck } from 'lucide-react'
import vcImg from '../assets/vice-chairman.jpg'

const qualifications = [
  {
    level: 'Undergraduate',
    degree: 'B.Tech. (CSE)',
    institution: 'JNTU, Hyderabad',
  },
  {
    level: 'Postgraduate',
    degree: 'MBA (Finance & Marketing)',
    institution: 'Cardiff Business School, Cardiff University, UK',
  },
]

const awards = [
  { year: '2003', title: 'Nandi Award', desc: 'Best Children’s Film — "Little Hearts"' },
  { year: '2000', title: 'Bharati Jyoti Award', desc: 'Outstanding achievements' },
  { year: '1993', title: 'Educational Promoter', desc: 'Vijaya–Bhargavi Stage Award' },
]

const recruiters = [
  'Infosys', 'Wipro', 'Accenture', 'CSC', 'KPIT Cummins', 'Robert Bosch', 'Mahindra Satyam'
]

const ViceChairmanDesk = () => {
  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      {/* Deep Forest Institutional Header */}
      <header className="bg-[#0F2F24] text-white pt-36 lg:pt-44 pb-16 lg:pb-20 border-b border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1.5px] bg-emerald-400" />
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-300">
                  Management Leadership
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]"
              >
                Shri Ravuri V.{' '}
                <span className="text-emerald-300">Srinivas</span>
              </motion.h1>
              <p className="text-base sm:text-lg text-emerald-100/80 max-w-xl leading-relaxed">
                Vice Chairman, SV Group of Educational Institutions &amp; Srinivasa Educational Academy
              </p>

              <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-6">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300/80">
                    Credentials
                  </span>
                  <span className="text-sm font-semibold text-white">B.Tech., MBA (UK)</span>
                </div>
                <span className="h-7 w-px bg-white/15" />
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300/80">
                    Portfolio
                  </span>
                  <span className="text-sm font-semibold text-white tabular-nums">23 Educational Institutions</span>
                </div>
                <span className="h-7 w-px bg-white/15" />
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300/80">
                    International Reach
                  </span>
                  <span className="text-sm font-semibold text-white tabular-nums">280+ Foreign Students</span>
                </div>
              </div>
            </div>

            {/* Editorial Portrait Frame (Cropped Upper-Half Portrait) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-5"
            >
              <figure className="border border-white/15 bg-white p-2 shadow-2xl shadow-black/25">
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={vcImg}
                    alt="Shri Ravuri V. Srinivas, Vice Chairman"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="px-4 py-3 flex items-center justify-between gap-4 border-t border-slate-100">
                  <span className="text-xs font-semibold text-slate-800">
                    Shri Ravuri V. Srinivas
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-800">
                    Vice Chairman
                  </span>
                </figcaption>
              </figure>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-20">
        <section className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Sidebar: Qualifications & Awards */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-8">
            <div className="border border-slate-200 bg-white">
              <div className="px-7 py-4 border-b border-slate-200 flex items-center gap-2.5 text-emerald-800">
                <GraduationCap size={18} strokeWidth={1.7} />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]">
                  Qualifications
                </span>
              </div>
              <div className="divide-y divide-slate-200">
                {qualifications.map((q) => (
                  <div key={q.level} className="px-7 py-5 space-y-1">
                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      {q.level}
                    </span>
                    <p className="text-base font-semibold text-slate-950">{q.degree}</p>
                    <p className="text-sm text-slate-600 leading-snug">{q.institution}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-slate-200 bg-white">
              <div className="px-7 py-4 border-b border-slate-200 flex items-center gap-2.5 text-emerald-800">
                <Medal size={17} strokeWidth={1.7} />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]">
                  Award Recognition
                </span>
              </div>
              <ol className="divide-y divide-slate-200">
                {awards.map((award) => (
                  <li key={award.year} className="px-7 py-4 flex items-start gap-4">
                    <span className="font-mono text-xs font-bold text-emerald-800 shrink-0 pt-0.5 tabular-nums">
                      {award.year}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-950">{award.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5 leading-snug">{award.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          {/* Editorial Biography & Highlights */}
          <div className="lg:col-span-8 space-y-10">
            <article className="bg-white border border-slate-200 p-8 sm:p-10 lg:p-12 space-y-7">
              <div className="pb-6 border-b border-slate-200">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                  Leadership Profile
                </p>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                  Institutional Stewardship
                </h2>
              </div>

              <div className="space-y-6 text-slate-600 text-base sm:text-[17px] leading-[1.82]">
                <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-[#0F2F24] first-letter:float-left first-letter:mr-3 first-letter:leading-[0.9] first-letter:pt-1">
                  Shri Ravuri V. Srinivas, B.Tech., MBA (UK) is the Vice-Chairman for Srinivasa Educational Academy and plays a proactive role in the management of 23 Educational Institutions in various fields of study. He did his MBA from Cardiff University, Wales (7th Best University in U.K.) specializing in Finance and Marketing as Major.
                </p>

                <p>
                  Recognizing his leadership, the National Media has consistently ranked the educational institutions under his management among top colleges in India. Under his leadership &ldquo;Sri Venkateswara College of Engineering &amp; Technology (SVCET)&rdquo; became the youngest college in Andhra Pradesh to get NBA Accredited. The college has made its mark as an Institute of Excellence across the world.
                </p>

                <p>
                  The college has been recognized under 12(B) and 2(F) and is deemed fit to receive assistance from the central government. The college has become a preferred destination for leading recruiters across India.
                </p>
              </div>

              {/* Recruiters Strip */}
              <div className="pt-6 border-t border-slate-100 space-y-3">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Campus Recruiters Across Group Institutions
                </span>
                <div className="flex flex-wrap gap-2">
                  {recruiters.map((name) => (
                    <span
                      key={name}
                      className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-[#FAF9F6] border border-slate-200"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </article>

            {/* Global Footprint & Accreditations — Hairline Split */}
            <div className="grid grid-cols-1 md:grid-cols-2 border border-slate-200 bg-white divide-y md:divide-y-0 md:divide-x divide-slate-200">
              <div className="p-8 space-y-4">
                <div className="flex items-center gap-2.5 text-emerald-800">
                  <Globe2 size={19} strokeWidth={1.7} />
                  <h3 className="text-lg font-semibold tracking-tight text-slate-950">Global Footprint</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  More than 280 foreign students from Malaysia, Sudan, Tanzania, UAE, Kuwait, Nepal, Bhutan, Sri Lanka, and beyond pursue their studies across SV Group institutions.
                </p>
              </div>
              <div className="p-8 space-y-4">
                <div className="flex items-center gap-2.5 text-emerald-800">
                  <ShieldCheck size={19} strokeWidth={1.7} />
                  <h3 className="text-lg font-semibold tracking-tight text-slate-950">Accreditations</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Accredited by NAAC (Bangalore) and NBA under Tier-I (New Delhi), and granted Autonomous status by UGC from 2011&ndash;12.
                </p>
              </div>
            </div>

            {/* Social Interest Editorial Panel */}
            <div className="border border-slate-200 bg-white p-8 sm:p-10 space-y-5">
              <div className="flex items-center gap-3 text-emerald-800">
                <Heart size={19} strokeWidth={1.7} />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]">
                  Community &amp; Philanthropy
                </span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-slate-950">Social Interest</h3>
              <p className="text-base text-slate-600 italic leading-relaxed border-l-2 border-emerald-700 pl-6 py-1">
                A Public Charitable Trust has been instituted under the name Smt. Haarika Memorial Literary and Cultural Association with a view to provide assistance to educational, cultural and charitable causes.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed pt-2">
                He is instrumental in starting <strong className="text-slate-950 font-semibold">&ldquo;Helping Hands&rdquo;</strong>, an organization of like-minded individuals leading diverse welfare initiatives.
              </p>
            </div>
          </div>
        </section>

        {/* Grounded Leadership Navigation Strip */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-sm text-slate-600">
            Continue exploring the leadership desks of SVHMCH.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/about/chairman"
              className="px-5 py-3 text-sm font-semibold text-slate-800 border border-slate-300 bg-white hover:border-slate-900 hover:text-slate-950 transition-colors"
            >
              Chairman Desk
            </Link>
            <Link
              to="/about/principal"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F2F24] hover:bg-emerald-800 transition-colors"
            >
              <span>Principal Desk</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ViceChairmanDesk
