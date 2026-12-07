"use client"
import { cn } from "@workspace/ui/lib/utils"

// Jiggicons glass SVGs in apps/web/public/icons, back layer lightened for the dark theme.
export type GlassIconName =
  | "commit"
  | "calendar"
  | "handshake"
  | "rocket"
  | "mail"
  | "hat-graduation"
  | "trophy"
  | "speaker"
  | "speaker-mute"
  | "dismiss"
  | "navigation"

let ctx: AudioContext | null = null
let last = 0

// Soft glassy tick. Browsers keep audio locked until the first click or tap on the page.
export function playHoverTick() {
  if (typeof window === "undefined") return
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  const now = performance.now()
  if (now - last < 60) return
  last = now
  ctx ??= new AudioContext()
  if (ctx.state !== "running") return
  const t = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = "sine"
  osc.frequency.setValueAtTime(1800, t)
  osc.frequency.exponentialRampToValueAtTime(1100, t + 0.05)
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(0.05, t + 0.004)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.07)
  osc.connect(gain).connect(ctx.destination)
  osc.start(t)
  osc.stop(t + 0.08)
}

if (typeof window !== "undefined") {
  window.addEventListener(
    "pointerdown",
    () => {
      ctx ??= new AudioContext()
      void ctx.resume()
    },
    { once: true },
  )
}

export function GlassIcon({
  name,
  size = 20,
  className,
}: {
  name: GlassIconName
  size?: number
  className?: string
}) {
  return (
    <img
      src={`/icons/${name}.svg`}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      draggable={false}
      onPointerEnter={playHoverTick}
      className={cn("inline-block shrink-0 transition-transform duration-200 hover:scale-110", className)}
    />
  )
}
