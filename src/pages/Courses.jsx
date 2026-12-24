import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GraduationCap, Clock, Users, ShieldCheck, ArrowRight } from 'lucide-react'
import aboutImage from '../assets/hero-bg.png'
import degreeImage from '../assets/opd-muthirevula/WhatsApp Image 2026-08-10 at 3.33.45 PM.jpeg'

const highlights = [
  { label: 'Course', value: 'BHMS', icon: GraduationCap },
  { label: 'Duration', value: '5½ Years', icon: Clock },
  { label: 'Annual Intake', value: '100', icon: Users },
  { label: 'Approval', value: 'NCH', icon: ShieldCheck }
]

const curriculum = [
  {
    details: '1st BHMS',
    duration: '1-1/2 Years',
    subjects: [
      'Anatomy',
      'Physiology & Biochemistry',
      'Homoeopathic Pharmacy',
      'Homoeopathic Materia Medica',
      'Organon of Medicine & Homoeopathic Philosophy'
    ]
  },
  {
    details: '2nd BHMS',
    duration: '1 Year',
    subjects: [
      'Pathology, Microbiology and Parasitology',
      'Forensic Medicine & Toxicology',
      'Homoeopathic Materia Medica',
      'Organon of Medicine & Homoeopathic Philosophy'
    ]
  },
  {
    details: '3rd BHMS',
    duration: '1 Year',
    subjects: [
      'Surgery',
      'Obstetrics and Gynaecology',
      'Organon of Medicine & Homoeopathic Philosophy',
      'Homoeopathic Materia Medica'
    ]
  },
  {
    details: '4th BHMS',
    duration: '1 Year',
    subjects: [
      'Practice of Medicine',
      'Homoeopathic Repertory',
      'Community Medicine',
      'Organon of Medicine & Homoeopathic Philosophy'
    ]
  },
  {
    details: 'Internship',
    duration: '1 Year',
    subjects: ['1 Year in the college hospital']
  }
]

