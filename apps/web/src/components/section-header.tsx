import type * as React from "react"

export function SectionHeader({
  label,
  children,
}: {
  label: string
  children?: React.ReactNode
}) {
  return (
    <div className="mb-10 flex items-baseline justify-between border-b border-border pb-6">
      <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase">{label}</p>
      {children}
    </div>
  )
}
