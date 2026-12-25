import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, Building2, Search, X,
  LayoutGrid, List
} from 'lucide-react'
import drCAkhil from '../assets/dr-c-akhil.jpg'
import drRArunkumar from '../assets/dr-r-arunkumar.jpg'
import gurramkondaAyeesha from '../assets/gurramkonda-ayeesha.jpg'
import yedduLakshmiNarayana from '../assets/yeddu-lakshmi-narayana.jpg'
import drCvnrPrasad from '../assets/dr-cvnr-prasad.jpg'
import drLalithShivaTeja from '../assets/dr-lalith-shiva-teja.jpg'
import drSPoojitha from '../assets/dr-s-poojitha.jpg'
import mulintiVenkatesulu from '../assets/mulinti-venkatesulu.jpg'
import nManjula from '../assets/n-manjula.jpg'
import rJanaki from '../assets/r-janaki.jpg'
import seenaiah from '../assets/seenaiah.jpg'
import shaikAbdulMuzeeb from '../assets/shaik-abdul-muzeeb.jpg'
import sriLatha from '../assets/sri-latha.jpg'
import sThejeswini from '../assets/s-thejeswini.jpg'
import sucharita from '../assets/sucharita.jpg'
import drUdayKumar from '../assets/dr-uday-kumar.jpg'
import drVenkataLakshmi from '../assets/dr-venkata-lakshmi.jpg'
import drVijayaSagarikaDubashi from '../assets/dr-vijaya-sagarika-dubashi.jpg'
import drMohanaKrishna from '../assets/dr-mohana-krishna.jpg'
import bBhumika from '../assets/b-bhumika.jpg'
import vJyoshna from '../assets/v-jyoshna.jpg'
import revathi from '../assets/revathi.jpg'
import lSaraswathi from '../assets/l-saraswathi.jpg'
import drDRasheedaBegum from '../assets/dr-d-rasheeda-begum.jpg'
import dVenkatesh from '../assets/d-venkatesh.jpg'
import prudhvi from '../assets/prudhvi.jpg'
import gRaju from '../assets/g-raju.jpg'
import drRakesh from '../assets/dr-rakesh.jpg'
import drSoniyaBhatnagarSharma from '../assets/principal-soniya-bhatnagar-sharma.jpg'
import kSreenivasulu from '../assets/WhatsApp Image 2026-09-22 at 11.22.26 AM.jpeg'

