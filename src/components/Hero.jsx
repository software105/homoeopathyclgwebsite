import React from 'react'
import heroImage from '../assets/hospital-building.jpg'

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-slate-900 group">
      {/* Background with Overlays */}
      <div className="absolute inset-0 z-0">
        <img src={heroImage} alt="Hospital Building" className="w-full h-full object-cover opacity-60 scale-105 group-hover:scale-110 transition-transform duration-[20s] ease-linear" />
      </div>
    </section>
  )
}

export default Hero
