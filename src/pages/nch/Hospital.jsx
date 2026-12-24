import React from 'react'
import { DisclosurePage, Lead, ActionLink } from './components'
import { ipdOpdPdf, opdStatementPdf } from './disclosures'

const Hospital = () => (
  <DisclosurePage slug="hospital">
    <Lead>
      The attached teaching hospital provides out-patient and in-patient homoeopathic care and serves as
      the clinical training ground for our students. Statutory registers are published below.
    </Lead>
    <div className="flex flex-wrap gap-8">
      <ActionLink to="/hospital">Hospital information</ActionLink>
      <ActionLink to="/hospital/opd">OPD</ActionLink>
      <ActionLink to="/hospital/ipd">IPD</ActionLink>
      <ActionLink href={ipdOpdPdf}>IPD &amp; OPD register</ActionLink>
      <ActionLink href={opdStatementPdf}>OPD statement</ActionLink>
    </div>
  </DisclosurePage>
)

export default Hospital
