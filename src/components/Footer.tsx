import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, Copy, GithubLogo, InstagramLogo, LinkedinLogo } from '@phosphor-icons/react'
import '@fontsource-variable/roboto-flex/standard.css'
import TextPressure from './ui/TextPressure'
import Magnet from './ui/Magnet'
import { profile } from '../content'
import { useQuality } from '../perf'

/*
  Reveal footer: sticks to the bottom of the viewport underneath <main>, so the page lifts away
  like a curtain. The giant wordmark (React Bits TextPressure) squeezes and swells under the cursor
  using Roboto Flex's width and weight axes (self-hosted).
*/
export default function Footer() {
  const q = useQuality()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const links = [
    { href: profile.linkedin, label: 'LinkedIn', icon: <LinkedinLogo size={17} weight="fill" /> },
    { href: profile.github, label: 'GitHub', icon: <GithubLogo size={17} weight="fill" /> },
    { href: profile.instagram, label: 'Instagram', icon: <InstagramLogo size={17} weight="fill" /> },
    { href: profile.resume, label: 'Résumé', icon: <ArrowUpRight size={15} weight="bold" /> },
  ]

  return (
    <footer id="contact" className="sticky bottom-0 z-0 flex min-h-[100dvh] flex-col overflow-hidden bg-bg-2">
      <div className="pointer-events-none absolute -bottom-48 left-1/2 h-[560px] w-[1100px] -translate-x-1/2 rounded-full bg-accent/25 blur-[140px]" aria-hidden="true" />

      <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-5 pt-28 md:px-10 md:pt-32">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <h2 className="display text-[clamp(2.8rem,6.5vw,6.2rem)] font-semibold leading-[0.92] tracking-[-0.045em]">
              Let's build
              <br />
              something<span className="text-accent">.</span>
            </h2>
            <p className="mt-6 max-w-[44ch] text-lg text-muted">
              Open to internships in AI/ML, data and software development. Email is the fastest way to reach me.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:col-span-5 md:items-end">
            <Magnet padding={60} magnetStrength={4}>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-16 items-center gap-2 rounded-full bg-accent px-9 text-lg font-semibold text-accent-ink"
              >
                Email me <ArrowUpRight size={20} weight="bold" />
              </a>
            </Magnet>
            <button
              onClick={copy}
              className="inline-flex h-12 max-w-full items-center gap-2 rounded-full border border-line-strong px-5 font-mono text-[13px] text-fg transition-colors hover:border-fg/40 active:scale-[0.97]"
              aria-label="Copy email address"
            >
              <span className="truncate">{profile.email}</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={copied ? 'y' : 'n'} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} className={copied ? 'text-accent' : 'text-muted'}>
                  {copied ? <Check size={16} weight="bold" /> : <Copy size={16} weight="bold" />}
                </motion.span>
              </AnimatePresence>
            </button>
            <p aria-live="polite" className="sr-only">{copied ? 'Email copied' : ''}</p>
          </div>
        </div>

        <ul className="mt-10 flex flex-wrap gap-2">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg">
                {l.icon} {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="relative mt-auto h-[22vw] max-h-[300px] min-h-[110px] w-full select-none overflow-hidden text-fg" aria-label="Taqi">
          <TextPressure
            text="TAQI"
            fontFamily="Roboto Flex Variable"
            fontUrl=""
            italic={false}
            width
            weight
            flex
            scale
            idle={q === 'low' ? 'none' : 'wave'}
            idleSpeed={0.6}
            textColor="var(--fg)"
            pressureColor="var(--accent)"
            minFontSize={60}
          />
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-line py-6 pb-28 text-sm text-faint md:flex-row md:justify-between md:pb-6">
          <p>© 2026 {profile.name}</p>
          <p>Built with React, Three.js, Motion and React Bits</p>
        </div>
      </div>
    </footer>
  )
}
