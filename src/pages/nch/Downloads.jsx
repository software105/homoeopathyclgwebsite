import React from 'react'
import { Download, FileText, ExternalLink } from 'lucide-react'
import { DisclosurePage } from './components'
import { documents } from './disclosures'

const Downloads = () => (
  <DisclosurePage slug="downloads">
    <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-slate-200 bg-white">
      {documents.map((doc, i) => (
        <a
          key={doc.title}
          href={doc.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex flex-col justify-between gap-6 p-7 border-r border-b border-slate-200 hover:bg-[#F4F7F5] transition-colors"
        >
          <span className="absolute inset-x-0 top-0 h-[2px] bg-emerald-700 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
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
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
            <span className="px-2.5 py-1 bg-[#FAF9F6] border border-slate-200 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-600 tabular-nums">
              {doc.size}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-800">
              <span>Open</span>
              <ExternalLink size={13} />
              <Download size={13} className="opacity-60" />
            </span>
          </div>
        </a>
      ))}
    </div>
  </DisclosurePage>
)

export default Downloads
