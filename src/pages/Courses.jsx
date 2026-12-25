import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  GraduationCap, Clock, Users, ShieldCheck,
  ArrowRight, FileCheck2, BookOpen
} from 'lucide-react'
import aboutImage from '../assets/hero-bg.png'
import degreeImage from '../assets/opd-muthirevula/WhatsApp Image 2026-08-10 at 3.33.45 PM.jpeg'

const highlights = [
  { code: '01', label: 'Programme', value: 'BHMS', icon: GraduationCap },
  { code: '02', label: 'Duration', value: '5½ Years', icon: Clock },
  { code: '03', label: 'Annual Intake', value: '100 Seats', icon: Users },
  { code: '04', label: 'Approval', value: 'NCH', icon: ShieldCheck },
]

const curriculum = [
  {
    code: '01',
    stage: '1st BHMS',
    duration: '1½ Years',
    subjects: [
      'Anatomy',
      'Physiology & Biochemistry',
      'Homoeopathic Pharmacy',
      'Homoeopathic Materia Medica',
      'Organon of Medicine & Homoeopathic Philosophy',
    ],
  },
  {
    code: '02',
    stage: '2nd BHMS',
    duration: '1 Year',
    subjects: [
      'Pathology, Microbiology and Parasitology',
      'Forensic Medicine & Toxicology',
      'Homoeopathic Materia Medica',
      'Organon of Medicine & Homoeopathic Philosophy',
    ],
  },
  {
    code: '03',
    stage: '3rd BHMS',
    duration: '1 Year',
    subjects: [
      'Surgery',
      'Obstetrics and Gynaecology',
      'Organon of Medicine & Homoeopathic Philosophy',
      'Homoeopathic Materia Medica',
    ],
  },
  {
    code: '04',
    stage: '4th BHMS',
    duration: '1 Year',
    subjects: [
      'Practice of Medicine',
      'Homoeopathic Repertory',
      'Community Medicine',
      'Organon of Medicine & Homoeopathic Philosophy',
    ],
  },
  {
    code: '05',
    stage: 'Internship',
    duration: '1 Year',
    subjects: [
      'Compulsory 1-year rotating clinical internship in the college teaching hospital',
    ],
  },
]

