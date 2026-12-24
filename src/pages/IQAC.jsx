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
  'Anti-Discrimination Cell'
]

const objectives = [
  'To develop a system of conscious, consistent and catalytic improvement in the overall performance of the institution.',
  'To promote measures for institutional functioning towards quality enhancement through internalisation of a quality culture.',
  'To institutionalise best practices in teaching, learning, clinical training and evaluation.',
  'To ensure adequate, timely and efficient use of academic, clinical and support services.',
  'To build an organised methodology for documentation and internal communication.'
]

const strategies = [
  'Seeing that the academic, administrative and financial units of the college and hospital work on time, work efficiently and keep improving year on year.',
  'Taking up academic and research programmes that are relevant to homoeopathic practice and sound in quality.',
  'Keeping our programmes within reach — accessible and affordable to students from every section of society.',
  'Bringing modern methods of teaching and learning into everyday classroom and clinical instruction, and integrating them well.',
  'Holding assessment and evaluation to a standard that students, parents and the university can trust.',
  'Seeing that support structures and services are properly allocated, sufficient for the need and kept in good working order.',
  'Sharing what our research finds and building working relationships with institutions in India and abroad.'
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
  'Preparing and submitting the Annual Quality Assurance Report (AQAR) in line with NAAC guidelines and parameters.'
]

const benefits = [
  'Brings a sharper sense of clarity and focus to the way the institution works towards quality enhancement.',
  'Helps the quality culture take root, so that it becomes part of how we work rather than an external requirement.',
  'Strengthens the various activities of the college and hospital and knits them together, turning good practices into settled practice.',
  'Gives the management a sound basis for decisions aimed at improving how the institution functions.',
  'Works as a living system for driving quality changes at Sri Venkateswara Homoeopathy Medical College & Hospital.',
  'Builds an organised method of documentation and internal communication.'
]

const composition = [
  { role: 'Chairperson', detail: 'Head of the Institution' },
  {
    role: 'Teacher Members',
    detail: 'Three to eight teachers representing all levels — Assistant Professors and Associate Professors'
  },
  { role: 'Management Member', detail: 'One member from the Management' },
  { role: 'Senior Administrative Officer', detail: 'Office Superintendent / Manager' },
  {
    role: 'Society, Student & Alumni Nominees',
    detail: 'One nominee each from the Local Society or Trust, the students and the alumni'
  },
  {
    role: 'Employer & Stakeholder Nominees',
    detail: 'One nominee each from the employers, industrialists and other stakeholders'
  },
  { role: 'Coordinator of the IQAC', detail: 'One of the senior teachers of the institution' }
]

const keyDuties = [
  'Preparing the Annual Quality Assurance Report (AQAR) as per the prescribed format.',
  'Conducting and coordinating the Academic and Administrative Audit of departments.',
  'Designing, circulating and analysing structured feedback from students, faculty, parents and alumni.',
  'Maintaining the institutional database with academic, clinical and infrastructural records.',
  'Coordinating faculty development programmes, workshops and seminars on quality themes.',
  'Monitoring the implementation of the institutional plan and reporting progress to the management.',
  'Documenting and disseminating the institution’s best practices.'
]

const Section = ({ id, eyebrow, title, icon: Icon, children }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    className="scroll-mt-32 mb-24"
  >
    <div className="max-w-3xl mb-10 space-y-4">
      <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-50 text-primary-700 rounded-full font-black text-[10px] uppercase tracking-widest border border-primary-100">
        <Icon size={14} />
        {eyebrow}
      </span>
      <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tight leading-tight">
        {title}
      </h2>
    </div>
    {children}
  </motion.section>
)

const BulletList = ({ items }) => (
  <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
    {items.map((item) => (
      <li
        key={item}
        className="flex items-start gap-4 p-6 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl transition-shadow"
      >
        <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-1" />
        <span className="text-slate-600 font-medium font-outfit leading-relaxed">{item}</span>
      </li>
    ))}
  </ul>
)

