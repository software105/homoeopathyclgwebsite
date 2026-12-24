import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Facebook, Twitter, Instagram, Linkedin, Heart, Apple, CheckCircle2, Building2, GraduationCap } from 'lucide-react'
import logoImg from '../assets/logo .png'
import VisitorCounter from './VisitorCounter'

const Footer = () => {
  return (
    <footer className="bg-slate-900 pt-16 pb-8 font-outfit text-slate-500 relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary-600/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />

      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-12 border-b border-white/5 pb-12">
          {/* Logo & Vision */}
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-3">
              <img src={logoImg} alt="SVHMCH Logo" className="h-16 w-auto object-contain" />
              <div className="flex flex-col">
                <span className="font-black text-sm leading-tight tracking-tight uppercase text-white">
                  Sri Venkateswara<span className="text-primary-500"> Homoeopathy</span>
                </span>
                <span className="text-[9px] font-black uppercase tracking-[2px] text-white/50">
                  Medical College & Hospital
                </span>
              </div>
            </Link>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -5, backgroundColor: 'white', color: '#16a34a' }}
                  className="w-12 h-12 bg-slate-800/80 rounded-2xl flex items-center justify-center transition-all duration-300 border border-white/5"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Institutional Links */}
          <div className="space-y-8 lg:ml-8">
            <h4 className="font-black text-xl text-white uppercase tracking-[4px] border-l-4 border-primary-600 pl-4">College</h4>
            <ul className="space-y-4 font-bold text-sm tracking-wide">
              {[
                { name: 'About College', href: '/college' },
                { name: 'Chairman Desk', href: '/about/chairman' },
                { name: 'Vice Chairman Desk', href: '/about/vice-chairman' },
                { name: 'Principal Desk', href: '/about/principal' },
                { name: 'Affiliation', href: '/college/affiliation' }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="hover:text-primary-600 transition-colors duration-300 flex items-center gap-2 group">
                    <GraduationCap size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-primary-500" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academics Links */}
          <div className="space-y-8 lg:ml-4">
            <h4 className="font-black text-xl text-white uppercase tracking-[4px] border-l-4 border-primary-600 pl-4">Academics</h4>
            <ul className="space-y-4 font-bold text-sm tracking-wide">
              {[
                { name: 'Departments', href: '/academics/departments' },
                { name: 'Faculty List', href: '/faculty' },
                { name: 'Gallery', href: '/gallery' },
                { name: 'Links', href: '/links' },
                { name: 'Contact', href: '/contact' }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="hover:text-primary-600 transition-colors duration-300 flex items-center gap-2 group">
                    <Building2 size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-primary-500" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / Quick Info */}
          <div className="space-y-8">
            <div className="p-6 bg-slate-800/40 border border-white/5 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
              <h4 className="font-black text-lg text-white uppercase tracking-[3px] mb-3">Quick Enquiry</h4>
              <p className="text-slate-500 text-xs font-bold leading-relaxed mb-4">Need assistance? Share your email and we'll reach out.</p>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full bg-slate-900 border-none rounded-2xl py-4 pl-6 pr-14 focus:outline-none focus:ring-2 focus:ring-primary-600/50 transition-all font-outfit text-sm font-bold text-white shadow-inner"
                />
                <button className="absolute right-2 top-2 bottom-2 w-12 bg-primary-600 rounded-xl flex items-center justify-center text-white hover:bg-primary-700 transition-all shadow-xl shadow-primary-600/40">
                  <Heart size={20} className="group-hover:scale-125 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:row items-center justify-between gap-8 text-xs font-black tracking-[3px] uppercase opacity-100">
          <p>© 2026 Sri Venkateswara Homoeopathy Medical College & Hospital. India</p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            <VisitorCounter />
            <Link to="/privacy" className="hover:text-primary-600 transition-all">Privacy</Link>
            <Link to="/contact" className="hover:text-primary-600 transition-all">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
