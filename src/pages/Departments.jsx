import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Microscope, Activity, FlaskConical, BookOpen,
  Users, Stethoscope, Baby, Scissors,
  HeartPulse, Syringe, Building2,
  BookMarked, ClipboardList, Flower2
} from 'lucide-react'
import pharmacyImg from '../assets/Gemini_Generated_Image_7po7oy7po7oy7po7.png'
import anatomyImg from '../assets/WhatsApp Image 2026-09-08 at 10.28.49 PM.jpeg'
import physiologyImg from '../assets/Human physiology & Biochemistry.jpeg'
import yogaImg from '../assets/WhatsApp Image 2026-09-08 at 10.41.55 PM.jpeg'
import medicineImg from '../assets/WhatsApp Image 2026-09-08 at 10.40.35 PM.jpeg'
import diagnosticsImg from '../assets/Diagnostics.jpeg'
import radiologyImg from '../assets/WhatsApp Image 2026-09-08 at 10.50.52 PM.jpeg'
import surgeryImg from '../assets/WhatsApp Image 2026-09-08 at 10.37.17 PM.jpeg'
import obgImg from '../assets/WhatsApp Image 2026-09-08 at 10.34.20 PM.jpeg'
import homoeopathyImg from '../assets/homoeopathy-system-of-medicine-healthcare-system.webp'
import nursingImg from '../assets/Nursing.jpeg'
import physiotherapyImg from '../assets/hispanic-physiotherapist-assisting-patient-in-clinic.webp'
import repertoryImg from '../assets/0e73aa92-e4e6-4756-988b-ec24389ca9ab.jpeg'
import organonImg from '../assets/WhatsApp Image 2026-09-08 at 10.25.19 PM.jpeg'
import materiaMedicaImg from '../assets/WhatsApp Image 2026-09-08 at 10.19.59 PM.jpeg'

const deptData = [
  // Academic / College Departments
  {
    title: 'Homoeopathic Materia Medica',
    desc: 'Comparative study of homoeopathic drugs, their sources, provings and clinical applications.',
    icon: BookMarked,
    color: 'bg-violet-50 text-violet-600',
    type: 'Academic',
    image: materiaMedicaImg,
  },
  {
    title: 'Organon of Medicine, Homoeopathic Philosophy & Psychology',
    desc: 'The foundational philosophy of classical homoeopathy medicine and its application.',
    icon: BookOpen,
    color: 'bg-emerald-50 text-emerald-600',
    type: 'Academic',
    image: organonImg,
  },
  {
    title: 'Homoeopathic Pharmacy',
    desc: 'Homoeopathic drug preparation and pharmacology in dedicated research wings.',
    icon: FlaskConical,
    color: 'bg-rose-50 text-rose-600',
    type: 'Academic',
    image: pharmacyImg,
  },
  {
    title: 'Homoeopathic Repertory and Case Taking',
    desc: 'Systematic case taking, symptom analysis and repertorisation for accurate remedy selection.',
    icon: ClipboardList,
    color: 'bg-cyan-50 text-cyan-600',
    type: 'Academic',
    image: repertoryImg,
  },
  {
    title: 'Human Anatomy',
    desc: 'Advanced study of the human structure with dedicated labs and cadaveric dissection.',
    icon: Microscope,
    color: 'bg-amber-50 text-amber-600',
    type: 'Academic',
    image: anatomyImg,
  },
  {
    title: 'Human Physiology & Bio-Chemistry',
    desc: 'Deep understanding of human body functions through research and lab practice.',
    icon: Activity,
    color: 'bg-blue-50 text-blue-600',
    type: 'Academic',
    image: physiologyImg,
  },
  {
    title: 'Yoga for Health Promotion',
    desc: 'Yogic practices and lifestyle guidance to promote preventive health and student wellbeing.',
    icon: Flower2,
    color: 'bg-orange-50 text-orange-600',
    type: 'Academic',
    image: yogaImg,
  },
  // Clinical / Hospital Departments
  {
    title: 'Homoeopathy',
    desc: 'Classical & clinical homoeopathic consultations by experienced medical officers.',
    icon: HeartPulse,
    color: 'bg-primary-50 text-primary-600',
    type: 'Clinical',
    image: homoeopathyImg,
  },
  {
    title: 'Practice of Medicine',
    desc: 'Comprehensive primary care with an integrative and holistic approach.',
    icon: Stethoscope,
    color: 'bg-indigo-50 text-indigo-600',
    type: 'Clinical',
    image: medicineImg,
  },
  {
    title: 'OBG',
    desc: 'Obstetrics & Gynaecology care with dedicated specialists and mother-safe protocols.',
    icon: Baby,
    color: 'bg-pink-50 text-pink-600',
    type: 'Clinical',
    image: obgImg,
  },
  {
    title: 'Surgery',
    desc: 'General and OT surgical services with experienced surgeons and OT nursing support.',
    icon: Scissors,
    color: 'bg-slate-50 text-slate-600',
    type: 'Clinical',
    image: surgeryImg,
  },
  {
    title: 'Diagnostics',
    desc: 'Pathology, biochemistry and laboratory services for accurate clinical investigations.',
    icon: Syringe,
    color: 'bg-yellow-50 text-yellow-600',
    type: 'Clinical',
    image: diagnosticsImg,
  },
  {
    title: 'Nursing',
    desc: 'Compassionate inpatient nursing care delivered by a dedicated multi-level nursing team.',
    icon: Users,
    color: 'bg-teal-50 text-teal-600',
    type: 'Clinical',
    image: nursingImg,
  },
  {
    title: 'Physiotherapy',
    desc: 'Rehabilitation and yoga therapy services to support patient recovery and wellness.',
    icon: Activity,
    color: 'bg-lime-50 text-lime-600',
    type: 'Clinical',
    image: physiotherapyImg,
  },
  {
    title: 'Radiology',
    desc: 'X-ray and imaging services for diagnostic support across clinical departments.',
    icon: Building2,
    color: 'bg-sky-50 text-sky-600',
    type: 'Clinical',
    image: radiologyImg,
  },
]

