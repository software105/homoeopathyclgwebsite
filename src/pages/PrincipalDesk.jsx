import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Quote } from 'lucide-react'
import principalImg from '../assets/principal-soniya-bhatnagar-sharma.jpg'

const PrincipalDesk = () => {
   return (
      <div className="pt-32 pb-24 bg-white min-h-screen">
         <div className="section-container">
            {/* Header Section */}
            <div className="max-w-4xl mx-auto text-center mb-20 space-y-6">
               <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-100/50 text-primary-700 rounded-full font-black text-xs uppercase tracking-widest border border-primary-200"
               >
                  Academic Leadership
               </motion.div>

               <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-5xl md:text-7xl font-black text-slate-900 leading-tight uppercase tracking-tighter"
               >
                  <span className="text-primary-600">Dr. Soniya</span> <br /> Bhatnagar Sharma
               </motion.h1>

               <p className="text-lg font-black text-slate-500 uppercase tracking-widest border-t-2 border-primary-600 pt-4 w-fit mx-auto text-center space-y-1">
                  <span className="block text-slate-700">Principal &amp; Medical Superintendent,</span>
                  <span className="block">Sri Venkateswara Homoeopathy Medical College &amp; Hospital</span>
               </p>

               <div className="flex justify-center flex-wrap gap-3 mt-4">
                  {['B.H.M.S.', 'M.D. (HMM)'].map(deg => (
                     <span key={deg} className="text-[10px] font-black text-primary-600 bg-primary-50 px-4 py-1 rounded-full border border-primary-100 uppercase tracking-[3px]">
                        {deg}
                     </span>
                  ))}
               </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
               {/* Detailed Content Column */}
               <div className="lg:col-span-8 order-2 lg:order-1 space-y-12">
                  <motion.div
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     className="space-y-10 text-slate-600 font-outfit text-lg font-medium leading-[1.8]"
                  >

                     {/* Message from the Principal */}
                     <div className="space-y-6">
                        <div className="flex items-center gap-3 text-slate-900 border-b border-slate-100 pb-4">
                           <Quote size={28} className="text-primary-600" />
                           <h3 className="text-2xl font-black uppercase tracking-tight">Message from the Principal</h3>
                        </div>

                        <p className="border-l-4 border-primary-600 pl-6">
                           It gives me immense pleasure to welcome you to Sri Venkateswara Homoeopathy Medical College & Hospital. Our institution is committed to nurturing competent, compassionate and ethical homoeopathic physicians who carry forward the principles laid down by Dr. Samuel Hahnemann.
                        </p>

                        <p>
                           Quality medical education rests on three pillars — a strong foundation in the fundamentals of Homoeopathy, rigorous clinical training at the bedside, and a culture of enquiry that encourages students to observe, question and learn. Through our well-equipped departments, laboratories, library and a busy teaching hospital serving the community, our students gain confidence in both the classroom and the clinic.
                        </p>

                        <p>
                           Beyond academics, we place equal emphasis on discipline, empathy and service. Our regular medical camps and outreach programmes carry Homoeopathy to the doorstep of rural families, and give our students their earliest lessons in responsibility towards society.
                        </p>

                        <p>
                           I invite students, parents and well-wishers to join us in this journey of learning and healing. My doors, and those of my faculty, are always open to you.
                        </p>
                     </div>

                     {/* Qualifications Highlight */}
                     <div className="bg-slate-50 rounded-[3rem] p-10 border border-slate-100 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary-600/10 transition-all duration-700" />
                        <h3 className="text-xl font-black uppercase tracking-[3px] flex items-center gap-3 mb-6 text-slate-900">
                           <GraduationCap size={28} className="text-primary-600" />
                           Educational Qualifications
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                           <div className="space-y-2 border-l-2 border-primary-600/20 pl-6">
                              <span className="block text-[10px] font-black uppercase tracking-widest text-primary-600">Under Graduate</span>
                              <p className="font-bold text-sm leading-relaxed text-slate-700">B.H.M.S. — Bachelor of Homoeopathic Medicine & Surgery</p>
                           </div>
                           <div className="space-y-2 border-l-2 border-primary-600/20 pl-6">
                              <span className="block text-[10px] font-black uppercase tracking-widest text-primary-600">Post Graduate</span>
                              <p className="font-bold text-sm leading-relaxed text-slate-700">M.D. (HMM) — Homoeopathic Materia Medica</p>
                           </div>
                        </div>
                     </div>

                  </motion.div>
               </div>

               {/* Image Column */}
               <div className="lg:col-span-4 lg:sticky lg:top-36 order-1 lg:order-2 space-y-8">
                  <motion.div
                     initial={{ opacity: 0, scale: 0.9 }}
                     animate={{ opacity: 1, scale: 1 }}
                     className="relative"
                  >
                     <div className="rounded-[3rem] overflow-hidden shadow-2xl border-[8px] border-white group bg-slate-100 flex items-center justify-center">
                        <img src={principalImg} alt="Dr. Soniya Bhatnagar Sharma" className="w-full h-auto object-cover object-top group-hover:scale-105 transition-transform duration-700 aspect-[3/4]" />
                     </div>
                  </motion.div>

               </div>
            </div>
         </div>
      </div>
   )
}

export default PrincipalDesk
