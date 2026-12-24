import React from 'react'
import { FileText, ExternalLink } from 'lucide-react'
import { DisclosurePage, Lead, AwaitingData } from './components'
import { documents } from './disclosures'

const Compliance = () => (
  <DisclosurePage slug="compliance">
    <Lead>Statutory approvals and compliance records under which the college operates.</Lead>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[documents[0], documents[1], documents[2]].map((doc) => (
        <a
          key={doc.title}
          href={doc.href}
          target="_blank"
          rel="noopener noreferrer"
          className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all group block"
        >
          <div className="w-14 h-14 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <FileText size={26} />
          </div>
          <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-2 group-hover:text-primary-600 transition-colors">
            {doc.title}
          </h2>
          <p className="text-slate-500 font-outfit leading-relaxed mb-6">{doc.desc}</p>
          <span className="inline-flex items-center gap-2 text-primary-600 font-black text-xs uppercase tracking-widest">
            Open PDF
            <ExternalLink size={14} />
          </span>
        </a>
      ))}
    </div>
    <div className="mt-8">
      <AwaitingData>
        Inspection reports and compliance responses issued by the Commission will be published here as
        they are received.
      </AwaitingData>
    </div>
  </DisclosurePage>
)

export default Compliance
