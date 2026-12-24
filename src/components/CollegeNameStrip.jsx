import React from 'react'
import { GraduationCap } from 'lucide-react'
import { useStackedOffset } from '../hooks/useStackedOffset'

const COLLEGE_NAME = 'Sri Venkateswara Homoeopathy Medical College & Hospital'
const COLLEGE_ADDRESS = 'RVS Knowledge District, Tirupati Road, Andhra Pradesh'
const REPEAT_COUNT = 4

const StripContent = ({ ariaHidden = false }) => (
  <div
    className="flex shrink-0 items-center gap-4 px-6 whitespace-nowrap"
    aria-hidden={ariaHidden || undefined}
  >
    {Array.from({ length: REPEAT_COUNT }).map((_, i) => (
      <React.Fragment key={i}>
        <span className="flex items-center gap-3 font-black text-2xl md:text-4xl uppercase tracking-[3px]">
          <GraduationCap size={32} className="shrink-0 text-white" />
          {COLLEGE_NAME}
          <span className="font-bold text-white text-sm md:text-lg normal-case tracking-normal border border-white/40 rounded-md px-3 py-1">
            {COLLEGE_ADDRESS}
          </span>
        </span>
        <span className="text-white/60" aria-hidden="true">
          &bull;
        </span>
      </React.Fragment>
    ))}
  </div>
)

// A slow, continuous ticker of the college name — a decorative brand ribbon
// fixed directly beneath the admission strip. Reuses the same seamless-loop
// trick as AdmissionStrip: two identical copies of the content sit side by
// side and the marquee animation slides exactly one copy's width (-50%)
// before looping, so the handoff is invisible.
const CollegeNameStrip = () => {
  // Stack directly beneath the navbar — measures its height instead of
  // hardcoding an offset, so it stays flush as the navbar shrinks on scroll.
  const top = useStackedOffset(['main-navbar'])

  return (
    <div
      id="college-name-strip"
      style={{ top }}
      className="fixed inset-x-0 z-30 h-20 md:h-24 flex items-center overflow-hidden bg-primary-600 text-white border-y border-white/10"
    >
      {/* Soft fade at both edges so the text slides in and out cleanly */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-primary-600 to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-primary-600 to-transparent z-10" />

      <div className="marquee flex w-max">
        <StripContent />
        <StripContent ariaHidden />
      </div>
    </div>
  )
}

export default CollegeNameStrip
