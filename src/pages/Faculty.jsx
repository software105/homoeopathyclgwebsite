import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, GraduationCap, Building2, Stethoscope, Search, SlidersHorizontal, X } from 'lucide-react'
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
  { id: 36, name: 'D. Vijayalakshmi', dept: 'Administrative', desig: 'Multi Tasking Staff' }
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
  { id: 43, name: 'Sudha', dept: 'Physiotherapy', desig: 'Physiotherapist' }
]

// Lowercase and reduce punctuation to single spaces so "Dr D Rasheeda" matches
// "Dr. D. Rasheeda". The joined form drops separators entirely so "CVNR" still
// matches "C.V.N.R.".
const normalize = (str) => str.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
const join = (str) => str.toLowerCase().replace(/[^a-z0-9]+/g, '')

const Faculty = () => {
  const [activeTab, setActiveTab] = useState('college')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDept, setSelectedDept] = useState('All')

  const data = activeTab === 'college' ? collegeFaculty : hospitalStaff

  // Derive unique departments from current tab data
  const departments = useMemo(() => {
    const depts = [...new Set(data.map(p => p.dept))].sort()
    return ['All', ...depts]
  }, [data])

  // Precompute searchable text per person so typing doesn't re-normalize the list
  const indexed = useMemo(() => data.map(item => {
    const text = `${item.name} ${item.dept} ${item.desig} ${item.qual || ''}`
    return { item, spaced: normalize(text), joined: join(text) }
  }), [data])

  // Filter data based on search + department
  const filteredData = useMemo(() => {
    const spacedQuery = normalize(searchQuery)
    const joinedQuery = join(searchQuery)
    return indexed
      .filter(({ item, spaced, joined }) => {
        const matchesSearch =
          !joinedQuery || spaced.includes(spacedQuery) || joined.includes(joinedQuery)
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

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="section-container">
        {/* Header Section */}
        <div className="max-w-4xl mx-auto text-center mb-16 space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-100/50 text-primary-700 rounded-full font-black text-xs uppercase tracking-widest border border-primary-200"
          >
            Human Resources
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-slate-900 leading-tight uppercase tracking-tighter"
          >
            Our <span className="text-primary-600">Faculty</span> & Staff
          </motion.h1>
          <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto font-outfit">
            Meet the dedicated team of educators, clinical specialists, and administrative professionals driving our institutional excellence.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="max-w-6xl mx-auto mb-10 flex justify-center">
          <div className="p-2 bg-slate-100 rounded-[2rem] flex gap-2">
            {[
              { id: 'college', label: 'College Faculty', icon: GraduationCap },
              { id: 'hospital', label: 'Hospital Staff', icon: Stethoscope }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => handleTabSwitch(tab.id)}
                className={`px-8 py-4 rounded-[1.5rem] font-black text-xs uppercase tracking-widest flex items-center gap-3 transition-all ${activeTab === tab.id ? 'bg-white text-primary-600 shadow-xl' : 'text-slate-500 hover:bg-white/50'}`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Search + Filter Controls */}
        <div className="max-w-6xl mx-auto mb-10 flex flex-col gap-6">
          {/* Search Bar */}
          <div className="relative w-full group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-600 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search by name, role or department..." 
              className="w-full bg-slate-50 border border-slate-100 rounded-3xl py-5 pl-14 pr-6 focus:outline-none focus:bg-white focus:border-primary-600 transition-all font-outfit font-bold shadow-inner"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors">
                <X size={18} />
              </button>
            )}
          </div>

          {/* Department Filter Pills */}
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex items-center gap-2 mr-2 text-slate-500">
              <SlidersHorizontal size={16} />
              <span className="text-[10px] font-black uppercase tracking-widest">Department:</span>
            </div>
            {departments.map(dept => (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className={`px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border ${
                  selectedDept === dept
                    ? 'bg-primary-600 text-white border-primary-600 shadow-lg shadow-primary-600/20'
                    : 'bg-slate-50 text-slate-500 border-slate-100 hover:border-primary-600 hover:text-primary-600 hover:bg-primary-50'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          {/* Active Filter + Result Count */}
          <div className="flex items-center justify-between">
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">
              Showing <span className="text-primary-600">{filteredData.length}</span> of {data.length} members
              {selectedDept !== 'All' && (
                <span className="ml-2 text-slate-400">— <span className="text-slate-700">{selectedDept}</span></span>
              )}
            </p>
            {(selectedDept !== 'All' || searchQuery) && (
              <button
                onClick={() => { setSelectedDept('All'); setSearchQuery('') }}
                className="text-[10px] font-black uppercase tracking-widest text-primary-600 hover:underline flex items-center gap-1"
              >
                <X size={12} /> Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Results Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredData.length > 0 ? (
                filteredData.map((person, i) => (
                  <motion.div
                    key={activeTab + person.id + person.name}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2, delay: Math.min(i * 0.02, 0.2) }}
                    className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all group overflow-hidden relative"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary-600/5 rounded-bl-[4rem] -translate-y-4 translate-x-4 group-hover:bg-primary-600/10 transition-colors" />
                    
                    <div className="relative z-10 flex flex-col h-full">
                      {person.photo ? (
                        <div className="w-14 h-14 rounded-2xl overflow-hidden mb-6 ring-2 ring-primary-100 group-hover:ring-primary-400 transition-all">
                          <img src={person.photo} alt={person.name} className="w-full h-full object-cover object-top" />
                        </div>
                      ) : (
                        <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary-600 mb-6 group-hover:bg-primary-600 group-hover:text-white transition-all">
                          {activeTab === 'college' ? <Users size={24} /> : <Stethoscope size={24} />}
                        </div>
                      )}
                      
                      <h4 className="text-xl font-black text-slate-900 leading-tight mb-2 uppercase tracking-tight group-hover:text-primary-600 transition-colors">
                        {person.name}
                      </h4>
                      
                      <div className="mt-auto space-y-3 pt-6 border-t border-slate-50">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 shrink-0">Designation</span>
                          <span className="flex-1 h-px bg-slate-100" />
                          <span className="text-[10px] font-black uppercase tracking-widest text-slate-700 text-right">{person.desig}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 shrink-0">Department</span>
                          <span className="flex-1 h-px bg-slate-100" />
                          <button
                            onClick={() => setSelectedDept(person.dept)}
                            className="text-[10px] font-black uppercase tracking-widest text-primary-600 hover:underline text-right"
                          >
                            {person.dept}
                          </button>
                        </div>
                        {person.qual && (
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 shrink-0">Qualification</span>
                            <span className="flex-1 h-px bg-slate-100" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-700 text-right">{person.qual}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="col-span-full py-24 text-center space-y-4"
                >
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300">
                    <Search size={40} />
                  </div>
                  <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No matches found.</p>
                  <button
                    onClick={() => { setSelectedDept('All'); setSearchQuery('') }}
                    className="text-primary-600 font-black text-xs uppercase tracking-widest hover:underline"
                  >
                    Clear Filters
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Footer Note */}
        <div className="max-w-6xl mx-auto mt-24 text-center">
          <div className="p-10 bg-slate-50 rounded-[3rem] border border-slate-100 flex flex-col md:flex-row gap-8 items-center">
            <div className="p-4 bg-white rounded-2xl shadow-lg text-primary-600">
              <Building2 size={32} />
            </div>
            <div className="flex-1 space-y-2 text-left">
              <h4 className="font-black text-slate-900 uppercase tracking-widest text-sm">Organizational Transparency</h4>
              <p className="text-slate-500 font-medium text-sm font-outfit leading-relaxed">
                This list represents our active academic and clinical staff for the 2026-27 session. For verification or career inquiries, please contact our administrative office.
              </p>
            </div>
            <a href="/contact" className="btn-primary py-4 px-8 text-[10px] uppercase tracking-widest whitespace-nowrap">Verify Record</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Faculty
