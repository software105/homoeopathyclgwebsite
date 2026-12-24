import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Camera, Image as ImageIcon, Play } from 'lucide-react'
import collegeBuildingImg from '../assets/CollegeBuilding.jpeg'

/*
 * Camp media folders live in src/assets/camp-<slug>/ and department photo
 * folders in src/assets/dept-<slug>/ — every image and video in the folder is
 * picked up automatically, so adding one is just dropping the file in. Folder
 * names must not contain spaces or newlines.
 *
 * Photos are captioned "<title> (n)" by default. To give one a real caption,
 * pass a `titles` map keyed by the exact file name, as the hospital folder does.
 */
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

// Captions for the hospital/campus facility photos, keyed by file name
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

/*
 * Gallery sections. Each section renders its own heading + grid,
 * and gets a filter pill at the top of the page.
 *
 * To add photos: drop the files into /public/gallery/ and add an entry to the
 * relevant section's `images` array, e.g.
 *   { src: '/gallery/camp-2026.jpg', title: 'Free Medical Camp 2026' }
 */
const gallerySections = [
  {
    name: 'Homoeopathy Medical Camp Opening Ceremony by EO sir, Kanipakam Temple',
    images: kanipakamOpeningCeremonyPhotos,
  },
  {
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
    name: 'Sri Venkateswara Homoeopathy Hospital',
    images: [
      { src: collegeBuildingImg, title: 'College Building', type: 'image' },
      ...generalCampPhotos,
    ],
  },
]

const categories = ['All', ...gallerySections.map((section) => section.name)]

// A section either holds images directly or splits them into named groups (one per camp)
const groupsOf = (section) => section.groups ?? [{ name: null, images: section.images ?? [] }]

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const visibleSections =
    activeCategory === 'All'
      ? gallerySections
      : gallerySections.filter((section) => section.name === activeCategory)

  // Flat list of everything on screen, so the lightbox can walk across sections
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

  // Keyboard navigation + scroll lock while the lightbox is open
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

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="section-container">
        {/* Header Section */}
        <div className="max-w-4xl mx-auto text-center mb-16 space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-100/50 text-primary-700 rounded-full font-black text-xs uppercase tracking-widest border border-primary-200"
          >
            <Camera size={14} />
            Life at SVHMCH
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black text-slate-900 leading-tight"
          >
            Photo <span className="text-primary-600">Gallery</span>
          </motion.h1>
          <p className="text-xl text-slate-500 font-medium max-w-3xl mx-auto leading-relaxed">
            Moments from our campus, hospital, academic events and celebrations at Sri Venkateswara
            Homoeopathy Medical College & Hospital.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category)
                setLightboxIndex(null)
              }}
              className={`px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                activeCategory === category
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30'
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Sections */}
        <div className="space-y-20">
          {visibleSections.map((section) => (
            <section key={section.name} id={section.name.toLowerCase().replace(/\s+/g, '-')}>
              {/* Section Heading */}
              <div className="mb-10 max-w-3xl">
                <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight border-l-4 border-primary-600 pl-5">
                  {section.name}
                </h2>
                {section.description && (
                  <p className="text-base text-slate-500 font-medium leading-relaxed mt-4 pl-6">
                    {section.description}
                  </p>
                )}
              </div>

              {groupsOf(section).some((group) => group.images.length > 0) ? (
                <div className="space-y-14">
                  {groupsOf(section).map((group, groupIndex) => (
                    <div key={group.name || groupIndex}>
                      {group.name && (
                        <div className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-2">
                          <h3 className="text-xl md:text-2xl font-black text-slate-900 uppercase tracking-widest">
                            {group.name}
                          </h3>
                          {group.description && (
                            <p className="w-full text-sm text-slate-500 font-medium">
                              {group.description}
                            </p>
                          )}
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {group.images.map((image) => (
                          <motion.button
                            key={image.src}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.25 }}
                            onClick={() =>
                              setLightboxIndex(
                                visibleImages.findIndex((img) => img.src === image.src)
                              )
                            }
                            className="group relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-slate-100 border border-slate-200 shadow-lg text-left"
                          >
                            {image.type === 'video' ? (
                              <>
                                {/* #t=0.5 nudges the browser to paint a real frame as the poster */}
                                <video
                                  src={`${image.src}#t=0.5`}
                                  muted
                                  playsInline
                                  preload="metadata"
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <span className="w-16 h-16 rounded-full bg-slate-900/60 backdrop-blur-sm flex items-center justify-center text-white">
                                    <Play size={26} fill="currentColor" />
                                  </span>
                                </div>
                              </>
                            ) : (
                              <img
                                src={image.src}
                                alt={image.title}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                              />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                              <span className="block text-[9px] font-black uppercase tracking-[2px] text-primary-400 mb-1">
                                {group.name || section.name}
                              </span>
                              <span className="block text-sm font-black uppercase tracking-widest text-white">
                                {image.title}
                              </span>
                            </div>
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-4 py-16 px-8 text-center bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2rem]">
                  <ImageIcon size={40} className="text-slate-300" />
                  <p className="text-xs font-black uppercase tracking-widest text-slate-400">
                    Photos coming soon
                  </p>
                </div>
              )}
            </section>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && visibleImages[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[100] bg-slate-900/95 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              onClick={closeLightbox}
              aria-label="Close"
              className="absolute top-6 right-6 w-12 h-12 rounded-2xl bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <X size={24} />
            </button>

            {visibleImages.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    showPrev()
                  }}
                  aria-label="Previous image"
                  className="absolute left-4 md:left-8 w-12 h-12 rounded-2xl bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    showNext()
                  }}
                  aria-label="Next image"
                  className="absolute right-4 md:right-8 w-12 h-12 rounded-2xl bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}

            <motion.div
              key={visibleImages[lightboxIndex].src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full flex flex-col items-center gap-6"
            >
              {visibleImages[lightboxIndex].type === 'video' ? (
                <video
                  src={visibleImages[lightboxIndex].src}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[75vh] w-auto max-w-full object-contain rounded-[1.5rem] shadow-2xl bg-black"
                />
              ) : (
                <img
                  src={visibleImages[lightboxIndex].src}
                  alt={visibleImages[lightboxIndex].title}
                  className="max-h-[75vh] w-auto max-w-full object-contain rounded-[1.5rem] shadow-2xl"
                />
              )}
              <div className="text-center">
                <span className="block text-[9px] font-black uppercase tracking-[3px] text-primary-400 mb-2">
                  {visibleImages[lightboxIndex].category}
                </span>
                <span className="block text-sm font-black uppercase tracking-widest text-white">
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
