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
  { label: 'Lecture Halls', value: 'Gallery Type', icon: Presentation },
  { label: 'Seating', value: '100+ Each', icon: Armchair },
  { label: 'Demonstration Rooms', value: 'Dept. Wise', icon: Microscope },
  { label: 'Teaching Aids', value: 'Audio-Visual', icon: MonitorSmartphone }
]

const teachingSpaces = [
  {
    title: 'Gallery-Type Lecture Halls',
    icon: Presentation,
    desc: 'Tiered, gallery-type lecture halls used for the theory classes of every BHMS year, arranged so that each student has a clear line of sight to the teacher and the projection screen.'
  },
  {
    title: 'Departmental Demonstration Rooms',
    icon: Microscope,
    desc: 'Smaller demonstration rooms attached to the departments, where batches are divided for specimen study, chart work, practical demonstrations and record corrections.'
  },
  {
    title: 'Seminar & Symposium Hall',
    icon: Users,
    desc: 'A dedicated hall for seminars, symposia, journal clubs, CME programmes and guest lectures, where students present cases and papers before faculty and peers.'
  },
  {
    title: 'Tutorial & Group Study Rooms',
    icon: BookOpen,
    desc: 'Tutorial spaces used for small-group teaching, doubt clarification, remedial classes for slow learners and internal assessment discussions.'
  },
  {
    title: 'Clinical Teaching Rooms',
    icon: Stethoscope,
    desc: 'Teaching rooms in the attached hospital where bedside case taking is discussed, repertorised and followed up with the concerned clinical department.'
  },
  {
    title: 'Examination Halls',
    icon: ClipboardList,
    desc: 'Halls arranged with adequate spacing for internal assessments, model examinations and university theory examinations, under supervision.'
  }
]

const amenities = [
  { title: 'LCD Projection', icon: MonitorSmartphone, desc: 'Projectors and screens in the lecture halls for slide-based and case-based teaching.' },
  { title: 'Public Address System', icon: Volume2, desc: 'Microphone and speaker support so that lectures are audible across the hall.' },
  { title: 'Green & White Boards', icon: PenTool, desc: 'Boards for live drawing of charts, schemes of repertorisation and diagrams.' },
  { title: 'Charts, Models & Specimens', icon: Layers, desc: 'Teaching aids brought in from departmental museums to support each topic.' },
  { title: 'Comfortable Seating', icon: Armchair, desc: 'Benches and desks with writing space for full-batch theory classes.' },
  { title: 'Ventilation & Lighting', icon: Fan, desc: 'Well-lit and cross-ventilated halls with fans for comfortable long sessions.' },
  { title: 'Internet Access', icon: Wifi, desc: 'Campus internet connectivity supporting e-resources during teaching.' },
  { title: 'Attendance & Records', icon: ClipboardList, desc: 'Class-wise attendance and lecture records maintained as per the academic calendar.' }
]

const methods = [
  {
    title: 'Interactive Lectures',
    desc: 'Theory classes follow the NCH syllabus and academic calendar, with discussion built into every session rather than one-way dictation.'
  },
  {
    title: 'Case-Based Learning',
    desc: 'Cases from the OPD and IPD are carried back into the classroom for analysis, symptom evaluation and repertorisation with the students.'
  },
  {
    title: 'Seminars & Journal Clubs',
    desc: 'Students present seminars and review papers before their batch, building the habit of reading, referencing and speaking with confidence.'
  },
  {
    title: 'Integrated Teaching',
    desc: 'Allied subjects are taught in coordination so that anatomy, physiology, materia medica and organon connect around the same clinical problem.'
  }
]

