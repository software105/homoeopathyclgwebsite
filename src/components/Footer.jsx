import React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, MapPin, Phone, Mail, Clock,
  Facebook, Twitter, Instagram, Linkedin
} from 'lucide-react'
import logoImg from '../assets/logo .png'
import VisitorCounter from './VisitorCounter'

const collegeLinks = [
  { name: 'About College', href: '/college' },
  { name: 'Chairman Desk', href: '/about/chairman' },
  { name: 'Vice Chairman Desk', href: '/about/vice-chairman' },
  { name: 'Principal Desk', href: '/about/principal' },
  { name: 'Courses — BHMS', href: '/college/courses' },
  { name: 'Facilities', href: '/college/facilities' },
]

const academicLinks = [
  { name: 'Departments', href: '/academics/departments' },
  { name: 'Class Room', href: '/academics/classroom' },
  { name: 'Faculty & Staff', href: '/faculty' },
  { name: 'IQAC', href: '/iqac' },
  { name: 'NCH Module', href: '/nch' },
  { name: 'Photo Gallery', href: '/gallery' },
]

const hospitalLinks = [
  { name: 'Hospital Information', href: '/hospital' },
  { name: 'OPD Services', href: '/hospital/opd' },
  { name: 'IPD Services', href: '/hospital/ipd' },
  { name: 'Book Appointment', href: '/hospital/appointment' },
  { name: 'Official Affiliation', href: '/college/affiliation' },
  { name: 'Useful Links', href: '/links' },
]

const socials = [
  { label: 'Facebook', Icon: Facebook, href: '#' },
  { label: 'Twitter', Icon: Twitter, href: '#' },
  { label: 'Instagram', Icon: Instagram, href: '#' },
  { label: 'LinkedIn', Icon: Linkedin, href: '#' },
]

const Footer = () => {
  return (
    <footer className="bg-[#0F2F24] text-emerald-100/80 border-t border-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20 pb-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/15">
          {/* Brand & Campus Contact */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-6 lg:pr-6">
            <Link to="/" className="inline-flex items-center gap-3.5">
              <img
                src={logoImg}
                alt="SVHMCH Logo"
                className="h-14 w-auto object-contain shrink-0"
              />
              <div className="flex flex-col">
                <span className="font-bold text-sm leading-tight tracking-tight uppercase text-white">
                  Sri Venkateswara{' '}
                  <span className="text-emerald-300">Homoeopathy</span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-200/70 mt-0.5">
                  Medical College &amp; Hospital
                </span>
              </div>
            </Link>

            <p className="text-sm text-emerald-100/70 leading-relaxed max-w-sm">
              Permitted by the National Commission for Homoeopathy (NCH), New Delhi and affiliated to Dr. NTR University of Health Sciences, Vijayawada.
            </p>

            <div className="space-y-2.5 text-sm">
              <p className="flex items-start gap-2.5 text-emerald-100/80">
                <MapPin size={15} className="text-emerald-400 shrink-0 mt-1" />
                <span>RVS Nagar, Tirupati Road, Chittoor, Andhra Pradesh &ndash; 517127</span>
              </p>
              <a
                href="tel:+917396530710"
                className="flex items-center gap-2.5 text-emerald-100/80 hover:text-white transition-colors tabular-nums w-fit"
              >
                <Phone size={15} className="text-emerald-400 shrink-0" />
                <span>+91 7396530710</span>
              </a>
              <a
                href="mailto:svhmch.rvs@gmail.com"
                className="flex items-center gap-2.5 text-emerald-100/80 hover:text-white transition-colors w-fit"
              >
                <Mail size={15} className="text-emerald-400 shrink-0" />
                <span>svhmch.rvs@gmail.com</span>
              </a>
            </div>

            <div className="flex items-center gap-2 pt-1">
              {socials.map(({ label, Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 border border-white/15 bg-white/5 flex items-center justify-center text-emerald-200 hover:bg-white hover:text-[#0F2F24] transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* College Links */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-300 pb-2 border-b border-white/10">
              College
            </h4>
            <ul className="space-y-2.5 text-sm">
              {collegeLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-emerald-100/75 hover:text-white transition-colors inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academics Links */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-300 pb-2 border-b border-white/10">
              Academics
            </h4>
            <ul className="space-y-2.5 text-sm">
              {academicLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-emerald-100/75 hover:text-white transition-colors inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hospital Links */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-300 pb-2 border-b border-white/10">
              Hospital
            </h4>
            <ul className="space-y-2.5 text-sm">
              {hospitalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-emerald-100/75 hover:text-white transition-colors inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Admissions & Timings Card */}
          <div className="sm:col-span-2 lg:col-span-2 space-y-5">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-300 pb-2 border-b border-white/10">
              Admissions
            </h4>
            <div className="border border-white/15 bg-white/5 p-4 space-y-4">
              <div className="space-y-1">
                <span className="block text-sm font-bold text-white">BHMS 2026&ndash;27</span>
                <p className="text-xs text-emerald-100/70 leading-relaxed">
                  100 seats &middot; Online application open.
                </p>
              </div>
              <Link
                to="/college/application"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white text-[#0F2F24] text-xs font-semibold uppercase tracking-wider hover:bg-emerald-50 transition-colors"
              >
                <span>Apply Online</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            <div className="space-y-1.5 text-xs text-emerald-100/75">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-300">
                <Clock size={12} />
                <span>OPD Hours</span>
              </div>
              <p className="tabular-nums">Mon&ndash;Fri: 9 AM &ndash; 4 PM</p>
              <p className="tabular-nums">Saturday: 9 AM &ndash; 1 PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Utility Bar */}
        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <p className="text-xs text-emerald-100/60 text-center lg:text-left">
            &copy; 2026 Sri Venkateswara Homoeopathy Medical College &amp; Hospital, Chittoor.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <VisitorCounter />
            <span className="hidden sm:inline h-4 w-px bg-white/15" />
            <div className="flex items-center gap-5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
              <Link to="/nch" className="text-emerald-200/75 hover:text-white transition-colors">
                NCH Disclosures
              </Link>
              <Link to="/contact" className="text-emerald-200/75 hover:text-white transition-colors">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
