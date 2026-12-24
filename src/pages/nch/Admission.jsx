import React from 'react'
import { DisclosurePage, BulletList, AwaitingData, ActionLink, SubHeading } from './components'
import { admissionSteps, admissionDocuments } from './disclosures'

const Admission = () => (
  <DisclosurePage slug="admission">
    <SubHeading>Admission Procedure</SubHeading>
    <BulletList items={admissionSteps} />

    <SubHeading className="mt-12">Documents Required</SubHeading>
    <BulletList items={admissionDocuments} />

    <SubHeading className="mt-12">Fee Structure</SubHeading>
    <AwaitingData>
      The fee structure notified by the competent authority for the academic year will be published
      here once received.
    </AwaitingData>

    <div className="mt-8">
      <ActionLink to="/college/application">Application form</ActionLink>
    </div>
  </DisclosurePage>
)

export default Admission
