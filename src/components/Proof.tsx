import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'motion/react'

const stats = [
  { prefix: 'AIR ', value: 3, suffix: '', label: 'HacXLerate 2026, national' },
  { prefix: '', value: 4, suffix: '', label: 'Awards in 2026' },
  { prefix: '', value: 96, suffix: '%', label: 'ICSE Class X' },
  { prefix: '', value: 959, suffix: 'k', label: 'Map features in Terralyt' },
]

function Count({ to, prefix, suffix }: { to: number; prefix: string; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  useEffect(() => {
    if (!inView || !ref.current) return
    if (reduce) { ref.current.textContent = prefix + to + suffix; return }
    const c = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => { if (ref.current) ref.current.textContent = prefix + Math.round(v) + suffix },
    })
    return () => c.stop()
  }, [inView, to, prefix, suffix, reduce])
  return <span ref={ref}>{prefix}0{suffix}</span>
}

export default function Proof() {
  return (
    <section aria-label="Highlights" className="border-y border-line bg-bg-2">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.8 }}
            className={`px-5 py-9 md:px-10 md:py-12 ${i % 2 === 1 ? 'border-l border-line' : ''} ${i >= 2 ? 'max-md:border-t max-md:border-line md:border-l' : ''}`}
          >
            <div className="display text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-none tabular-nums">
              <Count to={s.value} prefix={s.prefix} suffix={s.suffix} />
            </div>
            <p className="mt-3 text-sm text-muted">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
