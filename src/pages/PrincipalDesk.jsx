import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, GraduationCap, Quote, BookOpen, Stethoscope, Users } from 'lucide-react'
import principalImg from '../assets/principal-soniya-bhatnagar-sharma.jpg'

const qualifications = [
  {
    level: 'Undergraduate',
    degree: 'B.H.M.S.',
    detail: 'Bachelor of Homoeopathic Medicine & Surgery',
  },
  {
    level: 'Postgraduate',
    degree: 'M.D. (HMM)',
    detail: 'Homoeopathic Materia Medica',
  },
]

const pillars = [
  {
    code: '01',
    title: 'Classical Foundations',
    desc: 'Strong grounding in the core principles laid down by Dr. Samuel Hahnemann.',
    icon: BookOpen,
  },
  {
    code: '02',
    title: 'Bedside Training',
    desc: 'Supervised clinical exposure across departments, laboratories, and hospital wards.',
    icon: Stethoscope,
  },
  {
    code: '03',
    title: 'Service & Outreach',
    desc: 'Regular rural medical camps instilling discipline, empathy, and social responsibility.',
    icon: Users,
  },
]

const PrincipalDesk = () => {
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
                  Academic Leadership
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]"
              >
                <span className="text-emerald-300">Dr. Soniya</span>{' '}
                Bhatnagar Sharma
              </motion.h1>
              <p className="text-base sm:text-lg text-emerald-100/80 max-w-xl leading-relaxed">
                Principal &amp; Medical Superintendent, Sri Venkateswara Homoeopathy Medical College &amp; Hospital
              </p>

              <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-6">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300/80">
                    Undergraduate
                  </span>
                  <span className="text-sm font-semibold text-white">B.H.M.S.</span>
                </div>
                <span className="h-7 w-px bg-white/15" />
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300/80">
                    Postgraduate
                  </span>
                  <span className="text-sm font-semibold text-white">M.D. (HMM)</span>
                </div>
                <span className="h-7 w-px bg-white/15" />
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300/80">
                    Designation
                  </span>
                  <span className="text-sm font-semibold text-white">Principal &amp; MS</span>
                </div>
              </div>
            </div>

            {/* Editorial Portrait Frame (Natural 3:4 Portrait Ratio) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-5 flex lg:justify-end"
            >
              <figure className="w-full max-w-xs sm:max-w-sm border border-white/15 bg-white p-2 shadow-2xl shadow-black/25">
                <div className="aspect-[3/4] overflow-hidden bg-slate-100">
                  <img
                    src={principalImg}
                    alt="Dr. Soniya Bhatnagar Sharma, Principal & Medical Superintendent"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="px-4 py-3 flex items-center justify-between gap-4 border-t border-slate-100">
                  <span className="text-xs font-semibold text-slate-800">
                    Dr. Soniya Bhatnagar Sharma
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-800 shrink-0">
                    Principal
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
          {/* Sticky Sidebar: Educational Qualifications */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-8">
            <div className="border border-slate-200 bg-white">
              <div className="px-7 py-4 border-b border-slate-200 flex items-center gap-2.5 text-emerald-800">
                <GraduationCap size={18} strokeWidth={1.7} />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]">
                  Educational Qualifications
                </span>
              </div>
              <div className="divide-y divide-slate-200">
                {qualifications.map((q) => (
                  <div key={q.level} className="px-7 py-5 space-y-1">
                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      {q.level}
                    </span>
                    <p className="text-lg font-bold tracking-tight text-slate-950">{q.degree}</p>
                    <p className="text-sm text-slate-600 leading-snug">{q.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-slate-200 bg-white p-7 space-y-3">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Office of the Principal
              </span>
              <p className="text-sm text-slate-600 leading-relaxed">
                Sri Venkateswara Homoeopathy Medical College &amp; Hospital, RVS Nagar, Tirupati Road, Chittoor District, Andhra Pradesh.
              </p>
              <Link
                to="/faculty"
                className="inline-flex items-center gap-1.5 pt-2 text-xs font-semibold uppercase tracking-wider text-emerald-800 hover:text-emerald-950 transition-colors"
              >
                Meet Our Faculty
                <ArrowRight size={13} />
              </Link>
            </div>
          </aside>

          {/* Editorial Message */}
          <article className="lg:col-span-8 bg-white border border-slate-200 p-8 sm:p-10 lg:p-12 space-y-7">
            <div className="pb-6 border-b border-slate-200 flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                  Principal&rsquo;s Desk
                </p>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                  Message from the Principal
                </h2>
              </div>
              <Quote size={26} strokeWidth={1.5} className="text-emerald-700/40 shrink-0 mt-1" />
            </div>

            <div className="space-y-6 text-slate-600 text-base sm:text-[17px] leading-[1.82]">
              <p className="text-slate-800 font-medium border-l-2 border-emerald-700 pl-6 py-1">
                It gives me immense pleasure to welcome you to Sri Venkateswara Homoeopathy Medical College &amp; Hospital. Our institution is committed to nurturing competent, compassionate and ethical homoeopathic physicians who carry forward the principles laid down by Dr. Samuel Hahnemann.
              </p>

              <p>
                Quality medical education rests on three pillars &mdash; a strong foundation in the fundamentals of Homoeopathy, rigorous clinical training at the bedside, and a culture of enquiry that encourages students to observe, question and learn. Through our well-equipped departments, laboratories, library and a busy teaching hospital serving the community, our students gain confidence in both the classroom and the clinic.
              </p>

              <p>
                Beyond academics, we place equal emphasis on discipline, empathy and service. Our regular medical camps and outreach programmes carry Homoeopathy to the doorstep of rural families, and give our students their earliest lessons in responsibility towards society.
              </p>

              <p>
                I invite students, parents and well-wishers to join us in this journey of learning and healing. My doors, and those of my faculty, are always open to you.
              </p>
            </div>

            {/* Clean Signature Block */}
            <div className="pt-8 border-t border-slate-100">
              <p className="text-lg font-bold tracking-tight text-slate-950">
                Dr. Soniya Bhatnagar Sharma
              </p>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-800 mt-1">
                Principal &amp; Medical Superintendent &middot; B.H.M.S., M.D. (HMM)
              </p>
            </div>
          </article>
        </section>

        {/* Three Pillars of Education — Symmetrical 3-Column Hairline Grid */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Academic Philosophy
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Pillars of Our Education
              </h2>
            </div>
            <p className="text-sm text-slate-500 max-w-md sm:text-right">
              Guiding every student from classical classroom fundamentals to compassionate clinical care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-slate-200">
            {pillars.map((p) => {
              const Icon = p.icon
              return (
                <div
                  key={p.code}
                  className="group relative p-8 bg-white border-r border-b border-slate-200 hover:bg-[#F4F7F5] transition-colors duration-300 space-y-5"
                >
                  <span className="absolute inset-x-0 top-0 h-[2px] bg-emerald-700 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-emerald-800 tabular-nums">
                      {p.code}
                    </span>
                    <Icon size={18} strokeWidth={1.6} className="text-slate-400 group-hover:text-emerald-700 transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-slate-950">{p.title}</h3>
                    <p className="mt-2 text-sm text-slate-500 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Grounded Leadership Navigation Strip */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-sm text-slate-600">
            Explore the rest of the leadership team and academic departments.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/about/vice-chairman"
              className="px-5 py-3 text-sm font-semibold text-slate-800 border border-slate-300 bg-white hover:border-slate-900 hover:text-slate-950 transition-colors"
            >
              Vice Chairman Desk
            </Link>
            <Link
              to="/academics/departments"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F2F24] hover:bg-emerald-800 transition-colors"
            >
              <span>Our Departments</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PrincipalDesk
