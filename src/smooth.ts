import Lenis from 'lenis'
import { setLenis } from './scroll'

// Smooth scrolling. Loaded lazily after first paint; skipped under reduced motion.
export function initSmooth() {
  const lenis = new Lenis({ duration: 1.1, smoothWheel: true, autoRaf: true })
  setLenis(lenis)
  return () => {
    lenis.destroy()
    setLenis(null)
  }
}
