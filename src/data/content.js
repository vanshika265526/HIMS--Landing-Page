/**
 * Landing page content — sourced strictly from HospitalOS / Avani HIMS product documentation.
 */

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Features', href: '#features' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  badge: 'Avani Enterprise Hospital OS',
  headlineBefore: 'Transform ',
  headlineHighlight: 'Healthcare',
  headlineAfter: ' Operations with One Unified Platform',
  subtitle:
    'Manage patients, staff, finances, and more with our comprehensive, GST-compliant Hospital Management System — from front desk to finance.',
  primaryCta: 'View Mock Dashboard',
  secondaryCta: 'Explore Features',
  primaryCtaNote: 'Interactive admin console preview — no signup required',
}

export const about = {
  title: 'About Avani HIMS',
  subtitle: 'Hospital Information Management System',
  description:
    'HospitalOS is a next-generation Hospital Information Management System (HIMS) built for multi-specialty hospitals, clinics, and hospital groups that want to leave behind the patchwork of disconnected billing, EMR, lab, pharmacy, and accounting tools — and replace them with one intelligent platform.',
  extended:
    'From the moment a patient walks through the front door, HospitalOS guides every team — receptionists, doctors, nurses, pharmacists, lab technicians, and finance officers — through their workflow with purpose-built screens, real-time data sharing, and complete audit trails. When the patient leaves, the books close automatically.',
  shortDescription:
    'The all-in-one Hospital Management System that covers every clinical and financial workflow — OPD, IPD, Operation Theatre, Emergency, Lab, Pharmacy, Billing, Finance, HR, and a Patient Portal — on a single cloud-native platform built for Indian regulatory compliance.',
  mission:
    'To eliminate the patchwork of disconnected tools hospitals operate today and replace them with one intelligent, cloud-native platform that makes every workflow faster, every record accurate, and every rupee accounted for — so hospital staff can focus on what matters most: patient care.',
}

export const modules = [
  {
    title: 'Reception & OPD Registration',
    description:
      'Register patients with automatic UHID generation, live OPD queue, appointment booking, and token management with TV display support.',
    icon: 'ClipboardList',
  },
  {
    title: "Doctor's Clinical Workspace (OPD/EMR)",
    description:
      'Personalized patient queue, EMR with full visit history, ICD-10 coding, drug interaction checking, and lab/imaging order sets.',
    icon: 'Stethoscope',
  },
  {
    title: 'Inpatient Management (IPD)',
    description:
      'Visual bed matrix, 34+ surgical packages, daily auto-billing, nursing workflows, and discharge clearance checklist.',
    icon: 'BedDouble',
  },
  {
    title: 'Operation Theatre (OT)',
    description:
      'Surgery scheduling, WHO Safe Surgery Checklist, and automatic posting of surgeon, anesthesia, OT room, and consumable charges.',
    icon: 'Scissors',
  },
  {
    title: 'Emergency Department (ER)',
    description:
      'Fast-track registration, ESI triage scoring, medico-legal case documentation, and seamless transfer to IPD or OT.',
    icon: 'Siren',
  },
  {
    title: 'Laboratory (LIMS)',
    description:
      'Barcode sample tracking, TAT monitoring, critical value alerts, pathologist verification, and digital report release.',
    icon: 'FlaskConical',
  },
  {
    title: 'Pharmacy',
    description:
      'FIFO batch dispensing, drug interaction checks, narcotics register, expiry alerts, and IPD auto-charge posting.',
    icon: 'Pill',
  },
  {
    title: 'Billing & Revenue Management',
    description:
      'Cross-module billing engine, GST-compliant invoicing, discount approval workflows, and split payment support.',
    icon: 'Receipt',
  },
  {
    title: 'Finance & General Ledger',
    description:
      'Automatic GL posting, P&L drill-down, bank reconciliation, cash compliance, and one-click Tally XML export.',
    icon: 'Landmark',
  },
  {
    title: 'Insurance & TPA Management',
    description:
      'TPA panel master, pre-authorization tracking, corporate client management, and claim submission workflows.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Patient Self-Service Portal',
    description:
      'Appointments, lab reports, prescriptions, teleconsultation, online bill payment via Razorpay, and ambulance requests.',
    icon: 'Smartphone',
  },
  {
    title: 'HR & Workforce Management',
    description:
      'Employee master, attendance tracking, leave management, shift planning, and automatic appointment blocking on doctor leave.',
    icon: 'Users',
  },
  {
    title: 'CRM & Patient Engagement',
    description:
      'Lead and referral tracking, campaign management, financial counselling workflow, and call center logs.',
    icon: 'HeartHandshake',
  },
  {
    title: 'Administration Console',
    description:
      'Module health dashboard, master data management, role permissions, MFA, branding, and full audit log viewer.',
    icon: 'Settings',
  },
  {
    title: 'Superadmin / Multi-Tenant Control Plane',
    description:
      'Organization management, subscription plans, module enablement matrix, cross-tenant analytics, and impersonation.',
    icon: 'Building2',
  },
  {
    title: 'Notifications & Alerts System',
    description:
      'WhatsApp, email, SMS, and in-app notifications for admissions, lab results, critical values, and appointment reminders.',
    icon: 'Bell',
  },
  {
    title: 'Print & Document Centre',
    description:
      'Centralized management of prescriptions, lab reports, invoices, discharge summaries, tax invoices, and patient labels.',
    icon: 'FileText',
  },
]

