import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, CaretLeft, CaretRight } from '@phosphor-icons/react'
import { milestones } from '../content'
import DecryptedText from './ui/DecryptedText'

const ease = [0.16, 1, 0.3, 1] as const

export default function Milestones() {
  const [index, setIndex] = useState(milestones.length - 1)
  const [dir, setDir] = useState(1)
  const reduce = useReducedMotion()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const railRef = useRef<HTMLDivElement>(null)
  const m = milestones[index]

  const select = (i: number, focus = false) => {
    const n = (i + milestones.length) % milestones.length
    setDir(n > index ? 1 : -1)
    setIndex(n)
    if (focus) tabRefs.current[n]?.focus()
  }

  useEffect(() => {
    const tab = tabRefs.current[index]
    const rail = railRef.current
    if (tab && rail) rail.scrollTo({ left: tab.offsetLeft - rail.clientWidth / 2 + tab.clientWidth / 2, behavior: reduce ? 'auto' : 'smooth' })
  }, [index, reduce])

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); select(index + 1, true) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); select(index - 1, true) }
    if (e.key === 'Home') { e.preventDefault(); select(0, true) }
    if (e.key === 'End') { e.preventDefault(); select(milestones.length - 1, true) }
  }

  const progress = index / (milestones.length - 1)

  return (
    <section id="milestones" className="relative pb-28 pt-6 md:pb-36">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">

        {/* Tab rail */}
        <div className="relative mt-10">
          <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line" aria-hidden="true" />
          <motion.div
            className="absolute left-0 top-1/2 h-px -translate-y-1/2 bg-accent"
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.8, ease }}
            aria-hidden="true"
          />
          <div ref={railRef} className="relative -mx-5 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
            <div role="tablist" aria-label="Milestones" onKeyDown={onKey} className="flex w-max gap-2 md:w-full md:justify-between">
              {milestones.map((t, i) => {
                const active = i === index
                return (
                  <button
                    key={t.id}
                    ref={(el) => { tabRefs.current[i] = el }}
                    role="tab"
                    id={`tab-${t.id}`}
                    aria-selected={active}
                    aria-controls={`panel-${t.id}`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => select(i)}
                    className={`relative flex flex-col items-start rounded-full border px-4 py-2 text-left transition-colors duration-300 ${active ? 'border-transparent text-accent-ink' : 'border-line bg-bg text-muted hover:border-line-strong hover:text-fg'}`}
                  >
                    {active && (
                      <motion.span layoutId="tab-pill" className="absolute inset-0 -z-0 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
                    )}
                    <span className="relative z-10 font-mono text-[10.5px] opacity-80">{t.date}</span>
                    <span className="relative z-10 whitespace-nowrap text-sm font-medium">{t.tab}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Panel */}
        <div className="relative mt-10 min-h-[640px] md:min-h-[520px]">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.article
              key={m.id}
              id={`panel-${m.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${m.id}`}
              custom={dir}
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir * 40, filter: 'blur(6px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -40, filter: 'blur(6px)' }}
              transition={{ duration: 0.55, ease }}
              className="grid gap-8 md:grid-cols-12 md:gap-10"
            >
              <div className="md:col-span-5">
                <div className="display text-[clamp(5rem,14vw,12rem)] font-semibold leading-[0.85] tracking-[-0.05em] text-accent tabular-nums">
                  <DecryptedText key={m.id} text={m.stat} animateOn="view" sequential revealDirection="start" speed={45} characters="0123456789#%AIR" />
                </div>
                <p className="mt-3 font-mono text-sm text-muted">{m.statLabel}</p>
                <h3 className="display mt-8 text-3xl font-semibold leading-tight md:text-4xl">{m.title}</h3>
                <p className="mt-2 text-sm text-faint">{m.org}</p>
                <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-muted">{m.body}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {m.facts.map((f) => (
                    <li key={f} className="rounded-[10px] border border-line px-3 py-1.5 text-[13px] text-fg/85">{f}</li>
                  ))}
                </ul>
                {m.link && (
                  <a href={m.link.href} target="_blank" rel="noreferrer" className="group mt-7 inline-flex items-center gap-1.5 text-[15px] font-medium text-fg underline decoration-accent decoration-2 underline-offset-[6px]">
                    {m.link.label}
                    <ArrowUpRight size={16} weight="bold" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                )}
              </div>

              <div className="md:col-span-7">
                {m.image ? (
                  <div className={`relative overflow-hidden rounded-[22px] border border-line bg-surface ${m.imageTall ? 'md:ml-auto md:max-w-[440px]' : ''}`}>
                    <img src={m.image} alt={`${m.title} photo`} loading="lazy" className={`w-full object-cover ${m.imageTall ? 'aspect-[4/5] object-[center_30%]' : 'aspect-[16/10]'}`} />
                  </div>
                ) : (
                  <div className="relative grid aspect-[16/10] place-items-center overflow-hidden rounded-[22px] border border-line bg-[radial-gradient(circle_at_30%_20%,var(--accent-soft),transparent_60%),var(--bg-2)]">
                    <div className="text-center">
                      <p className="display text-[clamp(4rem,10vw,8rem)] font-semibold leading-none tracking-[-0.05em] text-fg/90">{m.stat}</p>
                      <p className="mt-4 font-mono text-sm text-muted">{m.org}</p>
                    </div>
                  </div>
                )}
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <button onClick={() => select(index - 1)} className="grid size-11 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg active:scale-95" aria-label="Previous milestone">
            <CaretLeft size={18} weight="bold" />
          </button>
          <button onClick={() => select(index + 1)} className="grid size-11 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg active:scale-95" aria-label="Next milestone">
            <CaretRight size={18} weight="bold" />
          </button>
          <p className="ml-2 font-mono text-xs text-faint">{index + 1} of {milestones.length}</p>
        </div>
      </div>
    </section>
  )
}
