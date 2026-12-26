import { useEffect } from 'react'
const DEFAULT_DESC = 'HOSPITAL — Quality healthcare, diagnostic services, laboratory testing, and specialist consultations.'
export function usePageMeta(title?: string, description: string = DEFAULT_DESC) {
  useEffect(() => {
    document.title = title ? `${title} — Hospital` : 'HOSPITAL — Quality Healthcare & Diagnostics'
    let m = document.querySelector('meta[name="description"]')
    if (!m) { m = document.createElement('meta'); m.setAttribute('name', 'description'); document.head.appendChild(m) }
    m.setAttribute('content', description)
  }, [title, description])
}
