import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send, Check, Clock, Globe2, Share2 } from 'lucide-react'

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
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
            Connect With Us
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black text-slate-900 leading-tight"
          >
            Contact <span className="text-primary-600">Info</span>
          </motion.h1>
          <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto font-outfit">
            Have queries regarding admissions or clinical consultations? Our support team is here to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Info Cards Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {[
                { icon: MapPin, title: 'Main Campus', desc: 'RVS Nagar, Tirupati Road, Chittoor District, Andhra Pradesh - 517127', color: 'bg-emerald-500' },
                { icon: Phone, title: 'Call Center', desc: '+91 7396530710', color: 'bg-blue-500' },
                { icon: Mail, title: 'Email Support', desc: 'svhmch.rvs@gmail.com', color: 'bg-amber-500' },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 flex gap-6 items-center shadow-sm hover:shadow-xl hover:bg-white transition-all group"
                >
                  <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
                    <item.icon size={28} />
                  </div>
                  <div>
                    <h4 className="font-black text-xl text-slate-900 uppercase tracking-tight">{item.title}</h4>
                    <p className="text-slate-500 font-medium font-outfit leading-relaxed mt-1">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social & Office Hours - Light Card */}
            <div className="p-10 bg-slate-50 rounded-[3rem] border border-slate-100 shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary-600/10 transition-all duration-700" />
              <h4 className="font-black text-2xl mb-6 flex items-center gap-3 text-slate-900">
                <Share2 size={24} className="text-primary-600" />
                Stay Connected
              </h4>
              <div className="flex gap-4 flex-wrap">
                {/* Facebook */}
                <a href="#" aria-label="Facebook" className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100 hover:border-[#1877F2] hover:shadow-md hover:-translate-y-1 transition-all group/s">
                  <svg className="w-5 h-5 text-slate-400 group-hover/s:text-[#1877F2] transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.313 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" /></svg>
                </a>
                {/* LinkedIn */}
                <a href="#" aria-label="LinkedIn" className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100 hover:border-[#0A66C2] hover:shadow-md hover:-translate-y-1 transition-all group/s">
                  <svg className="w-5 h-5 text-slate-400 group-hover/s:text-[#0A66C2] transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                </a>
                {/* Twitter / X */}
                <a href="#" aria-label="Twitter" className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100 hover:border-slate-900 hover:shadow-md hover:-translate-y-1 transition-all group/s">
                  <svg className="w-5 h-5 text-slate-400 group-hover/s:text-slate-900 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.261 5.636zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                </a>
                {/* Instagram */}
                <a href="#" aria-label="Instagram" className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100 hover:border-[#E1306C] hover:shadow-md hover:-translate-y-1 transition-all group/s">
                  <svg className="w-5 h-5 text-slate-400 group-hover/s:text-[#E1306C] transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
                </a>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-100 flex items-center gap-6">
                <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600">
                  <Globe2 size={28} />
                </div>
                <div>
                  <span className="block font-black text-slate-900 uppercase tracking-widest text-[10px]">Office Hours</span>
                  <span className="text-slate-500 font-bold text-sm">Mon - Sat: 09:00 AM - 05:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-12 lg:col-start-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white p-10 md:p-14 rounded-[4rem] shadow-2xl border border-slate-100 h-full relative"
            >
              {/* Visual Label - Floating */}
              <div className="absolute top-[-20px] left-14 px-8 py-3 bg-white border border-slate-100 shadow-xl rounded-full z-20">
                <span className="text-primary-600 font-black text-[10px] uppercase tracking-[4px]">Send A Message</span>
              </div>

              <div className="mb-12">
                <h3 className="text-4xl font-black text-slate-900 tracking-tight">How can we <span className="text-primary-500 underline decoration-double underline-offset-8">help</span> you?</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 ml-1 uppercase tracking-[2px]">Your Full Name</label>
                    <input
                      type="text"
                      required
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-5 font-outfit font-bold focus:outline-none focus:border-primary-600 focus:bg-white transition-all shadow-inner"
                      placeholder="John Carter"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 ml-1 uppercase tracking-[2px]">Email Address</label>
                    <input
                      type="email"
                      required
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-5 font-outfit font-bold focus:outline-none focus:border-primary-600 focus:bg-white transition-all shadow-inner"
                      placeholder="john@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 ml-1 uppercase tracking-[2px]">Phone No.</label>
                    <input
                      type="tel"
                      required
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-5 font-outfit font-bold focus:outline-none focus:border-primary-600 focus:bg-white transition-all shadow-inner"
                      placeholder="+91 000-000-0000"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 ml-1 uppercase tracking-[2px]">Subject</label>
                    <select
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-5 font-outfit font-bold focus:outline-none focus:border-primary-600 focus:bg-white transition-all shadow-inner appearance-none"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    >
                      <option value="">General Support</option>
                      <option value="admission">Admissions Enquiry</option>
                      <option value="hospital">Clinical Services</option>
                      <option value="hr">Career Opportunities</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 ml-1 uppercase tracking-[2px]">Detailed Message</label>
                  <textarea
                    className="w-full bg-slate-50 border border-slate-100 rounded-[2.5rem] px-8 py-6 font-outfit font-bold focus:outline-none focus:border-primary-600 focus:bg-white transition-all shadow-inner min-h-[180px]"
                    placeholder="Tell us what you're looking for..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSent}
                  className={`w-full py-6 rounded-3xl font-black text-sm uppercase tracking-[3px] flex items-center justify-center gap-4 transition-all duration-500 shadow-2xl ${isSent ? 'bg-emerald-500 text-white shadow-emerald-500/30' : 'bg-primary-600 text-white hover:bg-primary-700 shadow-primary-600/30 active:scale-95 group'}`}
                >
                  {isSent ? (
                    <>
                      <Check size={28} />
                      Message Shared!
                    </>
                  ) : (
                    <>
                      Send Your Message
                      <Send size={22} className="-rotate-45 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
