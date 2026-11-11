import { lazy, Suspense, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  siPython, siPytorch, siOpencv, siUltralytics, siScikitlearn, siOnnx, siRoboflow, siReact, siNextdotjs, siTypescript,
  siThreedotjs, siWebgl, siTailwindcss, siExpo, siFastapi, siFlask, siNodedotjs, siPostgresql, siSupabase, siMysql,
  siRedis, siPandas, siDocker, siGithubactions, siVercel, siGit, siPytest, siCplusplus, siClaude, siNumpy,
  type SimpleIcon,
} from 'simple-icons'
import { Cloud } from '@phosphor-icons/react'
import PageHeader from '../components/PageHeader'
import SpotlightCard from '../components/ui/SpotlightCard'
import { useThemeName } from '../useThemeName'
import { skillGroups } from '../content'
import LogoLoop from '../components/ui/LogoLoop'
import { dprFor, useQuality } from '../perf'
import { alpha, useTone } from '../palette'

const DotGrid = lazy(() => import('../components/ui/DotGrid'))

const icons: Record<string, SimpleIcon> = {
  python: siPython, pytorch: siPytorch, opencv: siOpencv, ultralytics: siUltralytics, scikitlearn: siScikitlearn,
  onnx: siOnnx, roboflow: siRoboflow, react: siReact, nextdotjs: siNextdotjs, typescript: siTypescript,
  threedotjs: siThreedotjs, webgl: siWebgl, tailwindcss: siTailwindcss, expo: siExpo, fastapi: siFastapi,
  flask: siFlask, nodedotjs: siNodedotjs, postgresql: siPostgresql, supabase: siSupabase, mysql: siMysql,
  redis: siRedis, pandas: siPandas, docker: siDocker, githubactions: siGithubactions, vercel: siVercel,
  git: siGit, pytest: siPytest, cplusplus: siCplusplus, claude: siClaude,
}
const marquee: SimpleIcon[] = [siPython, siPytorch, siUltralytics, siOpencv, siNumpy, siPandas, siReact, siNextdotjs, siTypescript, siThreedotjs, siFastapi, siPostgresql, siSupabase, siDocker, siGithubactions, siVercel]

const ease = [0.16, 1, 0.3, 1] as const

function Glyph({ icon, className = 'size-7', name }: { icon?: SimpleIcon; className?: string; name?: string }) {
  if (name === 'azure') return <Cloud weight="fill" className={className} aria-label="Microsoft Azure" />
  if (!icon) return <span className={`${className} grid place-items-center rounded-lg bg-accent-soft font-mono text-xs font-bold text-accent`}>ML</span>
  return <svg viewBox="0 0 24 24" className={`${className} fill-current`} role="img" aria-label={icon.title}><path d={icon.path} /></svg>
}

export default function Stack() {
  const theme = useThemeName() === 'light' ? 'light' : 'dark'
  const q = useQuality()
  const tone = useTone(theme)
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()
  const g = skillGroups[index]

  return (
    <>
      <PageHeader title="The stack behind the builds." accent={['stack']} intro="Every skill here links back to a project where I used it. No logos for things I have only read about." />

      {/* React Bits LogoLoop: hover a logo to magnify it */}
      <div className="relative mt-14 border-y border-line py-7 text-muted">
        <LogoLoop
          logos={marquee.map((icon) => ({
            node: (
              <span className="flex items-center gap-3">
                <Glyph icon={icon} />
                <span className="text-[15px] font-medium">{icon.title}</span>
              </span>
            ),
            title: icon.title,
          }))}
          speed={60}
          gap={56}
          logoHeight={30}
          pauseOnHover
          scaleOnHover
          fadeOut
          fadeOutColor="var(--bg)"
          ariaLabel="Technologies I use"
        />
      </div>

      <section className="relative isolate mx-auto max-w-[1400px] px-5 pb-32 pt-14 md:px-10">
        {/* Living dot field behind the skills (React Bits DotGrid): dots part around the cursor */}
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]">
          {q !== 'low' && <Suspense fallback={null}>
            <DotGrid dpr={dprFor(q)} dotSize={4} gap={22} baseColor={theme === 'dark' ? '#2a2c31' : '#d9d8d2'} activeColor={tone.accent} proximity={140} shockRadius={220} shockStrength={4} className="h-full w-full" />
          </Suspense>}
        </div>
        <div role="tablist" aria-label="Skill groups" className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
          {skillGroups.map((t, i) => {
            const active = i === index
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={active}
                aria-controls={`spanel-${t.id}`}
                onClick={() => setIndex(i)}
                className={`relative shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${active ? 'border-transparent text-accent-ink' : 'border-line text-muted hover:text-fg'}`}
              >
                {active && <motion.span layoutId="stack-tab" className="absolute inset-0 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                <span className="relative">{t.name}</span>
                <span className={`relative ml-2 font-mono text-xs ${active ? 'opacity-70' : 'text-faint'}`}>{t.skills.length}</span>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={g.id}
            id={`spanel-${g.id}`}
            role="tabpanel"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease }}
          >
            <p className="mt-8 max-w-[50ch] text-lg text-muted">{g.blurb}</p>
            <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
              {g.skills.map((s, i) => (
                <motion.li
                  key={s.name}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.04, ease }}
                >
                  <SpotlightCard theme={theme} spotlightColor={alpha(tone.accent, 0.2)} className="flex h-full flex-col justify-between gap-6 rounded-[22px] border border-line bg-surface p-5 md:p-6">
                    <span className="text-fg/90"><Glyph icon={s.icon ? icons[s.icon] : undefined} name={s.icon} className="size-8" /></span>
                    <div>
                      <p className="text-[16px] font-semibold">{s.name}</p>
                      <p className="mt-1 text-[13px] leading-snug text-muted">Used in {s.usedIn.join(', ')}</p>
                    </div>
                  </SpotlightCard>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </section>
    </>
  )
}
