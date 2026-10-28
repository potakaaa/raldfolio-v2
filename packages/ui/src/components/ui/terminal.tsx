"use client"

import * as React from "react"
import { motion } from "motion/react"
import { cn } from "@workspace/ui/lib/utils"

type TerminalProps = React.ComponentProps<"div"> & {
  title?: string
}

export function Terminal({ title = "zsh", className, children, ...props }: TerminalProps) {
  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0a] shadow-2xl shadow-black/50",
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-3 rounded-full bg-[#ff5f56]" />
          <span className="size-3 rounded-full bg-[#ffbd2e]" />
          <span className="size-3 rounded-full bg-[#27c93f]" />
        </div>
        <p className="flex-1 truncate text-center font-mono text-xs text-white/40">{title}</p>
      </div>
      <div className="flex flex-col gap-1.5 px-4 py-4 font-mono text-[13px] leading-relaxed text-white/90 sm:text-sm">
        {children}
      </div>
    </div>
  )
}

export function AnimatedSpan({
  children,
  delay = 0,
  className,
  ...props
}: Omit<React.ComponentProps<typeof motion.div>, "initial" | "animate" | "transition"> & {
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: delay / 1000 }}
      className={cn("whitespace-pre-wrap", className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}

type TypingAnimationProps = Omit<React.ComponentProps<"div">, "children"> & {
  children: string
  duration?: number
  delay?: number
  onStart?: () => void
  onComplete?: () => void
}

export function TypingAnimation({
  children: text,
  className,
  duration = 40,
  delay = 0,
  onStart,
  onComplete,
  ...props
}: TypingAnimationProps) {
  const [displayed, setDisplayed] = React.useState("")
  const onStartRef = React.useRef(onStart)
  const onCompleteRef = React.useRef(onComplete)
  onStartRef.current = onStart
  onCompleteRef.current = onComplete

  React.useEffect(() => {
    setDisplayed("")
    let index = 0
    let interval: ReturnType<typeof setInterval> | undefined

    const startTimeout = setTimeout(() => {
      onStartRef.current?.()
      interval = setInterval(() => {
        index += 1
        setDisplayed(text.slice(0, index))
        if (index >= text.length) {
          if (interval) clearInterval(interval)
          onCompleteRef.current?.()
        }
      }, duration)
    }, delay)

    return () => {
      clearTimeout(startTimeout)
      if (interval) clearInterval(interval)
    }
  }, [text, duration, delay])

  const isTyping = displayed.length < text.length

  return (
    <div className={cn("whitespace-pre-wrap", className)} {...props}>
      {displayed}
      {isTyping && displayed.length > 0 && (
        <span className="ml-0.5 inline-block h-[1em] w-[0.5ch] -translate-y-px animate-pulse bg-current align-middle" />
      )}
    </div>
  )
}
