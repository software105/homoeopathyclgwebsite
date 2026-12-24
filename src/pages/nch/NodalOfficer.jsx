import React from 'react'
import { DisclosurePage, Lead, DetailGrid, ActionLink } from './components'
import { nodalOfficerDetails, nodalOfficerPdf } from './disclosures'

const NodalOfficer = () => (
  <DisclosurePage slug="nodal-officer">
    <Lead>
      The institution has appointed a Nodal Officer for correspondence with the National Commission for
      Homoeopathy and for matters relating to this disclosure. The appointment letter may be viewed below.
    </Lead>
    <DetailGrid items={nodalOfficerDetails} />
    <div className="mt-10 w-full max-w-4xl overflow-hidden rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-300/50 bg-slate-50">
      <object
        data={nodalOfficerPdf}
        type="application/pdf"
        title="Nodal Officer appointment letter"
        className="w-full h-[70vh] min-h-[520px]"
      >
        <div className="p-8 text-sm text-slate-600">
          Your browser cannot display the appointment letter inline. Use the link below to open it.
        </div>
      </object>
    </div>
    <div className="mt-8">
      <ActionLink href={nodalOfficerPdf}>Nodal Officer appointment letter (PDF)</ActionLink>
    </div>
  </DisclosurePage>
)

export default NodalOfficer
