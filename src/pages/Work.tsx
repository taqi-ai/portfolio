import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Trophy } from '@phosphor-icons/react'
import PageHeader from '../components/PageHeader'
import GlareHover from '../components/ui/GlareHover'
import { projects, type Project } from '../content'
import { useThemeName } from '../useThemeName'

const Topography = lazy(() => import('../components/ui/Topography'))
const ease = [0.16, 1, 0.3, 1] as const

function Visual({ p }: { p: Project }) {
  const [shot, setShot] = useState(0)
  const theme = useThemeName()
  useEffect(() => setShot(0), [p.id])

  // Terralyt: the screenshot floats over a live contour landscape (React Bits Topography).
  if (p.id === 'terralyt') {
    return (
      <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] border border-line bg-bg-2 md:aspect-[16/11]">
        <Suspense fallback={null}>
          <Topography
            color={theme === 'dark' ? '#ff6a2b' : '#d9480f'}
            lightMode={theme === 'light'}
            lineCount={28}
            elevation={1.1}
            glow={0.55}
            speed={0.18}
            tilt={34}
            markers="plus"
            hoverEffect="lift"
            clickEffect="pulse"
            className="absolute inset-0"
          />
        </Suspense>
        <div className="pointer-events-none absolute inset-x-[10%] top-[10%] overflow-hidden rounded-2xl border border-white/15 shadow-[0_40px_80px_-20px_rgb(0_0_0/0.75)] [transform:perspective(1400px)_rotateX(14deg)] md:inset-x-[20%]">
          <img src={p.gallery[0].src} alt={p.gallery[0].alt} className="aspect-[16/10] w-full object-cover" />
        </div>
      </div>
    )
  }

  if (!p.gallery.length) {
    return (
      <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[22px] border border-line bg-[radial-gradient(90%_70%_at_20%_10%,var(--accent-soft),transparent_60%),var(--bg-2)] md:aspect-[16/11]">
        <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(var(--line-strong)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(circle_at_70%_70%,black,transparent_70%)]" aria-hidden="true" />
        <div className="relative px-8 text-center">
          <p className="display text-[clamp(3rem,8vw,6.5rem)] font-semibold leading-[0.9] tracking-[-0.05em]">{p.name}</p>
          <p className="mt-4 font-mono text-sm text-muted">{p.status ?? p.kicker}</p>
        </div>
      </div>
    )
  }

  const current = p.gallery[shot]
  return (
    <div>
      <GlareHover width="100%" height="auto" borderRadius="22px" borderColor="var(--line)" background="var(--surface)" glareOpacity={0.22} className="block overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={current.src}
            src={current.src}
            alt={current.alt}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease }}
            className="aspect-[16/10] w-full object-cover object-top"
          />
        </AnimatePresence>
      </GlareHover>
      {p.gallery.length > 1 && (
        <div className="mt-3 flex gap-2">
          {p.gallery.map((g, i) => (
            <button
              key={g.src}
              onClick={() => setShot(i)}
              aria-label={`Show ${g.alt}`}
              aria-pressed={i === shot}
              className={`relative h-16 w-24 overflow-hidden rounded-[10px] border transition-all md:h-20 md:w-32 ${i === shot ? 'border-accent ring-2 ring-accent/40' : 'border-line opacity-60 hover:opacity-100'}`}
            >
              <img src={g.src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Work() {
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const p = projects[index]

  const select = (i: number, focus = false) => {
    const n = (i + projects.length) % projects.length
    setIndex(n)
    if (focus) tabRefs.current[n]?.focus()
    tabRefs.current[n]?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' })
  }
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); select(index + 1, true) }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); select(index - 1, true) }
  }

  return (
    <>
      <PageHeader title="Selected work, one tab each." accent={['tab']} intro="Six builds, three award winners. Every live app is linked, so you can try it yourself." />

      <section className="mx-auto grid max-w-[1400px] gap-8 px-5 pb-32 pt-12 md:grid-cols-12 md:gap-10 md:px-10">
        {/* Tab list: vertical on desktop, horizontal pills on phones */}
        <div className="min-w-0 md:col-span-3">
          <div role="tablist" aria-label="Projects" aria-orientation="vertical" onKeyDown={onKey} className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] md:sticky md:top-28 md:mx-0 md:flex-col md:gap-1 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
            {projects.map((t, i) => {
              const active = i === index
              return (
                <button
                  key={t.id}
                  ref={(el) => { tabRefs.current[i] = el }}
                  role="tab"
                  id={`ptab-${t.id}`}
                  aria-selected={active}
                  aria-controls={`ppanel-${t.id}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => select(i)}
                  className={`relative shrink-0 rounded-full border px-4 py-2 text-left transition-colors md:rounded-2xl md:border-transparent md:px-5 md:py-4 ${active ? 'border-transparent text-fg' : 'border-line text-muted hover:text-fg'}`}
                >
                  {active && (
                    <motion.span layoutId="work-tab" className="absolute inset-0 rounded-full bg-fg/[0.07] md:rounded-2xl" transition={{ type: 'spring', stiffness: 400, damping: 34 }}>
                      <span className="absolute inset-y-3 left-0 hidden w-[3px] rounded-full bg-accent md:block" />
                    </motion.span>
                  )}
                  <span className="relative block whitespace-nowrap text-[15px] font-semibold md:text-lg">{t.name}</span>
                  <span className="relative hidden text-[13px] text-muted md:block">{t.kicker}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="relative min-w-0 md:col-span-9">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={p.id}
              id={`ppanel-${p.id}`}
              role="tabpanel"
              aria-labelledby={`ptab-${p.id}`}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16, filter: 'blur(8px)' }}
              transition={{ duration: 0.5, ease }}
            >
              <div className="flex flex-wrap items-center gap-2">
                {p.award && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1.5 text-[13px] font-medium text-accent">
                    <Trophy size={15} weight="fill" /> {p.award}
                  </span>
                )}
                {p.status && <span className="rounded-full border border-line px-3 py-1.5 text-[13px] text-muted">{p.status}</span>}
                <span className="rounded-full border border-line px-3 py-1.5 text-[13px] text-muted">{p.role}</span>
              </div>
              <h2 className="display mt-5 text-[clamp(2.6rem,5.4vw,5rem)] font-semibold leading-[0.92]">{p.name}</h2>
              <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-fg/85">{p.summary}</p>

              <div className="mt-8"><Visual p={p} /></div>

              <dl className="mt-8 grid grid-cols-3 gap-3">
                {p.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col rounded-[22px] border border-line bg-bg-2 p-4 md:p-6">
                    <dt className="order-2 mt-2 text-[12.5px] leading-snug text-muted md:text-sm">{m.label}</dt>
                    <dd className="display order-1 text-[clamp(1.4rem,3.4vw,2.8rem)] font-semibold leading-none tabular-nums">{m.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 grid gap-8 md:grid-cols-2">
                <ul className="space-y-3">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                      <span className="mt-[0.7em] h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div>
                  <ul className="flex flex-wrap gap-1.5">
                    {p.stack.map((s) => <li key={s} className="rounded-[10px] border border-line px-2.5 py-1 font-mono text-[12px] text-muted">{s}</li>)}
                  </ul>
                  {p.links.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {p.links.map((l, i) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={`group inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-sm font-medium transition-transform active:scale-[0.97] ${i === 0 ? 'bg-accent text-accent-ink' : 'border border-line-strong text-fg hover:border-fg/40'}`}>
                          {l.label}
                          <ArrowUpRight size={15} weight="bold" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}
