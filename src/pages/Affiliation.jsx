import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Landmark, GraduationCap, Building2, CheckCircle2, Download, ExternalLink } from 'lucide-react'
const affiliationPdf = '/University Affiliation.pdf'

const Affiliation = () => {


  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="section-container">
        {/* Header Section */}
        <div className="max-w-4xl mx-auto text-center mb-24 space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-100/50 text-primary-700 rounded-full font-black text-xs uppercase tracking-widest border border-primary-200"
          >
            Compliance & Recognition
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black text-slate-900 leading-tight"
          >
            Official <span className="text-primary-600">Affiliation</span>
          </motion.h1>
          <p className="text-xl text-slate-500 font-medium max-w-3xl mx-auto leading-relaxed">
            Sri Venkateswara Homoeopathy Medical College & Hospital is fully compliant with the regulatory norms of the Government of India and medical education councils.
          </p>
        </div>

        {/* PDF Document Viewer Section */}
        <div className="max-w-5xl mx-auto flex flex-col items-center mt-12">
          
          <div className="w-full bg-slate-100 rounded-[2rem] p-2 md:p-4 shadow-2xl border border-slate-200 group">
            {/* Window control dots for aesthetics */}
            <div className="flex items-center gap-2 mb-4 px-4 pt-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
              <div className="flex-1 text-center text-[10px] font-black uppercase tracking-widest text-slate-400">
                University_Affiliation.pdf
              </div>
              <a href={affiliationPdf} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary-600 transition-colors" title="Open in new tab">
                <ExternalLink size={16} />
              </a>
            </div>
            
            {/* The actual PDF viewer */}
            <div className="w-full rounded-[1.5rem] overflow-hidden bg-white shadow-inner">
              {/* Desktop Viewer */}
              <div className="hidden md:block w-full h-[800px]">
                <object 
                  data={affiliationPdf} 
                  type="application/pdf" 
                  className="w-full h-full"
                >
                  <div className="flex flex-col items-center justify-center h-full space-y-4 p-8 text-center bg-slate-50">
                    <span className="text-slate-400 font-medium">Your browser does not support embedded PDFs.</span>
                    <a href={affiliationPdf} target="_blank" rel="noopener noreferrer" className="btn-primary py-3 px-6 text-xs uppercase tracking-widest">
                      Download PDF Instead
                    </a>
                  </div>
                </object>
              </div>

              {/* Mobile View / Fallback */}
              <div className="md:hidden flex flex-col items-center justify-center p-10 text-center bg-slate-50 border-2 border-dashed border-slate-200 m-2 rounded-[1rem]">
                 <ShieldCheck size={48} className="text-primary-400 mb-6" />
                 <h3 className="text-lg font-black text-slate-900 uppercase tracking-[2px] mb-2 leading-tight">University Affiliation</h3>
                 <p className="text-xs font-bold text-slate-500 mb-8 max-w-[250px] mx-auto leading-relaxed opacity-80">Mobile browsers do not support embedded preview. Please view or download the document below.</p>
                 <div className="flex flex-col gap-3 w-full max-w-[200px] mx-auto">
                    <a href={affiliationPdf} target="_blank" rel="noopener noreferrer" className="w-full px-6 py-4 bg-primary-600 text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-primary-700 transition flex items-center justify-center gap-2">
                      <ExternalLink size={16} /> View PDF
                    </a>
                    <a href={affiliationPdf} download="SVHMCH_Affiliation.pdf" className="w-full px-6 py-4 bg-slate-200 text-slate-700 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-slate-300 transition flex items-center justify-center gap-2">
                      <Download size={16} /> Download
                    </a>
                 </div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 text-center flex items-center justify-center gap-6">
             <a href={affiliationPdf} download="SVHMCH_Affiliation.pdf" className="inline-flex items-center gap-2 text-primary-600 font-black text-xs uppercase tracking-widest hover:underline hover:-translate-y-1 transition-all">
               <Download size={16} />
               Download Document
             </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Affiliation
