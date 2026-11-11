import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight } from '@phosphor-icons/react'
import { siPython, siPytorch, siReact, siThreedotjs, siFastapi, siDocker, type SimpleIcon } from 'simple-icons'
import Hero from '../components/Hero'
import Proof from '../components/Proof'
import SpotlightCard from '../components/ui/SpotlightCard'
import { useThemeName } from '../useThemeName'
import { alpha, useTone } from '../palette'
import { milestones, projects } from '../content'

const ease = [0.16, 1, 0.3, 1] as const
const reveal = (i: number) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.8, delay: i * 0.08, ease },
})


function Go({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-fg">
      {label}
      <ArrowUpRight size={16} weight="bold" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </span>
  )
}

const logos: SimpleIcon[] = [siPython, siPytorch, siReact, siThreedotjs, siFastapi, siDocker]

export default function Home() {
  const theme = useThemeName() === 'light' ? 'light' : 'dark'
  const spot = alpha(useTone(theme).accent, 0.22)
  return (
    <>
      <Hero />
      <Proof />

      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <h2 className="display max-w-[18ch] text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[0.95]">
          Pick a door. Every tab tells part of the story.
        </h2>

        <div className="mt-12 grid gap-3 md:grid-cols-12 md:grid-rows-[minmax(300px,auto)_minmax(260px,auto)]">
          <motion.div {...reveal(0)} className="md:col-span-7">
            <Link to="/journey" className="group block h-full">
              <SpotlightCard theme={theme} spotlightColor={spot} className="flex h-full flex-col justify-between gap-8 rounded-[22px] border border-line bg-surface p-7 md:p-9">
                <div>
                  <p className="font-mono text-xs text-muted">Journey</p>
                  <p className="display mt-4 text-[clamp(4rem,9vw,8rem)] font-semibold leading-[0.85] tracking-[-0.05em] text-accent">AIR 3</p>
                  <p className="mt-4 max-w-[40ch] text-[15px] text-muted">Seven milestones, from 96% in Class X to the national stage at T-Hub, Hyderabad.</p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <ul className="flex flex-wrap gap-1.5">
                    {milestones.slice(-4).map((m) => (
                      <li key={m.id} className="rounded-full border border-line px-3 py-1 text-xs text-muted">{m.tab}</li>
                    ))}
                  </ul>
                  <Go label="Open journey" />
                </div>
              </SpotlightCard>
            </Link>
          </motion.div>

          <motion.div {...reveal(1)} className="md:col-span-5 md:row-span-2">
            <Link to="/work" className="group block h-full">
              <SpotlightCard theme={theme} spotlightColor={spot} className="flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-surface">
                <div className="relative m-3 mb-0 min-h-[240px] flex-1 overflow-hidden rounded-[16px] border border-line">
                  <img src="/img/ascora-dashboard.webp" alt="Ascora dashboard" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-left-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]" />
                </div>
                <div className="flex items-end justify-between gap-4 border-t border-line p-7">
                  <div>
                    <p className="font-mono text-xs text-muted">Work</p>
                    <p className="display mt-2 text-3xl font-semibold leading-tight">{projects.length} projects, 3 award winners</p>
                  </div>
                  <Go label="Open" />
                </div>
              </SpotlightCard>
            </Link>
          </motion.div>

          <motion.div {...reveal(2)} className="md:col-span-4">
            <Link to="/stack" className="group block h-full">
              <SpotlightCard theme={theme} spotlightColor={spot} className="flex h-full flex-col justify-between gap-8 rounded-[22px] border border-line bg-[radial-gradient(120%_90%_at_100%_0%,var(--accent-soft),transparent_60%),var(--bg-2)] p-7">
                <div className="grid grid-cols-3 gap-3 text-muted">
                  {logos.map((l) => (
                    <span key={l.slug} className="grid aspect-square place-items-center rounded-2xl border border-line bg-bg/40 transition-colors group-hover:text-fg">
                      <svg viewBox="0 0 24 24" className="size-8 fill-current" role="img" aria-label={l.title}><path d={l.path} /></svg>
                    </span>
                  ))}
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="font-mono text-xs text-muted">Stack</p>
                    <p className="display mt-1 text-2xl font-semibold">What I build with</p>
                  </div>
                  <Go label="Open" />
                </div>
              </SpotlightCard>
            </Link>
          </motion.div>

          <motion.div {...reveal(3)} className="md:col-span-3">
            <Link to="/about" className="group block h-full">
              <SpotlightCard theme={theme} spotlightColor={spot} className="relative h-full min-h-[300px] overflow-hidden rounded-[22px] border border-line bg-surface">
                <img src="/img/about-finale.webp" alt="Taqi at the HacXLerate Grand Finale" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[60%_20%] transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-20 text-white">
                  <p className="font-mono text-xs text-white/70">About</p>
                  <p className="display mt-1 flex items-center gap-1.5 text-2xl font-semibold">
                    Meet Taqi <ArrowUpRight size={18} weight="bold" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </p>
                </div>
              </SpotlightCard>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
