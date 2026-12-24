import React from 'react'
import { motion } from 'framer-motion'
import { FileText, Download } from 'lucide-react'
import hospitalBuildingImg from '../assets/hospital-building.jpg'
import opdConsultationImg from '../assets/opd-consultation.jpg'
import wardStaffImg from '../assets/ward-staff.jpg'
import PatientVolumeChart from '../components/PatientVolumeChart'

const documents = [
  {
    title: 'IPD & OPD Register',
    description: 'Detailed register of In-Patient and Out-Patient Department records.',
    file: '/IPD&OPD REGISTER.pdf',
    size: '20 MB'
  },
  {
    title: 'OPD Statement Document',
    description: 'Comprehensive statement document for the Out-Patient Department.',
    file: '/OPD STATEMENT DOCUMENT.pdf',
    size: '62 MB'
  },
  {
    title: 'GO NOC & Essentiality',
    description: 'Government NOC and Essentiality credentials for SVHMC.',
    file: '/SVHMC GO NOC & Essentiality.pdf',
    size: '36 KB'
  },
  {
    title: 'Central Computer Facility',
    description: 'Details and documentation regarding the central computer facilities.',
    file: '/central computer.pdf',
    size: '8 MB'
  }
]

const Hospital = () => {
  return (
    <div className="pt-32 pb-24 bg-slate-50 min-h-screen">
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-100/50 text-primary-700 rounded-full font-black text-xs uppercase tracking-widest border border-primary-200"
          >
            Downloads & Documents
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-slate-900 leading-tight uppercase tracking-tighter"
          >
            Hospital <span className="text-primary-600">Information</span>
          </motion.h1>
          <p className="text-slate-500 font-medium text-lg max-w-2xl mx-auto">
            Access essential documents, registries, official statements, and certifications below. Click on any document to view or download it.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-5xl mx-auto mb-16 overflow-hidden rounded-[2rem] border border-slate-100 shadow-sm bg-white"
        >
          <img
            src={hospitalBuildingImg}
            alt="Front view of the Sri Venkateswara Homoeopathy Medical College &amp; Hospital building"
            className="w-full aspect-[16/9] object-cover"
          />
          <div className="px-6 py-5 border-t border-slate-50 text-center">
            <h3 className="text-xl md:text-2xl font-black text-slate-900 uppercase tracking-tight">Sri Venkateswara Homoeopathy Hospital</h3>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="overflow-hidden rounded-[2rem] border border-slate-100 shadow-sm bg-white"
          >
            <img
              src={opdConsultationImg}
              alt="A doctor consulting a patient at the Out-Patient Department"
              className="w-full aspect-square object-cover"
            />
            <div className="px-6 py-5 border-t border-slate-50 text-center">
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">OPD</h3>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="overflow-hidden rounded-[2rem] border border-slate-100 shadow-sm bg-white"
          >
            <img
              src={wardStaffImg}
              alt="Hospital staff on duty in the in-patient ward"
              className="w-full aspect-square object-cover"
            />
            <div className="px-6 py-5 border-t border-slate-50 text-center">
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">IPD</h3>
            </div>
          </motion.div>
        </div>

        <PatientVolumeChart />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {documents.map((doc, i) => (
            <motion.a
              key={doc.title}
              href={doc.file}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-8 bg-white border border-slate-100 rounded-[2rem] shadow-sm hover:shadow-xl hover:border-primary-200 transition-all duration-300 group flex flex-col sm:flex-row items-start gap-6"
            >
              <div className="p-4 bg-primary-50 rounded-2xl text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300 shrink-0 shadow-inner">
                <FileText size={40} strokeWidth={1.5} />
              </div>
              <div className="flex-1 flex flex-col h-full">
                <h3 className="text-xl font-black text-slate-900 mb-2 group-hover:text-primary-600 transition-colors uppercase tracking-tight">{doc.title}</h3>
                <p className="text-sm text-slate-500 font-medium mb-6 line-clamp-2">{doc.description}</p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                  <span className="text-[10px] uppercase tracking-widest font-black text-slate-400 bg-slate-50 px-3 py-1 rounded-full">{doc.size}</span>
                  <div className="flex items-center gap-2 text-primary-600 text-xs font-black uppercase tracking-widest">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-x-2 group-hover:translate-x-0">View File</span>
                    <Download size={14} className="group-hover:translate-y-[2px] transition-transform" />
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Hospital
