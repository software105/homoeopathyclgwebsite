import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Presentation,
  MonitorSmartphone,
  Microscope,
  Users,
  BookOpen,
  ClipboardList,
  Wifi,
  Volume2,
  Armchair,
  Fan,
  PenTool,
  Layers,
  Stethoscope,
  ArrowRight
} from 'lucide-react'
import lectureHallImg from '../assets/Gemini_Generated_Image_lyra55lyra55lyra.png'

const stats = [
  { code: '01', label: 'Lecture Halls', value: 'Gallery Type', icon: Presentation },
  { code: '02', label: 'Seating Capacity', value: '100+ Each', icon: Armchair },
  { code: '03', label: 'Demo Rooms', value: 'Dept. Wise', icon: Microscope },
  { code: '04', label: 'Teaching Aids', value: 'Audio-Visual', icon: MonitorSmartphone },
]

const teachingSpaces = [
  {
    code: '01',
    title: 'Gallery-Type Lecture Halls',
    icon: Presentation,
    desc: 'Tiered lecture halls used for theory classes across every BHMS year, giving each student a clear line of sight to the faculty and screen.',
  },
  {
    code: '02',
    title: 'Departmental Demonstration Rooms',
    icon: Microscope,
    desc: 'Smaller demonstration rooms attached to each department for specimen study, chart work, practical demonstrations, and record corrections.',
  },
  {
    code: '03',
    title: 'Seminar & Symposium Hall',
    icon: Users,
    desc: 'A dedicated venue for seminars, symposia, journal clubs, CME programmes, and guest lectures with student case presentations.',
  },
  {
    code: '04',
    title: 'Tutorial & Group Study Rooms',
    icon: BookOpen,
    desc: 'Small-group teaching spaces supporting doubt clarification, remedial sessions, and internal assessment discussions.',
  },
  {
    code: '05',
    title: 'Clinical Teaching Rooms',
    icon: Stethoscope,
    desc: 'Hospital teaching rooms where bedside case taking is discussed, repertorised, and followed up with the concerned clinical unit.',
  },
  {
    code: '06',
    title: 'Examination Halls',
    icon: ClipboardList,
    desc: 'Spacious supervised halls arranged with proper seating intervals for internal, model, and university theory examinations.',
  },
]

const amenities = [
  { code: '01', title: 'LCD Projection', icon: MonitorSmartphone, desc: 'Projectors and screens supporting slide-based and case-based instruction.' },
  { code: '02', title: 'Public Address System', icon: Volume2, desc: 'Microphone and speaker support ensuring clear audibility across the hall.' },
  { code: '03', title: 'Green & White Boards', icon: PenTool, desc: 'Boards for live charts, schemes of repertorisation, and anatomical diagrams.' },
  { code: '04', title: 'Charts, Models & Specimens', icon: Layers, desc: 'Teaching aids brought in from departmental museums to illustrate each topic.' },
  { code: '05', title: 'Comfortable Seating', icon: Armchair, desc: 'Benches and desks with writing surfaces built for full-batch theory classes.' },
  { code: '06', title: 'Ventilation & Lighting', icon: Fan, desc: 'Well-lit, cross-ventilated halls equipped with fans for long sessions.' },
  { code: '07', title: 'Internet Access', icon: Wifi, desc: 'Campus connectivity enabling e-learning and digital reference resources.' },
  { code: '08', title: 'Attendance & Records', icon: ClipboardList, desc: 'Class-wise attendance and lecture logs maintained per the academic calendar.' },
]

const methods = [
  {
    code: '01',
    title: 'Interactive Lectures',
    desc: 'Theory classes follow the NCH syllabus and academic calendar, building open discussion into every session.',
  },
  {
    code: '02',
    title: 'Case-Based Learning',
    desc: 'Real OPD and IPD cases are brought back to the classroom for analysis, symptom evaluation, and repertorisation.',
  },
  {
    code: '03',
    title: 'Seminars & Journal Clubs',
    desc: 'Students present seminars and review papers before peers, strengthening research reading and speaking skills.',
  },
  {
    code: '04',
    title: 'Integrated Teaching',
    desc: 'Allied subjects are coordinated so anatomy, physiology, materia medica, and organon connect around each clinical case.',
  },
]

