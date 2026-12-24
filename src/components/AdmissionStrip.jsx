import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Megaphone, PhoneCall } from 'lucide-react'
import { useStackedOffset } from '../hooks/useStackedOffset'

const phones = ['7396530710', '6303643218', '9440558616']
const APPLICATION_PATH = '/college/application'

const StripContent = ({ ariaHidden = false }) => (
  <div
    className="flex shrink-0 items-center gap-4 px-6 whitespace-nowrap"
    aria-hidden={ariaHidden || undefined}
  >
    <Link
      to={APPLICATION_PATH}
      tabIndex={ariaHidden ? -1 : undefined}
      className="flex items-center gap-4 font-black text-lg md:text-2xl uppercase tracking-wide hover:underline decoration-white/60 underline-offset-4"
    >
      <Megaphone size={28} className="shrink-0" />
      Admissions are open for First year BHMS for the year 2026&ndash;27 (Bachelor of Homoeopathic Medicine &amp; Surgery)
    </Link>
    <span className="inline-flex items-center gap-2 font-black text-lg md:text-2xl uppercase tracking-wide">
      <PhoneCall size={26} className="shrink-0" />
      Contact &mdash;
      {phones.map((phone, i) => (
        <React.Fragment key={phone}>
          <a
            href={`tel:${phone}`}
            className="underline decoration-white/40 underline-offset-4 hover:decoration-white transition-colors"
            tabIndex={ariaHidden ? -1 : undefined}
          >
            {phone}
          </a>
          {i < phones.length - 1 && <span aria-hidden="true">,</span>}
        </React.Fragment>
      ))}
    </span>
    <span className="text-white/40" aria-hidden="true">
      &bull;
    </span>
  </div>
)

const AdmissionStrip = () => {
  const navigate = useNavigate()

  // Clicking anywhere on the strip opens the application form. Clicks that land
  // on a link of their own (the phone numbers, the announcement link itself) are
  // left alone so they keep doing what they say.
  const handleStripClick = (e) => {
    if (e.target.closest('a')) return
    navigate(APPLICATION_PATH)
  }

  // Stack beneath both the navbar and the college-name strip above it — sums
  // their measured heights instead of hardcoding an offset, so it stays flush
  // as either one resizes (the navbar shrinks on scroll).
  const top = useStackedOffset(['main-navbar', 'college-name-strip'])

  return (
    <div
      id="admission-strip"
      style={{ top }}
      onClick={handleStripClick}
      className="fixed inset-x-0 z-40 h-16 md:h-20 flex items-center overflow-hidden bg-gradient-to-r from-red-700 via-red-600 to-red-700 text-white shadow-lg shadow-red-900/20 cursor-pointer"
    >
      {/* Soft fade at both edges so the text slides in and out cleanly */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-red-700 to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-red-700 to-transparent z-10" />

      <div className="marquee flex w-max">
        <StripContent />
        <StripContent ariaHidden />
      </div>
    </div>
  )
}

export default AdmissionStrip
