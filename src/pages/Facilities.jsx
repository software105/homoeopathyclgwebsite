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
  { code: '01', label: 'Campus', value: 'RVS Nagar', icon: Building2 },
  { code: '02', label: 'Laboratories', value: '05+', icon: FlaskConical },
  { code: '03', label: 'Library Volumes', value: '3,000+', icon: Library },
  { code: '04', label: 'Hospital Beds', value: '100', icon: BedDouble },
]

const jumpLinks = [
  { label: 'Hospital', href: '#hospital-facilities' },
  { label: 'Hostel', href: '#hostel' },
  { label: 'Gymnasium', href: '#gymnasium' },
  { label: 'Sports', href: '#sports' },
  { label: 'Transport', href: '#transport' },
  { label: 'NSS Unit', href: '#nss' },
  { label: 'Campus', href: '#campus-amenities' },
]

const hospitalFacilities = [
  {
    code: '01',
    title: 'Attached Teaching Hospital',
    icon: Stethoscope,
    desc: 'OPD and IPD services with separate male and female wards, giving students continuous bedside clinical exposure.',
  },
  {
    code: '02',
    title: 'Minor Operation Theatre',
    icon: Ambulance,
    desc: 'Minor OT for surgical dressings, minor procedures and demonstration of aseptic techniques under faculty supervision.',
  },
  {
    code: '03',
    title: 'Pharmacy & Dispensary',
    icon: Pill,
    desc: 'In-house homoeopathic dispensary stocking mother tinctures and potencies for OPD and IPD patients.',
  },
  {
    code: '04',
    title: 'Diagnostic Laboratory & X-Ray',
    icon: ScanLine,
    desc: 'Clinical laboratory and radiology support for routine investigations aiding diagnosis and case taking.',
  },
  {
    code: '05',
    title: 'Casualty & Ambulance',
    icon: Ambulance,
    desc: 'Casualty room for emergencies with an ambulance on call for patient transfer and camp duty.',
  },
  {
    code: '06',
    title: 'Peripheral & Rural Camps',
    icon: BedDouble,
    desc: 'Regular medical camps and peripheral OPD centres where interns practise community-based homoeopathic care.',
  },
]

const hostels = [
  {
    code: '01',
    title: "Boys' Hostel",
    icon: Users,
    desc: 'A separate residential block for male students, with furnished rooms, study space and a resident warden overseeing daily discipline and welfare.',
  },
  {
    code: '02',
    title: "Girls' Hostel",
    icon: UserCheck,
    desc: 'An independent block exclusively for female students, with secured entry, a lady warden in residence and round-the-clock supervision.',
  },
]

const hostelAmenities = [
  { code: '01', title: 'Mess & Dining', icon: Utensils, desc: 'Separate hygienic mess for each hostel serving vegetarian and non-vegetarian meals.' },
  { code: '02', title: 'Safety & Security', icon: ShieldCheck, desc: 'Watchmen at the gates, visitor register and CCTV coverage of common areas.' },
  { code: '03', title: 'Study & Common Rooms', icon: Presentation, desc: 'Quiet study rooms and common recreation areas within each hostel block.' },
  { code: '04', title: 'Water & Power Backup', icon: Droplets, desc: 'RO drinking water, hot water facility and generator backup for the blocks.' },
]

const otherFacilities = [
  {
    id: 'gymnasium',
    code: '01',
    title: 'Gymnasium',
    eyebrow: 'Fitness',
    icon: Dumbbell,
    desc: 'An in-campus gymnasium keeps students and staff fit through the academic day, equipped for both strength and cardio training.',
    points: [
      'Weight training station and cardio equipment',
      'Separate timings for boys and girls',
      'Supervised use with basic fitness guidance',
      'Open to hostellers in the early morning and evening',
    ],
  },
  {
    id: 'sports',
    code: '02',
    title: 'Sports',
    eyebrow: 'Games & Athletics',
    icon: Trophy,
    desc: 'The college maintains an open playground and indoor game facilities, and hosts an annual sports meet across all batches.',
    points: [
      'Outdoor playground for volleyball, throwball, cricket and kabaddi',
      'Indoor games including chess, carrom and table tennis',
      'Annual sports meet with inter-batch tournaments',
      'Participation in inter-college and university-level events',
    ],
  },
  {
    id: 'transport',
    code: '03',
    title: 'Transport Department',
    eyebrow: 'Mobility',
    icon: Bus,
    desc: 'A dedicated transport department runs the college fleet, connecting students and staff from surrounding towns and supporting camp duties.',
    points: [
      'College buses on major routes to and from the campus',
      'Vehicles for rural medical camps and field visits',
      'Ambulance support for the attached hospital',
      'Trained drivers with regular vehicle maintenance and checks',
    ],
  },
  {
    id: 'nss',
    code: '04',
    title: 'NSS Unit',
    eyebrow: 'Community Service',
    icon: HeartHandshake,
    desc: 'The National Service Scheme unit channels students into community health work under a nominated Programme Officer.',
    points: [
      'Health awareness rallies and school health programmes',
      'Free homoeopathic medical camps in adopted villages',
      'Blood donation and cleanliness drives',
      'Special camping programmes with community participation',
    ],
  },
]

