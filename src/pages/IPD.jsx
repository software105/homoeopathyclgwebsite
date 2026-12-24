import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BedDouble, ShieldCheck, Clock, ClipboardList, FileText, Utensils, Activity, CheckCircle2 } from 'lucide-react'
import PatientVolumeChart from '../components/PatientVolumeChart'

const facilities = [
  { title: 'General Wards', icon: BedDouble, desc: 'Separate male and female wards with round-the-clock nursing care.' },
  { title: '24x7 Monitoring', icon: Activity, desc: 'Continuous observation of admitted patients by duty staff.' },
  { title: 'Diagnostic Support', icon: ClipboardList, desc: 'In-house pathology and radiology support for admitted cases.' },
  { title: 'Dietary Care', icon: Utensils, desc: 'Diet planned in line with the treating physician’s advice.' },
  { title: 'Emergency Cover', icon: ShieldCheck, desc: 'Duty medical officer available for emergencies at all hours.' },
  { title: 'Visiting Hours', icon: Clock, desc: 'Attendants are permitted during designated visiting hours.' }
]

const admissionSteps = [
  { title: 'Referral', desc: 'Admission is advised by the consulting physician after OPD assessment.' },
  { title: 'Admission Desk', desc: 'Complete formalities with a valid ID proof at the reception.' },
  { title: 'Ward Allotment', desc: 'A bed is allotted and the case sheet is opened by the ward staff.' },
  { title: 'Treatment & Discharge', desc: 'Daily rounds continue until the physician advises discharge.' }
]

const IPD = () => {
  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="section-container">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-20 space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-100 text-primary-700 rounded-full font-black text-xs uppercase tracking-widest border border-primary-200"
          >
            In-Patient Department
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-slate-900 leading-tight"
          >
            IPD <span className="text-primary-600">Services</span>
          </motion.h1>
          <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto font-outfit">
            Patients requiring continuous observation or sustained treatment are admitted to our in-patient wards, where care is delivered under constant medical supervision.
          </p>
        </div>

        {/* Facilities */}
        <div className="mb-24">
          <div className="max-w-2xl mb-14 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900">Ward Facilities</h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Care available to admitted patients</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-8 bg-white border border-slate-100 rounded-[2rem] shadow-sm hover:shadow-xl hover:border-primary-200 transition-all duration-300 space-y-4 group"
              >
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary-600 border border-slate-100 group-hover:bg-primary-600 group-hover:text-white transition-all">
                  <f.icon size={24} />
                </div>
                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">{f.title}</h3>
                <p className="text-slate-500 font-medium font-outfit leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Patient volume */}
        <div className="mb-24">
          <PatientVolumeChart only="ipd" align="left" />
        </div>

        {/* Admission Process */}
        <div className="bg-primary-50 py-20 px-8 md:px-14 rounded-[4rem] border border-primary-100">
          <div className="max-w-2xl mb-14 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900">Admission Process</h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">From referral to discharge</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {admissionSteps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="space-y-5"
              >
                <div className="w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center text-primary-600 border border-primary-100 font-black text-xl">
                  {i + 1}
                </div>
                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">{s.title}</h3>
                <p className="text-slate-600 font-medium font-outfit leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Records */}
        <div className="mt-20 p-10 md:p-14 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm flex flex-col md:flex-row items-start md:items-center gap-8 justify-between">
          <div className="space-y-4 max-w-2xl">
            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">IPD Registers</h3>
            <p className="text-slate-500 font-medium font-outfit leading-relaxed">
              Official in-patient and out-patient registers are published on the Hospital Information page for public reference and inspection.
            </p>
            <div className="flex items-center gap-2 text-emerald-500 text-xs font-black uppercase tracking-widest">
              <CheckCircle2 size={16} />
              Publicly Available
            </div>
          </div>
          <Link
            to="/hospital"
            className="px-8 py-4 bg-primary-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg shadow-primary-600/30 hover:bg-primary-700 transition-all duration-300 flex items-center gap-3 shrink-0"
          >
            <FileText size={18} />
            View Documents
          </Link>
        </div>
      </div>
    </div>
  )
}

export default IPD
