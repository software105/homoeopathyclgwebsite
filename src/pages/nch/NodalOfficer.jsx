import React from 'react'
import { FileText, ExternalLink } from 'lucide-react'
import { DisclosurePage, Lead, DetailGrid, ActionLink } from './components'
import { nodalOfficerDetails, nodalOfficerPdf } from './disclosures'

const NodalOfficer = () => (
  <DisclosurePage slug="nodal-officer">
    <Lead>
      The institution has appointed a Nodal Officer for correspondence with the National Commission for
      Homoeopathy and for matters relating to this disclosure. The appointment letter may be viewed below.
    </Lead>

    <DetailGrid items={nodalOfficerDetails} />

    <div className="mt-10 max-w-4xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-5 py-3.5 bg-[#F4F7F5] border-b border-slate-200 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <FileText size={16} strokeWidth={1.7} className="text-emerald-800 shrink-0" />
          <span className="font-mono text-xs font-semibold text-slate-700 truncate">
            Nodal Officer Appointment Letter.pdf
          </span>
        </div>
        <a
          href={nodalOfficerPdf}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-800 hover:text-emerald-950 shrink-0"
        >
          <span>Open</span>
          <ExternalLink size={13} />
        </a>
      </div>

      <object
        data={nodalOfficerPdf}
        type="application/pdf"
        title="Nodal Officer appointment letter"
        className="w-full h-[70vh] min-h-[520px] bg-slate-50"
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
