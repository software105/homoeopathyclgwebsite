import {
  ShieldCheck, Award, Building2, GraduationCap, Users, Landmark, Stethoscope,
  Wallet, CalendarDays, ClipboardList, Scale, ShieldAlert, FlaskConical,
  ClipboardCheck, FolderDown, Clock, MapPin, Phone, Mail, UserCheck
} from 'lucide-react'
import alcoholLicensePdf from '../../assets/Alcohol license.pdf'
import memoCtrPdf from '../../assets/Memo CTR (R).pdf'
import nodalOfficerPdf from '../../assets/Nodal officer appointment letter.pdf'
import permissionLopPdf from '../../assets/NCH Letter of Permission 2026-27.pdf'
import affiliationOrderPdf from '../../assets/AFF_2026-27_A208_Homoeopathy_1 (2).pdf'

export const nocPdf = '/SVHMC GO NOC & Essentiality.pdf'
export const affiliationPdf = '/University Affiliation.pdf'
export const ipdOpdPdf = '/IPD&OPD REGISTER.pdf'
export const opdStatementPdf = '/OPD STATEMENT DOCUMENT.pdf'
export const centralComputerPdf = '/central computer.pdf'
export { alcoholLicensePdf, memoCtrPdf, nodalOfficerPdf, permissionLopPdf, affiliationOrderPdf }

/*
 * One disclosure per page, in the order the Commission expects them. The slug
 * is the route (/nch/<slug>) and is also used by the navbar dropdown and by
 * the prev/next links, so keep it in sync with App.jsx if you rename one.
 */
export const disclosures = [
  {
    slug: 'college-details',
    title: 'College Details & Contact',
    icon: Building2,
    summary: 'Name, address and official contact details of the institution and its regulatory body.'
  },
  {
    slug: 'permission',
    title: 'NCH Permission / Recognition',
    icon: Award,
    summary: 'Permission granted by the National Commission for Homoeopathy for the UG — BHMS programme.'
  },
  {
    slug: 'affiliation',
    title: 'University Affiliation',
    icon: Landmark,
    summary: 'Affiliation granted by Dr. NTR University of Health Sciences, Vijayawada.'
  },
  {
    slug: 'courses',
    title: 'Courses & Intake',
    icon: GraduationCap,
    summary: 'Course offered, duration, sanctioned annual intake, approval and affiliation.'
  },
  {
    slug: 'faculty',
    title: 'Faculty Details',
    icon: Users,
    summary: 'Teaching faculty with designations, qualifications and departments.'
  },
  {
    slug: 'infrastructure',
    title: 'Infrastructure & Facilities',
    icon: FlaskConical,
    summary: 'Laboratories, museum, library, lecture halls and other campus facilities.'
  },
  {
    slug: 'hospital',
    title: 'Teaching Hospital Details',
    icon: Stethoscope,
    summary: 'The attached teaching hospital, its departments and statutory registers.'
  },
  {
    slug: 'admission',
    title: 'Admission & Fee Structure',
    icon: Wallet,
    summary: 'Admission procedure, documents required and the notified fee structure.'
  },
  {
    slug: 'calendar',
    title: 'Academic Calendar & Timetable',
    icon: CalendarDays,
    summary: 'Academic calendar and the class and clinical timetables for the academic year.'
  },
  {
    slug: 'students',
    title: 'Student Details & Results',
    icon: ClipboardList,
    summary: 'Year-wise student strength and university examination results.'
  },
  {
    slug: 'committees',
    title: 'Committees & Grievance Redressal',
    icon: Scale,
    summary: 'Institutional committees and the Grievance Redressal Committee.'
  },
  {
    slug: 'anti-ragging',
    title: 'Anti-Ragging / Internal Committee',
    icon: ShieldAlert,
    summary: 'Anti-Ragging Committee and Internal Complaints Committee of the institution.'
  },
  {
    slug: 'research',
    title: 'Research & Publications',
    icon: FlaskConical,
    summary: 'Faculty research, publications, seminars, conferences and medical camps.'
  },
  {
    slug: 'compliance',
    title: 'NCH Inspection / Compliance Reports',
    icon: ClipboardCheck,
    summary: 'Statutory approvals and compliance records under which the college operates.'
  },
  {
    slug: 'downloads',
    title: 'Important Downloads & Notifications',
    icon: FolderDown,
    summary: 'All statutory documents published on this module, available for download.'
  },
  {
    slug: 'nodal-officer',
    title: 'Nodal Officer',
    icon: UserCheck,
    summary: 'Officer appointed for correspondence with the Commission on this disclosure.'
  }
]

