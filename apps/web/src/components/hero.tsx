import { HugeiconsIcon } from "@hugeicons/react"
import { GithubIcon, Linkedin01Icon, Mail01Icon } from "@hugeicons/core-free-icons"
import { GlassIcon } from "@workspace/ui/components/ui/glass-icon"
import { Spotlight } from "@workspace/ui/components/ui/spotlight"
import { ParticlePortrait } from "@workspace/ui/components/ui/particle-portrait"
import { heroStats, profile, socials } from "@/data/site"

const socialIcons = {
  github: GithubIcon,
  linkedin: Linkedin01Icon,
  mail: Mail01Icon,
} as const

function Stat({ stat }: { stat: (typeof heroStats)[number] }) {
  return (
    <div data-jiggicon-trigger className="relative flex flex-col gap-1 px-6 py-6 sm:px-8">
      <GlassIcon
        name={stat.icon}
        tone="accent"
        size={28}
        className="mb-3 sm:absolute sm:top-7 sm:right-7 sm:mb-0"
      />
      <span className="font-heading text-3xl font-medium text-foreground sm:text-4xl">
        {stat.value}
      </span>
      <span className="text-xs tracking-[0.15em] text-muted-foreground uppercase">
        {stat.label}
      </span>
    </div>
  )
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-svh w-full items-center overflow-hidden"
    >
      <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="white" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-32 pb-16 sm:px-10 sm:pt-40 sm:pb-20">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[280px_1fr] md:gap-16">
          <div className="mx-auto aspect-square w-full max-w-[240px] shrink-0 border border-border sm:max-w-[280px] md:mx-0">
            <ParticlePortrait
              src={profile.photo.src}
              label={profile.photo.alt}
              className="h-full w-full"
            />
          </div>

          <div className="text-center md:text-left">
            <p className="mb-4 text-xs tracking-[0.2em] text-muted-foreground uppercase">
              {profile.role}
            </p>
            <h1 className="font-heading text-5xl leading-none font-medium tracking-tight text-balance text-foreground sm:text-6xl md:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg md:mx-0 mx-auto">
              {profile.intro}
            </p>

            <div className="mt-8 flex items-center justify-center gap-5 md:justify-start">
              {socials.map((social) => {
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <HugeiconsIcon icon={socialIcons[social.icon]} size={20} strokeWidth={1.6} className="text-emerald-400" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 divide-x divide-y divide-border border-t border-border md:mt-24 md:grid-cols-4 md:divide-y-0">
          {heroStats.map((stat) => (
            <Stat key={stat.label} stat={stat} />
          ))}
        </div>
        <div className="border-b border-border" />
      </div>
    </section>
  )
}