const IQAC = () => {
  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="section-container">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-24 space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-100/50 text-primary-700 rounded-full font-black text-xs uppercase tracking-widest border border-primary-200"
          >
            <ClipboardCheck size={14} />
            Quality Assurance
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-slate-900 leading-tight uppercase tracking-tighter"
          >
            <span className="text-primary-600">IQAC</span>
          </motion.h1>
          <p className="text-xl text-slate-500 font-medium max-w-3xl mx-auto leading-relaxed font-outfit">
            The Internal Quality Assurance Cell of Sri Venkateswara Homoeopathy Medical College &amp;
            Hospital works towards a conscious, consistent and catalytic improvement in the academic,
            clinical and administrative performance of the institution.
          </p>
        </div>

        {/* College Committees */}
        <Section id="college-committees" eyebrow="Governance" title="College Committees" icon={Users}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {committees.map((name, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.08 }}
                className="p-6 bg-slate-50 border border-slate-100 rounded-3xl hover:bg-primary-50 hover:border-primary-100 transition-colors group"
              >
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-primary-500 transition-colors">
                  Committee {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 text-lg font-black text-slate-900 leading-snug">{name}</h3>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* About */}
        <Section
          id="about"
          eyebrow="Introduction"
          title="About Internal Quality Assurance Cell (IQAC)"
          icon={Info}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <p className="text-lg text-slate-500 font-medium font-outfit leading-relaxed">
              Setting up the IQAC is the first step in making quality a habit rather than an occasional
              exercise. The Cell is deliberately not another layer of hierarchy, nor a unit that merely
              keeps records &mdash; it is a facilitative and participative body that works alongside every
              department of the college and hospital. Its effectiveness rests on that sense of shared
              ownership: the Cell is only as strong as the involvement of the people who teach, treat and
              administer here.
            </p>
            <p className="text-lg text-slate-500 font-medium font-outfit leading-relaxed">
              Working in this way, the IQAC becomes a vehicle for carrying quality improvement through the
              institution. It plans and intervenes &mdash; identifying where we fall short, addressing those
              gaps and raising standards in academics, clinical training and patient care &mdash; much as
              quality circles function in industry, where improvement is driven by the people closest to the
              work.
            </p>
          </div>
        </Section>

        {/* Vision & Mission */}
        <Section id="vision-mission" eyebrow="Direction" title="Vision &amp; Mission" icon={Eye}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="p-12 bg-primary-50 rounded-[3rem] border border-primary-100 shadow-xl relative overflow-hidden group">
              <Eye size={100} className="absolute -top-6 -right-6 text-primary-600/10 group-hover:text-primary-600/20 transition-all duration-700 -rotate-12" />
              <h3 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3 relative z-10">
                <span className="p-3 bg-primary-600 rounded-2xl shadow-lg shadow-primary-600/30 text-white">
                  <Sparkles size={20} />
                </span>
                Vision
              </h3>
              <p className="text-lg text-slate-600 font-medium font-outfit leading-relaxed relative z-10">
                To promote quality culture as the prime concern of Higher Education Institutions through
                institutionalizing and internalizing all the quality-enhancing and sustaining initiatives
                taken with internal and external support.
              </p>
            </div>
            <div className="p-12 bg-white rounded-[3rem] border border-slate-100 shadow-2xl relative overflow-hidden group">
              <Target size={100} className="absolute -top-6 -right-6 text-slate-100 group-hover:text-primary-600/10 transition-all duration-700 rotate-12" />
              <h3 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3 relative z-10">
                <span className="p-3 bg-slate-100 rounded-2xl shadow-lg text-primary-600">
                  <Target size={20} />
                </span>
                Mission
              </h3>
              <p className="text-lg text-slate-500 font-medium font-outfit leading-relaxed relative z-10">
                To develop a quality system for conscious, consistent and programmed action to improve the
                academic and administrative performance of the institution, and to promote measures for
                institutional functioning towards quality enhancement.
              </p>
            </div>
          </div>
        </Section>

        {/* Objectives */}
        <Section id="objectives" eyebrow="Purpose" title="Objectives" icon={Target}>
          <BulletList items={objectives} />
        </Section>

        {/* Strategies */}
        <Section id="strategies" eyebrow="Approach" title="Strategies" icon={Compass}>
          <p className="text-lg text-slate-500 font-medium font-outfit leading-relaxed max-w-3xl mb-8">
            The IQAC shall evolve a mechanism and procedures for:
          </p>
          <BulletList items={strategies} />
        </Section>

        {/* Functions */}
        <Section id="functions" eyebrow="Mandate" title="Functions of IQAC" icon={Settings2}>
          <p className="text-lg text-slate-500 font-medium font-outfit leading-relaxed max-w-3xl mb-8">
            Some of the functions expected of the IQAC are:
          </p>
          <BulletList items={functions} />
        </Section>

        {/* Benefits */}
        <Section id="benefits" eyebrow="Outcomes" title="Benefits" icon={Sparkles}>
          <BulletList items={benefits} />
        </Section>

        {/* Composition */}
        <Section id="composition" eyebrow="Structure" title="Composition of the IQAC" icon={Network}>
          <p className="text-lg text-slate-500 font-medium font-outfit leading-relaxed max-w-3xl mb-8">
            The IQAC is constituted under the chairpersonship of the Head of the Institution, with the heads
            of key academic and administrative units, a few teachers, distinguished educationists, and
            representatives of the local management and stakeholders serving as members. Its composition is
            as follows:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {composition.map((member, i) => (
              <motion.div
                key={member.role}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex items-start gap-5"
              >
                <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center shrink-0 font-black">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">{member.role}</h3>
                  <p className="text-slate-500 font-medium font-outfit leading-relaxed">{member.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Key Duties */}
        <Section id="key-duties" eyebrow="Responsibilities" title="Key Duties of IQAC" icon={ClipboardCheck}>
          <BulletList items={keyDuties} />
        </Section>
      </div>
    </div>
  )
}

export default IQAC
