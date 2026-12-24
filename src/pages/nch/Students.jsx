import React from 'react'
import { DisclosurePage, AwaitingData, ActionLink } from './components'

const Students = () => (
  <DisclosurePage slug="students">
    <AwaitingData>
      Year-wise student strength and university examination results will be published here. University
      results are declared by Dr. NTR University of Health Sciences.
    </AwaitingData>
    <div className="mt-8">
      <ActionLink href="https://drntr.uhsap.in">University website</ActionLink>
    </div>
  </DisclosurePage>
)

export default Students
