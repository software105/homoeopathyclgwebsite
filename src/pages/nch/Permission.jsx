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
    <img
      src={approvalImage}
      alt="Official approval of Sri Venkateswara Homoeopathy Medical College & Hospital for UG - BHMS from AY 2026-27 by the National Commission for Homoeopathy"
      className="w-full max-w-4xl h-auto rounded-[2.5rem] shadow-2xl shadow-slate-300/50 border border-slate-100"
    />
    <ActionLink href={permissionLopPdf}>NCH Letter of Permission 2026&ndash;27 (PDF)</ActionLink>
  </DisclosurePage>
)

export default Permission
