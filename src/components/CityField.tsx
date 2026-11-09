import { useEffect, useRef } from 'react'

/*
  Lucknow's real road network (exported from Terralyt's Overture data, 20 m units),
  drawn as a tilted, slowly turning 3D map. Pulses travel along major roads to hint at
  Terralyt's routing. Pointer nudges the camera. Static frame under reduced motion.
*/
type Net = { r0: number[][]; r1: number[][]; r2: number[][]; rail: number[][]; w: number[][] }

const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim()

export default function CityField({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let net: Net | null = null
    let raf = 0
    let running = true
    let visible = true
    let w = 0, h = 0, dpr = 1
    let angle = -0.35
    const target = { x: 0, y: 0 }
    const cam = { x: 0, y: 0 }
    let colors = { major: '', minor: '', water: '', accent: '' }
    const readColors = () => {
      colors = { major: css('--map-major'), minor: css('--map-minor'), water: css('--map-water'), accent: css('--accent') }
    }
    readColors()
    const themeObs = new MutationObserver(() => { readColors(); if (reduce) draw(0) })
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    type Pulse = { line: number[]; seg: number; t: number; speed: number }
    let pulses: Pulse[] = []
    const spawn = (): Pulse | null => {
      if (!net) return null
      const pool = net.r0.filter((l) => l.length >= 8)
      const line = pool[(Math.random() * pool.length) | 0]
      return line ? { line, seg: 0, t: 0, speed: 0.02 + Math.random() * 0.03 } : null
    }

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width; h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (reduce) draw(0)
    }

    const project = (x: number, z: number, cosA: number, sinA: number, scale: number, tiltC: number, tiltS: number) => {
      const rx = x * cosA - z * sinA
      const rz = x * sinA + z * cosA
      const depth = rz * tiltS
      const p = 900 / (900 + depth)
      return [w * 0.5 + (rx * scale + cam.x) * p, h * 0.52 + (rz * tiltC * scale + cam.y) * p] as const
    }

    const strokeSet = (lines: number[][], color: string, width: number, cosA: number, sinA: number, scale: number, tc: number, ts: number) => {
      ctx.strokeStyle = color
      ctx.lineWidth = width
      ctx.beginPath()
      for (const l of lines) {
        for (let i = 0; i < l.length; i += 2) {
          const [sx, sy] = project(l[i], l[i + 1], cosA, sinA, scale, tc, ts)
          if (i === 0) ctx.moveTo(sx, sy)
          else ctx.lineTo(sx, sy)
        }
      }
      ctx.stroke()
    }

    function draw(dt: number) {
      ctx!.clearRect(0, 0, w, h)
      if (!net) return
      const scale = Math.max(w, h) / (w < 768 ? 900 : 1000)
      const tilt = 0.95
      const tc = Math.cos(tilt), ts = Math.sin(tilt)
      const cosA = Math.cos(angle), sinA = Math.sin(angle)
      ctx!.lineCap = 'round'
      ctx!.lineJoin = 'round'
      strokeSet(net.r2, colors.minor, 0.6, cosA, sinA, scale, tc, ts)
      strokeSet(net.rail, colors.minor, 1, cosA, sinA, scale, tc, ts)
      strokeSet(net.w, colors.water, 1.2, cosA, sinA, scale, tc, ts)
      ctx!.globalAlpha = 0.55
      strokeSet(net.r1, colors.major, 0.8, cosA, sinA, scale, tc, ts)
      ctx!.globalAlpha = 1
      strokeSet(net.r0, colors.major, 1.4, cosA, sinA, scale, tc, ts)

      if (!reduce) {
        while (pulses.length < 14) { const p = spawn(); if (!p) break; pulses.push(p) }
        ctx!.fillStyle = colors.accent
        ctx!.shadowColor = colors.accent
        ctx!.shadowBlur = 12
        pulses = pulses.filter((p) => {
          p.t += p.speed * dt * 60
          while (p.t >= 1) { p.t -= 1; p.seg += 2 }
          if (p.seg + 3 >= p.line.length) return false
          const x = p.line[p.seg] + (p.line[p.seg + 2] - p.line[p.seg]) * p.t
          const z = p.line[p.seg + 1] + (p.line[p.seg + 3] - p.line[p.seg + 1]) * p.t
          const [sx, sy] = project(x, z, cosA, sinA, scale, tc, ts)
          ctx!.beginPath()
          ctx!.arc(sx, sy, 2.2, 0, Math.PI * 2)
          ctx!.fill()
          return true
        })
        ctx!.shadowBlur = 0
      }
    }

    let last = performance.now()
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      angle += dt * 0.025
      cam.x += (target.x - cam.x) * 0.04
      cam.y += (target.y - cam.y) * 0.04
      draw(dt)
      if (running && visible) raf = requestAnimationFrame(loop)
    }
    const start = () => { cancelAnimationFrame(raf); last = performance.now(); if (!reduce) raf = requestAnimationFrame(loop) }

    const onPointer = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * -60
      target.y = (e.clientY / window.innerHeight - 0.5) * -40
    }
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start() })
    io.observe(canvas)
    const onVis = () => { running = !document.hidden; if (running) start() }
    document.addEventListener('visibilitychange', onVis)
    window.addEventListener('pointermove', onPointer, { passive: true })
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    fetch('/lucknow.json')
      .then((r) => r.json())
      .then((d: Net) => {
        net = d
        canvas.dataset.ready = 'true'
        if (reduce) draw(0)
        else start()
      })
      .catch(() => {})

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect(); ro.disconnect(); themeObs.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('pointermove', onPointer)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`opacity-0 transition-opacity duration-[1600ms] data-[ready=true]:opacity-100 ${className}`}
    />
  )
}
