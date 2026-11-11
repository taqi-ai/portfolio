import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useQuality } from '../perf'

const ease = [0.76, 0, 0.24, 1] as const
const COLS = 5

/*
  Staircase page transition.
  Leaving: five ember columns rise from the bottom in a staggered wave and cover the page.
  Arriving: the new page name slides up through the curtain, then the columns peel away upward
  in the same wave while the page itself settles in from below.
*/
export default function Page({ name, children }: { name: string; children: ReactNode }) {
  const reduce = useReducedMotion()
  const q = useQuality()
  if (reduce) return <>{children}</>
  const blur = (px: number) => (q === 'high' ? `blur(${px}px)` : 'none')

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 80, scale: 0.98, filter: blur(10) }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: blur(0), transition: { duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] } }}
        exit={{ opacity: 0, y: -40, scale: 0.98, filter: blur(6), transition: { duration: 0.45, ease } }}
        style={{ transformOrigin: '50% 0%' }}
      >
        {children}
      </motion.div>

      {/* Arrive: columns covering the screen peel upward */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] flex">
        {Array.from({ length: COLS }, (_, i) => (
          <motion.div
            key={i}
            className="h-full flex-1 origin-top bg-accent"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0, transition: { duration: 0.6, delay: 0.3 + i * 0.055, ease } }}
            exit={{ scaleY: 0 }}
          />
        ))}
      </div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[71] flex items-center justify-center overflow-hidden"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0, transition: { duration: 0.25, delay: 0.32 } }}
        exit={{ opacity: 0 }}
      >
        <motion.span
          className="display block text-[clamp(3.5rem,11vw,9rem)] font-semibold tracking-[-0.05em] text-accent-ink"
          initial={{ y: '60%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
        >
          {name}
        </motion.span>
      </motion.div>

      {/* Leave: columns rise from the bottom to cover the old page */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] flex">
        {Array.from({ length: COLS }, (_, i) => (
          <motion.div
            key={i}
            className="h-full flex-1 origin-bottom bg-accent"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 0 }}
            exit={{ scaleY: 1, transition: { duration: 0.45, delay: i * 0.05, ease } }}
          />
        ))}
      </div>
    </>
  )
}
