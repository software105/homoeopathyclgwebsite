import React from 'react'
import AdmissionStrip from '../components/AdmissionStrip'
import CollegeNameStrip from '../components/CollegeNameStrip'
import Hero from '../components/Hero'
import OfficialNotices from '../components/OfficialNotices'
import Milestone from '../components/Milestone'
import Services from '../components/Services'

const Home = () => {
  return (
    <>
      <CollegeNameStrip />
      <AdmissionStrip />
      <Hero />
      <OfficialNotices />
      <Milestone />
      <Services />
    </>
  )
}

export default Home
