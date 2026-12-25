import React from 'react'
import heroImage from '../assets/CollegeBuilding.jpeg'

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-slate-100 group">
      {/* Full-brightness Hero Image */}
      <div className="absolute inset-0 z-0">
        <img src={heroImage} alt="Sri Venkateswara Homoeopathy Medical College & Hospital" className="w-full h-full object-cover object-center opacity-100 brightness-105 contrast-105 saturate-125 scale-105 group-hover:scale-110 transition-transform duration-[20s] ease-linear" />
      </div>
    </section>
  )
}

export default Hero
