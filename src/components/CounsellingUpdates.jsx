import React from 'react'
import {
  BellRing,
  CalendarCheck,
  UserPlus,
  ListChecks,
  Trophy,
  CalendarClock,
  ClipboardList,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react'

const AACCC_URL = 'https://aaccc.gov.in/'
const NTRUHS_URL = 'https://drntr.uhsap.in/'

// Dates are inclusive, in YYYY-MM-DD. Status badges (Live / Upcoming / Closed)
// are worked out from today's date, so they stay correct without edits.
const aaccc = [
  { title: 'Round 1 Reporting / Joining Deadline', date: 'Sep 23, 2026', start: '2026-09-23', end: '2026-09-23', icon: CalendarCheck, color: 'from-rose-500 to-pink-600' },
  { title: 'Round 2 Registration (new candidates)', date: 'Sep 26 – 30, 2026', start: '2026-09-26', end: '2026-09-30', icon: UserPlus, color: 'from-orange-500 to-amber-500' },
  { title: 'Round 2 Choice Filling', date: 'Starts Sep 27, 2026', start: '2026-09-27', end: '2026-09-30', icon: ListChecks, color: 'from-emerald-500 to-teal-600' },
  { title: 'Round 2 Seat Allotment Result', date: 'Oct 2, 2026', start: '2026-10-02', end: '2026-10-02', icon: Trophy, color: 'from-sky-500 to-blue-600' },
  { title: 'Round 3 Registration', date: 'Oct 14 – 20, 2026', start: '2026-10-14', end: '2026-10-20', icon: CalendarClock, color: 'from-violet-500 to-purple-600' },
]

const ap = [
  { title: 'AIQ & Management Quota (MQ) Registration', date: 'Sep 17 – 23, 2026', start: '2026-09-17', end: '2026-09-23', icon: ClipboardList, color: 'from-fuchsia-500 to-pink-600' },
  { title: 'Competent Authority (CQ) Registration', date: 'Sep 9 – 16, 2026', start: '2026-09-09', end: '2026-09-16', icon: CheckCircle2, color: 'from-lime-500 to-green-600' },
]

const getStatus = (start, end) => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  if (today < new Date(`${start}T00:00:00`)) return 'upcoming'
  if (today > new Date(`${end}T00:00:00`)) return 'closed'
  return 'live'
}

const badgeStyles = {
  live: 'bg-green-100 text-green-700 border-green-300',
  upcoming: 'bg-amber-100 text-amber-700 border-amber-300',
  closed: 'bg-slate-100 text-slate-500 border-slate-300',
}
const badgeLabels = { live: 'Live Now', upcoming: 'Upcoming', closed: 'Closed' }

const EventRow = ({ item }) => {
  const Icon = item.icon
  const status = getStatus(item.start, item.end)
  return (
    <div className={`flex items-center gap-3 bg-white rounded-xl px-3 py-2.5 shadow-sm ${status === 'closed' ? 'opacity-70' : ''}`}>
      <div className={`shrink-0 w-9 h-9 rounded-lg bg-gradient-to-br ${item.color} text-white flex items-center justify-center`}>
        <Icon size={18} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[13px] font-black text-slate-800 leading-tight">{item.title}</p>
        <p className={`text-sm font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>{item.date}</p>
      </div>
      <span className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[9px] font-black uppercase tracking-wider ${badgeStyles[status]}`}>
        {status === 'live' && <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />}
        {badgeLabels[status]}
      </span>
    </div>
  )
}

const Group = ({ title, linkLabel, href, gradient, items }) => (
  <div className={`rounded-2xl p-4 bg-gradient-to-br ${gradient}`}>
    <div className="flex items-center justify-between gap-3 mb-3">
      <h3 className="text-sm md:text-base font-black text-white leading-tight">{title}</h3>
      <a href={href} target="_blank" rel="noopener noreferrer" className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/20 text-white text-[10px] font-bold uppercase tracking-wider hover:bg-white/30 transition-colors">
        {linkLabel} <ExternalLink size={10} />
      </a>
    </div>
    <div className="space-y-2">
      {items.map((item) => (
        <EventRow key={item.title} item={item} />
      ))}
    </div>
  </div>
)

// Colourful AYUSH NEET UG counselling panel shown in the hero.
const CounsellingUpdates = () => (
  <div className="rounded-3xl p-4 md:p-5 bg-white/95 backdrop-blur-md shadow-2xl border border-white/40">
    <div className="mb-4 space-y-2">
      <div className="inline-flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-pink-500 to-orange-500 text-white rounded-full font-black text-[10px] uppercase tracking-widest">
        <BellRing size={12} />
        Latest Counselling Update
      </div>
      <h2 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight">
        AYUSH NEET UG{' '}
        <span className="bg-gradient-to-r from-pink-600 via-orange-500 to-amber-500 bg-clip-text text-transparent">
          Counselling 2026
        </span>
      </h2>
      <p className="text-sm md:text-base text-slate-600 font-medium leading-snug">
        <span className="font-black text-rose-600">Round 1 has concluded</span> and{' '}
        <span className="font-black text-indigo-600">Round 2 registration begins on September 26, 2026</span>, via the{' '}
        <a href={AACCC_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-indigo-600 underline underline-offset-2 hover:text-pink-600">
          Official AACCC Portal
        </a>
        .
      </p>
    </div>

    <div className="grid xl:grid-cols-2 gap-3 items-start">
      <Group
        title="AACCC (All India Quota) Schedule"
        linkLabel="Portal"
        href={AACCC_URL}
        gradient="from-indigo-600 to-purple-700"
        items={aaccc}
      />
      <Group
        title="Andhra Pradesh (AP) AYUSH Counselling"
        linkLabel="Dr. NTR UHS"
        href={NTRUHS_URL}
        gradient="from-pink-500 to-orange-500"
        items={ap}
      />
    </div>
  </div>
)

export default CounsellingUpdates
