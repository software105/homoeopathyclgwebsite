import React from 'react'
import { DisclosurePage, Lead, ActionLink } from './components'
import { permissionLopPdf } from './disclosures'
import approvalImage from '../../assets/milestone-approval.jpg'

const Permission = () => (
  <DisclosurePage slug="permission">
    <Lead>
      The UG &mdash; BHMS programme of this institution is approved by the National Commission for
      Homoeopathy from the academic year 2026&ndash;27. The Medical Assessment and Rating Board for
      Homoeopathy (MARBH) issued the letter of permission for an intake of 100 seats on 14.07.2026
      under section 29 of the NCH Act, 2020.
    </Lead>

    <figure className="max-w-4xl border border-slate-200 bg-white p-2">
      <img
        src={approvalImage}
        alt="Official approval of Sri Venkateswara Homoeopathy Medical College & Hospital for UG - BHMS from AY 2026-27 by the National Commission for Homoeopathy"
        className="w-full h-auto"
      />
      <figcaption className="px-4 py-3 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100">
        <span className="text-xs font-medium text-slate-600">
          MARBH Letter of Permission &middot; 100 Seats &middot; AY 2026&ndash;27
        </span>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-800">
          Section 29, NCH Act 2020
        </span>
      </figcaption>
    </figure>

    <div className="mt-8">
      <ActionLink href={permissionLopPdf}>NCH Letter of Permission 2026&ndash;27 (PDF)</ActionLink>
    </div>
  </DisclosurePage>
)

export default Permission
