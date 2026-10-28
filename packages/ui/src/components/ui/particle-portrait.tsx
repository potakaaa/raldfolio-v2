import { useEffect, useRef } from "react"
import { cn } from "@workspace/ui/lib/utils"
import { createGridPortrait } from "./particle-portrait/grid"

type Props = { src: string; label: string; className?: string }

/** Interactive pixel-halftone portrait (canvas 2D). Client-only: all browser access is in the effect. */
export function ParticlePortrait({ src, label, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const mobile = window.matchMedia("(max-width: 767px)").matches
    return createGridPortrait(canvas, { src, reduced, mobile })
  }, [src])

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={label}
      // pan-y: vertical swipes still scroll the page, horizontal drags ripple the portrait
      className={cn("block touch-pan-y", className)}
    />
  )
}
