import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'

const text =
  'I build AI-first. I frame the problem, design the system and test every output, and I let AI coding agents handle the typing. What ships is still on me, so I keep learning the fundamentals underneath.'
const highlight = new Set(['AI-first.', 'test', 'every', 'output,', 'still', 'on', 'me,'])

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return (
    <motion.span style={{ opacity }} className={highlight.has(word) ? 'text-accent' : undefined}>
      {word}{' '}
    </motion.span>
  )
}

export default function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')

  return (
    <section aria-labelledby="how-title" className="border-y border-line bg-bg-2 py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <h2 id="how-title" className="font-mono text-xs uppercase tracking-[0.2em] text-muted">How I build</h2>
        <p ref={ref} className="display mt-8 max-w-[22ch] text-[clamp(2rem,4.8vw,4.6rem)] font-medium leading-[1.08]">
          {reduce
            ? words.map((w, i) => <span key={i} className={highlight.has(w) ? 'text-accent' : undefined}>{w} </span>)
            : words.map((w, i) => (
                <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
              ))}
        </p>
        <p className="mt-10 max-w-[56ch] text-[15px] leading-relaxed text-muted">
          My daily tools are Claude Code, Gemini and Google Antigravity, alongside Git, Docker and CI. I can walk you through the architecture and trade-offs of everything on this site.
        </p>
      </div>
    </section>
  )
}
