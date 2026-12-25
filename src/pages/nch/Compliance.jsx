import React from 'react'
import { FileText, ExternalLink } from 'lucide-react'
import { DisclosurePage, Lead, AwaitingData } from './components'
import { documents } from './disclosures'

const Compliance = () => (
  <DisclosurePage slug="compliance">
    <Lead>Statutory approvals and compliance records under which the college operates.</Lead>
    <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-slate-200 bg-white">
      {[documents[0], documents[1], documents[2]].map((doc, i) => (
        <a
          key={doc.title}
          href={doc.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative p-7 border-r border-b border-slate-200 hover:bg-[#F4F7F5] transition-colors flex flex-col justify-between gap-8"
        >
          <span className="absolute inset-x-0 top-0 h-[2px] bg-emerald-700 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-emerald-800 tabular-nums">
                {String(i + 1).padStart(2, '0')} &middot; PDF
              </span>
              <FileText size={18} strokeWidth={1.6} className="text-slate-400 group-hover:text-emerald-700 transition-colors" />
            </div>
            <h2 className="text-lg font-semibold tracking-tight text-slate-950 group-hover:text-emerald-900 transition-colors">
              {doc.title}
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">{doc.desc}</p>
          </div>
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              {doc.size}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-800">
              <span>Open PDF</span>
              <ExternalLink size={13} />
            </span>
          </div>
        </a>
      ))}
    </div>
    <div className="mt-10">
      <AwaitingData>
        Inspection reports and compliance responses issued by the Commission will be published here as
        they are received.
      </AwaitingData>
    </div>
  </DisclosurePage>
)

export default Compliance
