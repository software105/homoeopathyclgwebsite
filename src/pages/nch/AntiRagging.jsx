import React from 'react'
import { PhoneCall } from 'lucide-react'
import { DisclosurePage, Lead, SubHeading, AwaitingData } from './components'
import antiRaggingBanner from '../../assets/anti-ragging-banner.png'

// Numbers of the Superintendent of Police, Chittoor — kept dialable so a student
// on a phone can reach them straight from the page.
const policeNumbers = ['08572-231500', '08572-235700']

const AntiRagging = () => (
  <DisclosurePage slug="anti-ragging">
    <div className="mb-10 rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm">
      <img
        src={antiRaggingBanner}
        alt="Ragging free campus — say no to ragging and bullying"
        className="w-full h-auto object-cover"
      />
    </div>

    <Lead>
      Ragging in all its forms and name is banned on the campus of Homoeopathy Medical College &amp;
      Hospital. Any student of this college who is found indulging in this heinous act will be punished as
      per the anti-ragging Act 26 of 1997 of Andhra Pradesh. All measures are taken by the college to curb
      this evil practice. 
    </Lead>

   

   
  </DisclosurePage>
)

export default AntiRagging
