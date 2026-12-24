import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FlaskConical,
  Library,
  Presentation,
  MonitorSmartphone,
  Stethoscope,
  Ambulance,
  BedDouble,
  Bus,
  Wifi,
  Dumbbell,
  Building2,
  Users,
  UserCheck,
  Utensils,
  ShieldCheck,
  Droplets,
  Pill,
  ScanLine,
  Trophy,
  HeartHandshake,
  ArrowRight
} from 'lucide-react'
import campusAerialImg from '../assets/campus-aerial.jpg'
import collegeBuildingImg from '../assets/CollegeBuilding.jpeg'
import hospitalBuildingImg from '../assets/hospital-building.jpg'
import hostelImg from '../assets/Gemini_Generated_Image_kjvom3kjvom3kjvo.png'

const stats = [
  { label: 'Campus', value: 'RVS Nagar', icon: Building2 },
  { label: 'Laboratories', value: '05+', icon: FlaskConical },
  { label: 'Library Volumes', value: '3,000+', icon: Library },
  { label: 'Hospital Beds', value: '100', icon: BedDouble }
]

const hospitalFacilities = [
  {
    title: 'Attached Teaching Hospital',
    icon: Stethoscope,
    desc: 'The college hospital provides OPD and IPD services with separate male and female wards, giving students continuous bedside clinical exposure.'
  },
  {
    title: 'Minor Operation Theatre',
    icon: Ambulance,
    desc: 'Minor OT for surgical dressings, minor procedures and demonstration of aseptic techniques under faculty supervision.'
  },
  {
    title: 'Pharmacy & Dispensary',
    icon: Pill,
    desc: 'In-house homoeopathic dispensary stocking mother tinctures and potencies, dispensing medicines to OPD and IPD patients.'
  },
  {
    title: 'Diagnostic Laboratory & X-Ray',
    icon: ScanLine,
    desc: 'Clinical laboratory and radiology support for routine investigations that aid diagnosis and case taking.'
  },
  {
    title: 'Casualty & Ambulance',
    icon: Ambulance,
    desc: 'Casualty room for emergencies with an ambulance on call for patient transfer and camp duty.'
  },
  {
    title: 'Peripheral & Rural Camps',
    icon: BedDouble,
    desc: 'Regular medical camps and peripheral OPD centres where interns and students practise community-based homoeopathic care.'
  }
]

const hostels = [
  {
    title: "Boys' Hostel",
    icon: Users,
    desc: 'A separate residential block for male students, with furnished rooms, study space and a resident warden looking after day-to-day discipline and welfare.'
  },
  {
    title: "Girls' Hostel",
    icon: UserCheck,
    desc: 'An independent block exclusively for female students, with secured entry, a lady warden in residence and round-the-clock supervision.'
  }
]

const hostelAmenities = [
  { title: 'Mess & Dining', icon: Utensils, desc: 'Separate hygienic mess for each hostel serving vegetarian and non-vegetarian meals.' },
  { title: 'Safety & Security', icon: ShieldCheck, desc: 'Watchmen at the gates, visitor register and CCTV coverage of common areas.' },
  { title: 'Study & Common Rooms', icon: Presentation, desc: 'Quiet study rooms and common recreation areas within each hostel block.' },
  { title: 'Water & Power Backup', icon: Droplets, desc: 'RO drinking water, hot water facility and generator backup for the blocks.' }
]

