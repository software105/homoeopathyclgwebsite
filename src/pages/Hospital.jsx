import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, FileText, Download, ExternalLink } from 'lucide-react'
import hospitalBuildingImg from '../assets/CollegeBuilding.jpeg'
import opdConsultationImg from '../assets/opd-consultation.jpg'
import wardStaffImg from '../assets/ward-staff.jpg'
import PatientVolumeChart from '../components/PatientVolumeChart'

const documents = [
  {
    code: '01',
    title: 'IPD & OPD Register',
    description: 'Detailed register of In-Patient and Out-Patient Department records.',
    file: '/IPD&OPD REGISTER.pdf',
    size: '20 MB',
  },
  {
    code: '02',
    title: 'OPD Statement Document',
    description: 'Comprehensive statement document for the Out-Patient Department.',
    file: '/OPD STATEMENT DOCUMENT.pdf',
    size: '62 MB',
  },
  {
    code: '03',
    title: 'GO NOC & Essentiality',
    description: 'Government NOC and Essentiality credentials for SVHMC.',
    file: '/SVHMC GO NOC & Essentiality.pdf',
    size: '36 KB',
  },
  {
    code: '04',
    title: 'Central Computer Facility',
    description: 'Details and documentation regarding the central computer facilities.',
    file: '/central computer.pdf',
    size: '8 MB',
  },
]

const Hospital = () => {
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
                  Downloads &amp; Documents
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]"
              >
                Hospital <span className="text-emerald-300">Information</span>
              </motion.h1>
              <p className="text-base sm:text-lg text-emerald-100/80 max-w-2xl leading-relaxed">
                Access essential hospital documents, OPD/IPD registers, official statements, and government certifications published for public reference.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-end justify-end gap-3">
              <Link
                to="/hospital/opd"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-white text-[#0F2F24] hover:bg-emerald-50 transition-colors"
              >
                <span>OPD Services</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/hospital/ipd"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold border border-white/25 text-white hover:bg-white/10 transition-colors"
              >
                <span>IPD Services</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-20">
        {/* Teaching Hospital Photo Gallery */}
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Lead Hospital Building Frame */}
            <figure className="lg:col-span-7 flex flex-col border border-slate-200 bg-white p-2">
              <div className="flex-1 aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-slate-100">
                <img
                  src={hospitalBuildingImg}
                  alt="Front view of the Sri Venkateswara Homoeopathy Medical College & Hospital building"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="px-4 py-3 flex items-center justify-between gap-4 border-t border-slate-100">
                <span className="text-sm font-semibold text-slate-900">
                  Sri Venkateswara Homoeopathy Hospital
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-800 shrink-0">
                  Teaching Hospital
                </span>
              </figcaption>
            </figure>

            {/* Stacked OPD & IPD Linked Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              <Link
                to="/hospital/opd"
                className="group flex flex-col border border-slate-200 bg-white p-2 hover:border-emerald-700/60 transition-colors"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={opdConsultationImg}
                    alt="A doctor consulting a patient at the Out-Patient Department"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="px-4 py-3 flex items-center justify-between gap-4 border-t border-slate-100">
                  <div>
                    <span className="block text-sm font-semibold text-slate-900 group-hover:text-emerald-800 transition-colors">
                      OPD &mdash; Out-Patient Department
                    </span>
                  </div>
                  <ArrowRight size={15} className="text-slate-400 group-hover:text-emerald-800 group-hover:translate-x-0.5 transition-all shrink-0" />
                </div>
              </Link>

              <Link
                to="/hospital/ipd"
                className="group flex flex-col border border-slate-200 bg-white p-2 hover:border-emerald-700/60 transition-colors"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={wardStaffImg}
                    alt="Hospital staff on duty in the in-patient ward"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="px-4 py-3 flex items-center justify-between gap-4 border-t border-slate-100">
                  <div>
                    <span className="block text-sm font-semibold text-slate-900 group-hover:text-emerald-800 transition-colors">
                      IPD &mdash; In-Patient Wards
                    </span>
                  </div>
                  <ArrowRight size={15} className="text-slate-400 group-hover:text-emerald-800 group-hover:translate-x-0.5 transition-all shrink-0" />
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Patient Volume Section */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Clinical Attendance
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Daily Patient Volume
              </h2>
            </div>
            <p className="text-sm text-slate-500 max-w-md sm:text-right">
              Recorded OPD and IPD attendance trends from July 2023 to the present.
            </p>
          </div>
          <div className="border border-slate-200 bg-white p-6 sm:p-8 lg:p-10">
            <PatientVolumeChart />
          </div>
        </section>

        {/* Official Documents Ledger — Symmetrical 2×2 Architectural Grid */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Public Records &mdash; 04 Files
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Official Documents &amp; Registers
              </h2>
            </div>
            <p className="text-sm text-slate-500 max-w-md sm:text-right">
              Click any record below to open or download the PDF document.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-slate-200 bg-white">
            {documents.map((doc) => (
              <a
                key={doc.code}
                href={doc.file}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-8 border-r border-b border-slate-200 hover:bg-[#F4F7F5] transition-colors duration-300 flex flex-col justify-between gap-8"
              >
                <span className="absolute inset-x-0 top-0 h-[2px] bg-emerald-700 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-semibold text-emerald-800 tabular-nums">
                      {doc.code} &middot; PDF
                    </span>
                    <FileText size={19} strokeWidth={1.6} className="text-slate-400 group-hover:text-emerald-700 transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-slate-950 group-hover:text-emerald-900 transition-colors">
                      {doc.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {doc.description}
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                  <span className="px-2.5 py-1 bg-[#FAF9F6] border border-slate-200 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-600 tabular-nums">
                    {doc.size}
                  </span>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-800">
                    <span>Open Document</span>
                    <ExternalLink size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    <Download size={13} className="opacity-60" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Grounded Footer Navigation Strip */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-sm text-slate-600 max-w-lg">
            Need to consult a physician or view statutory college disclosures?
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/nch"
              className="px-5 py-3 text-sm font-semibold text-slate-800 border border-slate-300 bg-white hover:border-slate-900 hover:text-slate-950 transition-colors"
            >
              NCH Disclosures
            </Link>
            <Link
              to="/hospital/appointment"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F2F24] hover:bg-emerald-800 transition-colors"
            >
              <span>Book an Appointment</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hospital