const Courses = () => {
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
            Undergraduate Programme
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-slate-900 leading-tight"
          >
            Courses &mdash; <span className="text-primary-600">BHMS</span>
          </motion.h1>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {highlights.map((h, i) => (
            <motion.div
              key={h.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="p-8 bg-primary-50 border border-primary-100 rounded-[2.5rem] shadow-sm space-y-4"
            >
              <div className="w-14 h-14 bg-primary-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary-600/30">
                <h.icon size={24} />
              </div>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[2px]">{h.label}</p>
              <p className="text-3xl font-black text-slate-900">{h.value}</p>
            </motion.div>
          ))}
        </div>

        {/* About BHMS */}
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-primary-700 uppercase tracking-tight mb-12">About BHMS</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <p className="text-lg text-slate-600 font-medium leading-relaxed font-outfit">
                <span className="font-black text-primary-700">Bachelor of Homoeopathic Medicine &amp; Surgery</span> is a five-year undergraduate academic degree which offers knowledge about homoeopathic medicines and the homoeopathic system. Within the time frame of 5½ years, it is mandatory for students to undertake an internship at the hospital.
              </p>
              <p className="text-lg text-slate-600 font-medium leading-relaxed font-outfit">
                Homoeopathy is a holistic medical system involving the treatment of patients by enhancing the body&rsquo;s natural healing system. It is practised by trained homoeopaths who are experienced and qualified to advise and prescribe medications as per their diagnosis. Homoeopathy has carved a niche for itself among the various schools of medicine.
              </p>
              <p className="text-lg text-slate-600 font-medium leading-relaxed font-outfit">
                <span className="font-black text-primary-700">Bachelor of Homoeopathic Medicine and Surgery</span> or <span className="font-black text-primary-700">BHMS</span> is a graduate degree programme in homoeopathy that covers the knowledge of homoeopathic medicine. Upon completion of this degree, students are eligible to practise as doctors in the homoeopathic medical domain. Today, homoeopathic medicine is increasingly preferred by students wanting to pursue a career in medicine.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-[2.5rem] overflow-hidden border border-primary-100 shadow-xl"
            >
              <img src={aboutImage} alt="Homoeopathic medicines and remedies" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>

        <div className="h-px bg-primary-100 mb-20" />

        {/* Degree Course */}
        <div className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[2.5rem] overflow-hidden border border-primary-100 shadow-xl order-2 lg:order-1"
          >
            <img src={degreeImage} alt="Physician consulting a patient at the college hospital" className="w-full h-full object-cover" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 order-1 lg:order-2"
          >
            <h2 className="text-4xl md:text-5xl font-black text-primary-700 uppercase tracking-tight">Degree Course: BHMS</h2>
            <p className="text-lg text-slate-600 font-medium leading-relaxed font-outfit">
              <span className="font-black text-primary-700">(Bachelor of Homoeopathic Medicine and Surgery)</span> as per the curriculum prescribed by Dr. NTR University of Health Sciences and the National Commission for Homoeopathy, New Delhi.
            </p>
            <div className="space-y-2">
              <h3 className="text-xl font-black text-primary-700 uppercase tracking-tight">Duration of Course</h3>
              <p className="text-lg text-slate-600 font-medium leading-relaxed font-outfit">
                Total 5½ years course which includes one year compulsory internship.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-black text-primary-700 uppercase tracking-tight">Eligibility</h3>
              <p className="text-lg text-slate-600 font-medium leading-relaxed font-outfit">
                Pass in 10+2 (Intermediate) with Physics, Chemistry and Biology, along with a qualifying rank in NEET-UG. Admission is through the counselling process notified by the competent authority.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="h-px bg-primary-100 mb-20" />

        {/* Curriculum */}
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-primary-700 uppercase tracking-tight text-center mb-14">Curriculum</h2>

          <div className="overflow-x-auto rounded-[2rem] border border-primary-100 shadow-lg">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="bg-white">
                  <th className="px-8 py-5 text-sm font-black text-slate-900 uppercase tracking-widest border-b border-primary-100 text-center">Details</th>
                  <th className="px-8 py-5 text-sm font-black text-slate-900 uppercase tracking-widest border-b border-primary-100 text-center">Duration</th>
                  <th className="px-8 py-5 text-sm font-black text-slate-900 uppercase tracking-widest border-b border-primary-100 text-center">Subjects</th>
                </tr>
              </thead>
              <tbody>
                {curriculum.map((row, i) => (
                  <tr key={row.details} className={i % 2 === 0 ? 'bg-primary-50/60' : 'bg-white'}>
                    <td className="px-8 py-6 font-black text-slate-900 text-center align-middle border-b border-primary-100 whitespace-nowrap">
                      {row.details}
                    </td>
                    <td className="px-8 py-6 font-bold text-slate-600 text-center align-middle border-b border-primary-100 whitespace-nowrap">
                      {row.duration}
                    </td>
                    <td className="px-8 py-6 border-b border-primary-100">
                      <ul className="space-y-2">
                        {row.subjects.map((s) => (
                          <li key={s} className="flex items-start gap-2 text-slate-600 font-medium font-outfit">
                            <ArrowRight size={16} className="text-primary-600 shrink-0 mt-1" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* CTA */}
        <div className="p-10 md:p-14 bg-primary-50 border border-primary-100 rounded-[3rem] flex flex-col md:flex-row items-start md:items-center gap-8 justify-between">
          <div className="space-y-3 max-w-2xl">
            <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Admissions Open For 2026&ndash;27</h3>
            <p className="text-slate-600 font-medium font-outfit leading-relaxed">
              Applications are now being accepted for First BHMS. Fill in the application form online and our admissions team will get in touch.
            </p>
          </div>
          <Link
            to="/college/application"
            className="px-8 py-5 bg-primary-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg shadow-primary-600/30 hover:bg-primary-700 transition-all duration-300 flex items-center gap-3 shrink-0 group"
          >
            Application Form
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Courses