const otherFacilities = [
  {
    id: 'gymnasium',
    title: 'Gymnasium',
    eyebrow: 'Fitness',
    icon: Dumbbell,
    desc: 'An in-campus gymnasium keeps students and staff fit through the long academic day, with equipment for both strength and cardio training.',
    points: [
      'Weight training station and cardio equipment',
      'Separate timings for boys and girls',
      'Supervised use with basic fitness guidance',
      'Open to hostellers in the early morning and evening'
    ]
  },
  {
    id: 'sports',
    title: 'Sports',
    eyebrow: 'Games',
    icon: Trophy,
    desc: 'Sport is part of campus life. The college maintains an open playground and indoor game facilities, and holds an annual sports meet for all batches.',
    points: [
      'Outdoor playground for volleyball, throwball, cricket and kabaddi',
      'Indoor games including chess, carrom and table tennis',
      'Annual sports meet with inter-batch tournaments',
      'Participation in inter-college and university-level events'
    ]
  },
  {
    id: 'transport',
    title: 'Transport Department',
    eyebrow: 'Mobility',
    icon: Bus,
    desc: 'A dedicated transport department runs the college fleet, connecting students and staff from the surrounding towns and supporting hospital and camp duties.',
    points: [
      'College buses on major routes to and from the campus',
      'Vehicles for rural medical camps and field visits',
      'Ambulance support for the attached hospital',
      'Trained drivers with regular vehicle maintenance and checks'
    ]
  },
  {
    id: 'nss',
    title: 'NSS Unit',
    eyebrow: 'Community Service',
    icon: HeartHandshake,
    desc: 'The National Service Scheme unit of the college channels students into community health work under a nominated Programme Officer.',
    points: [
      'Health awareness rallies and school health programmes',
      'Free homoeopathic medical camps in adopted villages',
      'Blood donation and cleanliness drives',
      'Special camping programmes with community participation'
    ]
  }
]

const campus = [
  { title: 'Central Computer Facility', icon: MonitorSmartphone, desc: 'Computer laboratory with internet access for students and faculty.' },
  { title: 'Internet & Wi-Fi', icon: Wifi, desc: 'Campus-wide connectivity supporting e-learning and digital library access.' },
  { title: 'Auditorium & Seminar Hall', icon: Presentation, desc: 'Venue for seminars, CME programmes, cultural events and guest lectures.' },
  { title: 'Canteen', icon: Utensils, desc: 'Campus canteen serving refreshments and meals to students, staff and visitors.' },
  { title: 'Safe Drinking Water', icon: Droplets, desc: 'RO purified drinking water points across the college and hospital blocks.' }
]

