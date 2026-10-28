// Square-pixel halftone portrait: ripples under the cursor and carries a slow idle refresh band.
// Render-loop lifecycle adapted from Particle Hero (https://github.com/dannystuart/particle-hero),
// MIT License, Copyright (c) 2026 Danny Stuart.
import { toneMap } from "./tone"

type Options = { src: string; reduced: boolean; mobile?: boolean }

const INTRO_MS = 1100 // top-down scan reveal
const SCAN_MS = 5200 // idle refresh band period
const SCAN_BAND = 0.08 // band height, fraction of the canvas
const RIPPLE_RADIUS = 0.3 // fraction of canvas width
const RIPPLE_DECAY = 0.94 // per frame once the pointer leaves
const MIN_FRAME_MS = 15
const MAX_DPR = 2

export function createGridPortrait(canvas: HTMLCanvasElement, opts: Options) {
  const ctx = canvas.getContext("2d")
  if (!ctx) return () => {}
  const g = opts.mobile ? 64 : 76 // cells per side
  let tone: Float32Array | null = null
  let w = 0
  let dpr = 1
  let raf = 0
  let destroyed = false
  let inView = true
  let startT = 0
  let lastT = 0
  let energy = 0
  const pointer = { x: -9999, y: -9999, active: false }
  // tone at a cell, with the idle refresh band and the cursor ripple
  const level = (x: number, y: number, cell: number, t: number, scan: number) => {
    const base = tone ? tone[y * g + x] : 0
    let v = base + Math.max(0, 1 - Math.abs(y / g - scan) / SCAN_BAND) * 0.12 * base
    if (energy > 0.01) {
      const dx = (x + 0.5) * cell - pointer.x
      const dy = (y + 0.5) * cell - pointer.y
      const d = Math.sqrt(dx * dx + dy * dy)
      const R = RIPPLE_RADIUS * w
      if (d < R) {
        v += 0.45 * (1 - d / R) * energy * Math.sin(d * (14 / R) - t * 9) // concentric ripple
      }
    }
    return v
  }

  const draw = (now: number) => {
    if (!tone) return
    const cell = w / g
    const t = now * 0.001
    const reveal = opts.reduced ? 1 : Math.min(1, (now - startT) / INTRO_MS)
    const revealRow = reveal * g
    const scan = opts.reduced ? -1 : ((now % SCAN_MS) / SCAN_MS) * 1.3 - 0.15 // band centre, row fraction
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, w, w)
    ctx.fillStyle = "#fff"
    ctx.beginPath()
    for (let y = 0; y < g && y < revealRow; y++) {
      for (let x = 0; x < g; x++) {
        const v = level(x, y, cell, t, scan)
        if (v <= 0.03) continue
        const s = cell * 0.86 * Math.sqrt(Math.min(1, v))
        ctx.rect((x + 0.5) * cell - s / 2, (y + 0.5) * cell - s / 2, s, s)
      }
    }
    ctx.fill()
    // the reveal's leading edge: one bright scanline
    if (reveal < 1) {
      ctx.globalAlpha = 0.5 * (1 - reveal)
      ctx.fillRect(0, revealRow * cell, w, Math.max(1, cell * 0.25))
      ctx.globalAlpha = 1
    }
  }

  const resize = () => {
    const r = canvas.getBoundingClientRect()
    if (!r.width) return
    dpr = Math.min(MAX_DPR, window.devicePixelRatio || 1)
    w = r.width
    canvas.width = canvas.height = Math.round(r.width * dpr)
    if (opts.reduced) draw(0)
  }

  const tick = (now: number) => {
    raf = 0
    if (destroyed || !tone || !inView || document.hidden) return
    raf = requestAnimationFrame(tick)
    if (now - lastT < MIN_FRAME_MS) return
    lastT = now
    if (!startT) startT = now
    energy = pointer.active ? Math.min(1, energy + 0.12) : energy * RIPPLE_DECAY
    draw(now)
  }

  const wake = () => {
    if (!raf && !opts.reduced && tone && inView && !document.hidden) raf = requestAnimationFrame(tick)
  }
  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect()
    pointer.x = e.clientX - r.left
    pointer.y = e.clientY - r.top
    pointer.active = true
  }
  const onLeave = () => {
    pointer.active = false
  }

  const img = new Image()
  img.decoding = "async"
  img.onload = () => {
    if (destroyed) return
    tone = toneMap(img, g)
    resize()
    wake()
  }
  img.src = opts.src

  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  const io = new IntersectionObserver(([e]) => {
    inView = e.isIntersecting
    if (inView) wake()
  })
  io.observe(canvas)
  document.addEventListener("visibilitychange", wake)
  const events = ["pointermove", "pointerdown"] as const
  const ends = ["pointerleave", "pointerup", "pointercancel"] as const
  if (!opts.reduced) {
    for (const ev of events) canvas.addEventListener(ev, onMove)
    for (const ev of ends) canvas.addEventListener(ev, onLeave)
  }

  return () => {
    destroyed = true
    cancelAnimationFrame(raf)
    ro.disconnect()
    io.disconnect()
    document.removeEventListener("visibilitychange", wake)
    for (const ev of events) canvas.removeEventListener(ev, onMove)
    for (const ev of ends) canvas.removeEventListener(ev, onLeave)
    img.onload = null
    tone = null
  }
}