const collegeFaculty = [
  { id: 37, name: 'Dr. Soniya Bhatnagar Sharma', dept: 'Homoeopathic Materia Medica', desig: 'Principal', qual: 'B.H.M.S., M.D (HMM), Emp ID: 25, Exp: 12 yrs', photo: drSoniyaBhatnagarSharma },
  { id: 1, name: 'Dr. G.S. Sai Prasad', dept: 'Organon of Medicine, Homoeopathic Philosophy & Psychology', desig: 'Professor', qual: 'M.D (Org), Exp: 36 yrs', photo: '/dr-gs-sai-prasad.png' },
  { id: 2, name: 'Dr. R. Arunkumar', dept: 'Homoeopathic Pharmacy', desig: 'Professor', photo: drRArunkumar },
  { id: 3, name: 'Dr. Venkata Lakshmi', dept: 'Homoeopathic Pharmacy', desig: 'Assistant Professor', qual: 'M.D (Hom. Pharmacy), NTET+', photo: drVenkataLakshmi },
  { id: 4, name: 'Dr. Vijaya Sagarika Dubashi', dept: 'Human Anatomy', desig: 'Associate Professor', photo: drVijayaSagarikaDubashi },
  { id: 5, name: 'Dr. Bhavya Lakshmi', dept: 'Human Anatomy', desig: 'Assistant Professor', qual: 'M.D. (Org), Exp: 9 M, NTET+', photo: '/dr-bhavya-lakshmi.png' },
  { id: 6, name: 'Dr. Mythili', dept: 'Human Anatomy', desig: 'Assistant Professor', qual: 'M.D. (MM), NTET+', photo: '/dr-mythili.png' },
  { id: 7, name: 'Dr. Sudha Rani', dept: 'Human Physiology & Bio-Chemistry', desig: 'Professor', qual: 'M.D. (Rep), Exp: 30 yrs', photo: '/dr-sudha-rani.png' },
  { id: 8, name: 'Dr. P.S.N. Swamy', dept: 'Human Physiology & Bio-Chemistry', desig: 'Associate Professor', qual: 'M.D (Practice of Medicine), Exp:4 yrs Asst Prof ' },
  { id: 9, name: 'Dr. Kishore', dept: 'Human Physiology & Bio-Chemistry', desig: 'Assistant Professor', qual: 'M.D (Pharm), NTET+, Exp: 2 yrs 10 mnths', photo: '/dr-kishore.png' },
  { id: 10, name: 'Dr. Anisha', dept: 'Human Physiology & Bio-Chemistry', desig: 'Assistant Professor', qual: 'M.D (Pharm), NTET+', photo: '/dr-anisha.png' },
  { id: 13, name: 'Dr. Nagabhushanam', dept: 'Organon of Medicine, Homoeopathic Philosophy & Psychology', desig: 'Assistant Professor', qual: 'M.D (Org), NTET+', photo: '/dr-nagabhushanam.png' },
  { id: 14, name: 'Dr. Shahid', dept: 'Organon of Medicine, Homoeopathic Philosophy & Psychology', desig: 'Assistant Professor', qual: 'M.D. (Org), NTET+', photo: '/dr-shahid.png' },
  { id: 15, name: 'Dr. Dhulief', dept: 'Homoeopathic Materia Medica', desig: 'Assistant Professor', qual: 'M.D (MM), NTET+', photo: '/dr-dhulief.png' },
  { id: 16, name: 'Dr. Naveen', dept: 'Homoeopathic Materia Medica', desig: 'Assistant Professor', qual: 'M.D (MM), NTET+', photo: '/dr-naveen.png' },
  { id: 17, name: 'Dr. C.V.N.R. Prasad', dept: 'Homoeopathic Repertory and Case Taking', desig: 'Professor & HOD', qual: 'M.D. (Repert)', photo: drCvnrPrasad },
  { id: 19, name: 'Dr. Kalavathi', dept: 'Homoeopathic Repertory and Case Taking', desig: 'Assistant Professor', qual: 'M.D. (Repert), NTET+', photo: '/dr-kalavathi.png' },
  { id: 20, name: 'Dr. V. Uday Kumar', dept: 'Homoeopathic Repertory and Case Taking', desig: 'Assistant Professor', qual: 'M.D. (Repert), NTET+', photo: drUdayKumar },
  { id: 21, name: 'Yeddu Lakshmi Narayana', dept: 'Yoga for Health Promotion', desig: 'Yoga Instructor & Physiotherapist', qual: 'M.P.T, Yoga & Fitness Trainer, Exp: 11 yrs', photo: yedduLakshmiNarayana },
  { id: 22, name: 'Gurramkonda Ayeesha', dept: 'Yoga for Health Promotion', desig: 'Yoga Instructor', qual: 'M.P.T., Exp: 1 yr', photo: gurramkondaAyeesha },
  { id: 24, name: 'Seenaiah', dept: 'Human Anatomy', desig: 'Cadaver Attender', photo: seenaiah },
  { id: 25, name: 'D. Venkatesu', dept: 'Human Physiology & Bio-Chemistry', desig: 'Lab Technician' },
  { id: 26, name: 'Sri Latha', dept: 'Human Physiology & Bio-Chemistry', desig: 'Lab Attender', photo: sriLatha },
  { id: 27, name: 'Shaik Abdul Muzeeb', dept: 'Homoeopathic Pharmacy', desig: 'Lab Technician', photo: shaikAbdulMuzeeb },
  { id: 28, name: 'N. Manjula', dept: 'Homoeopathic Pharmacy', desig: 'Lab Attender', photo: nManjula },
  { id: 29, name: 'R. Janaki', dept: 'Library', desig: 'Librarian', photo: rJanaki },
  { id: 30, name: 'Nagaraju Naik', dept: 'Library', desig: 'Library Assistant' },
  { id: 38, name: 'K. Sreenivasulu', dept: 'Library', desig: 'Assistant Librarian', qual: 'M.L.I.Sc, DOB: 05/02/1991, Community: BC-B', photo: kSreenivasulu },
  { id: 31, name: 'Nagaraju', dept: 'Administrative', desig: 'Office Superintendent' },
  { id: 32, name: 'S. Thejeswini', dept: 'Administrative', desig: 'Accountant', photo: sThejeswini },
  { id: 33, name: 'Sucharita', dept: 'Administrative', desig: 'Lower Division Clerk', photo: sucharita },
  { id: 34, name: 'Revathi', dept: 'Administrative', desig: 'Lower Division Clerk', photo: revathi },
  { id: 35, name: 'Mulinti Venkatesulu', dept: 'Administrative', desig: 'Data Entry Operator', photo: mulintiVenkatesulu },
  { id: 36, name: 'D. Vijayalakshmi', dept: 'Administrative', desig: 'Multi Tasking Staff' },
]

