import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { House, Path, SquaresFour, Stack, User, Moon, Sun, EnvelopeSimple, Check } from '@phosphor-icons/react'
import { palettes, setPalette, usePalette, type PaletteId } from '../palette'
import { profile } from '../content'
import { scrollToBottom } from '../scroll'

export const tabs = [
  { to: '/', label: 'Home', icon: House },
  { to: '/journey', label: 'Journey', icon: Path },
  { to: '/work', label: 'Work', icon: SquaresFour },
  { to: '/stack', label: 'Stack', icon: Stack },
  { to: '/about', label: 'About', icon: User },
]

function applyTheme(t: string) {
  document.documentElement.dataset.theme = t
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'dark' ? '#0c0d0f' : '#f3f3f0')
  try { localStorage.setItem('theme', t) } catch { /* private mode */ }
}

/*
  Colour changes (day/night and palettes) spread out from where you clicked as an expanding
  circle (View Transitions API). Instant where unsupported or with reduced motion.
*/
function reveal(e: React.MouseEvent, change: () => void) {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } }
  if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) { change(); return }
  const x = e.clientX || innerWidth - 60
  const y = e.clientY || 40
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  const t = doc.startViewTransition(change)
  t.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 1100, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', pseudoElement: '::view-transition-new(root)' },
    )
  })
}

function useTheme() {
  const [theme, setTheme] = useState<string>(() => document.documentElement.dataset.theme || 'dark')
  const toggle = (e: React.MouseEvent) => {
    const next = theme === 'dark' ? 'light' : 'dark'
    reveal(e, () => { applyTheme(next); setTheme(next) })
  }
  useEffect(() => { applyTheme(theme) }, [theme])
  return [theme, toggle] as const
}

/* Palette picker: a swatch button that opens five accent colours. */
function PalettePicker({ theme }: { theme: string }) {
  const current = usePalette()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const swatch = (id: PaletteId) => { const p = palettes.find((x) => x.id === id)!; return theme === 'light' ? p.light.accent : p.dark.accent }

  useEffect(() => {
    if (!open) return
    const close = (ev: PointerEvent) => { if (!root.current?.contains(ev.target as Node)) setOpen(false) }
    const esc = (ev: KeyboardEvent) => { if (ev.key === 'Escape') setOpen(false) }
    window.addEventListener('pointerdown', close)
    window.addEventListener('keydown', esc)
    return () => { window.removeEventListener('pointerdown', close); window.removeEventListener('keydown', esc) }
  }, [open])

  return (
    <div ref={root} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="grid size-10 place-items-center rounded-full transition-colors hover:bg-fg/5"
        aria-label="Choose accent colour"
        aria-expanded={open}
        aria-haspopup="true"
      >
        <span className="size-[18px] rounded-full ring-2 ring-fg/15 transition-transform duration-300 hover:scale-110" style={{ background: `conic-gradient(${palettes.map((p) => swatch(p.id)).join(', ')}, ${swatch('ember')})` }} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="radiogroup"
            aria-label="Accent colour"
            initial={{ opacity: 0, y: -8, scale: 0.92, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -6, scale: 0.95, filter: 'blur(4px)' }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className="absolute right-0 top-12 z-50 flex origin-top-right gap-1.5 rounded-full border border-line bg-surface p-1.5 shadow-[0_20px_50px_-15px_rgb(0_0_0/0.5)]"
          >
            {palettes.map((p, i) => {
              const active = p.id === current
              return (
                <motion.button
                  key={p.id}
                  role="radio"
                  aria-checked={active}
                  aria-label={p.name}
                  title={p.name}
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1, transition: { delay: 0.03 * i, type: 'spring', stiffness: 500, damping: 26 } }}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => { if (!active) reveal(e, () => setPalette(p.id)); setOpen(false) }}
                  className="grid size-8 place-items-center rounded-full"
                  style={{ background: swatch(p.id) }}
                >
                  {active && <Check size={14} weight="bold" color={theme === 'light' ? '#ffffff' : '#0b0c0e'} />}
                </motion.button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Nav() {
  const [theme, toggle] = useTheme()
  const { pathname } = useLocation()

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 flex justify-center px-3 pt-3 md:px-4 md:pt-4">
        <nav aria-label="Main" className="flex h-14 w-full max-w-[1180px] items-center justify-between rounded-full border border-line bg-bg/70 pl-5 pr-2 shadow-[inset_0_1px_0_rgb(255_255_255/0.05)] backdrop-blur-xl">
          <NavLink to="/" className="display text-xl font-semibold tracking-tight" aria-label="Home">
            taqi<span className="text-accent">.</span>
          </NavLink>

          <ul className="hidden items-center gap-0.5 rounded-full border border-line bg-bg-2/60 p-1 md:flex">
            {tabs.map((t) => {
              const active = pathname === t.to
              return (
                <li key={t.to} className="relative">
                  <NavLink
                    to={t.to}
                    className={`relative z-10 block rounded-full px-4 py-1.5 text-sm transition-colors duration-300 ${active ? 'text-accent-ink' : 'text-muted hover:text-fg'}`}
                  >
                    {t.label}
                  </NavLink>
                  {active && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                  )}
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-1">
            <PalettePicker theme={theme} />
            <button
              onClick={toggle}
              className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-fg/5 hover:text-fg"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -120, scale: 0.4, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 120, scale: 0.4, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="grid place-items-center"
                >
                  {theme === 'dark' ? <Sun size={18} weight="bold" /> : <Moon size={18} weight="bold" />}
                </motion.span>
              </AnimatePresence>
            </button>
            <button
              onClick={scrollToBottom}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-fg px-4 text-sm font-medium text-bg transition-transform active:scale-[0.97] sm:px-5"
            >
              <EnvelopeSimple size={16} weight="bold" className="sm:hidden" />
              <span className="max-sm:sr-only">Contact</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Phone: floating tab bar at the bottom, within thumb reach */}
      <nav aria-label="Pages" className="fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 md:hidden">
        <ul className="flex w-full max-w-[420px] items-center justify-between rounded-full border border-line bg-bg/80 p-1.5 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.6)] backdrop-blur-xl">
          {tabs.map((t) => {
            const active = pathname === t.to
            const Icon = t.icon
            return (
              <li key={t.to} className="relative flex-1">
                <NavLink to={t.to} aria-label={t.label} className={`relative z-10 flex flex-col items-center gap-0.5 rounded-full py-2 text-[10.5px] font-medium transition-colors ${active ? 'text-accent-ink' : 'text-muted'}`}>
                  <Icon size={19} weight={active ? 'fill' : 'regular'} />
                  {t.label}
                </NavLink>
                {active && <motion.span layoutId="dock-pill" className="absolute inset-0 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              </li>
            )
          })}
        </ul>
      </nav>
      <a href={profile.resume} className="sr-only">Résumé</a>
    </>
  )
}
