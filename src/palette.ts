import { useSyncExternalStore } from 'react'

/*
  Accent palettes. Each has a dark-mode and a light-mode variant (light variants are darker so
  white button text keeps WCAG AA contrast). CSS variables come from index.css
  ([data-palette] selectors). Violet is the default.; WebGL effects read the same values from here.
*/
export type PaletteId = 'ember' | 'ocean' | 'jade' | 'violet' | 'gold'
type Tone = { accent: string; glow: string; gradient: string[] }

export const palettes: { id: PaletteId; name: string; dark: Tone; light: Tone }[] = [
  {
    id: 'violet', name: 'Violet',
    dark: { accent: '#a78bfa', glow: '#c0abff', gradient: ['#a78bfa', '#ddd2ff', '#7c5cf0', '#ece6ff', '#a78bfa'] },
    light: { accent: '#6d3fe0', glow: '#7f55ee', gradient: ['#6d3fe0', '#9a7bf5', '#4f22c4', '#a98ef7', '#6d3fe0'] },
  },
  {
    id: 'ember', name: 'Ember',
    dark: { accent: '#ff6a2b', glow: '#ff8a4c', gradient: ['#ff6a2b', '#ffb38a', '#ff3d00', '#ffd2b8', '#ff6a2b'] },
    light: { accent: '#c4400c', glow: '#e0531a', gradient: ['#d9480f', '#ff7a3d', '#b83300', '#f08a52', '#d9480f'] },
  },
  {
    id: 'ocean', name: 'Ocean',
    dark: { accent: '#3fb5ff', glow: '#6cc7ff', gradient: ['#3fb5ff', '#a5e0ff', '#1e7bff', '#c9ecff', '#3fb5ff'] },
    light: { accent: '#0a6fc2', glow: '#1683d9', gradient: ['#0a6fc2', '#3a9be6', '#064f8f', '#5aaef0', '#0a6fc2'] },
  },
  {
    id: 'jade', name: 'Jade',
    dark: { accent: '#2fd396', glow: '#5be3ae', gradient: ['#2fd396', '#a3f2d2', '#13a874', '#c7f7e3', '#2fd396'] },
    light: { accent: '#0b7a54', glow: '#12a06f', gradient: ['#0b7a54', '#2cb985', '#06603f', '#46c995', '#0b7a54'] },
  },
  {
    id: 'gold', name: 'Gold',
    dark: { accent: '#f5c04a', glow: '#ffd47a', gradient: ['#f5c04a', '#ffe7a8', '#e09b12', '#fff0c7', '#f5c04a'] },
    light: { accent: '#8f6200', glow: '#a87400', gradient: ['#8f6200', '#c48f12', '#6b4800', '#d6a434', '#8f6200'] },
  },
]

const listeners = new Set<() => void>()
const read = (): PaletteId => (document.documentElement.dataset.palette as PaletteId) || 'violet'

export function setPalette(id: PaletteId) {
  document.documentElement.dataset.palette = id
  try { localStorage.setItem('palette', id) } catch { /* private mode */ }
  listeners.forEach((l) => l())
}

export function usePalette(): PaletteId {
  return useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb) },
    read,
    () => 'violet',
  )
}

/** Accent colours for the current palette and theme, for WebGL and canvas effects. */
export function useTone(theme: string): Tone {
  const id = usePalette()
  const p = palettes.find((x) => x.id === id) ?? palettes[0]
  return theme === 'light' ? p.light : p.dark
}

/** rgba() helper for spotlight-style effects. */
export function alpha(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`
}
