import { useSyncExternalStore } from 'react'

/*
  Adaptive quality.
  1. A first guess from device hints: CPU cores, RAM, data saver, reduced motion, touch-only screens.
  2. A frame-rate watchdog for the first seconds (and after each page change): if the device
     cannot hold a smooth frame rate, quality steps down one tier and never climbs back.
  Components read the tier with useQuality() and scale resolution, effects and layers accordingly.
  The tier is also mirrored on <html data-quality> so CSS can drop blur and grain on weak devices.
*/
export type Quality = 'high' | 'medium' | 'low'

type Nav = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } }

function initial(): Quality {
  if (typeof window === 'undefined') return 'high'
  const nav = navigator as Nav
  const cores = nav.hardwareConcurrency || 4
  const mem = nav.deviceMemory ?? 8
  const save = nav.connection?.saveData || /(^|-)2g$/.test(nav.connection?.effectiveType ?? '')
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const touch = matchMedia('(pointer: coarse)').matches
  if (reduce || save || cores <= 2 || mem <= 2) return 'low'
  if (cores <= 4 || mem <= 4 || (touch && Math.min(screen.width, screen.height) < 500 && cores <= 6)) return 'medium'
  return 'high'
}

let quality: Quality = initial()
const listeners = new Set<() => void>()
const apply = () => { if (typeof document !== 'undefined') document.documentElement.dataset.quality = quality }
apply()

export function downgrade() {
  if (quality === 'low') return
  quality = quality === 'high' ? 'medium' : 'low'
  apply()
  listeners.forEach((l) => l())
}

export function useQuality(): Quality {
  return useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb) },
    () => quality,
    () => 'high',
  )
}

/** Device pixel ratio cap per tier: the single biggest cost knob for WebGL. */
export const dprFor = (q: Quality) => (q === 'high' ? Math.min(window.devicePixelRatio || 1, 2) : q === 'medium' ? Math.min(window.devicePixelRatio || 1, 1.25) : 1)

let watching = false
/** Measure frame times for a few seconds; step down if the device is struggling. */
export function watchFrames(ms = 4000) {
  if (watching || quality === 'low' || typeof requestAnimationFrame === 'undefined') return
  watching = true
  const times: number[] = []
  let last = performance.now()
  const start = last
  const tick = (now: number) => {
    if (document.hidden) { watching = false; return }
    times.push(now - last)
    last = now
    if (now - start < ms) { requestAnimationFrame(tick); return }
    watching = false
    times.sort((a, b) => a - b)
    const p90 = times[Math.floor(times.length * 0.9)] ?? 16
    const median = times[Math.floor(times.length / 2)] ?? 16
    // Under ~45 fps typical, or 1 in 10 frames slower than 30 ms: step down, then re-check once more.
    if (median > 22 || p90 > 30) { downgrade(); setTimeout(() => watchFrames(3000), 600) }
  }
  // Skip the first second (loading, shader compile) before judging.
  setTimeout(() => { last = performance.now(); requestAnimationFrame(tick) }, 1200)
}
