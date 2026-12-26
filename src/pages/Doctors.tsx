import { PageHero } from '@/components/shared/Section'
import { DoctorFinder } from '@/features/doctor-finder/DoctorFinder'
import { usePageMeta } from '@/hooks/usePageMeta'
export default function Doctors() {
  usePageMeta('Our Doctors', 'Meet our specialists at Hospital.')
  return (<><PageHero eyebrow="Our Doctors" title={['Meet our', 'specialists.']} lead="Search by name or specialty and request your consultation directly." /><div className="container-x py-10 md:py-14"><DoctorFinder /></div></>)
}