export const collegeDetails = [
  { label: 'Institution', value: 'Sri Venkateswara Homoeopathy Medical College & Hospital', icon: Building2 },
  { label: 'Address', value: 'RVS Nagar, Tirupati Road, Chittoor District, Andhra Pradesh – 517127', icon: MapPin },
  { label: 'Admissions Helpline', value: '7396530710, 6303643218, 944058616', icon: Phone },
  { label: 'Email', value: 'svhmch.rvs@gmail.com', icon: Mail },
  { label: 'Regulatory Body', value: 'National Commission for Homoeopathy (NCH), New Delhi', icon: ShieldCheck }
]

export const courseDetails = [
  { label: 'Course Offered', value: 'BHMS — Bachelor of Homoeopathic Medicine & Surgery', icon: GraduationCap },
  { label: 'Duration', value: '5½ Years (4½ years of academics + 1 year internship)', icon: Clock },
  { label: 'Annual Intake', value: '100 seats', icon: Users },
  { label: 'Approval', value: 'NCH — permitted for UG (BHMS) from AY 2026–27', icon: ShieldCheck },
  { label: 'Affiliation', value: 'Dr. NTR University of Health Sciences, Vijayawada', icon: Landmark }
]

export const nodalOfficerPhoto = '/dr-kishore.png'

export const nodalOfficerDetails = [
  { label: 'Nodal Officer', value: 'Dr. J. Kishore', icon: UserCheck, image: nodalOfficerPhoto },
  { label: 'Designation', value: 'Assistant Professor', icon: GraduationCap },
  { label: 'Department', value: 'Department of Physiology & Biochemistry', icon: FlaskConical },
  { label: 'Email', value: 'kishorejarapati@gmail.com', icon: Mail },
  { label: 'Cell No.', value: '7396530710', icon: Phone }
]

export const facilities = [
  'Human Anatomy dissection hall and museum',
  'Physiology & Bio-Chemistry laboratory',
  'Homoeopathic Pharmacy laboratory',
  'Pathology & Bio-Chemistry central laboratory',
  'Central library with reading hall',
  'Lecture halls and demonstration rooms',
  'Central computer facility with internet access',
  'Minor Operation Theatre (MOT)',
  'Hostel, transport and campus amenities'
]

export const admissionSteps = [
  'Qualify NEET-UG for the admission year.',
  'Participate in the counselling notified by the competent authority for BHMS admissions.',
  'Report to the college with the allotment order within the notified date.',
  'Submit original certificates for verification and complete admission formalities.'
]

export const admissionDocuments = [
  '10+2 (Intermediate) marks memorandum',
  'NEET-UG scorecard for the admission year',
  'Transfer Certificate and Study Certificates',
  'Caste and Income certificates, where applicable',
  'Aadhaar card and recent passport-size photographs'
]

export const documents = [
  {
    title: 'NCH Letter of Permission 2026-27',
    desc: 'MARBH letter of permission for the UG (BHMS) course, 100 seats, dated 14.07.2026.',
    href: permissionLopPdf,
    size: '1.4 MB'
  },
  {
    title: 'Dr. NTR UHS Affiliation Order 2026-27',
    desc: 'Conditional affiliation for UG (BHMS), 100 seats, Ref. AFF/2026-27/A208/Homoeopathy/1 dated 26.09.2026.',
    href: affiliationOrderPdf,
    size: '255 KB'
  },
  {
    title: 'GO, NOC & Essentiality Certificate',
    desc: 'State Government Order, No Objection Certificate and Essentiality Certificate.',
    href: nocPdf,
    size: '36 KB'
  },
  {
    title: 'Alcohol License',
    desc: 'License held by the college pharmacy for the storage and use of alcohol.',
    href: alcoholLicensePdf,
    size: '518 KB'
  },
  {
    title: 'Memo CTR (R)',
    desc: 'Government memo relating to the college.',
    href: memoCtrPdf,
    size: '630 KB'
  },
  {
    title: 'University Affiliation',
    desc: 'Affiliation granted by Dr. NTR University of Health Sciences.',
    href: affiliationPdf,
    size: 'PDF'
  },
  {
    title: 'IPD & OPD Register',
    desc: 'Register of In-Patient and Out-Patient Department records.',
    href: ipdOpdPdf,
    size: '20 MB'
  },
  {
    title: 'OPD Statement Document',
    desc: 'Statement document for the Out-Patient Department.',
    href: opdStatementPdf,
    size: '62 MB'
  },
  {
    title: 'Central Computer Facility',
    desc: 'Documentation of the central computer facilities of the institution.',
    href: centralComputerPdf,
    size: '8 MB'
  }
]
