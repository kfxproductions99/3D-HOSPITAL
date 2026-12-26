import { useSearchParams } from 'react-router-dom'
import { PageHero, Disclaimer } from '@/components/shared/Section'
import { PatientJourneySimulator } from '@/experiences/healthcare/patient-journey/PatientJourneySimulator'
import { usePageMeta } from '@/hooks/usePageMeta'
import { POLICY_NOTE } from '@/data/journeys'

export default function PatientJourney() {
  usePageMeta('Patient Guide', 'Interactive patient visit guide for Sahara Hospital & Diagnostic Centre, Jhelum.')
  const [p] = useSearchParams()
  return (
    <>
      <PageHero eyebrow="Patient Journey Guide" title={['Know your visit', 'before you arrive.']} lead="Select your visit type and follow each step from arrival to completion." />
      <div className="container-x py-10 md:py-14">
        <PatientJourneySimulator initialId={p.get('type') ?? 'baru'} />
        <Disclaimer className="mt-8">{POLICY_NOTE} Our reception desk is happy to assist you on arrival or at 0544-273050.</Disclaimer>
      </div>
    </>
  )
}
