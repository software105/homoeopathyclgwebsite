import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Medal, Globe2, Heart, ShieldCheck } from 'lucide-react'
import vcImg from '../assets/VC.jpg.png'

const ViceChairmanDesk = () => {
  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="section-container">
        {/* Header Section - MATCHING CHAIRMAN'S DESIGN EXACTLY */}
        <div className="max-w-4xl mx-auto text-center mb-20 space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-100/50 text-primary-700 rounded-full font-black text-xs uppercase tracking-widest border border-primary-200"
          >
            Management Leadership
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-slate-900 leading-tight uppercase tracking-tighter"
          >
            Shri Ravuri V. <br /> <span className="text-primary-600">Srinivas</span>
          </motion.h1>

          <p className="text-lg font-black text-slate-500 uppercase tracking-widest border-t-2 border-primary-600 pt-4 w-fit mx-auto">
            Vice Chairman, SV Group of Educational Institutions
          </p>
          
          <div className="flex justify-center mt-4">
             <span className="text-[10px] font-black text-primary-600 bg-primary-50 px-4 py-1 rounded-full border border-primary-100 uppercase tracking-[3px]">
               B.Tech., MBA (UK)
             </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          {/* Detailed Content Column */}
          <div className="lg:col-span-8 order-2 lg:order-1 space-y-12">
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="space-y-8 text-slate-600 font-outfit text-lg font-medium leading-[1.8]"
            >
               <p className="first-letter:text-8xl first-letter:font-black first-letter:text-primary-600 first-letter:float-left first-letter:mr-4 first-letter:mt-2">
                 Shri Ravuri V. Srinivas, B.Tech., MBA (UK) is the Vice-Chairman for Srinivasa Educational Academy and playing a proactive role in the management of 23 Educational Institutions in various fields of study. He did his MBA from CARDIFF University, Wales (7th Best University in U.K.) specializing in Finance and Marketing as Major.
               </p>

               {/* Qualifications Highlight */}
               <div className="bg-slate-50 rounded-[3rem] p-10 border border-slate-100 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary-600/10 transition-all duration-700" />
                  <h3 className="text-xl font-black uppercase tracking-[3px] flex items-center gap-3 mb-6 text-slate-900">
                    <GraduationCap size={28} className="text-primary-600" />
                    Qualifications
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                     <div className="space-y-2 border-l-2 border-primary-600/20 pl-6">
                        <span className="block text-[10px] font-black uppercase tracking-widest text-primary-600">Undergraduate</span>
                        <p className="font-bold text-sm leading-relaxed text-slate-700">Bachelors in Technology (CSE) from JNTU, Hyderabad.</p>
                     </div>
                     <div className="space-y-2 border-l-2 border-primary-600/20 pl-6">
                        <span className="block text-[10px] font-black uppercase tracking-widest text-primary-600">Postgraduate</span>
                        <p className="font-bold text-sm leading-relaxed text-slate-700">MBA from Cardiff Business School, Cardiff University, UK.</p>
                     </div>
                  </div>
               </div>
               
               <p>
                 Recognizing his leadership, the National Media has consistently ranked the educational institutions under his management among top colleges in India. Under his leadership “Sri Venkateswara College of Engineering & Technology (SVCET)” became Youngest College in Andhra Pradesh to get NBA Accredited. The College has made its mark as an Institute of Excellence across the World.
               </p>

               <div className="p-10 border border-primary-100 rounded-[3rem] bg-primary-50/30 flex flex-col md:flex-row gap-10 shadow-sm">
                  <div className="flex-1 space-y-4">
                     <div className="flex items-center gap-3 text-primary-600">
                        <Globe2 size={24} />
                        <h4 className="font-black text-lg uppercase tracking-tight">Global Footprint</h4>
                     </div>
                     <p className="text-sm font-bold text-slate-500 leading-relaxed">
                        More than 280 foreign students from various countries including Malaysia, Sudan, Tanzania, UAE, Kuwait, Nepal, Bhutan, Sri Lanka etc., are pursuing their courses in group institutions.
                     </p>
                  </div>
                  <div className="flex-1 space-y-4 border-t md:border-t-0 md:border-l border-primary-100 pt-6 md:pt-0 md:pl-10">
                     <div className="flex items-center gap-3 text-primary-600">
                        <ShieldCheck size={24} />
                        <h4 className="font-black text-lg uppercase tracking-tight">Accreditations</h4>
                     </div>
                     <p className="text-sm font-bold text-slate-500 leading-relaxed">
                        The college has been accredited by NAAC (Bangalore) and NBA Under Tier-I (New Delhi). Granted Autonomous status by UGC from 2011-12.
                     </p>
                  </div>
               </div>

               <p>
                 The college has been recognized under 12(B) and 2(F) and is deemed fit to receive the assistance from the central government. The College has become preferred destination for top companies in India. Top companies recruited from the campus include Infosys, Wipro, Accenture, CSC, KPIT Cummins, Robert Bosch, Mahindra Satyam.
               </p>

               {/* Award Timeline - Mobile Only */}
               <div className="lg:hidden space-y-6 pt-10 w-full mt-10">
                  <div className="flex items-center gap-3 mb-4">
                     <Medal className="text-primary-600" size={24} />
                     <h4 className="font-black uppercase tracking-widest text-[10px] text-slate-400">Award Recognition</h4>
                  </div>
                  {[
                    { title: 'Nandi Award', year: '2003', desc: 'Best Children\'s Film "Little Hearts"' },
                    { title: 'Bharati Jyoti Award', year: '2000', desc: 'Outstanding achievements' },
                    { title: 'Educational Promoter', year: '1993', desc: 'Vijaya-Bhargavi Stage Award' },
                  ].map((award) => (
                     <div key={award.year} className="p-6 bg-slate-50 border border-slate-100 rounded-2xl flex gap-4 hover:bg-white hover:border-primary-100 hover:shadow-xl transition-all group">
                        <div className="w-1 bg-primary-600/30 rounded-full group-hover:bg-primary-600 transition-all" />
                        <div>
                           <span className="block text-[9px] font-black uppercase text-primary-600 mb-1">{award.year}</span>
                           <h5 className="font-black text-slate-900 text-sm">{award.title}</h5>
                           <p className="text-[10px] text-slate-500 font-bold mt-1">{award.desc}</p>
                        </div>
                     </div>
                  ))}
               </div>

               {/* Social Interest Section */}
               <div className="pt-10 space-y-8 border-t border-slate-100">
                  <div className="flex items-center gap-4">
                     <div className="p-3 bg-rose-50 rounded-2xl text-rose-500">
                        <Heart size={32} />
                     </div>
                     <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Social Interest</h2>
                  </div>
                  <p className="text-lg leading-relaxed text-slate-600 italic border-l-4 border-rose-500 pl-8 py-2">
                    A Public Charitable Trust has been instituted under the name Smt Haarika Memorial Literary and Cultural Association with a view to provide assistance to educational, cultural and charitable causes.
                  </p>
                  <div className="p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm">
                     <p className="text-sm font-bold text-slate-500 leading-relaxed">
                        Is instrumental in starting <strong className="text-primary-600 uppercase tracking-[2px]">“Helping Hands”</strong> an organization of like-minded individuals organizing various welfare initiatives.
                     </p>
                  </div>
               </div>
            </motion.div>
          </div>

          {/* Image & Key Stats Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-36 order-1 lg:order-2 space-y-8">
             <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="relative"
             >
                <div className="rounded-[3rem] overflow-hidden shadow-2xl border-[8px] border-white group">
                  <img src={vcImg} alt="Shri Ravuri V. Srinivas" className="w-full h-auto group-hover:scale-105 transition-transform duration-700" />
                </div>
             </motion.div>

             {/* Award Timeline - Desktop Only */}
             <div className="hidden lg:block space-y-6">
                <div className="flex items-center gap-3 mb-4">
                   <Medal className="text-primary-600" size={24} />
                   <h4 className="font-black uppercase tracking-widest text-[10px] text-slate-400">Award Recognition</h4>
                </div>
                {[
                  { title: 'Nandi Award', year: '2003', desc: 'Best Children\'s Film "Little Hearts"' },
                  { title: 'Bharati Jyoti Award', year: '2000', desc: 'Outstanding achievements' },
                  { title: 'Educational Promoter', year: '1993', desc: 'Vijaya-Bhargavi Stage Award' },
                ].map((award) => (
                   <div key={award.year} className="p-6 bg-slate-50 border border-slate-100 rounded-2xl flex gap-4 hover:bg-white hover:border-primary-100 hover:shadow-xl transition-all group">
                      <div className="w-1 bg-primary-600/30 rounded-full group-hover:bg-primary-600 transition-all" />
                      <div>
                         <span className="block text-[9px] font-black uppercase text-primary-600 mb-1">{award.year}</span>
                         <h5 className="font-black text-slate-900 text-sm">{award.title}</h5>
                         <p className="text-[10px] text-slate-500 font-bold mt-1">{award.desc}</p>
                      </div>
                   </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ViceChairmanDesk
