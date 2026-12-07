import { HugeiconsIcon } from "@hugeicons/react"
import { GithubIcon, Linkedin01Icon } from "@hugeicons/core-free-icons"
import { PointerHighlight } from "@workspace/ui/components/ui/pointer-highlight"
import { SectionHeader } from "@/components/section-header"
import { availability, location, socials } from "@/data/site"

const links = [
  { ...socials[0], Icon: GithubIcon },
  { ...socials[1], Icon: Linkedin01Icon },
]

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 sm:py-24">
      <SectionHeader label="06 — contact" />

      <div className="flex flex-col items-center gap-6 py-8 text-center sm:py-12">
        <h2 className="font-heading max-w-2xl text-4xl leading-tight font-medium text-foreground sm:text-5xl md:text-6xl">
          Let&apos;s{" "}
          <PointerHighlight
            containerClassName="inline-block"
            rectangleClassName="border-muted-foreground/40"
            pointerClassName="text-foreground"
          >
            <span className="relative z-10 px-1">collaborate</span>
          </PointerHighlight>{" "}
          on something great.
        </h2>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          Have a project in mind, or just want to say hi? My inbox is always open.
        </p>
        <p className="text-sm text-foreground">
          {availability}
          {location && <span className="text-muted-foreground"> {location}</span>}
        </p>
        <a
          href="mailto:helbirog@gmail.com"
          className="mt-2 rounded-md bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          helbirog@gmail.com
        </a>
        <div className="flex items-center gap-6">
          {links.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <HugeiconsIcon icon={Icon} size={18} strokeWidth={1.6} className="text-emerald-400" />
              {label}
            </a>
          ))}
        </div>
      </div>

      <footer className="mt-12 flex items-center justify-between border-t border-border pt-6 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Rald Helbiro Jr.</p>
        <a href="#top" className="transition-colors hover:text-foreground">
          Back to top ↑
        </a>
      </footer>
    </section>
  )
}
