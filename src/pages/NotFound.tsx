import { PageHero } from '@/components/shared/Section'
import { LinkButton } from '@/components/ui/button'
import { usePageMeta } from '@/hooks/usePageMeta'
export default function NotFound() {
  usePageMeta('Page Not Found')
  return (<><PageHero eyebrow="404" title={['Page not', 'found.']} lead="The page you are looking for is not available." /><div className="container-x flex gap-3 py-14"><LinkButton to="/" variant="dark">Back to Home</LinkButton><LinkButton to="/services" variant="ghost">View Services</LinkButton></div></>)
}
