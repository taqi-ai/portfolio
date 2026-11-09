import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const ease = [0.76, 0, 0.24, 1] as const

/*
  Page wrapper with a curtain transition: on leave, an ember panel rises over the page;
  on enter, it lifts away to reveal the new page with its name flashing through.
*/
export default function Page({ name, children }: { name: string; children: ReactNode }) {
  const reduce = useReducedMotion()
  if (reduce) return <>{children}</>
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] } }}
        exit={{ opacity: 0, y: -30, transition: { duration: 0.35, ease } }}
      >
        {children}
      </motion.div>

      {/* Enter: curtain covering the screen slides up and away */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70] flex origin-top items-center justify-center bg-accent"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0, transition: { duration: 0.65, delay: 0.15, ease } }}
        exit={{ scaleY: 0 }}
      >
        <motion.span
          className="display text-[clamp(3rem,10vw,8rem)] font-semibold text-accent-ink"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0, transition: { duration: 0.2, delay: 0.1 } }}
        >
          {name}
        </motion.span>
      </motion.div>

      {/* Exit: curtain rises from the bottom to cover the old page */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70] origin-bottom bg-accent"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1, transition: { duration: 0.45, ease } }}
      />
    </>
  )
}
