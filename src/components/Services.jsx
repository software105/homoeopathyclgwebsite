import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Microscope, Activity, FlaskConical, BookOpen,
  Users, Stethoscope, Baby, Scissors,
  HeartPulse, Syringe, Building2,
  BookMarked, ClipboardList, Flower2
} from 'lucide-react'

const deptData = [
  // Academic / College Departments
  {
    title: 'Homoeopathic Materia Medica',
    desc: 'Comparative study of homoeopathic drugs, their sources, provings and clinical applications.',
    icon: BookMarked,
    color: 'bg-violet-50 text-violet-600',
    type: 'Academic',
  },
  {
    title: 'Organon of Medicine, Homoeopathic Philosophy & Psychology',
    desc: 'The foundational philosophy of classical homoeopathy medicine and its application.',
    icon: BookOpen,
    color: 'bg-emerald-50 text-emerald-600',
    type: 'Academic',
  },
  {
    title: 'Homoeopathic Pharmacy',
    desc: 'Homoeopathic drug preparation and pharmacology in dedicated research wings.',
    icon: FlaskConical,
    color: 'bg-rose-50 text-rose-600',
    type: 'Academic',
  },
  {
    title: 'Homoeopathic Repertory and Case Taking',
    desc: 'Systematic case taking, symptom analysis and repertorisation for accurate remedy selection.',
    icon: ClipboardList,
    color: 'bg-cyan-50 text-cyan-600',
    type: 'Academic',
  },
  {
    title: 'Human Anatomy',
    desc: 'Advanced study of the human structure with dedicated labs and cadaveric dissection.',
    icon: Microscope,
    color: 'bg-amber-50 text-amber-600',
    type: 'Academic',
  },
  {
    title: 'Human Physiology & Bio-Chemistry',
    desc: 'Deep understanding of human body functions through research and lab practice.',
    icon: Activity,
    color: 'bg-blue-50 text-blue-600',
    type: 'Academic',
  },
  {
    title: 'Yoga for Health Promotion',
    desc: 'Yogic practices and lifestyle guidance to promote preventive health and student wellbeing.',
    icon: Flower2,
    color: 'bg-orange-50 text-orange-600',
    type: 'Academic',
  },
  // Clinical / Hospital Departments
  {
    title: 'Homoeopathy',
    desc: 'Classical & clinical homoeopathic consultations by experienced medical officers.',
    icon: HeartPulse,
    color: 'bg-primary-50 text-primary-600',
    type: 'Clinical',
  },
  {
    title: 'Practice of Medicine',
    desc: 'Comprehensive primary care with an integrative and holistic approach.',
    icon: Stethoscope,
    color: 'bg-indigo-50 text-indigo-600',
    type: 'Clinical',
  },
  {
    title: 'OBG',
    desc: 'Obstetrics & Gynaecology care with dedicated specialists and mother-safe protocols.',
    icon: Baby,
    color: 'bg-pink-50 text-pink-600',
    type: 'Clinical',
  },
  {
    title: 'Surgery',
    desc: 'General and OT surgical services with experienced surgeons and OT nursing support.',
    icon: Scissors,
    color: 'bg-slate-50 text-slate-600',
    type: 'Clinical',
  },
  {
    title: 'Diagnostics',
    desc: 'Pathology, biochemistry and laboratory services for accurate clinical investigations.',
    icon: Syringe,
    color: 'bg-yellow-50 text-yellow-600',
    type: 'Clinical',
  },
  {
    title: 'Nursing',
    desc: 'Compassionate inpatient nursing care delivered by a dedicated multi-level nursing team.',
    icon: Users,
    color: 'bg-teal-50 text-teal-600',
    type: 'Clinical',
  },
  {
    title: 'Physiotherapy',
    desc: 'Rehabilitation and yoga therapy services to support patient recovery and wellness.',
    icon: Activity,
    color: 'bg-lime-50 text-lime-600',
    type: 'Clinical',
  },
  {
    title: 'Radiology',
    desc: 'X-ray and imaging services for diagnostic support across clinical departments.',
    icon: Building2,
    color: 'bg-sky-50 text-sky-600',
    type: 'Clinical',
  },
]

const Services = () => {
  return (
    <section id="services" className="bg-white py-16 relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-primary-200/20 rounded-full blur-[100px] -translate-x-1/2 -z-1" />
      
      <div className="section-container">
        <div className="max-w-4xl mx-auto text-center mb-20 space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-100 text-primary-700 rounded-full font-black text-xs uppercase tracking-widest border border-primary-200/50"
          >
            Academic & Clinical Excellence
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-slate-900 leading-tight"
          >
            Our <span className="text-primary-600">Departments</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-500 font-medium max-w-3xl mx-auto leading-relaxed"
          >
            A bridge between quality medical education and high-end patient care — providing hands-on clinical exposure across {deptData.length} active departments.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {deptData.map((dept, i) => (
            <motion.div
              key={dept.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              whileHover={{ y: -12, scale: 1.02 }}
              className="p-10 bg-white border border-slate-100 rounded-[3rem] shadow-xl shadow-slate-200/20 hover:shadow-2xl hover:shadow-primary-100/50 group transition-all duration-500 relative overflow-hidden"
            >
              {/* Type Badge */}
              <div className={`absolute top-0 right-0 px-4 py-1.5 rounded-bl-3xl text-[10px] uppercase font-black tracking-widest ${dept.type === 'Academic' ? 'bg-primary-600 text-white' : 'bg-slate-800 text-white'}`}>
                {dept.type}
              </div>

              <div className={`w-16 h-16 rounded-[1.5rem] ${dept.color} flex items-center justify-center mb-8 shadow-inner group-hover:scale-110 group-hover:rotate-6 transition-transform`}>
                <dept.icon size={32} strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4">{dept.title}</h3>
              <p className="text-slate-500 font-medium leading-relaxed font-outfit text-sm">
                {dept.desc}
              </p>
              
              <div className="mt-8 h-1 w-10 bg-primary-200 rounded-full group-hover:w-full group-hover:bg-primary-600 transition-all duration-500"></div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/faculty" className="btn-primary inline-flex items-center gap-3 px-10 py-5 text-lg shadow-2xl shadow-primary-500/30">
            View All Faculty & Staff
            <Activity size={22} className="opacity-70" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Services
