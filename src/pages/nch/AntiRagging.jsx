import React from 'react'
import { PhoneCall, ShieldAlert } from 'lucide-react'
import { DisclosurePage, Lead, SubHeading } from './components'
import antiRaggingBanner from '../../assets/anti-ragging-banner.png'

// Numbers of the Superintendent of Police, Chittoor — kept dialable so a student
// on a phone can reach them straight from the page.
const policeNumbers = ['08572-231500', '08572-235700']

const AntiRagging = () => (
  <DisclosurePage slug="anti-ragging">
    <figure className="mb-10 border border-slate-200 bg-white p-2">
      <img
        src={antiRaggingBanner}
        alt="Ragging free campus — say no to ragging and bullying"
        className="w-full h-auto object-cover"
      />
    </figure>

    <Lead>
      Ragging in all its forms and name is banned on the campus of Sri Venkateswara Homoeopathy
      Medical College &amp; Hospital. Any student found indulging in this heinous act will be
      punished as per the Anti-Ragging Act 26 of 1997 of Andhra Pradesh. All measures are taken by
      the college to curb this practice.
    </Lead>

    <SubHeading>Emergency Helpline — SP, Chittoor</SubHeading>
    <div className="grid grid-cols-1 sm:grid-cols-2 border border-slate-200 bg-white divide-y sm:divide-y-0 sm:divide-x divide-slate-200 max-w-2xl">
      {policeNumbers.map((num) => (
        <a
          key={num}
          href={`tel:${num.replace(/[^0-9]/g, '')}`}
          className="group p-6 flex items-center gap-4 hover:bg-[#F4F7F5] transition-colors"
        >
          <div className="w-10 h-10 bg-[#F4F7F5] border border-slate-200 text-emerald-800 flex items-center justify-center shrink-0 group-hover:bg-[#0F2F24] group-hover:text-white transition-colors">
            <PhoneCall size={17} strokeWidth={1.6} />
          </div>
          <div>
            <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              Direct Helpline
            </span>
            <span className="text-lg font-bold text-slate-950 tabular-nums group-hover:text-emerald-900">
              {num}
            </span>
          </div>
        </a>
      ))}
    </div>

    <div className="mt-8 p-6 border border-slate-200 bg-white flex items-start gap-4 max-w-2xl">
      <ShieldAlert size={18} strokeWidth={1.7} className="text-emerald-800 shrink-0 mt-0.5" />
      <p className="text-sm text-slate-600 leading-relaxed">
        Zero-tolerance policy enforced strictly under the Andhra Pradesh Prohibition of Ragging Act 26 of 1997.
      </p>
    </div>
  </DisclosurePage>
)

export default AntiRagging