const hospitalStaff = [
  { id: 1, name: 'Dr. Soniya Bhatnagar Sharma', dept: 'Administration', desig: 'Medical Superintendent', qual: 'B.H.M.S., M.D (HMM)', photo: drSoniyaBhatnagarSharma },
  { id: 2, name: 'Dr. Mallika', dept: 'General Medicine', desig: 'General Physician' },
  { id: 3, name: 'Dr. Radha', dept: 'OBG', desig: 'OBG' },
  { id: 4, name: 'Dr. Manjunath', dept: 'Surgery', desig: 'Surgeon' },
  { id: 5, name: 'Dr. Ashok', dept: 'Diagnostics', desig: 'Pathologist & Biochemist' },
  { id: 6, name: 'Dr. C. Akhil', dept: 'Homoeopathy', desig: 'Medical Officer', photo: drCAkhil },
  { id: 7, name: 'Dr. D. Rasheeda Begum', dept: 'Homoeopathy', desig: 'Medical Officer', photo: drDRasheedaBegum },
  { id: 8, name: 'Dr. S. Poojitha', dept: 'Homoeopathy', desig: 'Medical Officer', photo: drSPoojitha },
  { id: 9, name: 'Dr. Rakesh', dept: 'Homoeopathy', desig: 'Medical Officer', photo: drRakesh },
  { id: 10, name: 'Dr. Mohana Krishna', dept: 'Homoeopathy', desig: 'Resident Medical Officer', photo: drMohanaKrishna },
  { id: 11, name: 'Dr. Lalith Shiva Teja', dept: 'Homoeopathy', desig: 'Medical Officer', photo: drLalithShivaTeja },
  { id: 12, name: 'D. Venkatesh', dept: 'Public Relations', desig: 'PRO', photo: dVenkatesh },
  { id: 15, name: 'Dr. Babitha', dept: 'Pharmacy', desig: 'Pharmacist' },
  { id: 44, name: 'B. Bhumika', dept: 'Pharmacy', desig: 'Dispenser', photo: bBhumika },
  { id: 45, name: 'V. Jyoshna', dept: 'Pharmacy', desig: 'Dispenser', photo: vJyoshna },
  { id: 46, name: 'L. Saraswathi', dept: 'Pharmacy', desig: 'Homoeopathic Pharmacist', photo: lSaraswathi },
  { id: 16, name: 'D. Siva Sankar', dept: 'Diagnostics', desig: 'Lab Technician' },
  { id: 17, name: 'B. Krishna Moorthy', dept: 'Diagnostics', desig: 'Lab Technician' },
  { id: 18, name: 'Prasad', dept: 'Radiology', desig: 'X-Ray Technician' },
  { id: 19, name: 'Roseline', dept: 'Nursing', desig: 'Nursing Incharge' },
  { id: 20, name: 'Lakshmi', dept: 'Nursing', desig: 'Nursing Staff' },
  { id: 21, name: 'Swathi', dept: 'Nursing', desig: 'Nursing Staff' },
  { id: 22, name: 'Gayathri', dept: 'Nursing', desig: 'Nurse' },
  { id: 23, name: 'Valarmathi', dept: 'Nursing', desig: 'Nurse' },
  { id: 24, name: 'Pushpa', dept: 'Nursing', desig: 'Nurse' },
  { id: 25, name: 'Munemma', dept: 'Nursing', desig: 'Nurse' },
  { id: 26, name: 'Jhansi Lakshmi', dept: 'Nursing', desig: 'Nurse' },
  { id: 27, name: 'Sravanthi', dept: 'Nursing', desig: 'Nurse' },
  { id: 28, name: 'T. Nithya', dept: 'Nursing', desig: 'Nurse' },
  { id: 29, name: 'Ashok', dept: 'Nursing', desig: 'O.T Nurse' },
  { id: 30, name: 'Uday', dept: 'Surgery', desig: 'OT Assistant' },
  { id: 31, name: 'Anemma', dept: 'Housekeeping', desig: 'House Keeping' },
  { id: 32, name: 'Jagadamma', dept: 'Housekeeping', desig: 'House Keeping' },
  { id: 33, name: 'Pushpamma', dept: 'Housekeeping', desig: 'House Keeping' },
  { id: 34, name: 'Saraswathi', dept: 'Housekeeping', desig: 'House Keeping' },
  { id: 35, name: 'Aadi Lakshmi', dept: 'Housekeeping', desig: 'House Keeping' },
  { id: 36, name: 'Gangadhar', dept: 'Clinical', desig: 'Ward Boy' },
  { id: 37, name: 'C. Sekhar', dept: 'Clinical', desig: 'Ward Boy' },
  { id: 38, name: 'Sumathi', dept: 'Housekeeping', desig: 'House Keeping' },
  { id: 39, name: 'Kaliyamma', dept: 'Housekeeping', desig: 'House Keeping' },
  { id: 40, name: 'Prudhvi', dept: 'Inventory', desig: 'Store Keeper', photo: prudhvi },
  { id: 41, name: 'Raju', dept: 'Reception', desig: 'Receptionist', photo: gRaju },
  { id: 42, name: 'Gurramkonda Ayeesha', dept: 'Wellness', desig: 'Yoga Instructor', photo: gurramkondaAyeesha },
  { id: 43, name: 'Sudha', dept: 'Physiotherapy', desig: 'Physiotherapist' },
]

