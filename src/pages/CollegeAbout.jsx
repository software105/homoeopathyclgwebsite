import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, GraduationCap, Building2, Eye, Target, Sparkles, CheckCircle2 } from 'lucide-react'
import campusAerialImg from '../assets/campus-aerial.jpg'

const CollegeAbout = () => {
  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="section-container">
        {/* Header Section */}
        <div className="relative overflow-hidden rounded-[3rem] mb-24 px-6 py-20 md:px-16 md:py-28">
          {/* College Building Background */}
          <div className="absolute inset-0 z-0">
            <img src={campusAerialImg} alt="Aerial view of the Sri Venkateswara Homoeopathy Medical College &amp; Hospital campus at sunset" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/5 to-white/40"></div>
          </div>

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/90 text-primary-700 rounded-full font-black text-xs uppercase tracking-widest border border-primary-200 shadow-sm"
          >
            Institutional Profile
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black text-slate-900 leading-tight [text-shadow:0_0_18px_rgba(255,255,255,1),0_0_36px_rgba(255,255,255,0.95),0_2px_4px_rgba(255,255,255,1)]"
          >
            About <span className="text-primary-700">College</span>
          </motion.h1>
          <p className="text-xl text-slate-800 font-semibold max-w-3xl mx-auto leading-relaxed [text-shadow:0_0_14px_rgba(255,255,255,1),0_0_28px_rgba(255,255,255,0.95)]">
            Founded with the vision of merging the ancient wisdom of homoeopathy with modern medical infrastructure, Healing Hands stands as a beacon of clinical and academic excellence.
          </p>
          </div>
        </div>

        {/* Vision & Mission Cards - Updated to Light Themes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-12 bg-primary-50 rounded-[4rem] text-slate-900 border border-primary-100 shadow-xl relative overflow-hidden group"
          >
            <Eye size={100} className="absolute -top-6 -right-6 text-primary-600/10 group-hover:text-primary-600/20 transition-all duration-700 -rotate-12" />
            <h2 className="text-4xl font-black mb-8 flex items-center gap-4">
              <span className="p-3 bg-primary-600 rounded-2xl shadow-lg shadow-primary-600/30 text-white">
                <Sparkles size={24} />
              </span>
              Our Vision
            </h2>
            <p className="text-lg text-slate-600 font-medium leading-relaxed font-outfit relative z-10">
              To be a global leader in Homoeopathic medical education, setting benchmarks in research-driven natural healthcare and fostering a compassionate community of physicians who heal the world holistically.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-12 bg-white border border-slate-100 rounded-[4rem] shadow-2xl relative overflow-hidden group"
          >
            <Target size={100} className="absolute -top-6 -right-6 text-slate-100 group-hover:text-primary-600/10 transition-all duration-700 rotate-12" />
            <h2 className="text-4xl font-black text-slate-900 mb-8 flex items-center gap-4">
              <span className="p-3 bg-slate-100 rounded-2xl shadow-lg text-primary-600">
                <Target size={24} />
              </span>
              Our Mission
            </h2>
            <p className="text-lg text-slate-500 font-medium leading-relaxed font-outfit relative z-10">
              The Divine Mission &mdash; Our mission is to provide rigorous clinical training, state-of-the-art laboratory infrastructure, and research opportunities that empower our students to master the art and science of Homoeopathy.
            </p>
          </motion.div>
        </div>

        {/* Core Values Section */}
        <div className="bg-slate-50 py-24 px-12 rounded-[5rem] border border-slate-100">
          <div className="max-w-2xl mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900">Core Values</h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">The foundations of our excellence</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Academic Integrity', icon: GraduationCap, desc: 'Highest standard of ethics in teaching and examinations.' },
              { title: 'Research Prowess', icon: Building2, desc: 'Continuously pushing boundaries in clinical drug validation.' },
              { title: 'Patient Centricity', icon: ShieldCheck, desc: 'Treating the patient as a whole, not just the disease.' }
            ].map((value, i) => (
              <motion.div
                 key={value.title}
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.1 }}
                 className="space-y-6"
              >
                 <div className="w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center text-primary-600 border border-slate-100 group-hover:bg-primary-600 group-hover:text-white transition-all">
                    <value.icon size={32} />
                 </div>
                 <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">{value.title}</h3>
                 <p className="text-slate-500 font-medium font-outfit leading-relaxed">{value.desc}</p>
                 <div className="flex items-center gap-2 text-emerald-500 text-xs font-black uppercase tracking-widest">
                    <CheckCircle2 size={16} />
                    Established Value
                 </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CollegeAbout
