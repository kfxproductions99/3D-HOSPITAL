import { PageHero } from '@/components/shared/Section'
import { AppointmentWizard } from '@/features/appointment/AppointmentWizard'
import { usePageMeta } from '@/hooks/usePageMeta'
export default function Appointment() {
  usePageMeta('Request Appointment', 'Request a consultation appointment at Hospital.')
  return (<><PageHero eyebrow="Appointment Request" title={['Book your', 'consultation.']} lead="Select your preferred service and doctor, then send your request directly via WhatsApp." /><div className="container-x py-10 md:py-14"><AppointmentWizard /></div></>)
}
