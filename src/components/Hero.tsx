import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ArrowUpRight, HandGrabbing } from '@phosphor-icons/react'
import CityField from './CityField'
import RotatingText from './ui/RotatingText'
import ShinyText from './ui/ShinyText'
import Magnet from './ui/Magnet'
import { profile, rotating } from '../content'
import { useThemeName } from '../useThemeName'

// three.js only loads once the hero text is on screen.
const Lanyard = lazy(() => import('./ui/Lanyard'))

const ease = [0.16, 1, 0.3, 1] as const

function Line({ text, delay }: { text: string; delay: number }) {
  const reduce = useReducedMotion()
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span className="block" initial={reduce ? false : { y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay, ease }}>
        {text}
      </motion.span>
    </span>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  const theme = useThemeName()
  const fade = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: d, ease },
  })

  return (
    <section className="relative isolate overflow-hidden md:min-h-[100dvh]">
      <CityField className="absolute inset-0 -z-20 h-full w-full opacity-70" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--bg)_30%,transparent_75%)] max-md:bg-[linear-gradient(to_bottom,transparent_0%,var(--bg)_60%)]" />

      {/* Badge: on desktop it hangs from the top edge on the right; on phones it sits above the text */}
      <div className="relative h-[60dvh] w-full md:absolute md:right-0 md:top-0 md:h-full md:w-[52%]">
        <Suspense fallback={null}>
          <Lanyard
            frontImage="/img/badge-front.jpg"
            backImage="/img/badge-back.jpg"
            strapImage="/img/badge-strap.png"
            strapColor="#121316"
            cardColor="#0c0d0f"
            finish="glossy"
            metal="graphite"
            size={0.64}
            strapLength={0.42}
            cornerRadius={0.35}
            intro={!reduce}
          />
        </Suspense>
        <motion.p {...fade(1.6)} className="pointer-events-none absolute bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center md:bottom-auto md:left-auto md:right-8 md:top-24 md:translate-x-0 gap-1.5 rounded-full border border-line bg-bg/60 px-3 py-1.5 font-mono text-[11px] text-muted backdrop-blur">
          <HandGrabbing size={14} weight="bold" /> Grab the badge
        </motion.p>
      </div>

      <div className="pointer-events-none relative mx-auto flex max-w-[1400px] flex-col px-5 pb-28 md:min-h-[100dvh] md:justify-center md:px-10 md:pb-10 md:pt-24">
        <div className="pointer-events-auto md:max-w-[52%]">
          <motion.p {...fade(0.1)} className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-line-strong bg-bg/60 px-3.5 py-1.5 text-[13px] backdrop-blur">
            <span className="font-mono font-semibold text-accent">AIR 3</span>
            <ShinyText text="HacXLerate 2026, out of 800+ teams" color={theme === 'dark' ? '#9a9ca3' : '#55585f'} shineColor={theme === 'dark' ? '#ffffff' : '#141518'} speed={3} />
          </motion.p>

          <h1 className="display text-[clamp(3rem,7.6vw,8rem)] font-semibold leading-[0.92]">
            <Line text={profile.first} delay={0.15} />
            <Line text={profile.last} delay={0.28} />
          </h1>

          <motion.div {...fade(0.55)} className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-[clamp(1.25rem,2.2vw,1.9rem)] font-medium">
            <span className="text-muted">I build</span>
            <RotatingText
              texts={rotating}
              mainClassName="display overflow-hidden rounded-xl bg-accent px-3 py-0.5 text-accent-ink"
              staggerFrom="last"
              staggerDuration={0.025}
              splitLevelClassName="overflow-hidden pb-0.5"
              transition={{ type: 'spring', damping: 30, stiffness: 400 }}
              rotationInterval={2400}
            />
          </motion.div>

          <motion.p {...fade(0.65)} className="mt-5 max-w-[42ch] text-[17px] leading-relaxed text-muted">
            AI and ML undergrad at Chandigarh University, shipping live products and winning national stages with them.
          </motion.p>

          <motion.div {...fade(0.75)} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnet padding={40} magnetStrength={5}>
              <Link to="/work" className="group inline-flex h-13 items-center gap-2 rounded-full bg-accent px-7 text-[15px] font-semibold text-accent-ink">
                See my work
                <ArrowRight size={18} weight="bold" className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </Magnet>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="group inline-flex h-13 items-center gap-2 rounded-full border border-line-strong bg-bg/50 px-7 text-[15px] font-medium backdrop-blur transition-colors hover:border-fg/40">
              Résumé
              <ArrowUpRight size={18} weight="bold" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