// Lowercase and reduce punctuation to single spaces so "Dr D Rasheeda" matches
// "Dr. D. Rasheeda". The joined form drops separators entirely so "CVNR" still
// matches "C.V.N.R.".
const normalize = (str) => str.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
const join = (str) => str.toLowerCase().replace(/[^a-z0-9]+/g, '')

const getInitials = (name) => {
  const cleaned = name.replace(/^Dr\.?\s+/i, '').trim()
  const parts = cleaned.split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'SV'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

const Avatar = ({ person, size = 'md' }) => {
  const dims = size === 'sm' ? 'w-10 h-10 text-xs' : 'w-16 h-16 text-sm'
  if (person.photo) {
    return (
      <div className={`${dims} shrink-0 overflow-hidden bg-slate-100 border border-slate-200`}>
        <img
          src={person.photo}
          alt={person.name}
          loading="lazy"
          className="w-full h-full object-cover object-top"
        />
      </div>
    )
  }
  return (
    <div className={`${dims} shrink-0 bg-[#F4F7F5] border border-slate-200 flex items-center justify-center font-mono font-semibold text-emerald-900`}>
      {getInitials(person.name)}
    </div>
  )
}

const Faculty = () => {
  const [activeTab, setActiveTab] = useState('college')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDept, setSelectedDept] = useState('All')
  const [viewMode, setViewMode] = useState('grid')

  const data = activeTab === 'college' ? collegeFaculty : hospitalStaff

  const departments = useMemo(() => {
    const depts = [...new Set(data.map((p) => p.dept))].sort()
    return ['All', ...depts]
  }, [data])

  const indexed = useMemo(
    () =>
      data.map((item) => {
        const text = `${item.name} ${item.dept} ${item.desig} ${item.qual || ''}`
        return { item, spaced: normalize(text), joined: join(text) }
      }),
    [data]
  )

  const filteredData = useMemo(() => {
    const spacedQuery = normalize(searchQuery)
    const joinedQuery = join(searchQuery)
    return indexed
      .filter(({ item, spaced, joined }) => {
        const matchesSearch = !joinedQuery || spaced.includes(spacedQuery) || joined.includes(joinedQuery)
        const matchesDept = selectedDept === 'All' || item.dept === selectedDept
        return matchesSearch && matchesDept
      })
      .map(({ item }) => item)
  }, [indexed, searchQuery, selectedDept])

  const handleTabSwitch = (tabId) => {
    setActiveTab(tabId)
    setSearchQuery('')
    setSelectedDept('All')
  }

  const tabs = [
    { id: 'college', label: 'College Faculty', count: String(collegeFaculty.length) },
    { id: 'hospital', label: 'Hospital Staff', count: String(hospitalStaff.length) },
  ]

  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      {/* Deep Forest Institutional Header */}
      <header className="bg-[#0F2F24] text-white pt-36 lg:pt-44 pb-16 lg:pb-20 border-b border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1.5px] bg-emerald-400" />
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-300">
                  Human Resources
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]"
              >
                Our <span className="text-emerald-300">Faculty</span> &amp; Staff
              </motion.h1>
              <p className="text-base sm:text-lg text-emerald-100/80 max-w-2xl leading-relaxed">
                Meet the educators, clinical specialists, medical officers, and administrative professionals serving Sri Venkateswara Homoeopathy Medical College &amp; Hospital.
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-3 divide-x divide-white/15 border border-white/15 bg-white/5 backdrop-blur-sm">
              {[
                { value: collegeFaculty.length + hospitalStaff.length, label: 'Total' },
                { value: collegeFaculty.length, label: 'College' },
                { value: hospitalStaff.length, label: 'Hospital' },
              ].map((stat) => (
                <div key={stat.label} className="px-4 py-4 sm:px-5">
                  <div className="text-2xl sm:text-3xl font-bold tracking-tight tabular-nums">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-200/75">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-8">
        {/* Underline Tab Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200">
          <div className="flex items-center gap-7 sm:gap-10">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabSwitch(tab.id)}
                  className={`relative pb-4 text-sm font-semibold whitespace-nowrap flex items-center gap-2 transition-colors cursor-pointer ${
                    isActive ? 'text-slate-950' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`font-mono text-[11px] tabular-nums ${isActive ? 'text-emerald-700' : 'text-slate-400'}`}>
                    {tab.count}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="faculty-page-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 -bottom-px h-[2px] bg-emerald-700"
                    />
                  )}
                </button>
              )
            })}
          </div>

          <p className="pb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500 tabular-nums">
            Showing <strong className="text-slate-950">{filteredData.length}</strong> of {data.length}
          </p>
        </div>

        {/* Clean Architectural Search, Department Select & View Toggle */}
        <div className="border border-slate-200 bg-white grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          <div className="lg:col-span-6 relative">
            <Search
              size={17}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search by name, role, qualification, or department..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-14 pl-12 pr-11 text-sm font-medium text-slate-950 placeholder:text-slate-400 bg-transparent focus:outline-none focus:bg-[#FAF9F6] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-800 cursor-pointer"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="lg:col-span-4 flex items-center">
            <label htmlFor="dept-filter" className="sr-only">Filter by department</label>
            <select
              id="dept-filter"
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full h-14 px-5 text-sm font-medium text-slate-900 bg-transparent focus:outline-none focus:bg-[#FAF9F6] transition-colors cursor-pointer"
            >
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept === 'All' ? 'All Departments' : dept}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2 flex items-center justify-between lg:justify-center gap-1 px-4 h-14">
            <span className="lg:hidden font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              View
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`p-2 transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#0F2F24] text-white'
                    : 'text-slate-400 hover:text-slate-800 hover:bg-slate-100'
                }`}
              >
                <LayoutGrid size={16} />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-label="Directory table view"
                className={`p-2 transition-colors cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-[#0F2F24] text-white'
                    : 'text-slate-400 hover:text-slate-800 hover:bg-slate-100'
                }`}
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Active Filter Indicator */}
        {(selectedDept !== 'All' || searchQuery) && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <span className="font-mono uppercase tracking-wider text-slate-400">Active filter:</span>
              {selectedDept !== 'All' && (
                <span className="px-2.5 py-1 bg-white border border-slate-300 font-semibold text-slate-900">
                  {selectedDept}
                </span>
              )}
              {searchQuery && (
                <span className="px-2.5 py-1 bg-white border border-slate-300 font-semibold text-slate-900">
                  &ldquo;{searchQuery}&rdquo;
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => { setSelectedDept('All'); setSearchQuery('') }}
              className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-800 hover:underline cursor-pointer"
            >
              <X size={13} /> Clear Filters
            </button>
          </div>
        )}

        {/* Directory Results */}
        {filteredData.length === 0 ? (
          <div className="border border-slate-200 bg-white py-20 px-6 text-center space-y-4">
            <Search size={32} strokeWidth={1.5} className="mx-auto text-slate-300" />
            <p className="text-sm font-semibold text-slate-700">No matching faculty or staff members found.</p>
            <button
              type="button"
              onClick={() => { setSelectedDept('All'); setSearchQuery('') }}
              className="text-xs font-semibold uppercase tracking-wider text-emerald-800 hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200 bg-white">
            {filteredData.map((person) => (
              <article
                key={`${activeTab}-${person.id}-${person.name}`}
                className="group relative p-6 lg:p-7 border-r border-b border-slate-200 hover:bg-[#F4F7F5] transition-colors duration-200 flex flex-col justify-between gap-5"
              >
                <span className="absolute inset-x-0 top-0 h-[2px] bg-emerald-700 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />

                <div className="flex items-start gap-4">
                  <Avatar person={person} size="md" />
                  <div className="min-w-0 flex-1 space-y-1">
                    <h3 className="text-base font-bold tracking-tight text-slate-950 leading-snug group-hover:text-emerald-900 transition-colors">
                      {person.name}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-emerald-800">
                      {person.desig}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2 text-xs">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono uppercase tracking-wider text-slate-400 shrink-0">Dept.</span>
                    <button
                      type="button"
                      onClick={() => setSelectedDept(person.dept)}
                      className="text-right font-medium text-slate-700 hover:text-emerald-800 hover:underline transition-colors cursor-pointer"
                    >
                      {person.dept}
                    </button>
                  </div>
                  {person.qual && (
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-mono uppercase tracking-wider text-slate-400 shrink-0">Details</span>
                      <span className="text-right text-slate-600 leading-snug">
                        {person.qual}
                      </span>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto border border-slate-200 bg-white">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="bg-[#0F2F24] text-white">
                  <th className="px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">Member</th>
                  <th className="px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">Designation</th>
                  <th className="px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">Department</th>
                  <th className="px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">Qualification / Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredData.map((person) => (
                  <tr
                    key={`${activeTab}-${person.id}-${person.name}`}
                    className="hover:bg-[#F4F7F5] transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3.5">
                        <Avatar person={person} size="sm" />
                        <span className="text-sm font-semibold text-slate-950">{person.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-sm font-medium text-emerald-800 whitespace-nowrap">
                      {person.desig}
                    </td>
                    <td className="px-5 py-3.5 text-sm text-slate-600">
                      <button
                        type="button"
                        onClick={() => setSelectedDept(person.dept)}
                        className="text-left hover:text-emerald-800 hover:underline transition-colors cursor-pointer"
                      >
                        {person.dept}
                      </button>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-500">
                      {person.qual || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Organizational Transparency Footer Band */}
        <section className="mt-16 bg-white border border-slate-200 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="p-3 bg-[#F4F7F5] border border-slate-200 text-emerald-800 shrink-0">
              <Building2 size={20} strokeWidth={1.6} />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-base font-bold tracking-tight text-slate-950">
                Organizational Transparency
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                This directory represents active academic and clinical staff for the 2026&ndash;27 session. For verification or career enquiries, contact our administrative office.
              </p>
            </div>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0F2F24] text-white text-sm font-semibold hover:bg-emerald-800 transition-colors shrink-0"
          >
            <span>Verify Record</span>
            <ArrowRight size={15} />
          </Link>
        </section>
      </div>
    </div>
  )
}

export default Faculty
