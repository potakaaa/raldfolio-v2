export const profile = {
  name: "Rald Helbiro Jr.",
  role: "Developer × Creative",
  intro:
    "I create digital products for founders, teams, and brands who care about how their work is experienced.",
  photo: {
    src: "/media/portrait-square.webp",
    alt: "Portrait of Rald Helbiro Jr.",
  },
} as const

export const socials = [
  { label: "GitHub", href: "https://github.com/potakaaa", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/rald-helbiro-jr-0a8b4b21a",
    icon: "linkedin",
  },
  { label: "Email", href: "mailto:helbirog@gmail.com", icon: "mail" },
] as const

export const heroStats = [
  { value: "23K+", label: "GitHub Contributions", icon: "commit" as const, tone: "accent" as const },
  { value: "4+", label: "Years Experience", icon: "calendar" as const, tone: "sky" as const },
  { value: "10+", label: "Clients", icon: "handshake" as const, tone: "amber" as const },
  { value: "30+", label: "Projects Shipped", icon: "rocket" as const, tone: "pink" as const },
] as const

export const navItems = [
  { name: "Work", link: "#work" },
  { name: "About", link: "#about" },
  { name: "Experience", link: "#experience" },
  { name: "Contact", link: "#contact" },
] as const

export const availability = "Available for freelance projects and full-time roles."

// TODO(user): add location / timezone here (e.g. "Based in …, UTC+8") and the contact section will show it.
export const location: string | null = null
