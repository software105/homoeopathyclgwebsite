import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Camera, Image as ImageIcon, Play } from 'lucide-react'
import collegeBuildingImg from '../assets/CollegeBuilding.jpeg'

const VIDEO_EXTENSIONS = /\.(mp4|webm|mov|m4v)$/i

const loadCampFolder = (modules, title, titles = {}) =>
  Object.entries(modules)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([path, src], i) => ({
      src,
      title: titles[path.split('/').pop()] ?? `${title} (${i + 1})`,
      type: VIDEO_EXTENSIONS.test(path) ? 'video' : 'image',
    }))

const amulDairyFarmPhotos = loadCampFolder(
  import.meta.glob('../assets/camp-amul-dairy-farm-chittoor/*.{jpeg,jpg,png,webp}', {
    eager: true,
    import: 'default',
  }),
  'Amul Dairy Farm, Chittoor'
)

const shatambhakamPhotos = loadCampFolder(
  import.meta.glob('../assets/camp-shatambhakam/*.{jpeg,jpg,png,webp}', {
    eager: true,
    import: 'default',
  }),
  'Shatambhakam'
)

const kalvaguntaPhotos = loadCampFolder(
  import.meta.glob('../assets/camp-kalvagunta-sachivalayam/*.{jpeg,jpg,png,webp}', {
    eager: true,
    import: 'default',
  }),
  'Kalvagunta Sachivalayam'
)

const muthirevulaOpdPhotos = loadCampFolder(
  import.meta.glob('../assets/opd-muthirevula/*.{jpeg,jpg,png,webp}', {
    eager: true,
    import: 'default',
  }),
  'Peripheral Homoeopathy OPD, Muthirevula'
)

const hospitalPhotoTitles = {
  'WhatsApp Image 2026-08-11 at 12.21.58 PM.jpeg': 'Physiology & Bio-Chemistry Lab',
  'WhatsApp Image 2026-08-11 at 12.22.05 PM.jpeg': 'Hospital IPD',
  'WhatsApp Image 2026-08-11 at 12.27.53 PM.jpeg': 'SVHMCH College Building',
  'WhatsApp Image 2026-08-11 at 12.27.54 PM.jpeg': 'SVHMCH College Building',
  'WhatsApp Image 2026-08-11 at 12.27.55 PM.jpeg': 'Sri Venkateswara Homoeopathy Hospital',
  'WhatsApp Image 2026-08-11 at 12.27.56 PM.jpeg': 'Central Library',
  'WhatsApp Image 2026-08-11 at 12.27.57 PM.jpeg': 'Central Pathology & Bio-Chemistry Lab',
  'WhatsApp Image 2026-08-11 at 12.27.57 PM (1).jpeg': 'Class Room',
  'WhatsApp Image 2026-08-11 at 12.27.57 PM (2).jpeg': 'Human Anatomy Museum',
  'WhatsApp Image 2026-08-11 at 12.27.59 PM.jpeg': 'Central Library',
  'WhatsApp Image 2026-08-11 at 12.27.59 PM (1).jpeg': 'Minor Operation Theatre (MOT)',
  'WhatsApp Image 2026-08-11 at 12.28.00 PM.jpeg': 'Anatomy & Histology Lab',
}

const generalCampPhotos = loadCampFolder(
  import.meta.glob('../assets/camp-photos/*.{jpeg,jpg,png,webp}', {
    eager: true,
    import: 'default',
  }),
  'Free Homoeopathy Medical Camp',
  hospitalPhotoTitles
)

const kanipakamPhotoTitles = {
  'WhatsApp Image 2026-08-11 at 10.26.11 AM.jpeg': 'OP Registration',
  'WhatsApp Image 2026-08-11 at 10.26.11 AM (1).jpeg': 'Dispensing of Medicines',
}

const kanipakamOpeningCeremonyPhotos = loadCampFolder(
  import.meta.glob('../assets/camp-kanipakam-opening-ceremony/*.{jpeg,jpg,png,webp,mp4,webm,mov,m4v}', {
    eager: true,
    import: 'default',
  }),
  'Kanipakam Temple Opening Ceremony',
  kanipakamPhotoTitles
)