const campus = [
  { code: '01', title: 'Central Computer Facility', icon: MonitorSmartphone, desc: 'Computer laboratory with internet access for students and faculty.' },
  { code: '02', title: 'Internet & Wi-Fi', icon: Wifi, desc: 'Campus-wide connectivity supporting e-learning and digital library access.' },
  { code: '03', title: 'Auditorium & Seminar Hall', icon: Presentation, desc: 'Venue for seminars, CME programmes, cultural events and guest lectures.' },
  { code: '04', title: 'Canteen', icon: Utensils, desc: 'Campus canteen serving refreshments and meals to students, staff and visitors.' },
  { code: '05', title: 'Safe Drinking Water', icon: Droplets, desc: 'RO purified drinking water points across the college and hospital blocks.' },
]

const Facilities = () => {
  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      {/* Deep Forest Institutional Header */}
      <header className="bg-[#0F2F24] text-white pt-36 lg:pt-44 pb-16 lg:pb-20 border-b border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1.5px] bg-emerald-400" />
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-300">
                  Infrastructure
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]"
              >
                College <span className="text-emerald-300">Facilities</span>
              </motion.h1>
              <p className="text-base sm:text-lg text-emerald-100/80 max-w-xl leading-relaxed">
                Laboratories, library, lecture halls, an attached teaching hospital, hostels, and campus amenities &mdash; built to meet the norms of the National Commission for Homoeopathy.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <figure className="border border-white/15 bg-white p-2 shadow-2xl shadow-black/25">
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={campusAerialImg}
                    alt="Aerial view of the SVHMCH campus"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <figcaption className="px-4 py-3 flex items-center justify-between gap-4 border-t border-slate-100">
                  <span className="text-xs font-semibold text-slate-800">
                    SVHMCH Campus Infrastructure
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-800 shrink-0">
                    RVS Nagar
                  </span>
                </figcaption>
              </figure>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Quick Section Jump Bar */}
      <nav aria-label="Facility sections" className="bg-white border-b border-slate-200 sticky top-[76px] md:top-[84px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto">
          <div className="flex items-center gap-6 sm:gap-8 h-12 whitespace-nowrap">
            {jumpLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 hover:text-emerald-800 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-24">
        {/* Infrastructure Figures Ledger */}
        <section className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 bg-white divide-y lg:divide-y-0 divide-x divide-slate-200">
          {stats.map((s) => {
            const Icon = s.icon
            return (
              <div key={s.label} className="p-6 lg:p-8 flex flex-col justify-between gap-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-emerald-800 tabular-nums">
                    {s.code}
                  </span>
                  <Icon size={18} strokeWidth={1.6} className="text-slate-400" />
                </div>
                <div>
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    {s.label}
                  </span>
                  <p className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 tabular-nums">
                    {s.value}
                  </p>
                </div>
              </div>
            )
          })}
        </section>

        {/* Hospital Facilities */}
        <section id="hospital-facilities" className="scroll-mt-36 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-36 space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Clinical Wing &mdash; 06 Units
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
                Teaching Hospital
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed max-w-md">
                Attached clinical infrastructure enabling continuous outpatient care, inpatient wards, and supervised bedside learning.
              </p>
            </div>

            <figure className="border border-slate-200 bg-white p-2">
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={hospitalBuildingImg}
                  alt="The attached teaching hospital"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="px-4 py-3 flex items-center justify-between gap-4 border-t border-slate-100">
                <span className="text-xs font-medium text-slate-600">Attached Teaching Hospital</span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-800">100 Beds</span>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7 border-b border-slate-200">
            {hospitalFacilities.map((f) => {
              const Icon = f.icon
              return (
                <div
                  key={f.code}
                  className="group flex items-start gap-5 py-6 border-t border-slate-200"
                >
                  <span className="font-mono text-xs font-semibold text-emerald-800 pt-1 shrink-0 tabular-nums">
                    {f.code}
                  </span>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <h3 className="text-lg font-semibold tracking-tight text-slate-950">{f.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
                  </div>
                  <div className="hidden sm:flex w-9 h-9 border border-slate-200 bg-white items-center justify-center text-slate-400 shrink-0 mt-0.5">
                    <Icon size={17} strokeWidth={1.6} />
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Hostel */}
        <section id="hostel" className="scroll-mt-36 pt-16 border-t border-slate-200 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Residential Campus
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
                Student Hostels
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Separate on-campus hostels for boys and girls, keeping outstation students close to the college and hospital under resident warden supervision.
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6">
              <figure className="h-full flex flex-col border border-slate-200 bg-white p-2">
                <div className="flex-1 aspect-[4/3] lg:aspect-auto overflow-hidden bg-slate-100">
                  <img
                    src={hostelImg}
                    alt="Hostel building, entrance, corridors, student room and recreation room"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <figcaption className="px-4 py-3 flex items-center justify-between gap-4 border-t border-slate-100">
                  <span className="text-xs font-medium text-slate-600">On-Campus Residential Blocks</span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-800">Boys &amp; Girls</span>
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 border border-slate-200 bg-white divide-y divide-slate-200">
              {hostels.map((h) => {
                const Icon = h.icon
                return (
                  <div key={h.code} className="p-8 lg:p-10 flex flex-col justify-between gap-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-emerald-800 tabular-nums">
                        {h.code}
                      </span>
                      <Icon size={20} strokeWidth={1.6} className="text-slate-400" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold tracking-tight text-slate-950">{h.title}</h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{h.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200 bg-white">
            {hostelAmenities.map((a) => {
              const Icon = a.icon
              return (
                <div key={a.code} className="p-6 border-r border-b border-slate-200 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-slate-400 tabular-nums">{a.code}</span>
                    <Icon size={17} strokeWidth={1.6} className="text-emerald-800" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-base font-semibold tracking-tight text-slate-950">{a.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{a.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Student Life & Support — Symmetrical 2×2 Architectural Grid */}
        <section className="pt-16 border-t border-slate-200 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Campus Life &amp; Support &mdash; 04 Units
              </p>
              <h2 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
                Athletics, Transport &amp; Service
              </h2>
            </div>
            <p className="text-sm text-slate-500 max-w-md sm:text-right">
              Supporting student wellbeing, campus connectivity, and rural community outreach.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 border-t border-l border-slate-200 bg-white">
            {otherFacilities.map((f) => {
              const Icon = f.icon
              return (
                <div
                  key={f.id}
                  id={f.id}
                  className="scroll-mt-36 p-8 lg:p-10 border-r border-b border-slate-200 flex flex-col justify-between gap-8"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                        {f.code} &middot; {f.eyebrow}
                      </span>
                      <Icon size={20} strokeWidth={1.6} className="text-slate-400" />
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight text-slate-950">{f.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
                  </div>

                  <ul className="pt-6 border-t border-slate-100 space-y-2.5">
                    {f.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 shrink-0 mt-2" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </section>

        {/* Campus Amenities — Clean List + High-Res Photo Split */}
        <section id="campus-amenities" className="scroll-mt-36 pt-16 border-t border-slate-200 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Everyday Essentials &mdash; 05 Units
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
                Campus Amenities
              </h2>
            </div>

            <div className="border-b border-slate-200">
              {campus.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.code} className="flex items-start gap-5 py-5 border-t border-slate-200">
                    <span className="font-mono text-xs font-semibold text-emerald-800 pt-1 shrink-0 tabular-nums">
                      {item.code}
                    </span>
                    <div className="min-w-0 flex-1 space-y-1">
                      <h3 className="text-base font-semibold tracking-tight text-slate-950">{item.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                    <Icon size={18} strokeWidth={1.6} className="text-slate-400 shrink-0 mt-1" />
                  </div>
                )
              })}
            </div>
          </div>

          <div className="lg:col-span-6 lg:sticky lg:top-36">
            <figure className="border border-slate-200 bg-white p-2">
              <div className="aspect-[16/11] overflow-hidden bg-slate-100">
                <img
                  src={collegeBuildingImg}
                  alt="Sri Venkateswara Homoeopathy Medical College building"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="px-4 py-3 flex items-center justify-between gap-4 border-t border-slate-100">
                <span className="text-xs font-medium text-slate-600">Main Academic Block</span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-800">SVHMCH</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Grounded Campus Visit CTA Strip */}
        <section className="bg-[#0F2F24] text-white p-8 sm:p-10 lg:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border border-emerald-900">
          <div className="space-y-2.5 max-w-2xl">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-300">
              Campus Visit
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Come See The Campus
            </h3>
            <p className="text-sm sm:text-base text-emerald-100/80 leading-relaxed">
              Prospective students and parents are welcome to visit the college and hospital. Browse the gallery or reach out to arrange a campus visit.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="px-6 py-3.5 border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              Contact Us
            </Link>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-[#0F2F24] text-sm font-semibold hover:bg-emerald-50 transition-colors"
            >
              <span>View Gallery</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Facilities
