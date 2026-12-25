import React from 'react'
import { motion } from 'framer-motion'
import {
  Users, Info, Eye, Target, Compass, Settings2,
  Sparkles, Network, ClipboardCheck, CheckCircle2
} from 'lucide-react'

/*
 * Every section id below is linked from the IQAC dropdown in the navbar as
 * /iqac#<id>. Keep the ids in sync with Navbar.jsx if you rename a section.
 */

const jumpLinks = [
  { label: 'Committees', href: '#college-committees' },
  { label: 'About', href: '#about' },
  { label: 'Vision & Mission', href: '#vision-mission' },
  { label: 'Objectives', href: '#objectives' },
  { label: 'Strategies', href: '#strategies' },
  { label: 'Functions', href: '#functions' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Composition', href: '#composition' },
  { label: 'Key Duties', href: '#key-duties' },
]

const committees = [
  'Anti-Ragging Committee',
  'Internal Complaints Committee (Anti-Sexual Harassment)',
  'Grievance Redressal Committee',
  'SC / ST Welfare Committee',
  'Academic & Curriculum Committee',
  'Examination Committee',
  'Library Committee',
  'Hostel & Mess Committee',
  'Sports & Cultural Committee',
  'Pharmacovigilance Committee',
  'Institutional Ethics Committee',
  'Anti-Discrimination Cell',
]

const objectives = [
  'To develop a system of conscious, consistent and catalytic improvement in the overall performance of the institution.',
  'To promote measures for institutional functioning towards quality enhancement through internalisation of a quality culture.',
  'To institutionalise best practices in teaching, learning, clinical training and evaluation.',
  'To ensure adequate, timely and efficient use of academic, clinical and support services.',
  'To build an organised methodology for documentation and internal communication.',
]

const strategies = [
  'Seeing that the academic, administrative and financial units of the college and hospital work on time, work efficiently and keep improving year on year.',
  'Taking up academic and research programmes that are relevant to homoeopathic practice and sound in quality.',
  'Keeping our programmes within reach — accessible and affordable to students from every section of society.',
  'Bringing modern methods of teaching and learning into everyday classroom and clinical instruction, and integrating them well.',
  'Holding assessment and evaluation to a standard that students, parents and the university can trust.',
  'Seeing that support structures and services are properly allocated, sufficient for the need and kept in good working order.',
  'Sharing what our research finds and building working relationships with institutions in India and abroad.',
]

const functions = [
  'Drawing up quality benchmarks and putting them to work in day-to-day practice.',
  'Fixing clear parameters for the academic and administrative activities carried out across the institution.',
  'Building a learner-centric environment that supports quality education, and helping faculty acquire the knowledge and technology needed for participatory teaching and learning.',
  'Gathering feedback from every stakeholder on quality-related institutional processes, and studying what that feedback shows.',
  'Passing information on the various quality parameters back to all stakeholders.',
  'Holding workshops and seminars on quality themes, both within the institution and with others, and encouraging quality circles.',
  'Recording the programmes and activities that lead to improvement, so the progress is documented.',
  'Serving as the institution’s nodal agency for coordinating quality-related work, including adopting best practices and sharing them.',
  'Building and maintaining an institutional database through MIS, to sustain and raise institutional quality.',
  'Carrying out Academic and Administrative Audits at regular intervals, together with the follow-up they call for.',
  'Preparing and submitting the Annual Quality Assurance Report (AQAR) in line with NAAC guidelines and parameters.',
]

const benefits = [
  'Brings a sharper sense of clarity and focus to the way the institution works towards quality enhancement.',
  'Helps the quality culture take root, so that it becomes part of how we work rather than an external requirement.',
  'Strengthens the various activities of the college and hospital and knits them together, turning good practices into settled practice.',
  'Gives the management a sound basis for decisions aimed at improving how the institution functions.',
  'Works as a living system for driving quality changes at Sri Venkateswara Homoeopathy Medical College & Hospital.',
  'Builds an organised method of documentation and internal communication.',
]

const composition = [
  { role: 'Chairperson', detail: 'Head of the Institution' },
  {
    role: 'Teacher Members',
    detail: 'Three to eight teachers representing all levels — Assistant Professors and Associate Professors',
  },
  { role: 'Management Member', detail: 'One member from the Management' },
  { role: 'Senior Administrative Officer', detail: 'Office Superintendent / Manager' },
  {
    role: 'Society, Student & Alumni Nominees',
    detail: 'One nominee each from the Local Society or Trust, the students and the alumni',
  },
  {
    role: 'Employer & Stakeholder Nominees',
    detail: 'One nominee each from the employers, industrialists and other stakeholders',
  },
  { role: 'Coordinator of the IQAC', detail: 'One of the senior teachers of the institution' },
]

const keyDuties = [
  'Preparing the Annual Quality Assurance Report (AQAR) as per the prescribed format.',
  'Conducting and coordinating the Academic and Administrative Audit of departments.',
  'Designing, circulating and analysing structured feedback from students, faculty, parents and alumni.',
  'Maintaining the institutional database with academic, clinical and infrastructural records.',
  'Coordinating faculty development programmes, workshops and seminars on quality themes.',
  'Monitoring the implementation of the institutional plan and reporting progress to the management.',
  'Documenting and disseminating the institution’s best practices.',
]

const Section = ({ id, index, eyebrow, title, icon: Icon, intro, children }) => (
  <section id={id} className="scroll-mt-36 pt-16 border-t border-slate-200 first:border-t-0 first:pt-0 space-y-8">
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div className="space-y-2 max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800 inline-flex items-center gap-2">
          <Icon size={14} strokeWidth={1.7} />
          <span>{index} &middot; {eyebrow}</span>
        </p>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 leading-tight">
          {title}
        </h2>
      </div>
      {intro && (
        <p className="text-sm text-slate-500 max-w-sm sm:text-right leading-relaxed">
          {intro}
        </p>
      )}
    </div>
    {children}
  </section>
)

const LedgerList = ({ items }) => (
  <ol className="border-t border-l border-slate-200 bg-white grid grid-cols-1 md:grid-cols-2">
    {items.map((item, i) => (
      <li
        key={item}
        className="flex items-start gap-4 p-6 border-r border-b border-slate-200 hover:bg-[#F4F7F5] transition-colors"
      >
        <span className="font-mono text-xs font-semibold text-emerald-800 shrink-0 pt-0.5 tabular-nums">
          {String(i + 1).padStart(2, '0')}
        </span>
        <span className="text-sm text-slate-700 leading-relaxed flex-1">{item}</span>
        <CheckCircle2 size={15} className="text-emerald-700 shrink-0 mt-0.5" />
      </li>
    ))}
  </ol>
)

const IQAC = () => {
  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      {/* Deep Forest Institutional Header */}
      <header className="bg-[#0F2F24] text-white pt-36 lg:pt-44 pb-16 lg:pb-20 border-b border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1.5px] bg-emerald-400" />
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-300">
                  <ClipboardCheck size={13} />
                  Quality Assurance
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]"
              >
                <span className="text-emerald-300">IQAC</span>
              </motion.h1>
              <p className="text-base sm:text-lg text-emerald-100/80 max-w-2xl leading-relaxed">
                The Internal Quality Assurance Cell of Sri Venkateswara Homoeopathy Medical College &amp; Hospital works towards conscious, consistent, and catalytic improvement in academic, clinical, and administrative performance.
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-3 divide-x divide-white/15 border border-white/15 bg-white/5 backdrop-blur-sm">
              {[
                { value: String(committees.length), label: 'Committees' },
                { value: '07', label: 'Roles' },
                { value: String(functions.length), label: 'Functions' },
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

      {/* Sticky Section Jump Navigation */}
      <nav aria-label="IQAC sections" className="bg-white border-b border-slate-200 sticky top-[64px] md:top-[68px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto">
          <div className="flex items-center gap-6 sm:gap-7 h-12 whitespace-nowrap">
            {jumpLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-semibold uppercase tracking-[0.11em] text-slate-500 hover:text-emerald-800 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-20">
        {/* 01 College Committees — Symmetrical 4×3 Hairline Grid (12 items, zero orphans) */}
        <Section
          id="college-committees"
          index="01"
          eyebrow="Governance"
          title="College Committees"
          icon={Users}
          intro="Statutory, academic, clinical, and student-welfare committees supporting institutional governance."
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200 bg-white">
            {committees.map((name, i) => (
              <div
                key={name}
                className="group relative p-6 border-r border-b border-slate-200 hover:bg-[#F4F7F5] transition-colors flex flex-col justify-between gap-5"
              >
                <span className="absolute inset-x-0 top-0 h-[2px] bg-emerald-700 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
                <span className="font-mono text-[11px] font-semibold text-emerald-800 tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-sm sm:text-base font-semibold tracking-tight text-slate-950 leading-snug">
                  {name}
                </h3>
              </div>
            ))}
          </div>
        </Section>

        {/* 02 About IQAC */}
        <Section
          id="about"
          index="02"
          eyebrow="Introduction"
          title="About Internal Quality Assurance Cell (IQAC)"
          icon={Info}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 border border-slate-200 bg-white divide-y md:divide-y-0 md:divide-x divide-slate-200">
            <p className="p-8 lg:p-10 text-base text-slate-600 leading-[1.82]">
              Setting up the IQAC is the first step in making quality a habit rather than an occasional exercise. The Cell is deliberately not another layer of hierarchy, nor a unit that merely keeps records &mdash; it is a facilitative and participative body that works alongside every department of the college and hospital. Its effectiveness rests on that sense of shared ownership: the Cell is only as strong as the involvement of the people who teach, treat and administer here.
            </p>
            <p className="p-8 lg:p-10 text-base text-slate-600 leading-[1.82]">
              Working in this way, the IQAC becomes a vehicle for carrying quality improvement through the institution. It plans and intervenes &mdash; identifying where we fall short, addressing those gaps and raising standards in academics, clinical training and patient care &mdash; much as quality circles function in industry, where improvement is driven by the people closest to the work.
            </p>
          </div>
        </Section>

        {/* 03 Vision & Mission */}
        <Section id="vision-mission" index="03" eyebrow="Direction" title="Vision &amp; Mission" icon={Eye}>
          <div className="grid grid-cols-1 md:grid-cols-2 border border-slate-200 bg-white divide-y md:divide-y-0 md:divide-x divide-slate-200">
            <div className="p-8 sm:p-10 lg:p-12 space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-emerald-800">01</span>
                <Sparkles size={19} strokeWidth={1.6} className="text-emerald-800" />
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-slate-950">Vision</h3>
              <p className="text-base text-slate-600 leading-[1.8]">
                To promote quality culture as the prime concern of Higher Education Institutions through institutionalizing and internalizing all the quality-enhancing and sustaining initiatives taken with internal and external support.
              </p>
            </div>
            <div className="p-8 sm:p-10 lg:p-12 space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-emerald-800">02</span>
                <Target size={19} strokeWidth={1.6} className="text-emerald-800" />
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-slate-950">Mission</h3>
              <p className="text-base text-slate-600 leading-[1.8]">
                To develop a quality system for conscious, consistent and programmed action to improve the academic and administrative performance of the institution, and to promote measures for institutional functioning towards quality enhancement.
              </p>
            </div>
          </div>
        </Section>

        {/* 04 Objectives */}
        <Section id="objectives" index="04" eyebrow="Purpose" title="Objectives" icon={Target}>
          <LedgerList items={objectives} />
        </Section>

        {/* 05 Strategies */}
        <Section
          id="strategies"
          index="05"
          eyebrow="Approach"
          title="Strategies"
          icon={Compass}
          intro="The IQAC evolves mechanisms and procedures for:"
        >
          <LedgerList items={strategies} />
        </Section>

        {/* 06 Functions */}
        <Section
          id="functions"
          index="06"
          eyebrow="Mandate"
          title="Functions of IQAC"
          icon={Settings2}
          intro="Core quality-assurance functions expected of the Cell:"
        >
          <LedgerList items={functions} />
        </Section>

        {/* 07 Benefits */}
        <Section id="benefits" index="07" eyebrow="Outcomes" title="Benefits" icon={Sparkles}>
          <LedgerList items={benefits} />
        </Section>

        {/* 08 Composition — Crisp Institutional Table */}
        <Section
          id="composition"
          index="08"
          eyebrow="Structure"
          title="Composition of the IQAC"
          icon={Network}
          intro="Constituted under the chairpersonship of the Head of the Institution with academic, administrative, and stakeholder representatives."
        >
          <div className="overflow-x-auto border border-slate-200 bg-white">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="bg-[#0F2F24] text-white">
                  <th className="px-6 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] w-16">#</th>
                  <th className="px-6 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] w-80">Role / Category</th>
                  <th className="px-6 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em]">Representation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {composition.map((member, i) => (
                  <tr key={member.role} className="hover:bg-[#F4F7F5] transition-colors">
                    <td className="px-6 py-5 font-mono text-xs font-semibold text-emerald-800 align-top tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </td>
                    <td className="px-6 py-5 text-sm font-bold text-slate-950 align-top">
                      {member.role}
                    </td>
                    <td className="px-6 py-5 text-sm text-slate-600 align-top leading-relaxed">
                      {member.detail}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* 09 Key Duties */}
        <Section
          id="key-duties"
          index="09"
          eyebrow="Responsibilities"
          title="Key Duties of IQAC"
          icon={ClipboardCheck}
        >
          <LedgerList items={keyDuties} />
        </Section>
      </div>
    </div>
  )
}

export default IQAC
