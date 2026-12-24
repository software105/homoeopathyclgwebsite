import React from 'react'
import { DisclosurePage, Lead, ActionLink } from './components'

const Faculty = () => (
  <DisclosurePage slug="faculty">
    <Lead>
      The teaching faculty, along with their designations, qualifications and departments, is published
      in full on the faculty page, which also lists the hospital and non-teaching staff.
    </Lead>
    <div className="flex flex-wrap gap-8">
      <ActionLink to="/faculty">View faculty list</ActionLink>
      <ActionLink to="/academics/departments">View departments</ActionLink>
    </div>
  </DisclosurePage>
)

export default Faculty