export const workflowSteps = [
  {
    step: 1,
    title: 'Patient Registration',
    description:
      'Patient arrives and is registered at Reception. UHID is issued and follows the patient across every department for every future visit.',
  },
  {
    step: 2,
    title: 'OPD Queue & Consultation',
    description:
      'Appointment booked, token issued, and live queue display updated. Doctor reviews complete medical history, enters EMR notes, and writes prescriptions.',
  },
  {
    step: 3,
    title: 'Lab & Pharmacy Routing',
    description:
      'Prescription orders route automatically to Pharmacy. Lab orders appear instantly in the Lab technician worklist with barcode tracking.',
  },
  {
    step: 4,
    title: 'IPD & OT Care',
    description:
      'For inpatients, IPD handles bed allocation, daily nursing rounds, and auto-accrual. Surgeries flow through OT with WHO checklist compliance.',
  },
  {
    step: 5,
    title: 'Emergency Handling',
    description:
      'Emergency module manages fast-track registrations, ESI triage scoring, MLC documentation, and transfer to IPD or OT when required.',
  },
  {
    step: 6,
    title: 'Discharge Settlement',
    description:
      'Complete bill, deposits, insurance approvals, and discounts consolidated. Balance collected, bed released, and discharge summary generated.',
  },
  {
    step: 7,
    title: 'Finance & Compliance',
    description:
      'Finance module maintains full General Ledger with automatic posting. Admin console configures rates, roles, and branding without technical intervention.',
  },
]

export const solutions = [
  {
    title: 'Multi-Specialty Hospitals',
    description:
      'Unified platform for every department — from front desk to finance — with real-time data sharing and complete audit trails.',
    icon: 'Hospital',
  },
  {
    title: 'Single-Specialty Hospitals',
    description:
      'Purpose-built for ENT, Ortho, OBG, Cardiology, and other specialties with specialty-specific surgical packages.',
    icon: 'Activity',
  },
  {
    title: 'Day-Care & Surgical Centres',
    description:
      'Affordable, module-based editions — start with OPD-only and scale up with digital prescriptions and online appointment booking.',
    icon: 'Sun',
  },
  {
    title: 'Nursing Homes',
    description:
      'Complete IPD workflow with visual bed matrix, daily auto-billing, and nursing assessments for smaller care facilities.',
    icon: 'Home',
  },
  {
    title: 'Hospital Groups & Chains',
    description:
      'Native multi-tenant architecture with per-unit branding, isolated data, and cross-tenant analytics from a single control plane.',
    icon: 'Network',
  },
  {
    title: 'Standalone Diagnostic Laboratories',
    description:
      'Vertical edition for diagnostic laboratories with full LIMS capabilities — sample tracking, TAT monitoring, and digital report release.',
    icon: 'Microscope',
  },
  {
    title: 'Standalone Pharmacy Chains',
    description:
      'Vertical edition for retail pharmacy chains with inventory management, FIFO dispensing, and purchase order workflows.',
    icon: 'Store',
  },
]