const Classroom = () => {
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
                  Academics
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]"
              >
                Class <span className="text-emerald-300">Room</span>
              </motion.h1>
              <p className="text-base sm:text-lg text-emerald-100/80 max-w-xl leading-relaxed">
                Gallery-type lecture halls, demonstration rooms, and seminar spaces equipped with audio-visual aids &mdash; where homoeopathic theory connects directly to bedside practice.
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
                    src={lectureHallImg}
                    alt="Gallery-type lecture hall with tiered seating, projection screen and audio-visual aids"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <figcaption className="px-4 py-3 flex items-center justify-between gap-4 border-t border-slate-100">
                  <span className="text-xs font-semibold text-slate-800">
                    Gallery-Type Lecture Hall
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-800 shrink-0">
                    100+ Seats
                  </span>
                </figcaption>
              </figure>
            </motion.div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-20">
        {/* Key Figures Ledger */}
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
                  <p className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
                    {s.value}
                  </p>
                </div>
              </div>
            )
          })}
        </section>

        {/* Teaching Spaces — Symmetrical 3×2 Architectural Hairline Grid */}
        <section id="teaching-spaces" className="scroll-mt-28 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Learning Infrastructure &mdash; 06 Spaces
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Teaching Spaces
              </h2>
            </div>
            <p className="text-sm text-slate-500 max-w-md sm:text-right">
              Dedicated halls for every BHMS year alongside small-group demonstration rooms and clinical teaching spaces.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200 bg-white">
            {teachingSpaces.map((s) => {
              const Icon = s.icon
              return (
                <div
                  key={s.code}
                  className="group relative p-8 border-r border-b border-slate-200 hover:bg-[#F4F7F5] transition-colors duration-300"
                >
                  <span className="absolute inset-x-0 top-0 h-[2px] bg-emerald-700 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs font-semibold text-slate-400 group-hover:text-emerald-800 transition-colors tabular-nums">
                      {s.code}
                    </span>
                    <Icon size={18} strokeWidth={1.6} className="text-slate-400 group-hover:text-emerald-700 transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-slate-950 group-hover:text-emerald-900 transition-colors">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-500 leading-relaxed">{s.desc}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Classroom Amenities — Symmetrical 4×2 Architectural Hairline Grid */}
        <section id="amenities" className="scroll-mt-28 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Equipment &amp; Environment &mdash; 08 Features
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Classroom Amenities
              </h2>
            </div>
            <p className="text-sm text-slate-500 max-w-md sm:text-right">
              Fitted with projection, audio, boards, museum aids, and ventilation for full-batch instruction.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200 bg-white">
            {amenities.map((a) => {
              const Icon = a.icon
              return (
                <div
                  key={a.code}
                  className="p-6 lg:p-7 border-r border-b border-slate-200 space-y-4 hover:bg-[#F4F7F5] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-slate-400 tabular-nums">{a.code}</span>
                    <Icon size={17} strokeWidth={1.6} className="text-emerald-800" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold tracking-tight text-slate-950">{a.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{a.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Teaching Methods — Numbered List + Framed Photo Split */}
        <section id="teaching-methods" className="scroll-mt-28 pt-16 border-t border-slate-200 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                Pedagogy
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950">
                In the Classroom
              </h2>
            </div>

            <div className="border-b border-slate-200">
              {methods.map((m) => (
                <div key={m.code} className="flex items-start gap-5 py-5 border-t border-slate-200">
                  <span className="font-mono text-xs font-semibold text-emerald-800 pt-1 shrink-0 tabular-nums">
                    {m.code}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold tracking-tight text-slate-950">{m.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="border border-slate-200 bg-white p-2">
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={lectureHallImg}
                  alt="Gallery-type lecture hall with tiered seating and projection"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="px-4 py-3 flex items-center justify-between gap-4 border-t border-slate-100">
                <span className="text-xs font-medium text-slate-600">Audio-Visual Enabled Teaching</span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-800">BHMS</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Grounded CTA Band */}
        <section className="bg-[#0F2F24] text-white p-8 sm:p-10 lg:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border border-emerald-900">
          <div className="space-y-2.5 max-w-2xl">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-300">
              Continue Exploring
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Beyond the Class Room
            </h3>
            <p className="text-sm sm:text-base text-emerald-100/80 leading-relaxed">
              Classroom instruction extends into our departmental laboratories, central library, and attached teaching hospital.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/college/facilities"
              className="px-6 py-3.5 border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              Facilities
            </Link>
            <Link
              to="/academics/departments"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-[#0F2F24] text-sm font-semibold hover:bg-emerald-50 transition-colors"
            >
              <span>Departments</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Classroom
