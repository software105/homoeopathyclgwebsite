import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import logoImg from '../assets/logo .png'
import alcoholLicensePdf from '../assets/Alcohol license.pdf'
import memoCtrPdf from '../assets/Memo CTR (R).pdf'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const [activeSubDropdown, setActiveSubDropdown] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close everything on route change
  useEffect(() => {
    setIsOpen(false)
    setActiveDropdown(null)
    setActiveSubDropdown(null)
  }, [location])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveDropdown(null)
        setActiveSubDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const navLinks = [
    { name: 'Home', href: '/' },
    {
      name: 'Administration',
      href: '/about/chairman',
      subLinks: [
        { name: 'Chairman Desk', href: '/about/chairman' },
        { name: 'Vice Chairman Desk', href: '/about/vice-chairman' },
        { name: 'Principal Desk', href: '/about/principal' },
        { name: 'University Affiliation', href: '/college/affiliation' }
      ]
    },
    {
      name: 'College',
      href: '/college',
      subLinks: [
        { name: 'About College', href: '/college' },
        { name: 'Courses – BHMS', href: '/college/courses' },
        {
          name: 'Facilities',
          href: '/college/facilities',
          subLinks: [
            { name: 'Hospital', href: '/college/facilities#hospital-facilities' },
            { name: 'Hostel', href: '/college/facilities#hostel' },
            { name: 'Gymnasium', href: '/college/facilities#gymnasium' },
            { name: 'Sports', href: '/college/facilities#sports' },
            { name: 'Transport Department', href: '/college/facilities#transport' },
            { name: 'NSS Unit', href: '/college/facilities#nss' },
            { name: 'Campus Amenities', href: '/college/facilities#campus-amenities' }
          ]
        },
        { name: 'Application Form', href: '/college/application' }
      ]
    },
    {
      name: 'Hospital',
      href: '/hospital',
      subLinks: [
        { name: 'Hospital Information', href: '/hospital' },
        { name: 'Doctor Appointment', href: '/hospital/appointment' },
        { name: 'OPD', href: '/hospital/opd' },
        { name: 'IPD', href: '/hospital/ipd' }
      ]
    },
    {
      name: 'Academics',
      href: '/academics',
      subLinks: [
        { name: 'Departments', href: '/academics/departments' },
        {
          name: 'Class Room',
          href: '/academics/classroom',
          subLinks: [
            { name: 'Teaching Spaces', href: '/academics/classroom#teaching-spaces' },
            { name: 'Classroom Amenities', href: '/academics/classroom#amenities' },
            { name: 'Teaching Methods', href: '/academics/classroom#teaching-methods' }
          ]
        },
        { name: 'Faculty List', href: '/faculty' }
      ]
    },
    {
      name: 'NCH',
      href: '/nch',
      subLinks: [
        { name: 'All Disclosures', href: '/nch' },
        { name: 'College Details & Contact', href: '/nch/college-details' },
        { name: 'NCH Permission / Recognition', href: '/nch/permission' },
        { name: 'University Affiliation', href: '/nch/affiliation' },
        { name: 'Courses & Intake', href: '/nch/courses' },
        { name: 'Faculty Details', href: '/nch/faculty' },
        { name: 'Infrastructure & Facilities', href: '/nch/infrastructure' },
        { name: 'Teaching Hospital Details', href: '/nch/hospital' },
        { name: 'Admission & Fee Structure', href: '/nch/admission' },
        { name: 'Academic Calendar & Timetable', href: '/nch/calendar' },
        { name: 'Student Details & Results', href: '/nch/students' },
        { name: 'Committees & Grievance Redressal', href: '/nch/committees' },
        { name: 'Anti-Ragging / Internal Committee', href: '/nch/anti-ragging' },
        { name: 'Research & Publications', href: '/nch/research' },
        { name: 'NCH Inspection / Compliance Reports', href: '/nch/compliance' },
        { name: 'Important Downloads & Notifications', href: '/nch/downloads' },
        { name: 'Nodal Officer', href: '/nch/nodal-officer' },
        { name: 'Alcohol License', href: alcoholLicensePdf, external: true },
        { name: 'Memo CTR (R)', href: memoCtrPdf, external: true }
      ]
    },
    {
      name: 'IQAC',
      href: '/iqac',
      subLinks: [
        { name: 'College Committees', href: '/iqac#college-committees' },
        { name: 'About', href: '/iqac#about' },
        { name: 'Vision - Mission', href: '/iqac#vision-mission' },
        { name: 'Objectives', href: '/iqac#objectives' },
        { name: 'Strategies', href: '/iqac#strategies' },
        { name: 'Functions of IQAC', href: '/iqac#functions' },
        { name: 'Benefits', href: '/iqac#benefits' },
        { name: 'Composition of the IQAC', href: '/iqac#composition' },
        { name: 'Key Duties of IQAC', href: '/iqac#key-duties' }
      ]
    },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Links', href: '/links' },
  ]

  const toggleDropdown = (name) => {
    setActiveDropdown(prev => prev === name ? null : name)
  }

  return (
    <nav id="main-navbar" ref={navRef} className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-2' : 'bg-slate-900/40 backdrop-blur-sm py-3'}`}>
      <div className="w-full px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="flex justify-between items-center gap-8">
          <div className="flex items-center shrink-0">
            <Link to="/" className="flex items-center gap-3">
              <img src={logoImg} alt="SVHMCH Logo" className="h-16 md:h-20 2xl:h-28 min-[1800px]:h-32 w-20 md:w-24 2xl:w-32 min-[1800px]:w-40 object-contain shrink-0 rounded-xl" />
              <div className="flex flex-col">
                <span className={`font-black text-lg md:text-xl 2xl:text-2xl min-[1800px]:text-3xl leading-tight tracking-tight uppercase whitespace-nowrap ${scrolled ? 'text-slate-900' : 'text-white'}`}>
                  Sri Venkateswara<span className="text-primary-500"> Homoeopathy</span>
                </span>
                <span className={`text-sm md:text-base 2xl:text-base min-[1800px]:text-lg font-black uppercase tracking-[2px] whitespace-nowrap text-white`}>
                  Medical College & Hospital
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-4 2xl:gap-6 min-[1800px]:gap-8">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative mt-1"
                onMouseEnter={() => link.subLinks && setActiveDropdown(link.name)}
                onMouseLeave={() => link.subLinks && setActiveDropdown(null)}
              >
                {link.subLinks ? (
                  <button
                    onClick={() => toggleDropdown(link.name)}
                    className={`flex items-center gap-1 whitespace-nowrap text-sm 2xl:text-base min-[1800px]:text-lg font-black uppercase tracking-widest transition-colors duration-200 ${scrolled ? 'text-slate-700 hover:text-primary-600' : 'text-white/90 hover:text-white'}`}
                  >
                    {link.name}
                    <ChevronDown
                      size={16}
                      className={`opacity-50 transition-transform duration-300 ${activeDropdown === link.name ? 'rotate-180' : ''}`}
                    />
                  </button>
                ) : (
                  <Link
                    to={link.href}
                    className={`flex items-center gap-1 whitespace-nowrap text-sm 2xl:text-base min-[1800px]:text-lg font-black uppercase tracking-widest transition-colors duration-200 ${scrolled ? 'text-slate-700 hover:text-primary-600' : 'text-white/90 hover:text-white'}`}
                  >
                    {link.name}
                  </Link>
                )}

                {/* Dropdown */}
                <AnimatePresence>
                  {link.subLinks && activeDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-64 z-50"
                    >
                      <div className={`bg-white rounded-3xl shadow-2xl border border-slate-100 p-2 ${link.subLinks.some((s) => s.subLinks) ? 'overflow-visible' : 'overflow-y-auto max-h-[70vh]'}`}>
                        {link.subLinks.map((sub) => {
                          const subClass = 'block px-4 py-4 text-xs font-black uppercase tracking-widest text-slate-500 hover:text-primary-600 hover:bg-primary-50 rounded-2xl transition-all'

                          if (sub.subLinks) {
                            return (
                              <div
                                key={sub.name}
                                className="relative"
                                onMouseEnter={() => setActiveSubDropdown(sub.name)}
                                onMouseLeave={() => setActiveSubDropdown(null)}
                              >
                                <Link
                                  to={sub.href}
                                  onClick={() => {
                                    setActiveDropdown(null)
                                    setActiveSubDropdown(null)
                                  }}
                                  className={`${subClass} flex items-center justify-between gap-2 ${activeSubDropdown === sub.name ? 'text-primary-600 bg-primary-50' : ''}`}
                                >
                                  {sub.name}
                                  <ChevronRight size={12} className="opacity-50 shrink-0" />
                                </Link>

                                <AnimatePresence>
                                  {activeSubDropdown === sub.name && (
                                    <motion.div
                                      initial={{ opacity: 0, x: -8 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      exit={{ opacity: 0, x: -8 }}
                                      transition={{ duration: 0.15 }}
                                      className="absolute top-0 left-full pl-3 w-60 z-50"
                                    >
                                      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 p-2">
                                        {sub.subLinks.map((item) => (
                                          <Link
                                            key={item.name}
                                            to={item.href}
                                            onClick={() => {
                                              setActiveDropdown(null)
                                              setActiveSubDropdown(null)
                                            }}
                                            className={subClass}
                                          >
                                            {item.name}
                                          </Link>
                                        ))}
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            )
                          }

                          return sub.external ? (
                            <a
                              key={sub.name}
                              href={sub.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setActiveDropdown(null)}
                              className={subClass}
                            >
                              {sub.name}
                            </a>
                          ) : (
                            <Link
                              key={sub.name}
                              to={sub.href}
                              onClick={() => setActiveDropdown(null)}
                              className={subClass}
                            >
                              {sub.name}
                            </Link>
                          )
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <div className="xl:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className={`p-2 rounded-lg ${scrolled ? 'text-slate-600' : 'text-white'}`}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden glass border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-10 space-y-1">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <Link
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-5 text-base font-black uppercase tracking-widest text-slate-900 border-b border-slate-50"
                  >
                    {link.name}
                  </Link>
                  {link.subLinks && (
                    <div className="grid grid-cols-1 gap-2 pl-6 py-2 bg-slate-50/50 rounded-2xl mt-1">
                      {link.subLinks.map((sub) => {
                        const subClass = 'text-xs font-black uppercase tracking-wider text-slate-500 py-3 border-b border-white last:border-none'

                        if (sub.subLinks) {
                          return (
                            <div key={sub.name} className="border-b border-white last:border-none">
                              <Link
                                to={sub.href}
                                onClick={() => setIsOpen(false)}
                                className="block text-xs font-black uppercase tracking-wider text-slate-500 py-3"
                              >
                                {sub.name}
                              </Link>
                              <div className="flex flex-col pl-4 pb-2">
                                {sub.subLinks.map((item) => (
                                  <Link
                                    key={item.name}
                                    to={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-xs font-bold uppercase tracking-wider text-slate-400 py-2"
                                  >
                                    {item.name}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )
                        }

                        return sub.external ? (
                          <a
                            key={sub.name}
                            href={sub.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setIsOpen(false)}
                            className={subClass}
                          >
                            {sub.name}
                          </a>
                        ) : (
                          <Link
                            key={sub.name}
                            to={sub.href}
                            onClick={() => setIsOpen(false)}
                            className={subClass}
                          >
                            {sub.name}
                          </Link>
                        )
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
