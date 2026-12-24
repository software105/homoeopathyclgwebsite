import React from 'react'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    name: 'Anjali Sharma',
    role: 'Chronic Patient (Asthma)',
    text: "I was suffering from chronic asthma for 10 years and had tried everything. Dr. Sharma's homoeopathic treatment has given me a new life. No more inhalers!",
    initials: 'AS',
  },
  {
    name: 'Vikram Singh',
    role: 'Skin Patient (Eczema)',
    text: 'My skin condition was severe and very painful. Within 3 months of natural treatment, my skin is 90% better. Highly recommend!',
    initials: 'VS',
  },
  {
    name: 'Meena Reddy',
    role: 'Joint Pain Patient',
    text: 'The hospitality and care at Healing Hands is unparalleled. They not only cured my joint pain but also improved my overall energy.',
    initials: 'MR',
  },
]

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full font-bold text-xs uppercase tracking-widest"
          >
            Real Stories
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-slate-900"
          >
            Hear From Our Recovered Patients
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              className="p-8 bg-slate-50 border border-slate-100 rounded-3xl relative"
            >
              <div className="absolute top-6 right-8 text-primary-600/10">
                <Quote size={60} strokeWidth={4} />
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-slate-600 font-outfit leading-relaxed italic mb-8 relative z-10">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.initials}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 leading-none">{testimonial.name}</h4>
                  <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">{testimonial.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