const gallerySections = [
  {
    id: 'kanipakam',
    tabLabel: 'Kanipakam Ceremony',
    name: 'Homoeopathy Medical Camp Opening Ceremony by EO sir, Kanipakam Temple',
    images: kanipakamOpeningCeremonyPhotos,
  },
  {
    id: 'camps',
    tabLabel: 'Camp Photos',
    name: 'Camp Photos',
    description: 'Free medical camps and community outreach conducted by our doctors and students.',
    groups: [
      {
        name: 'Free Homoeopathy Medical Camp at Amul Dairy Farm, Chittoor',
        description: 'Amul Dairy Farm',
        images: amulDairyFarmPhotos,
      },
      {
        name: 'Free Homoeopathy Medical Camp at Shatambhakam',
        description: 'Shatambhakam',
        images: shatambhakamPhotos,
      },
      {
        name: 'Free Homoeopathy Medical Camp at Kalvagunta Sachivalayam',
        description: 'Kalvagunta Sachivalayam',
        images: kalvaguntaPhotos,
      },
    ],
  },
  {
    id: 'peripheral-opd',
    tabLabel: 'Peripheral OPD',
    name: 'Peripheral OPD',
    description: 'Peripheral outpatient departments run by the college in surrounding villages.',
    groups: [
      {
        name: 'Peripheral Homoeopathy OPD, Muthirevula',
        description: 'Muthirevula',
        images: muthirevulaOpdPhotos,
      },
    ],
  },
  {
    id: 'hospital',
    tabLabel: 'Hospital & Campus',
    name: 'Sri Venkateswara Homoeopathy Hospital',
    images: [
      { src: collegeBuildingImg, title: 'College Building', type: 'image' },
      ...generalCampPhotos,
    ],
  },
]

const groupsOf = (section) => section.groups ?? [{ name: null, images: section.images ?? [] }]
const countSectionMedia = (section) =>
  groupsOf(section).reduce((sum, g) => sum + g.images.length, 0)

const totalMediaCount = gallerySections.reduce((sum, s) => sum + countSectionMedia(s), 0)

