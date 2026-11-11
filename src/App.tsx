import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Page from './components/Page'
import Home from './pages/Home'
import { scrollToTop } from './scroll'
import ClickSpark from './components/ui/ClickSpark'
import { useQuality, watchFrames } from './perf'
import { useTone } from './palette'
import { useThemeName } from './useThemeName'

const Journey = lazy(() => import('./pages/Journey'))
const Work = lazy(() => import('./pages/Work'))
const Stack = lazy(() => import('./pages/Stack'))
const About = lazy(() => import('./pages/About'))

const titles: Record<string, string> = {
  '/': 'Mohd Taqi Abbas Haideri | AI/ML and Full-Stack Developer',
  '/journey': 'Journey | Mohd Taqi Abbas Haideri',
  '/work': 'Work | Mohd Taqi Abbas Haideri',
  '/stack': 'Stack | Mohd Taqi Abbas Haideri',
  '/about': 'About | Mohd Taqi Abbas Haideri',
}

export default function App() {
  const location = useLocation()
  const q = useQuality()
  const tone = useTone(useThemeName())

  useEffect(() => {
    // Smooth scrolling only on mouse/trackpad devices with headroom; touch scrolling stays native.
    if (q === 'low' || matchMedia('(prefers-reduced-motion: reduce)').matches || matchMedia('(pointer: coarse)').matches) return
    let cleanup: (() => void) | undefined
    let alive = true
    import('./smooth').then((m) => { if (alive) cleanup = m.initSmooth() })
    return () => { alive = false; cleanup?.() }
  }, [q])

  useEffect(() => {
    document.title = titles[location.pathname] ?? titles['/']
    watchFrames()
  }, [location.pathname])

  return (
    <ClickSpark sparkColor={[tone.accent, tone.gradient[1]]} sparkSize={9} sparkRadius={20} sparkCount={9} duration={480}>
    <div className="grain">
      <Nav />
      {/* Main sits above the footer; the footer is revealed underneath as the page lifts away. */}
      <main className="relative z-10 rounded-b-[36px] bg-bg shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)] md:rounded-b-[56px]">
        <AnimatePresence mode="wait" initial={false} onExitComplete={() => scrollToTop(true)}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Page name="Home"><Home /></Page>} />
            <Route path="/journey" element={<Page name="Journey"><Suspense fallback={<Hold />}><Journey /></Suspense></Page>} />
            <Route path="/work" element={<Page name="Work"><Suspense fallback={<Hold />}><Work /></Suspense></Page>} />
            <Route path="/stack" element={<Page name="Stack"><Suspense fallback={<Hold />}><Stack /></Suspense></Page>} />
            <Route path="/about" element={<Page name="About"><Suspense fallback={<Hold />}><About /></Suspense></Page>} />
            <Route path="*" element={<Page name="Home"><Home /></Page>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
    </ClickSpark>
  )
}

function Hold() {
  return <div className="min-h-[100dvh]" />
}
