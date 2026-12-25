import React from 'react'
import { Link } from 'react-router-dom'
import { Award } from 'lucide-react'
import heroImage from '../assets/CollegeBuilding.jpeg'

const NoticeContent = ({ ariaHidden = false }) => (
  <div
    className="flex shrink-0 items-center gap-8 px-6 whitespace-nowrap"
    aria-hidden={ariaHidden || undefined}
  >
    {[0, 1].map((i) => (
      <React.Fragment key={i}>
        <Link
          to="/nch/permission"
          tabIndex={ariaHidden ? -1 : undefined}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wide text-white hover:text-primary-300 transition-colors"
        >
          <Award size={15} className="text-primary-400 shrink-0" />
          <span>Officially Approved by NCH &mdash; UG (BHMS) programme approved from AY 2026&ndash;27</span>
        </Link>
        <span className="text-white/30" aria-hidden="true">&bull;</span>
        <Link
          to="/nch/permission"
          tabIndex={ariaHidden ? -1 : undefined}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wide text-white hover:text-primary-300 transition-colors"
        >
          <Award size={15} className="text-primary-400 shrink-0" />
          <span>National Commission for Homoeopathy, New Delhi</span>
        </Link>
        <span className="text-white/30" aria-hidden="true">&bull;</span>
      </React.Fragment>
    ))}
  </div>
)

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-slate-100 group">
      {/* Full-brightness Hero Image */}
      <div className="absolute inset-0 z-0">
        <img src={heroImage} alt="Sri Venkateswara Homoeopathy Medical College & Hospital" className="w-full h-full object-cover object-center opacity-100 brightness-105 contrast-105 saturate-125 scale-105 group-hover:scale-110 transition-transform duration-[20s] ease-linear" />
      </div>

      {/* Small bottom NCH approval scrolling notice */}
      <div className="absolute inset-x-0 bottom-0 z-10 bg-slate-900/70 backdrop-blur-md border-t border-white/15 py-2.5 overflow-hidden">
        <div className="flex w-max marquee">
          <NoticeContent />
          <NoticeContent ariaHidden />
        </div>
      </div>
    </section>
  )
}

export default Hero
