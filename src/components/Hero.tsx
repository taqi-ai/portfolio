import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ArrowUpRight, HandGrabbing } from '@phosphor-icons/react'
import RotatingText from './ui/RotatingText'
import ShinyText from './ui/ShinyText'
import Magnet from './ui/Magnet'
import VariableProximity from './ui/VariableProximity'
import GradientText from './ui/GradientText'
import { profile, rotating } from '../content'
import { useThemeName } from '../useThemeName'
import { dprFor, useQuality } from '../perf'
import { usePalette, useTone } from '../palette'

// WebGL pieces load after the text is on screen.
const Lanyard = lazy(() => import('./ui/Lanyard'))
const Topography = lazy(() => import('./ui/Topography'))
const LightRays = lazy(() => import('./ui/LightRays'))

const ease = [0.16, 1, 0.3, 1] as const

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  const reduce = useReducedMotion()
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span className="block origin-bottom-left" initial={reduce ? false : { y: '105%', rotate: 4 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 1.2, delay, ease }}>
        {children}
      </motion.span>
    </span>
  )
}

function useIsDesktop() {
  const [desk, setDesk] = useState(() => matchMedia('(min-width: 1024px)').matches)
  useEffect(() => {
    const mq = matchMedia('(min-width: 1024px)')
    const on = () => setDesk(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return desk
}

export default function Hero() {
  const reduce = useReducedMotion()
  const theme = useThemeName()
  const desktop = useIsDesktop()
  const q = useQuality()
  const tone = useTone(theme)
  const pal = usePalette()
  const dpr = dprFor(q)
  const heroRef = useRef<HTMLElement>(null)
  const fade = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16, filter: 'blur(6px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 0.9, delay: d, ease },
  })

  const badge = (
    <Suspense fallback={null}>
      <Lanyard
        frontImage={`/img/badge-front-${pal}.jpg`}
        backImage={`/img/badge-back-${pal}.jpg`}
        strapImage={`/img/badge-strap-${pal}.png`}
        strapColor="#121316"
        cardColor="#0c0d0f"
        finish="glossy"
        metal="graphite"
        anchor={desktop ? 'right' : 'center'}
        size={desktop ? 0.54 : 0.66}
        strapLength={desktop ? 0.4 : 0.36}
        cornerRadius={0.35}
        intro={!reduce}
        passThrough={desktop}
        maxDpr={dpr}
      />
    </Suspense>
  )

  return (
    <section ref={heroRef} className="relative isolate overflow-hidden md:min-h-[100dvh]">
      {/* Living terrain (React Bits Topography): lifts under the cursor, pulses on click */}
      <motion.div className="absolute inset-0 -z-20" initial={reduce ? false : { opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2.2, ease }}>
        <Suspense fallback={null}>
          <Topography
            color={tone.accent}
            lightMode={theme === 'light'}
            lineCount={q === 'low' ? 18 : q === 'medium' ? 24 : 30}
            dpr={dpr}
            elevation={1.15}
            tilt={42}
            speed={0.16}
            glow={q === 'low' ? 0 : theme === 'dark' ? 0.7 : 0.4}
            markers={q === 'low' ? 'none' : 'plus'}
            hoverEffect="lift"
            clickEffect="pulse"
            mouseRadius={1.6}
            className="absolute inset-0"
          />
        </Suspense>
      </motion.div>
      {/* Ember light rays from above, spotlighting the badge (React Bits LightRays) */}
      {q !== 'low' && (
      <div className="pointer-events-none absolute inset-0 -z-[15] mix-blend-screen [html[data-theme=light]_&]:mix-blend-multiply">
        <Suspense fallback={null}>
          <LightRays
            raysOrigin={desktop ? 'top-right' : 'top-center'}
            raysColor={tone.glow}
            raysSpeed={0.6}
            lightSpread={0.9}
            rayLength={2.2}
            intensity={theme === 'dark' ? 0.75 : 0.45}
            haze={0.3}
            followMouse
            mouseInfluence={0.08}
            cursorShadow={false}
            clickPulse
            lightMode={theme === 'light'}
            maxDevicePixelRatio={q === 'high' ? 1.5 : 1}
            className="absolute inset-0"
          />
        </Suspense>
      </div>
      )}

      {/* Readability veil on the text side and a soft fade into the next section */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--bg)_8%,color-mix(in_oklab,var(--bg)_55%,transparent)_42%,transparent_70%)] max-md:bg-[linear-gradient(to_bottom,transparent_0%,var(--bg)_62%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-[var(--bg)]" />

      {/* Phone: the badge hangs above the text */}
      {!desktop && <div className="relative h-[58dvh] w-full md:h-[54dvh]">{badge}</div>}

      <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col px-5 pb-28 md:px-10 lg:min-h-[100dvh] lg:justify-center lg:pb-10 lg:pt-24">
        <div className="lg:max-w-[56%]">
          <motion.p {...fade(0.1)} className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-line-strong bg-bg/60 px-3.5 py-1.5 text-[13px] backdrop-blur">
            <span className="font-mono font-semibold text-accent">AIR 3</span>
            <ShinyText text="HacXLerate 2026, out of 800+ teams" color={theme === 'dark' ? '#9a9ca3' : '#55585f'} shineColor={theme === 'dark' ? '#ffffff' : '#141518'} speed={3} />
          </motion.p>

          <h1 className="display whitespace-nowrap text-[clamp(2.9rem,7.2vw,8rem)] font-semibold leading-[0.92]">
            <span className="sr-only">Mohd Taqi Abbas Haideri, AI and ML developer. </span>
            <Line delay={0.2}>
              <VariableProximity
                label="Learning fast."
                containerRef={heroRef}
                fromFontVariationSettings="'wght' 560, 'wdth' 100"
                toFontVariationSettings="'wght' 800, 'wdth' 82"
                radius={220}
                falloff="gaussian"
              />
            </Line>
            <Line delay={0.34}>
              <GradientText colors={tone.gradient} animationSpeed={6} className="!mx-0 !inline-block whitespace-nowrap pb-[0.06em]">
                Building faster.
              </GradientText>
            </Line>
          </h1>

          <motion.div {...fade(0.6)} className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-[clamp(1.25rem,2.2vw,1.9rem)] font-medium">
            <span className="text-muted">I build</span>
            <RotatingText
              texts={rotating}
              mainClassName="display overflow-hidden rounded-xl bg-accent px-3 py-0.5 text-accent-ink shadow-[0_10px_30px_-10px_var(--accent)]"
              staggerFrom="last"
              staggerDuration={0.025}
              splitLevelClassName="overflow-hidden pb-0.5"
              transition={{ type: 'spring', damping: 30, stiffness: 400 }}
              rotationInterval={2400}
            />
          </motion.div>

          <motion.p {...fade(0.7)} className="mt-5 max-w-[42ch] text-[17px] leading-relaxed text-muted">
            I'm Taqi, an AI and ML undergrad at Chandigarh University. I build live products, then defend them in front of national juries.
          </motion.p>

          <motion.div {...fade(0.8)} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnet padding={40} magnetStrength={5}>
              <Link to="/work" className="group inline-flex h-13 items-center gap-2 rounded-full bg-accent px-7 text-[15px] font-semibold text-accent-ink shadow-[0_14px_40px_-14px_var(--accent)]">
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

      {/* Desktop: the badge can swing across the whole hero, even over the name */}
      {desktop && <div className="pointer-events-none absolute inset-0 z-20">{badge}</div>}

      <motion.p {...fade(1.8)} className="pointer-events-none absolute bottom-10 right-5 z-20 hidden items-center gap-1.5 rounded-full border border-line bg-bg/60 px-3 py-1.5 font-mono text-[11px] text-muted backdrop-blur md:inline-flex md:right-10">
        <HandGrabbing size={14} weight="bold" /> Grab, swing or flip the badge
      </motion.p>
    </section>
  )
}
