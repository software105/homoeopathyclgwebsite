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

  const isRightAligned = (name) => name === 'NCH' || name === 'IQAC'

  return (
    <nav
      id="main-navbar"
      ref={navRef}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0F2F24] border-b border-emerald-900 shadow-lg shadow-black/15 py-2'
          : 'bg-[#0F2F24]/92 backdrop-blur-md border-b border-white/10 py-2.5'
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 min-w-0">
            <img
              src={logoImg}
              alt="SVHMCH Logo"
              className="h-11 sm:h-12 w-auto object-contain shrink-0"
            />
            <div className="flex flex-col leading-none">
              <span className="font-bold text-xs sm:text-sm xl:text-[13px] 2xl:text-[15px] tracking-tight uppercase whitespace-nowrap text-white">
                Sri Venkateswara{' '}
                <span className="text-emerald-300">Homoeopathy</span>
              </span>
              <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap text-emerald-100/75 mt-1">
                Medical College &amp; Hospital
              </span>
            </div>
          </Link>

          {/* Desktop Nav — Compact & Guaranteed to Fit on All Desktop Widths */}
          <div className="hidden xl:flex items-center gap-3.5 2xl:gap-5">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.href)
              return (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => link.subLinks && setActiveDropdown(link.name)}
                  onMouseLeave={() => {
                    if (link.subLinks) {
                      setActiveDropdown(null)
                      setActiveSubDropdown(null)
                    }
                  }}
                >
                  {link.subLinks ? (
                    <button
                      type="button"
                      onClick={() => toggleDropdown(link.name)}
                      className={`flex items-center gap-1 py-2 whitespace-nowrap text-[11px] 2xl:text-xs font-semibold uppercase tracking-[0.09em] transition-colors cursor-pointer ${
                        isActive || activeDropdown === link.name
                          ? 'text-emerald-300'
                          : 'text-white/90 hover:text-emerald-300'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown
                        size={13}
                        className={`opacity-70 transition-transform duration-200 ${
                          activeDropdown === link.name ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  ) : (
                    <Link
                      to={link.href}
                      className={`flex items-center py-2 whitespace-nowrap text-[11px] 2xl:text-xs font-semibold uppercase tracking-[0.09em] transition-colors ${
                        isActive
                          ? 'text-emerald-300'
                          : 'text-white/90 hover:text-emerald-300'
                      }`}
                    >
                      {link.name}
                    </Link>
                  )}

                  {/* Refined Institutional Dropdown */}
                  <AnimatePresence>
                    {link.subLinks && activeDropdown === link.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.15 }}
                        className={`absolute top-full pt-2.5 w-60 z-50 ${
                          isRightAligned(link.name) ? 'right-0' : 'left-0'
                        }`}
                      >
                        <div
                          className={`bg-white border border-slate-200 border-t-2 border-t-emerald-700 shadow-xl shadow-slate-900/15 py-1.5 ${
                            link.subLinks.some((s) => s.subLinks)
                              ? 'overflow-visible'
                              : 'overflow-y-auto max-h-[70vh]'
                          }`}
                        >
                          {link.subLinks.map((sub) => {
                            const subClass =
                              'block px-4 py-2.5 text-[12px] font-medium text-slate-700 hover:text-emerald-900 hover:bg-[#F4F7F5] transition-colors'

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
                                    className={`${subClass} flex items-center justify-between gap-2 ${
                                      activeSubDropdown === sub.name
                                        ? 'text-emerald-900 bg-[#F4F7F5]'
                                        : ''
                                    }`}
                                  >
                                    <span>{sub.name}</span>
                                    <ChevronRight size={13} className="text-slate-400 shrink-0" />
                                  </Link>

                                  <AnimatePresence>
                                    {activeSubDropdown === sub.name && (
                                      <motion.div
                                        initial={{ opacity: 0, x: -6 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -6 }}
                                        transition={{ duration: 0.14 }}
                                        className="absolute top-0 left-full pl-1 w-56 z-50"
                                      >
                                        <div className="bg-white border border-slate-200 border-t-2 border-t-emerald-700 shadow-xl shadow-slate-900/15 py-1.5">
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
              )
            })}
          </div>

          {/* Mobile Hamburger */}
          <div className="xl:hidden shrink-0">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className="p-2 text-white hover:text-emerald-300 transition-colors cursor-pointer"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden bg-[#0F2F24] border-t border-white/10 overflow-hidden"
          >
            <div className="max-h-[calc(100vh-72px)] overflow-y-auto px-4 sm:px-6 pt-3 pb-8 divide-y divide-white/10">
              {navLinks.map((link) => (
                <div key={link.name} className="py-2">
                  <Link
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white hover:text-emerald-300 transition-colors"
                  >
                    {link.name}
                  </Link>
                  {link.subLinks && (
                    <div className="pl-4 pb-2 space-y-1 border-l border-emerald-700/60 ml-1 mt-1">
                      {link.subLinks.map((sub) => {
                        const subClass =
                          'block text-xs font-medium text-emerald-100/75 hover:text-white py-1.5 transition-colors'

                        if (sub.subLinks) {
                          return (
                            <div key={sub.name} className="space-y-1">
                              <Link
                                to={sub.href}
                                onClick={() => setIsOpen(false)}
                                className={subClass}
                              >
                                {sub.name}
                              </Link>
                              <div className="pl-3 space-y-1 border-l border-white/10">
                                {sub.subLinks.map((item) => (
                                  <Link
                                    key={item.name}
                                    to={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block text-[11px] text-emerald-200/65 hover:text-white py-1 transition-colors"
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
