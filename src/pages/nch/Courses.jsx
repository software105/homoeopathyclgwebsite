import React from 'react'
import { DisclosurePage, DetailGrid, ActionLink } from './components'
import { courseDetails, permissionLopPdf } from './disclosures'

const Courses = () => (
  <DisclosurePage slug="courses">
    <DetailGrid items={courseDetails} />
    <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
      <ActionLink to="/college/courses">Year-wise curriculum</ActionLink>
      <ActionLink href={permissionLopPdf}>
        Sanctioned intake &mdash; NCH permission letter, 14.07.2026 (PDF)
      </ActionLink>
    </div>
  </DisclosurePage>
)

export default Courses
