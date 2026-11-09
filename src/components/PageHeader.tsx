import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const ease = [0.16, 1, 0.3, 1] as const

export default function PageHeader({ title, intro, accent }: { title: string; intro: ReactNode; accent?: string[] }) {
  const reduce = useReducedMotion()
  const words = title.split(' ')
  return (
    <header className="mx-auto max-w-[1400px] px-5 pt-32 md:px-10 md:pt-40">
      <h1 className="display max-w-[16ch] text-[clamp(3rem,8vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.045em]">
        {words.map((w, i) => (
          <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className={`inline-block ${accent?.includes(w.replace(/[.,]/g, '')) ? 'text-accent' : ''}`}
              initial={reduce ? false : { y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.45 + i * 0.06, ease }}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </h1>
      <motion.p
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.75, ease }}
        className="mt-6 max-w-[56ch] text-lg leading-relaxed text-muted"
      >
        {intro}
      </motion.p>
    </header>
  )
}
