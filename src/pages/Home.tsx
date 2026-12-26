import { HeroScene } from '@/experiences/healthcare/home/HeroScene'
import { WelcomeScene } from '@/experiences/healthcare/home/WelcomeScene'
import { FindCareScene } from '@/experiences/healthcare/home/FindCareScene'
import { TechScene } from '@/experiences/healthcare/home/TechScene'
import { SpecialistsScene } from '@/experiences/healthcare/home/SpecialistsScene'
import { ClosingScene } from '@/experiences/healthcare/home/ClosingScene'
import { ErrorBoundary } from '@/components/shared/ErrorBoundary'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function Home() {
  usePageMeta()
  return (
    <>
      <HeroScene />
      <ErrorBoundary label="Scene could not be loaded."><WelcomeScene /></ErrorBoundary>
      <FindCareScene />
      <TechScene />
      <SpecialistsScene />
      <ClosingScene />
    </>
  )
}
