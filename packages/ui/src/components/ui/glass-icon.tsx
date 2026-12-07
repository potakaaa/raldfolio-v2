"use client"
import { Calendar, Handshake, Rocket, Trophy } from "jiggicons-react"
import type { JiggiconProps } from "jiggicons-react"
import { cn } from "@workspace/ui/lib/utils"
// Paid icons: fetched at build by `pnpm -F @workspace/ui icons` (gitignored, licence key required).
import { Commit, Dismiss, HatGraduation, Navigation, Speaker, SpeakerMute } from "../jiggicons"

const icons = {
  commit: Commit,
  calendar: Calendar,
  handshake: Handshake,
  rocket: Rocket,
  trophy: Trophy,
  "hat-graduation": HatGraduation,
  speaker: Speaker,
  "speaker-mute": SpeakerMute,
  dismiss: Dismiss,
  navigation: Navigation,
}

export type GlassIconName = keyof typeof icons

/** Jiggicons glass icon with its own motion and sound. `tone` recolours the glass for the dark theme. */
export function GlassIcon({
  name,
  tone = "accent",
  className,
  ...props
}: Omit<JiggiconProps, "variant"> & {
  name: GlassIconName
  tone?: "light" | "accent"
}) {
  const Icon = icons[name]
  return (
    <Icon
      variant="glass"
      sound
      volume={0.6}
      className={cn(tone === "accent" ? "glass-accent" : "glass-light", "shrink-0", className)}
      {...props}
    />
  )
}