export const whyChoose = [
  {
    title: 'GST Compliance',
    description: 'CBIC-correct GST rates auto-applied on every invoice — ICU at 0%, ward rooms threshold-based, cosmetics at 18%.',
    icon: 'BadgeCheck',
  },
  {
    title: 'Tally Integration',
    description: 'Direct XML export — eliminate the 3–5 day month-end Excel-to-Tally ordeal with one-click Tally Prime import.',
    icon: 'Download',
  },
  {
    title: 'One Source of Truth',
    description: 'Patient data, charges, stock, and ledgers consistent across every department with unified UHID.',
    icon: 'Database',
  },
  {
    title: 'NABH-Ready',
    description: 'Audit logs, mandatory reason fields, WHO checklist — documentation requirements built into workflows.',
    icon: 'FileCheck',
  },
  {
    title: 'Multi-Tenant',
    description: 'One platform, many hospitals — adding a second unit is configuration, not a new deployment.',
    icon: 'Layers',
  },
  {
    title: 'Patient-Facing',
    description: 'Full self-service portal with payments, teleconsultation, lab reports, and appointments — no app download needed.',
    icon: 'Globe',
  },
  {
    title: 'Indian-Built',
    description: 'Designed for Indian hospital workflows, regulatory requirements, Aadhar/ABHA integration, and financial compliance.',
    icon: 'MapPin',
  },
  {
    title: 'Role-Specific',
    description: '12 system roles with custom permissions and MFA — every staff member sees exactly what their role requires.',
    icon: 'Lock',
  },
]

export const statistics = [
  { value: 18, suffix: '+', label: 'Functional Modules' },
  { value: 190, suffix: '+', label: 'Application Screens' },
  { value: 34, suffix: '+', label: 'Pre-Built Surgical Packages' },
  { value: 12, suffix: '', label: 'Built-In User Roles' },
  { value: 100000, suffix: '+', label: 'Patient Records Supported', format: 'compact' },
  { static: true, value: '1', suffix: '-Click', label: 'Tally XML Export' },
  { value: 0, suffix: '', label: 'Separate Tools Needed' },
  { static: true, value: '4–6', suffix: ' Weeks', label: 'Typical Go-Live Timeline' },
]

export const testimonials = [
  {
    quote:
      '[Placeholder] HospitalOS replaced our disconnected billing, EMR, and lab systems with one platform. Our finance team now exports to Tally in one click instead of spending days on reconciliation.',
    name: '[Placeholder Name]',
    role: 'Hospital Administrator',
    organization: '[Placeholder Hospital Name]',
  },
  {
    quote:
      '[Placeholder] The live OPD queue and digital token system reduced patient wait times significantly. Doctors see their complete patient history in one screen before every consultation.',
    name: '[Placeholder Name]',
    role: 'OPD Manager',
    organization: '[Placeholder Hospital Name]',
  },
  {
    quote:
      '[Placeholder] IPD auto-billing and the visual bed matrix eliminated manual charge-sheet reconciliation at discharge. Our nursing team uses MAR and vitals tracking daily.',
    name: '[Placeholder Name]',
    role: 'IPD Manager',
    organization: '[Placeholder Hospital Name]',
  },
]

