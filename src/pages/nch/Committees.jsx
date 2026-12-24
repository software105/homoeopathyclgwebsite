import React from 'react'
import { DisclosurePage, Lead, ActionLink } from './components'

const Committees = () => (
  <DisclosurePage slug="committees">
    <Lead>
      The institution constitutes committees for academic, administrative and welfare functions,
      including a Grievance Redressal Committee that receives and resolves complaints from students and
      staff. The committee list is maintained under the Internal Quality Assurance Cell.
    </Lead>
    <div className="flex flex-wrap gap-8">
      <ActionLink to="/iqac#college-committees">College committees</ActionLink>
      <ActionLink to="/contact">Submit a grievance</ActionLink>
    </div>
  </DisclosurePage>
)

export default Committees