const Courses = () => {
  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      {/* Deep Forest Institutional Header */}
      <header className="bg-[#0F2F24] text-white pt-36 lg:pt-44 pb-16 lg:pb-20 border-b border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1.5px] bg-emerald-400" />
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-300">
                  Undergraduate Programme
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]"
              >
                Courses &mdash; <span className="text-emerald-300">BHMS</span>
              </motion.h1>
              <p className="text-base sm:text-lg text-emerald-100/80 max-w-2xl leading-relaxed">
                Bachelor of Homoeopathic Medicine &amp; Surgery &mdash; a 5½-year degree programme aligned with Dr. NTR University of Health Sciences and the National Commission for Homoeopathy.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-end justify-end gap-3">
              <Link
                to="/college/application"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-white text-[#0F2F24] hover:bg-emerald-50 transition-colors"
              >
                <span>Apply for 2026&ndash;27</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/academics/departments"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold border border-white/25 text-white hover:bg-white/10 transition-colors"
              >
                <BookOpen size={15} />
                <span>Explore Departments</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-20">
        {/* Programme Highlights Ledger */}
        <section className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 bg-white divide-y lg:divide-y-0 divide-x divide-slate-200">
          {highlights.map((h) => {
            const Icon = h.icon
            return (
              <div key={h.label} className="p-6 lg:p-8 flex flex-col justify-between gap-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-emerald-800 tabular-nums">
                    {h.code}
                  </span>
                  <Icon size={18} strokeWidth={1.6} className="text-slate-400" />
                </div>
                <div>
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    {h.label}
                  </span>
                  <p className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 tabular-nums">
                    {h.value}
                  </p>
                </div>
              </div>
            )
          })}
        </section>

        {/* About BHMS — Editorial Spread 1 */}
        <section className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Programme Overview
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950">
                About BHMS
              </h2>
            </div>

            <div className="space-y-5 text-slate-600 text-base sm:text-[17px] leading-[1.8]">
              <p>
                <strong className="text-slate-950 font-semibold">Bachelor of Homoeopathic Medicine &amp; Surgery</strong> is an undergraduate academic degree offering comprehensive training in homoeopathic medicines and the classical healing system. Within the 5½-year duration, a compulsory clinical internship in the teaching hospital prepares graduates for independent medical practice.
              </p>
              <p>
                Homoeopathy is a holistic medical system that supports the body&rsquo;s natural healing response, practised by trained and qualified physicians through systematic diagnosis and individualised prescribing.
              </p>
              <p>
                Upon completing the BHMS degree, graduates are eligible to practise as qualified homoeopathic physicians across clinics, hospitals, research institutions, and public health programmes.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="border border-slate-200 bg-white p-2">
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={aboutImage}
                  alt="Homoeopathic medicines and remedies"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="px-4 py-3 flex items-center justify-between gap-4 border-t border-slate-100">
                <span className="text-xs font-medium text-slate-600">Homoeopathic Pharmacology</span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-800">BHMS</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Degree & Eligibility — Editorial Spread 2 */}
        <section className="pt-16 border-t border-slate-200 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <figure className="border border-slate-200 bg-white p-2">
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={degreeImage}
                  alt="Physician consulting a patient at the college hospital"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="px-4 py-3 flex items-center justify-between gap-4 border-t border-slate-100">
                <span className="text-xs font-medium text-slate-600">Supervised Clinical Exposure</span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-800">OPD &amp; IPD</span>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-8">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Affiliation &amp; Admission Criteria
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950">
                Degree Course: BHMS
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Offered as per the curriculum prescribed by <strong className="text-slate-900 font-semibold">Dr. NTR University of Health Sciences, Vijayawada</strong> and the <strong className="text-slate-900 font-semibold">National Commission for Homoeopathy, New Delhi</strong>.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 border border-slate-200 bg-white divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
              <div className="p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-emerald-800">
                  <Clock size={16} strokeWidth={1.7} />
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em]">
                    Duration of Course
                  </h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Total 5½ years course comprising 4½ years of academics and one year of compulsory clinical internship.
                </p>
              </div>
              <div className="p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-emerald-800">
                  <FileCheck2 size={16} strokeWidth={1.7} />
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em]">
                    Eligibility
                  </h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Pass in 10+2 (Intermediate) with Physics, Chemistry and Biology, plus a qualifying rank in NEET-UG. Admission is through competent authority counselling.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Curriculum Ledger Table */}
        <section className="pt-16 border-t border-slate-200 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Academic Structure &mdash; 05 Phases
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                BHMS Curriculum
              </h2>
            </div>
            <p className="text-sm text-slate-500 max-w-md sm:text-right">
              Year-wise subjects prescribed under NCH and Dr. NTR UHS academic regulations.
            </p>
          </div>

          <div className="overflow-x-auto border border-slate-200 bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="bg-[#0F2F24] text-white">
                  <th className="px-6 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] w-16">#</th>
                  <th className="px-6 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] w-44">Phase</th>
                  <th className="px-6 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] w-36">Duration</th>
                  <th className="px-6 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em]">Subjects Covered</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {curriculum.map((row) => (
                  <tr key={row.code} className="hover:bg-[#F4F7F5] transition-colors">
                    <td className="px-6 py-6 font-mono text-xs font-semibold text-emerald-800 align-top tabular-nums">
                      {row.code}
                    </td>
                    <td className="px-6 py-6 text-base font-bold tracking-tight text-slate-950 align-top whitespace-nowrap">
                      {row.stage}
                    </td>
                    <td className="px-6 py-6 text-sm font-semibold text-slate-600 align-top whitespace-nowrap tabular-nums">
                      {row.duration}
                    </td>
                    <td className="px-6 py-6 align-top">
                      <ul className="space-y-1.5">
                        {row.subjects.map((subject) => (
                          <li key={subject} className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 shrink-0 mt-2" />
                            <span>{subject}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Grounded Admissions Call-to-Action Strip */}
        <section className="bg-[#0F2F24] text-white p-8 sm:p-10 lg:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border border-emerald-900">
          <div className="space-y-2.5 max-w-2xl">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-300">
              Academic Year 2026&ndash;27
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Admissions Open for First Year BHMS
            </h3>
            <p className="text-sm sm:text-base text-emerald-100/80 leading-relaxed">
              Submit your online application form and our admissions office will assist you with eligibility and counselling details.
            </p>
          </div>
          <Link
            to="/college/application"
            className="inline-flex items-center gap-2.5 px-7 py-4 bg-white text-[#0F2F24] text-sm font-semibold hover:bg-emerald-50 transition-colors shrink-0"
          >
            <span>Open Application Form</span>
            <ArrowRight size={16} />
          </Link>
        </section>
      </div>
    </div>
  )
}

export default Courses