const Gallery = () => {
  const [activeId, setActiveId] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const visibleSections =
    activeId === 'all'
      ? gallerySections
      : gallerySections.filter((section) => section.id === activeId)

  const visibleImages = visibleSections.flatMap((section) =>
    groupsOf(section).flatMap((group) =>
      group.images.map((image) => ({ ...image, category: group.name || section.name }))
    )
  )

  const closeLightbox = () => setLightboxIndex(null)
  const showPrev = () =>
    setLightboxIndex((i) => (i === null ? i : (i - 1 + visibleImages.length) % visibleImages.length))
  const showNext = () =>
    setLightboxIndex((i) => (i === null ? i : (i + 1) % visibleImages.length))

  useEffect(() => {
    if (lightboxIndex === null) return

    const handleKey = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') showPrev()
      if (e.key === 'ArrowRight') showNext()
    }

    document.addEventListener('keydown', handleKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = previousOverflow
    }
  }, [lightboxIndex, visibleImages.length])

  const tabs = [
    { id: 'all', label: 'All Media', count: totalMediaCount },
    ...gallerySections.map((s) => ({
      id: s.id,
      label: s.tabLabel,
      count: countSectionMedia(s),
    })),
  ]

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
                  <Camera size={13} />
                  Life at SVHMCH
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06]"
              >
                Photo <span className="text-emerald-300">Gallery</span>
              </motion.h1>
              <p className="text-base sm:text-lg text-emerald-100/80 max-w-2xl leading-relaxed">
                Moments from our campus, teaching hospital, medical outreach camps, and academic programmes at Sri Venkateswara Homoeopathy Medical College &amp; Hospital.
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 divide-x divide-white/15 border border-white/15 bg-white/5 backdrop-blur-sm">
              <div className="px-5 py-4">
                <div className="text-2xl sm:text-3xl font-bold tracking-tight tabular-nums">
                  {totalMediaCount}
                </div>
                <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-200/75">
                  Photos &amp; Videos
                </div>
              </div>
              <div className="px-5 py-4">
                <div className="text-2xl sm:text-3xl font-bold tracking-tight tabular-nums">
                  {String(gallerySections.length).padStart(2, '0')}
                </div>
                <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-200/75">
                  Collections
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-14">
        {/* Clean Underline Category Tabs */}
        <div className="border-b border-slate-200 overflow-x-auto">
          <div className="flex items-center gap-6 sm:gap-8 whitespace-nowrap">
            {tabs.map((tab) => {
              const isActive = activeId === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveId(tab.id)
                    setLightboxIndex(null)
                  }}
                  className={`relative pb-4 text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer ${
                    isActive ? 'text-slate-950' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`font-mono text-[11px] tabular-nums ${isActive ? 'text-emerald-700' : 'text-slate-400'}`}>
                    {String(tab.count).padStart(2, '0')}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="gallery-filter-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 -bottom-px h-[2px] bg-emerald-700"
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Gallery Sections */}
        <div className="space-y-20">
          {visibleSections.map((section, sIndex) => (
            <section key={section.id} id={section.id} className="space-y-10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
                <div className="space-y-2 max-w-3xl">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800 tabular-nums">
                    Collection {String(sIndex + 1).padStart(2, '0')} &middot; {countSectionMedia(section)} items
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 leading-snug">
                    {section.name}
                  </h2>
                  {section.description && (
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {section.description}
                    </p>
                  )}
                </div>
              </div>

              {groupsOf(section).some((group) => group.images.length > 0) ? (
                <div className="space-y-14">
                  {groupsOf(section).map((group, groupIndex) => (
                    <div key={group.name || groupIndex} className="space-y-6">
                      {group.name && (
                        <div className="flex flex-wrap items-baseline justify-between gap-3">
                          <h3 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
                            <span className="w-4 h-[2px] bg-emerald-700 shrink-0" />
                            <span>{group.name}</span>
                          </h3>
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 tabular-nums">
                            {group.images.length} {group.images.length === 1 ? 'file' : 'files'}
                          </span>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {group.images.map((image) => (
                          <button
                            key={image.src}
                            type="button"
                            onClick={() =>
                              setLightboxIndex(
                                visibleImages.findIndex((img) => img.src === image.src)
                              )
                            }
                            className="group border border-slate-200 bg-white p-1.5 text-left hover:border-emerald-700/60 transition-colors cursor-pointer"
                          >
                            <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                              {image.type === 'video' ? (
                                <>
                                  <video
                                    src={`${image.src}#t=0.5`}
                                    muted
                                    playsInline
                                    preload="metadata"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                                  />
                                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900/20 group-hover:bg-slate-900/35 transition-colors">
                                    <span className="w-14 h-14 bg-[#0F2F24]/90 backdrop-blur-sm border border-white/25 flex items-center justify-center text-white">
                                      <Play size={22} fill="currentColor" />
                                    </span>
                                  </div>
                                </>
                              ) : (
                                <img
                                  src={image.src}
                                  alt={image.title}
                                  loading="lazy"
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                                />
                              )}
                            </div>
                            <div className="px-2.5 py-2.5 flex items-center justify-between gap-3">
                              <span className="text-xs font-semibold text-slate-800 group-hover:text-emerald-900 truncate transition-colors">
                                {image.title}
                              </span>
                              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 shrink-0">
                                {image.type === 'video' ? 'Video' : 'Photo'}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-3 py-16 px-8 text-center bg-white border border-dashed border-slate-300">
                  <ImageIcon size={32} strokeWidth={1.5} className="text-slate-300" />
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
                    Photos coming soon
                  </p>
                </div>
              )}
            </section>
          ))}
        </div>
      </div>

      {/* Institutional Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && visibleImages[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[100] bg-[#0A1F18]/95 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div className="absolute top-5 left-6 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300 tabular-nums">
              {String(lightboxIndex + 1).padStart(2, '0')} / {String(visibleImages.length).padStart(2, '0')}
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close"
              className="absolute top-4 right-5 w-11 h-11 border border-white/20 bg-white/5 text-white flex items-center justify-center hover:bg-white/15 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            {visibleImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    showPrev()
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 md:left-6 w-11 h-11 border border-white/20 bg-white/5 text-white flex items-center justify-center hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    showNext()
                  }}
                  aria-label="Next image"
                  className="absolute right-3 md:right-6 w-11 h-11 border border-white/20 bg-white/5 text-white flex items-center justify-center hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}

            <motion.div
              key={visibleImages[lightboxIndex].src}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full flex flex-col items-center gap-5"
            >
              {visibleImages[lightboxIndex].type === 'video' ? (
                <video
                  src={visibleImages[lightboxIndex].src}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[76vh] w-auto max-w-full object-contain bg-black border border-white/15"
                />
              ) : (
                <img
                  src={visibleImages[lightboxIndex].src}
                  alt={visibleImages[lightboxIndex].title}
                  className="max-h-[76vh] w-auto max-w-full object-contain border border-white/15"
                />
              )}
              <div className="text-center space-y-1">
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
                  {visibleImages[lightboxIndex].category}
                </span>
                <span className="block text-sm font-semibold text-white">
                  {visibleImages[lightboxIndex].title}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Gallery
