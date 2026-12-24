import React from 'react'
import { Download } from 'lucide-react'
import { DisclosurePage } from './components'
import { documents } from './disclosures'

const Downloads = () => (
  <DisclosurePage slug="downloads">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {documents.map((doc) => (
        <a
          key={doc.title}
          href={doc.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-5 p-6 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group"
        >
          <div className="w-12 h-12 bg-slate-50 text-primary-600 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary-50 transition-colors">
            <Download size={20} />
          </div>
          <div className="min-w-0">
            <h2 className="font-black text-slate-900 uppercase tracking-tight truncate group-hover:text-primary-600 transition-colors">
              {doc.title}
            </h2>
            <p className="text-sm text-slate-500 font-outfit truncate">{doc.desc}</p>
          </div>
          <span className="ml-auto text-[10px] font-black uppercase tracking-widest text-slate-400 shrink-0">
            {doc.size}
          </span>
        </a>
      ))}
    </div>
  </DisclosurePage>
)

export default Downloads
