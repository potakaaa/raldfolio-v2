import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { IconVolume, IconVolumeOff } from "@tabler/icons-react"
import { AnimatedSpan, Terminal, TypingAnimation } from "@workspace/ui/components/ui/terminal"

const SESSION_KEY = "raldfolio:intro-seen"
const EXIT_AT_MS = 2500
const FADE_S = 0.55

export function BootSplash() {
  const [mounted, setMounted] = React.useState(false)
  const [visible, setVisible] = React.useState(false)
  const [soundOn, setSoundOn] = React.useState(false)
  const audioRef = React.useRef<HTMLAudioElement>(null)

  React.useEffect(() => {
    setMounted(true)

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const alreadySeen = window.sessionStorage.getItem(SESSION_KEY)
    if (reduced || alreadySeen) return

    window.sessionStorage.setItem(SESSION_KEY, "1")
    setVisible(true)

    const exitTimeout = setTimeout(() => setVisible(false), EXIT_AT_MS)
    return () => clearTimeout(exitTimeout)
  }, [])

  React.useEffect(() => {
    document.body.style.overflow = visible ? "hidden" : ""
    if (!visible) audioRef.current?.pause()
    return () => {
      document.body.style.overflow = ""
    }
  }, [visible])

  if (!mounted) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="boot-splash"
          role="button"
          aria-label="Skip intro"
          tabIndex={0}
          className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-background px-6"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: FADE_S, ease: "easeInOut" }}
          onClick={() => setVisible(false)}
          onKeyDown={(event: React.KeyboardEvent) => {
            if (event.key === "Enter" || event.key === " ") setVisible(false)
          }}
        >
          <audio ref={audioRef} src="/sounds/sound.ogg" loop preload="none" />

          <button
            type="button"
            aria-label={soundOn ? "Turn intro sound off" : "Turn intro sound on"}
            onClick={(event) => {
              event.stopPropagation()
              const audio = audioRef.current
              if (!audio) return
              audio.volume = 0.35
              if (soundOn) audio.pause()
              else audio.play().catch(() => {})
              setSoundOn(!soundOn)
            }}
            className="absolute top-6 right-6 text-white/60 transition-colors hover:text-white"
          >
            {soundOn ? (
              <IconVolume size={18} stroke={1.5} />
            ) : (
              <IconVolumeOff size={18} stroke={1.5} />
            )}
          </button>

          <motion.div
            className="w-full max-w-xl"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <Terminal title="rald@portfolio — zsh">
              <TypingAnimation duration={20} delay={200}>
                {"rald@dev ~ % pnpm build rald.site"}
              </TypingAnimation>
              <AnimatedSpan delay={900} className="text-white/50">
                {"▲ compiling components..."}
              </AnimatedSpan>
              <AnimatedSpan delay={1050} className="text-emerald-400">
                {"✓ TanStack Start · React 19 · Tailwind v4"}
              </AnimatedSpan>
              <AnimatedSpan delay={1200} className="text-emerald-400">
                {"✓ zero bugs (mostly)"}
              </AnimatedSpan>
              <AnimatedSpan delay={1350} className="text-white/50">
                {"✓ shipped in 1.4s"}
              </AnimatedSpan>
              <TypingAnimation duration={20} delay={1300} className="mt-3">
                {"rald@dev ~ % pnpm deploy --prod"}
              </TypingAnimation>
              <AnimatedSpan delay={1900} className="text-emerald-400">
                {"▲ https://rald.site is live"}
              </AnimatedSpan>
              <AnimatedSpan delay={2050} className="mt-3 text-white/90">
                {"welcome — let's build something."}
              </AnimatedSpan>
            </Terminal>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
