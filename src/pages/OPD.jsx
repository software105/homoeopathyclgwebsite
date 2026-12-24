import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, Stethoscope, ClipboardList, Users, FileText, CheckCircle2 } from 'lucide-react'
import PatientVolumeChart from '../components/PatientVolumeChart'

const timings = [
  { day: 'Monday - Friday', slot: '9:00 AM - 4:00 PM' },
  { day: 'Saturday', slot: '9:00 AM - 1:00 PM' },
  { day: 'Sunday & Public Holidays', slot: 'Emergency Only' }
]

const clinics = [
  { title: 'General Homoeopathy', desc: 'First-contact consultation and chronic case management.' },
  { title: 'Practice of Medicine', desc: 'Diagnosis and treatment of general medical conditions.' },
  { title: 'Obstetrics & Gynaecology', desc: 'Women’s health, antenatal and postnatal care.' },
  { title: 'Surgery', desc: 'Pre-operative assessment, minor procedures and follow-up.' },
  { title: 'Paediatrics', desc: 'Consultation and constitutional care for children.' },
  { title: 'Skin & Dermatology', desc: 'Chronic skin conditions treated homoeopathically.' }
]

const steps = [
  { title: 'Registration', desc: 'Collect an OPD card at the front desk with a valid ID.' },
  { title: 'Case Taking', desc: 'A detailed history is recorded by the attending physician.' },
  { title: 'Consultation', desc: 'Examination and diagnosis by the department consultant.' },
  { title: 'Dispensary', desc: 'Medicines are dispensed from the hospital pharmacy.' }
]

const OPD = () => {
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
            Out-Patient Department
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-slate-900 leading-tight"
          >
            OPD <span className="text-primary-600">Services</span>
          </motion.h1>
          <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto font-outfit">
            Our out-patient department provides daily homoeopathic consultation across all major specialities, supported by the college&rsquo;s teaching faculty and clinical infrastructure.
          </p>
        </div>

        {/* Timings */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {timings.map((t, i) => (
            <motion.div
              key={t.day}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 bg-primary-50 border border-primary-100 rounded-[2.5rem] shadow-sm space-y-4"
            >
              <div className="w-14 h-14 bg-primary-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary-600/30">
                <Clock size={24} />
              </div>
              <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">{t.day}</h3>
              <p className="text-2xl font-black text-primary-700">{t.slot}</p>
            </motion.div>
          ))}
        </div>

        {/* Clinics */}
        <div className="mb-24">
          <div className="max-w-2xl mb-14 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900">Speciality Clinics</h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Consultation available across departments</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clinics.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-8 bg-white border border-slate-100 rounded-[2rem] shadow-sm hover:shadow-xl hover:border-primary-200 transition-all duration-300 space-y-4 group"
              >
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary-600 border border-slate-100 group-hover:bg-primary-600 group-hover:text-white transition-all">
                  <Stethoscope size={24} />
                </div>
                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">{c.title}</h3>
                <p className="text-slate-500 font-medium font-outfit leading-relaxed">{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Patient volume */}
        <div className="mb-24">
          <PatientVolumeChart only="opd" align="left" />
        </div>

        {/* Visit Process */}
        <div className="bg-slate-50 py-20 px-8 md:px-14 rounded-[4rem] border border-slate-100">
          <div className="max-w-2xl mb-14 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900">How A Visit Works</h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">From registration to dispensary</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="space-y-5"
              >
                <div className="w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center text-primary-600 border border-slate-100 font-black text-xl">
                  {i + 1}
                </div>
                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">{s.title}</h3>
                <p className="text-slate-500 font-medium font-outfit leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Records note */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="p-10 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm space-y-5">
            <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600">
              <Users size={24} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Teaching Hospital</h3>
            <p className="text-slate-500 font-medium font-outfit leading-relaxed">
              OPD cases form the clinical training ground for our students, who observe and assist under the direct supervision of qualified physicians.
            </p>
            <div className="flex items-center gap-2 text-emerald-500 text-xs font-black uppercase tracking-widest">
              <CheckCircle2 size={16} />
              Supervised Clinical Training
            </div>
          </div>

          <div className="p-10 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm space-y-5">
            <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600">
              <ClipboardList size={24} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">OPD Records</h3>
            <p className="text-slate-500 font-medium font-outfit leading-relaxed">
              Official OPD registers and statements are published on the Hospital Information page for public reference.
            </p>
            <Link to="/hospital" className="inline-flex items-center gap-2 text-primary-600 text-xs font-black uppercase tracking-widest">
              <FileText size={16} />
              View Documents
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OPD
