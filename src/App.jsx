import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ChairmanDesk from './pages/ChairmanDesk'
import ViceChairmanDesk from './pages/ViceChairmanDesk'
import PrincipalDesk from './pages/PrincipalDesk'
import CollegeAbout from './pages/CollegeAbout'
import Contact from './pages/Contact'
import Affiliation from './pages/Affiliation'
import ApplicationForm from './pages/ApplicationForm'
import Courses from './pages/Courses'
import Facilities from './pages/Facilities'
import Faculty from './pages/Faculty'
import Departments from './pages/Departments'
import Classroom from './pages/Classroom'
import Hospital from './pages/Hospital'
import Appointment from './pages/Appointment'
import OPD from './pages/OPD'
import IPD from './pages/IPD'
import Gallery from './pages/Gallery'
import Links from './pages/Links'
import NCHModule from './pages/nch'
import NCHCollegeDetails from './pages/nch/CollegeDetails'
import NCHPermission from './pages/nch/Permission'
import NCHAffiliation from './pages/nch/Affiliation'
import NCHCourses from './pages/nch/Courses'
import NCHFaculty from './pages/nch/Faculty'
import NCHInfrastructure from './pages/nch/Infrastructure'
import NCHHospital from './pages/nch/Hospital'
import NCHAdmission from './pages/nch/Admission'
import NCHCalendar from './pages/nch/Calendar'
import NCHStudents from './pages/nch/Students'
import NCHCommittees from './pages/nch/Committees'
import NCHAntiRagging from './pages/nch/AntiRagging'
import NCHResearch from './pages/nch/Research'
import NCHCompliance from './pages/nch/Compliance'
import NCHDownloads from './pages/nch/Downloads'
import NCHNodalOfficer from './pages/nch/NodalOfficer'
import IQAC from './pages/IQAC'
import Footer from './components/Footer'

// ScrollToTop Component
const ScrollToTop = () => {
  const { pathname, hash } = useLocation()
  
  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''))
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' })
        }, 100)
      }
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="relative min-h-screen bg-white">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/college" element={<CollegeAbout />} />
            <Route path="/college/affiliation" element={<Affiliation />} />
            <Route path="/college/application" element={<ApplicationForm />} />
            <Route path="/college/courses" element={<Courses />} />
            <Route path="/college/facilities" element={<Facilities />} />
            <Route path="/about/chairman" element={<ChairmanDesk />} />
            <Route path="/about/vice-chairman" element={<ViceChairmanDesk />} />
            <Route path="/about/principal" element={<PrincipalDesk />} />
            <Route path="/academics/departments" element={<Departments />} />
            <Route path="/academics/classroom" element={<Classroom />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/hospital" element={<Hospital />} />
            <Route path="/hospital/appointment" element={<Appointment />} />
            <Route path="/hospital/opd" element={<OPD />} />
            <Route path="/hospital/ipd" element={<IPD />} />
            <Route path="/information" element={<Navigate to="/hospital" replace />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/links" element={<Links />} />
            <Route path="/nch" element={<NCHModule />} />
            <Route path="/nch/college-details" element={<NCHCollegeDetails />} />
            <Route path="/nch/permission" element={<NCHPermission />} />
            <Route path="/nch/affiliation" element={<NCHAffiliation />} />
            <Route path="/nch/courses" element={<NCHCourses />} />
            <Route path="/nch/faculty" element={<NCHFaculty />} />
            <Route path="/nch/infrastructure" element={<NCHInfrastructure />} />
            <Route path="/nch/hospital" element={<NCHHospital />} />
            <Route path="/nch/admission" element={<NCHAdmission />} />
            <Route path="/nch/calendar" element={<NCHCalendar />} />
            <Route path="/nch/students" element={<NCHStudents />} />
            <Route path="/nch/committees" element={<NCHCommittees />} />
            <Route path="/nch/anti-ragging" element={<NCHAntiRagging />} />
            <Route path="/nch/research" element={<NCHResearch />} />
            <Route path="/nch/compliance" element={<NCHCompliance />} />
            <Route path="/nch/downloads" element={<NCHDownloads />} />
            <Route path="/nch/nodal-officer" element={<NCHNodalOfficer />} />
            <Route path="/iqac" element={<IQAC />} />
            <Route path="/faculty" element={<Faculty />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
