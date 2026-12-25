import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Award, Medal, Building2, Quote } from 'lucide-react'
import chairmanImg from '../assets/CHAIRMAN.jpg'

const milestones = [
  { year: '1986', label: 'Sri Venkateswara School of Nursing & Sri Srinivasa MPHW (F) Training Institute' },
  { year: '1992', label: 'Sri R.K.M. Law College, affiliated to S.V. University, Tirupati' },
  { year: '1998', label: 'Sri Venkateswara College of Engineering & Technology (Autonomous)' },
  { year: 'Ph.D.', label: 'Honorary Doctorate in Education, Johnson & Wales University, Rhode Island' },
]

const awards = [
  {
    year: '1993',
    title: 'Best Educational Promoter',
    body: 'Vijaya–Bhargavi Stage Award',
    context: 'Ravindra Bharathi, Hyderabad (15.07.1993)',
  },
  {
    year: '2000',
    title: 'Bharati Jyoti Award',
    body: 'Intl. Integrity Peace & Friendship Society',
    context: 'In recognition of outstanding achievements',
  },
  {
    year: '2000–01',
    title: 'Nandi Award',
    body: 'Hon. Chief Minister of Andhra Pradesh',
    context: 'Best Children’s Film — "Little Hearts"',
  },
]

const ChairmanDesk = () => {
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
                  Founder &amp; Chairman
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]"
              >
                Dr. Ravuri{' '}
                <span className="text-emerald-300">Venkataswamy</span>
              </motion.h1>
              <p className="text-base sm:text-lg text-emerald-100/80 max-w-xl leading-relaxed">
                Founder &amp; Chairman, SV Group of Educational Institutions &amp; Srinivasa Educational Academy
              </p>

              <div className="pt-4 border-t border-white/15 max-w-xl">
                <p className="text-sm italic text-emerald-100/90 flex items-start gap-3 leading-relaxed">
                  <Quote size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>&ldquo;Education for Peace&rdquo; &mdash; promoting technical and medical education catering to the aspirations of the people.</span>
                </p>
              </div>
            </div>

            {/* Editorial Portrait Frame */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-5"
            >
              <figure className="border border-white/15 bg-white p-2 shadow-2xl shadow-black/25">
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={chairmanImg}
                    alt="Dr. Ravuri Venkataswamy, Founder and Chairman"
                    className="w-full h-full object-cover object-[56%_14%]"
                  />
                </div>
                <figcaption className="px-4 py-3 flex items-center justify-between gap-4 border-t border-slate-100">
                  <span className="text-xs font-semibold text-slate-800">
                    Dr. Ravuri Venkataswamy
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-800">
                    Founder &amp; Chairman
                  </span>
                </figcaption>
              </figure>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-20">
        {/* Biography + Institutional Milestones Sidebar */}
        <section className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-8">
            <div className="border border-slate-200 bg-white p-7 space-y-4">
              <div className="flex items-center gap-2.5 text-emerald-800">
                <Building2 size={18} strokeWidth={1.7} />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]">
                  Guiding Mission
                </span>
              </div>
              <p className="text-lg font-semibold tracking-tight text-slate-950 leading-snug">
                &ldquo;Education for Peace&rdquo;
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Promoting quality technical, legal, nursing, and medical education catering to the aspirations of the people across Andhra Pradesh.
              </p>
            </div>

            <div className="border border-slate-200 bg-white">
              <div className="px-7 py-4 border-b border-slate-200">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-800">
                  Key Milestones
                </span>
              </div>
              <ol className="divide-y divide-slate-200">
                {milestones.map((m) => (
                  <li key={m.year} className="px-7 py-4 flex items-start gap-4">
                    <span className="font-mono text-xs font-bold text-emerald-800 shrink-0 pt-0.5 w-11 tabular-nums">
                      {m.year}
                    </span>
                    <span className="text-sm text-slate-600 leading-snug">
                      {m.label}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          {/* Right Editorial Biography */}
          <article className="lg:col-span-8 bg-white border border-slate-200 p-8 sm:p-10 lg:p-12 space-y-7">
            <div className="pb-6 border-b border-slate-200">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Leadership Profile
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Vision &amp; Legacy
              </h2>
            </div>

            <div className="space-y-6 text-slate-600 text-base sm:text-[17px] leading-[1.82]">
              <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-[#0F2F24] first-letter:float-left first-letter:mr-3 first-letter:leading-[0.9] first-letter:pt-1">
                Dr. R. Venkataswamy, S/o. late B. Kanakaiah — a well-known educationist and philanthropist of this region. With a keen interest to promote education in the Rockwell Rapidswarm Region of Andhra Pradesh, with a motto of &ldquo;Education for Peace&rdquo; he has hosted an educational society in the name of &ldquo;Srinivasa Educational Academy&rdquo;.
              </p>

              <p>
                In the year 1998 with fellow philanthropists and educationists of this area. He has established Sri Venkateswara School of Nursing &amp; Sri Srinivasa MPHW (F) Training Institute in 1986 which is affiliated to Director of Medical Education, Hyderabad and recognized by Indian Nursing Council, New Delhi. In the year 1992 he has started Sri R.K.M. Law College, affiliated to the S.V. University, Tirupati and recognized by Bar Council of India, New Delhi.
              </p>

              <p>
                With this experience and an intention to provide quality technical education, which will provide self employment to the youth of this region, he has established Sri Venkateswara College of Engineering &amp; Technology in the year 1998. It is approved by AICTE, New Delhi and Accredited by National Board of Accreditation under Tier-I and affiliated to Jawaharlal Nehru Technological University Anantapur, Ananthapuramu. In a span of about 9 years it is recognized as one of the best colleges in A.P. state with 2 Gold Medals and 95% and above results in all these years. This Institution is ranked 3rd in Andhra Pradesh and 30th in India by CSR-GHRDC Survey, Competition Success Review 2010. At present this institution is offering 10 B.Tech programmes and 13 M.Tech programmes. The college campus with excellent buildings in 40 Acres of land is located on R.V.S. Nagar, adjacent to the proposed RVS Medical College.
              </p>

              <p>
                Dr. R. Venkataswamy has adequate experience in the activity of establishing and running educational institutions and he proved himself as a successful educationist. Johnson &amp; Wales University, Rhode Island has conferred Honorary Degree, Doctor of Philosophy &ndash; Ph.D. in Education on R. Venkataswamy, the Chairman of the Institution for his research on Education in India. He is playing a major role in the state for the development of Technical education.
              </p>

              <p>
                He is very fair in his activities and an intelligent capitalist, educationist and with the background of successful and vast experience in running the Sri Venkateswara College of Engineering &amp; Technology (Autonomous) and other educational institutions, and started RVS Hospitals at Chittoor to render medical services to the poor and he has proposed to take up a big venture of establishing RVS Institute of Medical Sciences for promoting medical education catering to the aspirations of the people of Chittoor district and some parts of neighbouring districts like Kadapa, Kurnool, Anantapur, and Nellore.
              </p>
            </div>
          </article>
        </section>

        {/* Awards & Honours — Symmetrical 3-Column Hairline Grid */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Recognitions &mdash; 03 Honours
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 flex items-center gap-3">
                <Medal size={26} strokeWidth={1.7} className="text-emerald-800" />
                Awards Received
              </h2>
            </div>
            <p className="text-sm text-slate-500 max-w-md sm:text-right">
              Notable recognitions awarded for leadership in education, philanthropy, and public service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-slate-200">
            {awards.map((award) => (
              <div
                key={award.title}
                className="group relative p-8 bg-white border-r border-b border-slate-200 hover:bg-[#F4F7F5] transition-colors duration-300 flex flex-col justify-between gap-8"
              >
                <span className="absolute inset-x-0 top-0 h-[2px] bg-emerald-700 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-emerald-800 tabular-nums">
                      {award.year}
                    </span>
                    <Award size={18} strokeWidth={1.6} className="text-slate-400 group-hover:text-emerald-700 transition-colors" />
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-slate-950">
                    {award.title}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-800/85">
                    {award.body}
                  </p>
                </div>
                <p className="pt-5 border-t border-slate-100 text-sm text-slate-500 leading-relaxed">
                  {award.context}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Grounded Leadership Navigation Strip */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-sm text-slate-600">
            Continue exploring the leadership desks of SVHMCH.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/about/principal"
              className="px-5 py-3 text-sm font-semibold text-slate-800 border border-slate-300 bg-white hover:border-slate-900 hover:text-slate-950 transition-colors"
            >
              Principal Desk
            </Link>
            <Link
              to="/about/vice-chairman"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F2F24] hover:bg-emerald-800 transition-colors"
            >
              <span>Vice Chairman Desk</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChairmanDesk
