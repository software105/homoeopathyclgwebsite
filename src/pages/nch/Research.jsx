import React from 'react'
import { DisclosurePage, AwaitingData, ActionLink } from './components'

const Research = () => (
  <DisclosurePage slug="research">
    <AwaitingData>
      Research undertaken by the faculty, papers published, and details of seminars, conferences and
      medical camps conducted by the institution will be published here.
    </AwaitingData>
    <div className="mt-8">
      <ActionLink to="/gallery">Medical camps &amp; outreach</ActionLink>
    </div>
  </DisclosurePage>
)

export default Research
