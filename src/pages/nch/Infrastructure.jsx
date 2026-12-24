import React from 'react'
import { DisclosurePage, BulletList, ActionLink } from './components'
import { facilities, centralComputerPdf } from './disclosures'

const Infrastructure = () => (
  <DisclosurePage slug="infrastructure">
    <BulletList items={facilities} />
    <div className="mt-8 flex flex-wrap gap-8">
      <ActionLink to="/gallery">Campus photographs</ActionLink>
      <ActionLink href={centralComputerPdf}>Central computer facility (PDF)</ActionLink>
    </div>
  </DisclosurePage>
)

export default Infrastructure
