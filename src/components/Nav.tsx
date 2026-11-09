import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion } from 'motion/react'
import { House, Path, SquaresFour, Stack, User, Moon, Sun, EnvelopeSimple } from '@phosphor-icons/react'
import { profile } from '../content'
import { scrollToBottom } from '../scroll'

export const tabs = [
  { to: '/', label: 'Home', icon: House },
  { to: '/journey', label: 'Journey', icon: Path },
  { to: '/work', label: 'Work', icon: SquaresFour },
  { to: '/stack', label: 'Stack', icon: Stack },
  { to: '/about', label: 'About', icon: User },
]

function useTheme() {
  const [theme, setTheme] = useState<string>(() => document.documentElement.dataset.theme || 'dark')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0c0d0f' : '#f3f3f0')
    try { localStorage.setItem('theme', theme) } catch { /* private mode */ }
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))] as const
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

          <div className="flex items-center gap-1.5">
            <button
              onClick={toggle}
              className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-fg/5 hover:text-fg"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <Sun size={18} weight="bold" /> : <Moon size={18} weight="bold" />}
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
