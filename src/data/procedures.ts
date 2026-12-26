import { defineCollection } from '@/engine/content'

export interface Procedure { id: string; slug: string; name: string; short: string; duration: string; status: 'ready' | 'coming-soon'; icon: string; about: string }

export const procedures = defineCollection<Procedure>([
  { id: 'lab', slug: 'laboratorium', name: 'Laboratory Testing', short: 'Clinical analysis of blood, urine, and diagnostic samples.', duration: '15–45 min', status: 'ready', icon: 'FlaskConical', about: 'Our clinical laboratory processes diagnostic samples carefully to support accurate medical evaluation.' },
  { id: 'usg', slug: 'usg', name: 'Ultrasound', short: 'Real-time imaging using sound waves.', duration: '15–30 min', status: 'ready', icon: 'Radio', about: 'Ultrasound uses high-frequency sound waves to capture live images of internal organs safely without radiation.' },
  { id: 'xray', slug: 'digital-x-ray', name: 'Digital X-Ray', short: 'Fast, low-dose diagnostic imaging.', duration: '5–15 min', status: 'ready', icon: 'Scan', about: 'Digital X-Ray produces clear images of bones and the chest quickly to assist your doctor.' },
  { id: 'mri', slug: 'mri', name: 'MRI Overview', short: 'Imaging with magnetic fields and radio waves.', duration: '30–60 min', status: 'ready', icon: 'Magnet', about: 'Educational 3D overview showing how Magnetic Resonance Imaging creates detailed soft-tissue images without ionizing radiation.' },
  { id: 'ct', slug: 'ct-scan', name: 'CT Scan Overview', short: 'Cross-sectional X-ray imaging.', duration: '10–30 min', status: 'ready', icon: 'ScanLine', about: 'Educational 3D overview explaining how CT scanning combines X-ray views into detailed cross-sectional images.' },
])

export const MRI_DISCLAIMER = 'This interactive visualization simplifies the equipment and examination steps for educational purposes.'

export interface MriStep { id: string; title: string; text: string; duration: number; table: number; cam: [number, number, number]; target: [number, number, number]; scan?: boolean; patient: boolean; hotspot?: string }

export const mriSteps: MriStep[] = [
  { id: 'intro', title: 'Understanding the MRI Machine', text: 'An MRI uses a strong magnet and radio waves — not X-rays — to create detailed images inside the body.', duration: 6, table: 0, cam: [5.5, 2.6, 6], target: [0, 1.1, 0], patient: false },
  { id: 'screening', title: 'Safety Screening', text: 'Before entering, staff check for implants or medical devices. Jewelry and metal objects are placed in a locker.', duration: 7, table: 0, cam: [-4.2, 2.2, 5.2], target: [-3, 1.1, 2], patient: false, hotspot: 'lemari' },
  { id: 'enter', title: 'Entering the Scan Room', text: 'The radiographer guides you onto the padded examination table.', duration: 6, table: 0, cam: [3, 2.2, 6.5], target: [0, 1, 1], patient: true },
  { id: 'position', title: 'Positioning on the Table', text: 'Comfort pads, hearing protection, and a call button are provided before the scan begins.', duration: 7, table: 0.25, cam: [2.4, 2.4, 3.4], target: [0, 1, 0.6], patient: true, hotspot: 'meja' },
  { id: 'scan', title: 'Scanning Process', text: 'The table slides smoothly into the bore. Rhythmic tapping sounds are normal while you remain still.', duration: 10, table: 1, cam: [4.4, 1.6, 2.6], target: [0, 1.1, -0.4], patient: true, scan: true, hotspot: 'bore' },
  { id: 'done', title: 'Scan Complete', text: 'The table slides out and staff assist you. A specialist reviews the images and shares the report with your doctor.', duration: 6, table: 0.1, cam: [4.2, 2.4, 5], target: [0, 1, 0.3], patient: true },
]

export const mriHotspots = [
  { id: 'bore', label: 'Magnet Bore', title: 'Magnetic Bore', description: 'Houses the superconducting magnet that captures detailed soft-tissue images.', position: [0, 1.7, -0.6] as [number, number, number], tag: 'Equipment' },
  { id: 'meja', label: 'Scan Table', title: 'Motorized Table', description: 'Smoothly positions the body area being examined at the center of the magnet.', position: [0, 1.0, 1.6] as [number, number, number], tag: 'Equipment' },
  { id: 'lemari', label: 'Safety Locker', title: 'Personal Item Locker', description: 'Watches, jewelry, keys, and metal items are safely stored before the scan.', position: [-3.4, 1.5, 1.2] as [number, number, number], tag: 'Safety' },
  { id: 'console', label: 'Control Room', title: 'Control Console', description: 'The radiographer monitors the scan from behind protective glass and stays in voice contact.', position: [3.4, 1.6, -1.5] as [number, number, number], tag: 'Team' },
]

export const mriPrep = [
  'Follow any preparation instructions provided by your doctor',
  'Inform staff of any implants, pacemakers, or prior surgeries',
  'Remove jewelry, watches, and metallic accessories',
  'Wear comfortable clothing without metal zippers or buttons',
  'Let the team know if you feel uncomfortable in enclosed spaces',
  'Arrive 15–30 minutes before your scheduled appointment',
]

export const mriFaq = [
  { q: 'Does an MRI use radiation?', a: 'No. MRI uses a magnetic field and radio waves rather than ionizing X-ray radiation.' },
  { q: 'Why does the machine make loud sounds?', a: 'Gradient coils vibrate during scanning, creating tapping noises. Hearing protection is provided.' },
  { q: 'How long does it take?', a: 'Most scans take 30 to 60 minutes depending on the area being examined.' },
  { q: 'What if I feel uncomfortable inside?', a: 'You will hold a call button and can speak with the radiographer at any time.' },
  { q: 'Can everyone have an MRI?', a: 'Some metal implants require medical review beforehand. Always inform your doctor before scheduling.' },
]
