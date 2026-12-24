import React from 'react'
import { DisclosurePage, Lead, ActionLink } from './components'
import { affiliationPdf, affiliationOrderPdf } from './disclosures'

const Affiliation = () => (
  <DisclosurePage slug="affiliation">
    <Lead>
      The college is affiliated to Dr. NTR University of Health Sciences, Vijayawada, Andhra Pradesh.
      The University granted conditional affiliation for the UG &mdash; BHMS course with an intake of
      100 seats for the academic year 2026&ndash;27 vide Ref. No. AFF/2026-27/A208/Homoeopathy/1
      dated 26.09.2026.
    </Lead>
    <div className="flex flex-wrap gap-8">
      <ActionLink href={affiliationOrderPdf}>Affiliation Order 2026&ndash;27 (PDF)</ActionLink>
      <ActionLink to="/college/affiliation">View affiliation page</ActionLink>
      <ActionLink href={affiliationPdf}>Open affiliation PDF</ActionLink>
    </div>
  </DisclosurePage>
)

export default Affiliation