const Facilities = () => {
  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="section-container">
        {/* Header */}
        <div className="relative overflow-hidden rounded-[3rem] mb-24 px-6 py-20 md:px-16 md:py-24">
          <div className="absolute inset-0 z-0">
            <img src={campusAerialImg} alt="Aerial view of the college campus" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/5 to-white/40"></div>
          </div>

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/90 text-primary-700 rounded-full font-black text-xs uppercase tracking-widest border border-primary-200 shadow-sm"
            >
              Infrastructure
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-black text-slate-900 leading-tight [text-shadow:0_0_18px_rgba(255,255,255,1),0_0_36px_rgba(255,255,255,0.95),0_2px_4px_rgba(255,255,255,1)]"
            >
              College <span className="text-primary-700">Facilities</span>
            </motion.h1>
            <p className="text-lg text-slate-800 font-semibold max-w-3xl mx-auto leading-relaxed [text-shadow:0_0_14px_rgba(255,255,255,1),0_0_28px_rgba(255,255,255,0.95)]">
              Laboratories, library, lecture halls, an attached teaching hospital and campus amenities &mdash; built to meet the norms of the National Commission for Homoeopathy.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="p-8 bg-primary-50 border border-primary-100 rounded-[2.5rem] shadow-sm space-y-4"
            >
              <div className="w-14 h-14 bg-primary-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary-600/30">
                <s.icon size={24} />
              </div>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[2px]">{s.label}</p>
              <p className="text-3xl font-black text-slate-900">{s.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Hospital Facilities */}
        <div id="hospital-facilities" className="scroll-mt-32 mb-24 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[2.5rem] overflow-hidden border border-primary-100 shadow-xl"
          >
            <img src={hospitalBuildingImg} alt="The attached teaching hospital" className="w-full h-full object-cover" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-black text-primary-700 uppercase tracking-tight">Hospital</h2>
            <div className="space-y-6">
              {hospitalFacilities.map((f) => (
                <div key={f.title} className="flex items-start gap-4">
                  <span className="p-3 bg-primary-100 text-primary-700 rounded-2xl shrink-0">
                    <f.icon size={22} />
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-lg font-black text-slate-900">{f.title}</h3>
                    <p className="text-slate-600 font-medium leading-relaxed font-outfit">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="h-px bg-primary-100 mb-24" />

        {/* Hostel */}
        <div id="hostel" className="scroll-mt-32 mb-24">
          <h2 className="text-4xl md:text-5xl font-black text-primary-700 uppercase tracking-tight mb-6">Hostel</h2>
          <p className="text-lg text-slate-600 font-medium leading-relaxed font-outfit max-w-3xl mb-12">
            The college provides <span className="font-black text-primary-700">separate hostels for boys and girls</span> within the campus, so that
            outstation students stay close to the college and hospital. Both blocks are supervised by resident wardens and
            run their own mess.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10 items-stretch">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-[2.5rem] overflow-hidden border border-primary-100 shadow-xl bg-white"
            >
              <img
                src={hostelImg}
                alt="Hostel building, entrance, corridors, a student room and the recreation room"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <div className="grid grid-cols-1 gap-8">
              {hostels.map((h, i) => (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="p-10 bg-primary-50 border border-primary-100 rounded-[2.5rem] shadow-sm space-y-4"
                >
                  <div className="w-14 h-14 bg-primary-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary-600/30">
                    <h.icon size={24} />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 leading-snug">{h.title}</h3>
                  <p className="text-slate-600 font-medium leading-relaxed font-outfit">{h.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {hostelAmenities.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 4) * 0.08 }}
                className="p-6 bg-white border border-primary-100 rounded-[2rem] shadow-sm space-y-3"
              >
                <span className="w-12 h-12 bg-primary-100 text-primary-700 rounded-2xl flex items-center justify-center">
                  <a.icon size={20} />
                </span>
                <h4 className="text-base font-black text-slate-900 leading-snug">{a.title}</h4>
                <p className="text-sm text-slate-600 font-medium leading-relaxed font-outfit">{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="h-px bg-primary-100 mb-24" />

        {/* Gymnasium, Sports, Transport, NSS */}
        <div className="mb-24 space-y-8">
          {otherFacilities.map((f, i) => (
            <motion.div
              key={f.id}
              id={f.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 2) * 0.08 }}
              className="scroll-mt-32 p-10 md:p-12 bg-white border border-primary-100 rounded-[2.5rem] shadow-sm grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-10"
            >
              <div className="space-y-5">
                <div className="w-14 h-14 bg-primary-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary-600/30">
                  <f.icon size={24} />
                </div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[2px]">{f.eyebrow}</p>
                <h2 className="text-3xl md:text-4xl font-black text-primary-700 uppercase tracking-tight">{f.title}</h2>
                <p className="text-slate-600 font-medium leading-relaxed font-outfit">{f.desc}</p>
              </div>

              <ul className="space-y-4 lg:border-l lg:border-primary-100 lg:pl-10 self-center">
                {f.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-slate-600 font-medium font-outfit leading-relaxed">
                    <ArrowRight size={16} className="text-primary-600 shrink-0 mt-1.5" />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="h-px bg-primary-100 mb-24" />

        {/* Campus Amenities */}
        <div id="campus-amenities" className="scroll-mt-32 mb-24">
          <h2 className="text-4xl md:text-5xl font-black text-primary-700 uppercase tracking-tight mb-12">Campus Amenities</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {campus.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 2) * 0.08 }}
                  className="p-6 bg-primary-50 border border-primary-100 rounded-[2rem] space-y-3"
                >
                  <span className="w-12 h-12 bg-white text-primary-700 rounded-2xl flex items-center justify-center border border-primary-100">
                    <f.icon size={20} />
                  </span>
                  <h3 className="text-base font-black text-slate-900 leading-snug">{f.title}</h3>
                  <p className="text-sm text-slate-600 font-medium leading-relaxed font-outfit">{f.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-[2.5rem] overflow-hidden border border-primary-100 shadow-xl"
            >
              <img src={collegeBuildingImg} alt="The college building" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>

        {/* CTA */}
        <div className="p-10 md:p-14 bg-primary-50 border border-primary-100 rounded-[3rem] flex flex-col md:flex-row items-start md:items-center gap-8 justify-between">
          <div className="space-y-3 max-w-2xl">
            <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Come See The Campus</h3>
            <p className="text-slate-600 font-medium font-outfit leading-relaxed">
              Prospective students and parents are welcome to visit the college and hospital. Browse the gallery or write to us to arrange a campus visit.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <Link
              to="/gallery"
              className="px-8 py-5 bg-primary-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg shadow-primary-600/30 hover:bg-primary-700 transition-all duration-300 flex items-center gap-3 group"
            >
              Gallery
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="px-8 py-5 bg-white text-primary-700 border border-primary-200 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-primary-100 transition-all duration-300 flex items-center gap-3"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Facilities
