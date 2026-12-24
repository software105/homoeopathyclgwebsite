import React from 'react'
import { DisclosurePage, DetailGrid, ActionLink } from './components'
import { collegeDetails } from './disclosures'

const CollegeDetails = () => (
  <DisclosurePage slug="college-details">
    <DetailGrid items={collegeDetails} />
    <div className="mt-8">
      <ActionLink to="/contact">Full contact page</ActionLink>
    </div>
  </DisclosurePage>
)

export default CollegeDetails
