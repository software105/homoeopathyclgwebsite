import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarCheck, Phone, Clock, Send, Check, Stethoscope } from 'lucide-react'

const departments = [
  'General Homoeopathy',
  'Practice of Medicine',
  'Obstetrics & Gynaecology',
  'Surgery',
  'Paediatrics',
  'Skin & Dermatology',
  'Psychiatry & Counselling'
]

const Appointment = () => {
  const [formState, setFormState] = useState({ name: '', phone: '', department: '', date: '', message: '' })
  const [isSent, setIsSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSent(true)
    setTimeout(() => setIsSent(false), 3000)
  }

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="section-container">
        {/* Header Section */}
        <div className="max-w-4xl mx-auto text-center mb-20 space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-100 text-primary-700 rounded-full font-black text-xs uppercase tracking-widest border border-primary-200"
          >
            Book A Consultation
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-slate-900 leading-tight"
          >
            Doctor <span className="text-primary-600">Appointment</span>
          </motion.h1>
          <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto font-outfit">
            Request a consultation with our physicians. Share your details below and our front desk will confirm your slot over the phone.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Info Column */}
          <div className="lg:col-span-4 space-y-6">
            {[
              { icon: Phone, title: 'Call To Book', desc: '+91 7396530710', color: 'bg-blue-500' },
              { icon: Clock, title: 'OPD Timings', desc: 'Mon - Sat, 9:00 AM - 4:00 PM', color: 'bg-primary-600' },
              { icon: Stethoscope, title: 'Walk-Ins', desc: 'Accepted subject to doctor availability', color: 'bg-amber-500' }
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-white border border-slate-100 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300 flex items-start gap-5 group"
              >
                <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
                  <item.icon size={26} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">{item.title}</h3>
                  <p className="text-slate-500 font-medium font-outfit">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-8 p-10 md:p-14 bg-slate-50 border border-slate-100 rounded-[3rem] shadow-xl"
          >
            <h2 className="text-3xl font-black text-slate-900 mb-10 flex items-center gap-4">
              <span className="p-3 bg-primary-600 rounded-2xl shadow-lg shadow-primary-600/30 text-white">
                <CalendarCheck size={24} />
              </span>
              Request A Slot
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 ml-1 uppercase tracking-[2px]">Patient Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Full name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl font-medium text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-primary-500 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 ml-1 uppercase tracking-[2px]">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 000-000-0000"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl font-medium text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-primary-500 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 ml-1 uppercase tracking-[2px]">Department</label>
                  <select
                    required
                    value={formState.department}
                    onChange={(e) => setFormState({ ...formState, department: e.target.value })}
                    className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl font-medium text-slate-900 focus:outline-none focus:border-primary-500 transition-colors"
                  >
                    <option value="">Select a department</option>
                    {departments.map((dept) => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 ml-1 uppercase tracking-[2px]">Preferred Date</label>
                  <input
                    type="date"
                    required
                    value={formState.date}
                    onChange={(e) => setFormState({ ...formState, date: e.target.value })}
                    className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl font-medium text-slate-900 focus:outline-none focus:border-primary-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 ml-1 uppercase tracking-[2px]">Reason For Visit</label>
                <textarea
                  rows={4}
                  placeholder="Briefly describe your symptoms or concern"
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl font-medium text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-primary-500 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full md:w-auto px-10 py-5 bg-primary-600 text-white rounded-2xl font-black uppercase tracking-widest text-sm shadow-lg shadow-primary-600/30 hover:bg-primary-700 transition-all duration-300 flex items-center justify-center gap-3 group"
              >
                {isSent ? (
                  <>
                    Request Received
                    <Check size={22} />
                  </>
                ) : (
                  <>
                    Request Appointment
                    <Send size={22} className="-rotate-45 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>

              <p className="text-xs text-slate-400 font-medium pt-2">
                For urgent medical concerns, please call the hospital directly instead of using this form.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Appointment