export const faqs = [
  {
    question: 'Can HospitalOS handle multiple hospital units?',
    answer:
      'Yes. HospitalOS is multi-tenant by design. Each hospital unit gets its own isolated data, branding, and reporting. Adding a new unit is a configuration step, not a new deployment.',
  },
  {
    question: 'Is HospitalOS GST compliant?',
    answer:
      'Yes. HospitalOS applies CBIC-correct GST rates automatically — ICU/NICU rooms at 0%, general ward rooms based on the ₹5,000/day threshold, and cosmetic procedures at 18%. HSN/SAC codes are mapped per service category.',
  },
  {
    question: 'Does it integrate with Tally?',
    answer:
      'Yes. HospitalOS exports a fully mapped Tally Prime XML file with GL income-head mapping, voucher types, GST-split data, and billwise tracking — ready to import directly into Tally with no manual data entry.',
  },
  {
    question: 'How long does implementation take?',
    answer:
      'Typically 4–6 weeks per hospital unit, including data migration (patient master and service rate card), configuration, training, and go-live.',
  },
  {
    question: 'What security measures are in place for patient data?',
    answer:
      'HospitalOS uses encrypted JWT sessions, bcrypt password hashing, MFA, HTTPS/TLS 1.3, AES-256 database encryption, and architectural tenant isolation — with a complete audit log for every clinical and financial action.',
  },
  {
    question: 'Can patients pay their bills online?',
    answer:
      "Yes. The patient portal integrates with Razorpay for online bill payment via UPI, cards, and netbanking. Payments are reflected in real-time on the hospital's finance dashboard.",
  },
  {
    question: "What happens during a doctor's leave?",
    answer:
      'When a doctor marks leave in the HR module, their appointment slots are automatically blocked — no patient can book during that period.',
  },
  {
    question: 'Is there a patient portal?',
    answer:
      'Yes. The patient portal lets patients register, book appointments, view lab reports, download prescriptions, pay bills, request ambulances, and join video consultations — all without needing a separate mobile app.',
  },
  {
    question: 'Can HospitalOS work for standalone labs or pharmacies?',
    answer:
      'Yes. HospitalOS offers vertical editions — a standalone Lab edition for diagnostic laboratories and a standalone Pharmacy edition for retail pharmacy chains.',
  },
  {
    question: 'What training and support do you provide?',
    answer:
      'We provide staff training as part of implementation, role-specific user guides, and dedicated support. Go-live support is included in the implementation package.',
  },
]

export const contact = {
  email: 'sales@hospitalos.in',
  supportEmail: 'support@hospitalos.in',
  phone: '[Placeholder Phone Number]',
  address: '[Placeholder Address]',
}

export const footer = {
  tagline: 'HospitalOS — The platform modern hospitals trust.',
  compliance: 'CBIC GST Compliant · NABH Documentation-Ready · DPDP Act Aligned · Tally Prime Certified',
  productLinks: [
    { label: 'Modules', href: '#features' },
    { label: 'Features', href: '#features' },
    { label: 'Integrations', href: '#about' },
    { label: 'Workflow', href: '#workflow' },
  ],
  companyLinks: [
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
    { label: 'Blog', href: '#' },
    { label: 'Resources', href: '#' },
  ],
  solutionLinks: [
    { label: 'Hospitals', href: '#solutions' },
    { label: 'Clinics', href: '#solutions' },
    { label: 'Labs', href: '#solutions' },
    { label: 'Pharmacies', href: '#solutions' },
  ],
  pricingPlans: ['Clinic Edition', 'OPD Plus', 'Standard Hospital', 'Enterprise'],
  social: [
    { label: 'LinkedIn', href: '#' },
    { label: 'Twitter', href: '#' },
    { label: 'YouTube', href: '#' },
    { label: 'Facebook', href: '#' },
  ],
}

export const dashboardMetrics = [
  { label: 'Collections (MTD)', value: '₹42.8L', change: '+12.4%', icon: 'TrendingUp' },
  { label: 'Active Admissions', value: '186', change: '78% occupancy', icon: 'BedDouble' },
  { label: 'OPD Today', value: '342', change: '24 in queue', icon: 'Users' },
  { label: 'Lab TAT', value: '2.4h', change: 'avg turnaround', icon: 'FlaskConical' },
  { label: 'AR Balance', value: '₹18.2L', change: '0-30 days', icon: 'Wallet' },
  { label: 'Pending Rx', value: '28', change: 'pharmacy queue', icon: 'Pill' },
]

export const userRoles = [
  'Hospital Administrators',
  'Doctors & Consultants',
  'Nurses & Ward Staff',
  'Receptionists / Front Desk',
  'Lab Technicians',
  'Pharmacists',
  'Finance Officers / Accountants',
  'HR Managers',
  'IPD & OT Managers',
  'Patients',
]
