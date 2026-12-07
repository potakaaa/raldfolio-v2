import { SectionHeader } from "@/components/section-header"
import { GridBackground } from "@workspace/ui/components/ui/grid-background"
import { experience } from "@/data/experience"
import { technologyGroups } from "@/data/tech-stack"

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 sm:py-24"
    >
      <GridBackground />

      <SectionHeader label="03 — experience" />

      <div className="flex flex-col divide-y divide-border border-t border-border">
        {experience.map((entry) => (
          <div
            key={entry.role + entry.organization}
            className="grid gap-4 py-8 lg:grid-cols-[14rem_1fr] lg:gap-12"
          >
            <p className="text-xs tracking-wide text-muted-foreground uppercase">
              {entry.period}
            </p>
            <div>
              <h3 className="font-heading text-lg font-medium text-foreground">
                {entry.role}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{entry.organization}</p>
              <ul className="mt-4 flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-border">
                {entry.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 border-t border-border pt-10 sm:mt-20">
        <p className="mb-6 text-xs tracking-[0.2em] text-muted-foreground uppercase">
          Stack
        </p>
        <div className="flex flex-col gap-6">
          {technologyGroups.map((group) => (
            <div key={group.label}>
              <p className="mb-3 text-xs tracking-wide text-muted-foreground uppercase">
                {group.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map(({ name, icon: Icon }) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-muted-foreground hover:text-foreground"
                  >
                    <Icon size={14} stroke={1.5} className="text-emerald-400" />
                    {name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
