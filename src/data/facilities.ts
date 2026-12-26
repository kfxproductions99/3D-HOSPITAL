import { defineCollection } from '@/engine/content'
import type { Facility } from '@/types'

export const HOSPITAL_INFO = {
  name: 'HOSPITAL',
  shortName: 'Hospital',
  address: 'Old GT Road, Jada, Jhelum, Punjab, Pakistan',
  phone: '0544-273050',
  phoneHref: 'tel:+92544273050',
  additionalPhone: '0316-6173311',
  additionalPhoneHref: 'tel:+923166173311',
  // TODO: Verify WhatsApp number before publishing live
  whatsappNumber: '923166173311',
  whatsappMessage: 'Hello, I would like to inquire about hospital services and doctor appointments.',
}

export const facilities = defineCollection<Facility>([
  { id: 'rawat-inap', slug: 'rawat-inap', name: 'Inpatient Care & Rooms', short: 'Comfortable rooms with interactive 3D preview.', description: 'Explore room layouts designed for patient comfort and attendant convenience. Contact the hospital desk for current availability and admission details.', kind: 'Inpatient', features: ['Interactive 3D room view', 'Patient comfort focus', 'Attendant space'] },
  { id: 'ruang-tunggu', slug: 'ruang-tunggu', name: 'Waiting Area', short: 'Calm, welcoming patient waiting space.', description: 'Dedicated seating areas for patients and accompanying family members while waiting for outpatient consultations or diagnostic reports.', kind: 'Public Area', features: ['Seating area', 'Reception guidance', 'Family friendly'] },
  { id: 'igd', slug: 'igd', name: 'Emergency Services', short: 'Prompt medical attention & support.', description: 'For urgent medical situations, please call Sahara Hospital & Diagnostic Centre directly or visit our facility on Old GT Road, Jada, Jhelum.', kind: 'Emergency', features: ['Urgent triage', 'Direct phone line', 'On-site medical team'] },
  { id: 'medical-checkup-center', slug: 'medical-checkup-center', name: 'Diagnostic Centre', short: 'Laboratory & diagnostic services.', description: 'On-site diagnostic and pathology support including blood tests, ultrasound, and X-ray services coordinated with your consulting doctor.', kind: 'Diagnostics', features: ['Laboratory testing', 'Ultrasound & X-Ray', 'Doctor coordination'] },
  { id: 'rehabilitasi', slug: 'rehabilitasi', name: 'OPD Consultation Rooms', short: 'Specialist outpatient clinics.', description: 'Outpatient consultation rooms serving patients across gynecology, general surgery, neurology, and general medical consultations.', kind: 'Outpatient', features: ['Specialist consultations', 'Patient privacy', 'Coordinated care'] },
  { id: 'healing-garden', slug: 'healing-garden', name: 'Pharmacy Support', short: 'In-house medication assistance.', description: 'Convenient pharmacy access so patients can obtain prescribed medications promptly following their consultation.', kind: 'Support', features: ['Prescription dispensing', 'Pharmacist guidance'] },
])

export const EMERGENCY = {
  number: '0544-273050',
  href: 'tel:+92544273050',
  label: 'Call Hospital',
  note: 'For urgent medical care or inquiries, call Sahara Hospital & Diagnostic Centre directly at 0544-273050 or visit us at Old GT Road, Jada, Jhelum.',
}