const Classroom = () => {
  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="section-container">
        {/* Header */}
        <div className="relative overflow-hidden rounded-[3rem] mb-24 px-6 py-20 md:px-16 md:py-24">
          <div className="absolute inset-0 z-0">
            <img src={lectureHallImg} alt="Gallery-type lecture hall with tiered seating, projection screen and audio-visual aids" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/30 to-white/65"></div>
          </div>

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/90 text-primary-700 rounded-full font-black text-xs uppercase tracking-widest border border-primary-200 shadow-sm"
            >
              Academics
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-black text-slate-900 leading-tight uppercase tracking-tighter [text-shadow:0_0_18px_rgba(255,255,255,1),0_0_36px_rgba(255,255,255,0.95),0_2px_4px_rgba(255,255,255,1)]"
            >
              Class <span className="text-primary-700">Room</span>
            </motion.h1>
            <p className="text-lg text-slate-800 font-semibold max-w-3xl mx-auto leading-relaxed [text-shadow:0_0_14px_rgba(255,255,255,1),0_0_28px_rgba(255,255,255,0.95)]">
              Gallery-type lecture halls, demonstration rooms and seminar spaces equipped with audio-visual aids &mdash; where the
              theory of Homoeopathy is taught and connected back to the bedside.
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
              <p className="text-2xl md:text-3xl font-black text-slate-900">{s.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Teaching Spaces */}
        <div id="teaching-spaces" className="scroll-mt-32 mb-24">
          <h2 className="text-4xl md:text-5xl font-black text-primary-700 uppercase tracking-tight mb-6">Teaching Spaces</h2>
          <p className="text-lg text-slate-600 font-medium leading-relaxed font-outfit max-w-3xl mb-12">
            Classrooms are provided for every BHMS year and are supported by demonstration rooms in the departments, so that
            large-batch teaching and small-group practical work both have their own space.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teachingSpaces.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.08 }}
                className="p-8 bg-white border border-primary-100 rounded-[2.5rem] shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary-50 transition-colors duration-500" />

                <div className="w-14 h-14 bg-primary-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary-600/30 mb-6 relative z-10 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <s.icon size={24} />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-tight leading-snug relative z-10 group-hover:text-primary-600 transition-colors">
                  {s.title}
                </h3>
                <p className="text-slate-600 font-medium leading-relaxed font-outfit relative z-10">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="h-px bg-primary-100 mb-24" />

        {/* Classroom Amenities */}
        <div id="amenities" className="scroll-mt-32 mb-24">
          <h2 className="text-4xl md:text-5xl font-black text-primary-700 uppercase tracking-tight mb-6">Classroom Amenities</h2>
          <p className="text-lg text-slate-600 font-medium leading-relaxed font-outfit max-w-3xl mb-12">
            Every hall is fitted with the teaching aids needed for a full batch, from projection and audio support to
            boards, charts and specimens carried in from the departmental museums.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {amenities.map((a, i) => (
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

        {/* Teaching Methods */}
        <div id="teaching-methods" className="scroll-mt-32 mb-24 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-black text-primary-700 uppercase tracking-tight">In the Classroom</h2>
            <div className="space-y-6">
              {methods.map((m) => (
                <div key={m.title} className="flex items-start gap-4">
                  <span className="p-3 bg-primary-100 text-primary-700 rounded-2xl shrink-0">
                    <BookOpen size={22} />
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-lg font-black text-slate-900">{m.title}</h3>
                    <p className="text-slate-600 font-medium leading-relaxed font-outfit">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[2.5rem] overflow-hidden border border-primary-100 shadow-xl"
          >
            <img src={lectureHallImg} alt="Gallery-type lecture hall with tiered seating, projection screen and audio-visual aids" className="w-full h-full object-cover" />
          </motion.div>
        </div>

        {/* CTA */}
        <div className="rounded-[2.5rem] bg-primary-50 border border-primary-100 p-10 md:p-14 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto] gap-8 items-center">
          <div className="space-y-3">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight">Beyond the Class Room</h2>
            <p className="text-lg text-slate-600 font-medium leading-relaxed font-outfit max-w-2xl">
              Classroom teaching is carried forward into the laboratories, the library and the attached teaching hospital.
              Explore the departments that run these classes and the wider campus infrastructure.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              to="/academics/departments"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-primary-600/30 hover:bg-primary-700 transition-colors"
            >
              Departments <ArrowRight size={16} />
            </Link>
            <Link
              to="/college/facilities"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-700 border border-primary-200 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-primary-100 transition-colors"
            >
              Facilities <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Classroom
