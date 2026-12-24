import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ClipboardList, Phone, Mail, Send, Check, CheckCircle2 } from 'lucide-react'

const checklist = [
  '10+2 (Intermediate) marks memorandum',
  'NEET-UG scorecard for the admission year',
  'Transfer Certificate and Study Certificates',
  'Caste and Income certificates, where applicable',
  'Aadhaar card and recent passport-size photographs'
]

const ApplicationForm = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    qualification: '',
    neet: '',
    address: '',
    message: ''
  })
  const [isSent, setIsSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSent(true)
    setTimeout(() => setIsSent(false), 3000)
  }

  const field = (key) => ({
    value: formState[key],
    onChange: (e) => setFormState({ ...formState, [key]: e.target.value }),
    className:
      'w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl font-medium text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-primary-500 transition-colors'
  })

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
            Admissions 2026&ndash;27
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-slate-900 leading-tight"
          >
            Application <span className="text-primary-600">Form</span>
          </motion.h1>
          <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto font-outfit">
            Apply for First BHMS at Sri Venkateswara Homoeopathy Medical College &amp; Hospital. Complete the form below and our admissions office will contact you with the next steps.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Side column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-8 bg-primary-50 border border-primary-100 rounded-[2.5rem] space-y-5">
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Documents Required</h3>
              <ul className="space-y-3">
                {checklist.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-600 font-medium font-outfit text-sm leading-relaxed">
                    <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-1" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {[
              { icon: Phone, title: 'Admissions Helpline', desc: '7396530710, 6303643218, 944058616', color: 'bg-blue-500' },
              { icon: Mail, title: 'Email', desc: 'svhmch.rvs@gmail.com', color: 'bg-amber-500' }
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 bg-white border border-slate-100 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300 flex items-start gap-5 group"
              >
                <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
                  <item.icon size={22} />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900 uppercase tracking-tight">{item.title}</h3>
                  <p className="text-slate-500 font-medium font-outfit text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-8 p-10 md:p-14 bg-slate-50 border border-slate-100 rounded-[3rem] shadow-xl"
          >
            <h2 className="text-3xl font-black text-slate-900 mb-10 flex items-center gap-4">
              <span className="p-3 bg-primary-600 rounded-2xl shadow-lg shadow-primary-600/30 text-white">
                <ClipboardList size={24} />
              </span>
              Applicant Details
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 ml-1 uppercase tracking-[2px]">Full Name</label>
                  <input type="text" required placeholder="As per SSC records" {...field('name')} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 ml-1 uppercase tracking-[2px]">Date Of Birth</label>
                  <input type="date" required {...field('dob')} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 ml-1 uppercase tracking-[2px]">Email Address</label>
                  <input type="email" required placeholder="you@example.com" {...field('email')} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 ml-1 uppercase tracking-[2px]">Phone Number</label>
                  <input type="tel" required placeholder="+91 000-000-0000" {...field('phone')} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 ml-1 uppercase tracking-[2px]">Qualification</label>
                  <input type="text" required placeholder="e.g. Intermediate (MPC / BiPC)" {...field('qualification')} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 ml-1 uppercase tracking-[2px]">NEET Roll No. / Rank</label>
                  <input type="text" placeholder="If available" {...field('neet')} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 ml-1 uppercase tracking-[2px]">Address</label>
                <textarea rows={3} required placeholder="Full postal address with pin code" {...field('address')} className={`${field('address').className} resize-none`} />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 ml-1 uppercase tracking-[2px]">Additional Information</label>
                <textarea rows={3} placeholder="Anything you would like the admissions office to know" {...field('message')} className={`${field('message').className} resize-none`} />
              </div>

              <button
                type="submit"
                className="w-full md:w-auto px-10 py-5 bg-primary-600 text-white rounded-2xl font-black uppercase tracking-widest text-sm shadow-lg shadow-primary-600/30 hover:bg-primary-700 transition-all duration-300 flex items-center justify-center gap-3 group"
              >
                {isSent ? (
                  <>
                    Application Received
                    <Check size={22} />
                  </>
                ) : (
                  <>
                    Submit Application
                    <Send size={22} className="-rotate-45 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>

              <p className="text-xs text-slate-400 font-medium pt-2">
                Submitting this form registers your interest. Final admission is subject to NEET-UG qualification and the counselling process notified by the competent authority.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default ApplicationForm
