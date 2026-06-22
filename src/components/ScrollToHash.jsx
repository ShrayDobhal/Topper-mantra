import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToHash() {
  const { hash, pathname, key } = useLocation()

  useEffect(() => {
    if (hash) {
      // Small timeout to ensure elements are rendered before scrolling
      setTimeout(() => {
        const id = hash.replace('#', '')
        const element = document.getElementById(id)
        if (element) {
          const y = element.getBoundingClientRect().top + window.scrollY - 84
          window.scrollTo({ top: y, behavior: 'smooth' })
        }
      }, 100)
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
    }
  }, [hash, pathname, key])

  return null
}