const Departments = () => {
  const [activeTab, setActiveTab] = useState('Academic')

  const filteredDepts = deptData.filter(dept => dept.type === activeTab)

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-200/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 -z-1" />

      <div className="section-container relative z-10">
        {/* Header Section */}
        <div className="max-w-4xl mx-auto text-center mb-16 space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-100/50 text-primary-700 rounded-full font-black text-xs uppercase tracking-widest border border-primary-200"
          >
            Academic & Clinical Infrastructure
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-slate-900 leading-tight uppercase tracking-tighter"
          >
            Our <span className="text-primary-600">Departments</span>
          </motion.h1>
          <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto font-outfit">
            Explore our state-of-the-art facilities dedicated to advanced homoeopathic education and comprehensive patient care.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="max-w-6xl mx-auto mb-16 flex justify-center">
          <div className="p-2 bg-slate-100 rounded-[2rem] flex gap-2">
            {[
              { id: 'Academic', label: 'College Departments', icon: BookOpen },
              { id: 'Clinical', label: 'Hospital Departments', icon: Stethoscope }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-8 py-4 rounded-[1.5rem] font-black text-xs uppercase tracking-widest flex items-center gap-3 transition-all ${activeTab === tab.id ? 'bg-white text-primary-600 shadow-xl' : 'text-slate-500 hover:bg-white/50'}`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Departments Grid */}
        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredDepts.map((dept, i) => (
                <motion.div
                  key={dept.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary-50 transition-colors duration-500" />

                  {dept.image && (
                    <div className="-mx-8 -mt-8 mb-6 h-56 overflow-hidden relative z-10">
                      <img
                        src={dept.image}
                        alt={dept.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}

                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 relative z-10 ${dept.color} group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                    <dept.icon size={32} />
                  </div>
                  
                  <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-primary-600 transition-colors uppercase tracking-tight relative z-10">
                    {dept.title}
                  </h3>
                  
                  <p className="text-slate-500 font-outfit leading-relaxed relative z-10">
                    {dept.desc}
                  </p>
                  
                  <div className="mt-8 h-1 w-12 bg-slate-100 rounded-full group-hover:w-full group-hover:bg-primary-600 transition-all duration-500"></div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  )
}

export default Departments
