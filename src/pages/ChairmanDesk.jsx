import React from 'react'
import { motion } from 'framer-motion'
import { Quote, Award, Medal, Star, Building2 } from 'lucide-react'
import chairmanImg from '../assets/CHAIRMAN.jpg'

const ChairmanDesk = () => {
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
            Founder & Chairman
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-slate-900 leading-tight uppercase tracking-tighter"
          >
            Dr. Ravuri <br /> <span className="text-primary-600">Venkataswamy</span>
          </motion.h1>
          <p className="text-lg font-black text-slate-500 uppercase tracking-widest border-t-2 border-primary-600 pt-4 w-fit mx-auto">
            Founder and Chairman, SV Group of Educational Institutions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          {/* Image Column */}
          <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-36">
             <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="relative"
             >
                <div className="rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white group">
                  <img src={chairmanImg} alt="Dr. Ravuri Venkataswamy" className="w-full h-auto group-hover:scale-105 transition-transform duration-700" />
                </div>
             </motion.div>

             {/* Motto Banner */}
             <div className="hidden lg:block p-10 bg-primary-50 rounded-[3.5rem] border border-primary-100 text-slate-900 space-y-4 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary-600/10 transition-all duration-700" />
                <h3 className="text-xl font-black uppercase tracking-[3px] flex items-center gap-2">
                   <Building2 size={24} className="text-primary-600" />
                   Mission
                </h3>
                <p className="text-slate-600 font-medium italic font-outfit leading-relaxed relative z-10">
                  "Education for Peace" - Promoting technical and medical education catering to the aspirations of the people.
                </p>
             </div>
          </div>

          {/* Detailed Content Column */}
          <div className="lg:col-span-8 space-y-10">
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="space-y-8 text-slate-600 font-outfit text-lg font-medium leading-[1.8]"
            >
               <p className="first-letter:text-8xl first-letter:font-black first-letter:text-primary-600 first-letter:float-left first-letter:mr-4 first-letter:mt-2">
                 Dr. R. Venkataswamy, S/o. late B. Kanakaiah - a well known Educationist and philanthropist of this region. With a keen interest to promote education in the Rockwell Rapidswarm Region of Andhra Pradesh, with a motto of "Education for Peace" he has hosted an educational society in the name of "Srinivasa Educational Academy”.
               </p>
               
               <p>
                 In the year 1998 with fellow philanthropists and educationists of this area. He has established Sri Venkateswara School of Nursing & Sri Srinivasa MPHW (F) Training Institute in 1986 which is affiliated to Director of Medical Education, Hyderabad and recognized by Indian Nursing Council, New Delhi. In the year 1992 he has started Sri R.K.M. Law College, affiliated to the S.V. University, Tirupathi and recognized by Bar Council of India, New Delhi.
               </p>

               <p>
                 With this experience and an intention to provide quality technical education, which will provide self employment to the youth of this region, he has established Sri Venkateswara College of Engineering & Technology in the year 1998. It is approved by AICTE, New Delhi and Accredited by National Board of Accreditation under Tier -I and affiliated to Jawaharlal Nehru Technological University Anantapur, Ananthapuramu. In a span of about 9 years it is recognized as one of the best colleges in A.P. state with 2 Gold Medals and 95% and above results in all these years. This Institution is ranked 3rd in Andhra Pradesh and 30th in India by CSR-GHRDC Survey, Competition Success Review 2010. At present this institution is offering 10 B.Tech programmes and 13 M.Tech programmes. The college campus with excellent buildings in 40 Acres of land is located on R.V.S. Nagar, adjacent to the proposed RVS Medical College.
               </p>

               <p>
                 Dr. R. Venkataswamy has adequate experience in the activity of establishing and running educational institutions and he proved himself as a successful educationist. Johnson & Wales University, Rhode Island has conferred Honorary Degree, Doctor of Philosophy – Ph.D. in Education on R. Venkataswamy, the Chairman of the Institution for his research on Education in India. He is playing a major role in the state for the development of Technical education.
               </p>

               <p>
                 He is very fair in his activities and an intelligent capitalist, educationist and with the back ground of successful and vast experience in running the Sri Venkateswara College of Engineering & Technology (Autonomous) and other educational institutions, and started RVS Hospitals at chittoor to render medical services to the poor and he has proposed to take up a big venture of establishing RVS Institute of Medical Sciences for promoting medical education catering to the aspirations of the people of Chittoor district and some parts of neighbouring district like Kadapa, Kurnool, Anantapur, and Nellore.
               </p>
            </motion.div>

            {/* Motto Banner - Mobile Only */}
            <div className="lg:hidden p-10 bg-primary-50 rounded-[3.5rem] border border-primary-100 text-slate-900 space-y-4 relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary-600/10 transition-all duration-700" />
               <h3 className="text-xl font-black uppercase tracking-[3px] flex items-center gap-2">
                  <Building2 size={24} className="text-primary-600" />
                  Mission
               </h3>
               <p className="text-slate-600 font-medium italic font-outfit leading-relaxed relative z-10">
                 "Education for Peace" - Promoting technical and medical education catering to the aspirations of the people.
               </p>
            </div>

            {/* Awards Received Section */}
            <div className="pt-16 border-t border-slate-100 space-y-12">
               <div className="flex items-center gap-5">
                  <div className="p-4 bg-primary-100 rounded-2xl text-primary-600">
                    <Medal size={40} />
                  </div>
                  <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">Awards Received</h2>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {[
                    { title: 'Best Educational Promoter', body: 'Vijaya- Bhargavi Stage Award', context: 'Ravindra Bharathi, Hyderabad (15.07.1993)' },
                    { title: 'Bharati Jyoti Award', body: 'Intl Integrity Peace & Friendship Society', context: 'Score of outstanding achievements (2000)' },
                    { title: 'Nandi Award', body: 'Honorable Chief Minister of A.P.', context: 'Best Children\'s Film "Little Hearts" (2000-2001)' }
                  ].map((award, i) => (
                    <motion.div
                       key={award.title}
                       initial={{ opacity: 0, x: 20 }}
                       whileInView={{ opacity: 1, x: 0 }}
                       viewport={{ once: true }}
                       transition={{ delay: i * 0.1 }}
                       className="p-10 bg-slate-50 border border-slate-100 rounded-[3rem] hover:border-primary-600 hover:bg-white transition-all duration-500 shadow-sm hover:shadow-xl group flex flex-col justify-between"
                    >
                       <div>
                          <Star className="text-primary-600 group-hover:scale-125 transition-transform mb-6" size={28} />
                          <h3 className="text-2xl font-black uppercase tracking-tight mb-2 leading-none">{award.title}</h3>
                          <p className="text-xs font-black uppercase tracking-[3px] text-primary-600 opacity-80 mb-4">{award.body}</p>
                       </div>
                       <div className="h-px w-20 bg-slate-200 group-hover:bg-primary-600 transition-all mb-6" />
                       <p className="text-xs font-outfit opacity-60 leading-relaxed italic">{award.context}</p>
                    </motion.div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChairmanDesk
